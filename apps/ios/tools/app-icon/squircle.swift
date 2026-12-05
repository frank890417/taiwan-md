// iOS 圖示的圓角遮罩（連續曲率，不是普通圓角）：用 SwiftUI 自己的
// RoundedRectangle(style: .continuous) 畫，存成灰階 PNG（白＝留下、黑＝裁掉）。
//   swift squircle.swift <邊長 px> <圓角半徑 / 邊長> <輸出.png>
// build-app-icon.py 會呼叫它；半徑比例對照 iOS 模擬器內建的 AppIconMask@3x~iphone.png 擬合。
import SwiftUI
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 4, let size = Int(args[1]), let ratio = Double(args[2]) else {
    FileHandle.standardError.write("usage: swift squircle.swift <size> <radiusRatio> <out.png>\n".data(using: .utf8)!)
    exit(2)
}
let rect = CGRect(x: 0, y: 0, width: size, height: size)
let path = RoundedRectangle(cornerRadius: Double(size) * ratio, style: .continuous).path(in: rect).cgPath
let ctx = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0,
                    space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
ctx.setShouldAntialias(true)
ctx.setFillColor(gray: 0, alpha: 1)
ctx.fill(rect)
ctx.setFillColor(gray: 1, alpha: 1)
ctx.addPath(path)
ctx.fillPath()
let url = URL(fileURLWithPath: args[3]) as CFURL
let dest = CGImageDestinationCreateWithURL(url, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
CGImageDestinationFinalize(dest)
