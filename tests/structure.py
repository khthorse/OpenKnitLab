"""Release gate for Markdown, SVG, structured data and script syntax."""
from pathlib import Path
from html.parser import HTMLParser
import re
import subprocess
import json
import xml.etree.ElementTree as ET
import sys

base=Path(__file__).resolve().parents[1]
def relative(source,url):
    if url.startswith('https://') or url.startswith('#'):return
    target=(source.parent/url.split('#')[0]).resolve()
    assert target.is_relative_to(base) and target.is_file(),(source,url)
    assert target.name in [p.name for p in target.parent.iterdir()],target

class Links(HTMLParser):
    def handle_starttag(self,tag,attrs):
        for k,v in attrs:
            if k in ('src','href'):relative(self.file,v)


def strict(pairs):
    d=dict(pairs)
    assert len(d)==len(pairs),'Duplicate JSON key'
    return d

counts={}
links=0
for file in base.rglob('*'):
    if not file.is_file() or file.suffix not in ['.md','.svg','.json','.js','.html','.css','.csv','.k','.py']:continue
    txt=file.read_text(encoding='utf8')
    ext=file.suffix
    counts[ext]=counts.get(ext,0)+1
    if ext=='.md':
        for url in re.findall(r'\]\(([^)]+)\)',txt):
            relative(file,url)
            if not url.startswith('https://'):links+=1
        n=None
        for line in txt.splitlines():
            if not line.startswith('|'):n=None;continue
            if n is None:n=line.count('|')
            assert n==line.count('|'),(file,line)
    if ext=='.svg':
        root=ET.fromstring(txt)
        assert root.tag=='{http://www.w3.org/2000/svg}svg'
        assert root.find('{http://www.w3.org/2000/svg}title') is not None
        assert not re.search(r'NaN|undefined|Infinity|<script',txt)
    if ext=='.json':
        obj=json.loads(txt,object_pairs_hook=strict,parse_constant=lambda s:sys.exit('Invalid JSON '+s))
        if file.name=='needles.json':
            assert len({r['id'] for r in obj['items']})==len(obj['items'])
            for r in obj['items']:
                assert r['sources'] and all(k in obj['source_urls'] for k in r['sources'])
    if ext=='.html':
        parser=Links()
        parser.file=file
        parser.feed(txt)
    if ext=='.js':subprocess.run(['node','--check',str(file)],check=True)
    if ext=='.py':compile(txt,str(file),'exec')
subprocess.run([sys.executable,str(base/'tools/build_site.py'),'--check'],check=True)
print('Structure OK',counts,'internal Markdown links',links)
