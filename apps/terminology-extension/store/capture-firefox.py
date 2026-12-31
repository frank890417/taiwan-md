"""Temporarily install the review ZIP in Firefox and capture the local demo."""
import base64
import json
import os
from pathlib import Path
import re
import socket
import struct
import subprocess
import tempfile
import time


class Marionette:
    def __init__(self, connection):
        self.connection = connection
        self.wire = connection.makefile("rb")
        self.sequence = 0
        self.receive()

    def receive(self):
        size = bytearray()
        while (byte := self.wire.read(1)) != b":":
            if not byte:
                raise EOFError("Firefox closed its Marionette connection")
            size.extend(byte)
        return json.loads(self.wire.read(int(size)))

    def call(self, method, **params):
        self.sequence += 1
        payload = json.dumps([0, self.sequence, method, params]).encode()
        self.connection.sendall(str(len(payload)).encode() + b":" + payload)
        _, reply, error, value = self.receive()
        assert reply == self.sequence and error is None, (method, error)
        return value

    def script(self, script):
        return self.call("WebDriver:ExecuteScript", script=script, args=[])["value"]

    def screenshot(self, path):
        result = self.call("WebDriver:TakeScreenshot", full=False)
        png = base64.b64decode(result["value"])
        assert struct.unpack(">II", png[16:24]) == (1280, 800)
        path.write_bytes(png)


def capture(browser, site, archive, shots):
    profile = Path(tempfile.mkdtemp(prefix="terminology-firefox-"))
    (profile / "user.js").write_text(
        'user_pref("marionette.port", 0);\n'
        'user_pref("layout.css.devPixelsPerPx", "1.0");\n'
        'user_pref("network.proxy.type", 1);\n'
        'user_pref("network.proxy.http", "127.0.0.1");\n'
        'user_pref("network.proxy.http_port", 0);\n'
        'user_pref("network.proxy.ssl", "127.0.0.1");\n'
        'user_pref("network.proxy.ssl_port", 0);\n',
        encoding="utf-8",
    )
    with (profile / "browser-output.txt").open("w+") as output:
        process = subprocess.Popen(
            [browser, "-headless", "-no-remote", "-profile", str(profile), "-marionette", "about:blank"],
            stdout=output,
            stderr=output,
            env={**os.environ, "MOZ_MARIONETTE": "1"},
        )
        try:
            port_file = profile / "MarionetteActivePort"
            for _ in range(100):
                if port_file.exists():
                    break
                assert process.poll() is None, "Firefox stopped before Marionette was ready"
                time.sleep(0.1)
            with socket.create_connection(("127.0.0.1", int(port_file.read_text())), 15) as connection:
                driver = Marionette(connection)
                session = driver.call("WebDriver:NewSession", capabilities={"alwaysMatch": {}})
                version = session["capabilities"]["browserVersion"]
                print(f"firefox {version}")
                result = driver.call("Addon:Install", path=str(archive), temporary=True)
                assert result["value"] == "terminology@taiwan.md", result
                print(f"temporary add-on: {result['value']}")
                driver.call("WebDriver:Navigate", url=site + "/demo.html")
                outer_width, outer_height, width, height = driver.script(
                    "return [outerWidth, outerHeight, innerWidth, innerHeight];"
                )
                driver.call("WebDriver:SetWindowRect",
                            width=1280 + outer_width - width, height=800 + outer_height - height)
                for _ in range(40):
                    marks = driver.script('return document.querySelectorAll("article [data-twmd-term]").length;')
                    if marks == 2:
                        break
                    time.sleep(0.1)
                assert marks == 2, marks
                assert driver.script('return !document.querySelector("blockquote [data-twmd-term], code [data-twmd-term]");')
                driver.screenshot(shots / "firefox-mark.png")
                assert driver.script("""
                    document.querySelector("[data-twmd-term=server]").focus();
                    return Boolean(document.querySelector('body > div[style*="2147483647"]'));
                """)
                driver.screenshot(shots / "firefox-context.png")
                print(f"PASS firefox: {marks} terms marked, quote/code skipped, focus opened usage note, 2 screenshots (1280×800)")
        except Exception:
            output.seek(0)
            print(output.read()[-1500:])
            raise
        finally:
            if process.poll() is None:
                process.terminate()
                process.wait(timeout=8)


if __name__ == "__main__":
    base = os.environ["BASE"]
    assert re.fullmatch(r"http://127\.0\.0\.1:\d+", base), base
    folder = Path(__file__).resolve().parent
    capture(os.environ["FIREFOX"], base, folder.parent / "packages/firefox.zip", folder / "shots")
