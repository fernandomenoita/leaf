"""Monta o index.html a partir de scripts/index.src.html: insere o ícone do WhatsApp e o schema FAQPage. Depois rode gerar-secoes.py."""
import os,re,json,html
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>'
s=open(os.path.join(R,'scripts','index.src.html'),encoding='utf-8').read()
qa=re.findall(r'<details><summary>(.*?)</summary><p>(.*?)</p></details>',s,flags=re.S)
ld={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":html.unescape(q),"acceptedAnswer":{"@type":"Answer","text":html.unescape(re.sub('<[^>]+>','',a))}} for q,a in qa]}
s=s.replace('<!--FAQLD-->','<script type="application/ld+json">\n'+json.dumps(ld,ensure_ascii=False)+'\n</script>').replace('{{WA}}',WA)
open(os.path.join(R,'index.html'),'w',encoding='utf-8').write(s)
print('index ok,',len(qa),'perguntas')

import subprocess as _sp
_sp.run(['python3',os.path.join(os.path.dirname(os.path.abspath(__file__)),'tipografia.py'),os.path.join(R,'index.html')],check=True)
