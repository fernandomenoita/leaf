"""Padrão MENOITA de tipografia: número nunca separado da unidade/palavra seguinte (339 a 400,50 m², 4 suítes, 210 metros).
Roda sobre index.html (só no texto visível, fora de <script>, <style> e atributos). Uso: python3 scripts/tipografia.py [arquivo]"""
import re,sys
f=sys.argv[1] if len(sys.argv)>1 else 'index.html'
s=open(f,encoding='utf-8').read()
NB=' '
RUAS=r'(?<![\w.])(Av\.|Avenida|Rua|R\.|Alameda|Al\.|Estrada|Rodovia|Praça|Travessa|Largo|Prof\.|Professor|Professora|Dr\.|Doutor|Dona|Pres\.|Presidente|Brig\.|Brigadeiro|Eng\.|Engenheiro|Gen\.|General|Cel\.|Coronel|Marechal|Senador|Deputado) (?=[A-ZÀ-Ú0-9])'
def fix(t):
    t=t.replace('&nbsp;',NB)
    # nome de rua nunca separado do tipo/título (Av. Professor, Rua Estado, Dr. Diogo)
    t=re.sub(RUAS,lambda m:m.group(1)+NB,t)
    if not re.search(r'\d',t): return t
    # desfaz junções antigas de faixa ("284,60 a 698,10") para a linha poder quebrar entre os dois números
    t=re.sub(r'(?<=\d)'+NB+r'(a|e|até|ou|x)'+NB+r'(?=\d)',lambda m:' '+m.group(1)+' ',t)
    t=re.sub(r'\b(de|a|até|R\$|nº|n°)'+NB+r'(?=\d)',lambda m:m.group(1)+' ',t)
    # número sempre junto da unidade/palavra seguinte (400,50 m² · 4 suítes · 210 metros), exceto conectivos de faixa
    t=re.sub(r'(\d[\d.,]*(?:º|ª|°)?)[ ](?!(?:a|e|até|ou|x)\b)(?=[^\s<])',lambda m:m.group(1)+NB,t)
    return t
out=[];pos=0
for m in re.finditer(r'<script\b.*?</script>|<style\b.*?</style>|<head\b.*?</head>|<[^>]+>',s,re.S|re.I):
    out.append(fix(s[pos:m.start()]));out.append(m.group(0));pos=m.end()
out.append(fix(s[pos:]))
n=''.join(out)
open(f,'w',encoding='utf-8').write(n)
print('tipografia ok',f,n.count(NB)-s.count(NB),'ajustes')
