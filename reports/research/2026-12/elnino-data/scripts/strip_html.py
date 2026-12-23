# usage: strip_html.py <in.html> <out.txt>
import re,html,sys
s=open(sys.argv[1],errors='ignore').read()
s=re.sub(r'<(script|style).*?</\1>','',s,flags=re.S)
t=html.unescape(re.sub(r'<[^>]+>','',s))
open(sys.argv[2],'w').write(re.sub(r'\n\s*\n+','\n',t))
