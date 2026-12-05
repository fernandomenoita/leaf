"""Proposta, 2ª versão: diferenciais em grupos (itens técnicos saem da ficha completa), localização sem repetir o estilo de vida.
Textos mantidos; só mudam de lugar. Idempotente. Uso: python3 scripts/padrao_portal2.py"""
import re
p='/home/claude/leaf/scripts/index.src.html'
s=open(p,encoding='utf-8').read()
if 'class="dif-grupos"' in s:
    print('já aplicado');raise SystemExit
def take(dt):
    global s
    m=re.search(r'[ \t]*<dt>'+re.escape(dt)+r'</dt><dd>.*?</dd>\n',s)
    assert m,dt
    s=s[:m.start()]+s[m.end():]
    return m.group(0).strip()
G=[('No apartamento',['Apartamento','Conforto','Instalações']),
   ('Empreendimento',['Elevadores','Serviços','Garagem']),
   ('Segurança e sustentabilidade',['Segurança','Sustentabilidade'])]
box=''
for t,ks in G:
    box+='      <div class="ficha"><h3>'+t+'</h3><dl>\n'+''.join('        '+take(k)+'\n' for k in ks)+'      </dl></div>\n'
DIF='    <div class="dif-grupos">\n'+box+'    </div>\n'
i=s.index('<section id="diferenciais">');j=s.index('    <div class="sec-cta">',i)
s=s[:j]+DIF+s[j:]
# localização: Parque das Bicicletas e clubes/praças passam a viver só no Estilo de vida
s=s.replace('          <li>Parque das Bicicletas · a poucos passos</li>\n','',1).replace('          <li>Clubes e praças da região</li>\n','',1)
s=s.replace('padrao.css?v=2','padrao.css?v=3').replace('padrao.js?v=2','padrao.js?v=3')
open(p,'w',encoding='utf-8').write(s)
print('ok')
