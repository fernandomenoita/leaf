"""Proposta: landing page no padrão da ficha do portal (Leaf Loefgren, cyrela.fernandomenoita.com/imovel/leaf-loefgren).
Só reorganiza blocos e acrescenta atalhos, quadros de características e estilo de vida. Textos, links de WhatsApp,
conversão e endereços por seção ficam como estão. Idempotente. Uso: python3 scripts/padrao_portal.py"""
import re
p='/home/claude/leaf/scripts/index.src.html'
s=open(p,encoding='utf-8').read()
if 'class="pj"' in s:
    print('já aplicado');raise SystemExit
def cut(s,a,b):
    i=s.index(a);j=s.index(b,i)+len(b);return s[:i]+s[j:],s[i:j]
# 1) CSS e JS do padrão
s=s.replace('<link rel="stylesheet" href="assets/animada-enxuta.css?v=3">','<link rel="stylesheet" href="assets/animada-enxuta.css?v=3">\n<link rel="stylesheet" href="assets/padrao.css?v=1">\n<link rel="preload" href="assets/fonts/muller-light.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="assets/fonts/gotham-light.woff2" as="font" type="font/woff2" crossorigin>',1)
s=s.replace('<script src="assets/fusao.js?v=29" defer></script>','<script src="assets/fusao.js?v=29" defer></script>\n<script src="assets/padrao.js?v=1" defer></script>',1)
s=s.replace('<link rel="preload" href="assets/fonts/muller_bold.otf" as="font" type="font/otf" crossorigin>\n','')
# 2) atalhos que acompanham a rolagem
PJ='''<nav class="pj" aria-label="Atalhos do empreendimento"><div class="pj-in">
  <a href="#projeto" data-s="projeto">Descrição</a><a href="#galeria" data-s="galeria">Perspectivas</a><a href="#plantas" data-s="plantas">Plantas</a><a href="#diferenciais" data-s="diferenciais">Diferenciais</a><a href="#lazer" data-s="lazer">Lazer</a><a href="#ficha-tecnica" data-s="ficha-tecnica">Ficha técnica</a><a href="#localizacao" data-s="localizacao">Estilo de vida</a><a href="#credibilidade" data-s="credibilidade">Quem assina</a><a href="#faq" data-s="faq">Perguntas</a>
</div></nav>
'''
s=s.replace('<main id="topo">',PJ+'<main id="topo">',1)
# 3) ficha técnica em seção própria (texto igual, só muda de lugar)
s,ficha=cut(s,'    <div class="ficha">\n      <h3>Ficha técnica</h3>','      </dl>\n    </div>\n')
s,btn=cut(s,'    <p style="margin-top:28px"><button class="link" id="ver-ficha">','</button></p>\n')
s,comp=cut(s,'    <div id="ficha-completa" hidden','      </div>\n    </div>\n')
# quadros de características (preenchidos pelo padrao.js a partir das tipologias da página)
s=s.replace('\n  <div class="sec-cta"><a class="btn" data-wa="projeto"','\n    <div class="q-grid" id="caract" aria-label="Características"></div>\n  <div class="sec-cta"><a class="btn" data-wa="projeto"',1)
FT='<section id="ficha-tecnica">\n  <div class="wrap">\n    <span class="eyebrow">Ficha técnica</span>\n'+ficha+btn+comp+'  </div>\n</section>\n\n'
s=s.replace('<section id="localizacao">',FT+'<section id="localizacao">',1)
# 4) perspectivas (galeria) logo depois da descrição
s,gal=cut(s,'<section id="galeria">','</section>\n')
s=s.replace('<section id="plantas">',gal+'\n<section id="plantas">',1)
# 5) estilo de vida (mesmos lugares e fontes da ficha do portal; transporte primeiro)
L={'Transporte':[('Estação Hospital São Paulo','Linha 5-Lilás do metrô, com acesso pela Rua Pedro de Toledo.','https://trilhos.motiva.com.br/linha-5-lilas/estacoes/'),
 ('Estação Santa Cruz','Integração das linhas 1-Azul e 5-Lilás, junto ao Shopping Metrô Santa Cruz.','https://www.metro.sp.gov.br/pt_BR/sua-viagem/linhas-estacoes/linha-1-azul/estacao-santa-cruz/'),
 ('Estação Vila Mariana','Linha 1-Azul do metrô.','https://www.metro.sp.gov.br/pt_BR/sua-viagem/linhas-estacoes/linha-1-azul/'),
 ('Estação Ana Rosa','Linha 1-Azul do metrô, na Rua Domingos de Morais.','https://www.metro.sp.gov.br/pt_BR/sua-viagem/linhas-estacoes/linha-1-azul/estacao-ana-rosa/')],
'Parques':[('Parque Ibirapuera','Área verde e de cultura na Avenida Pedro Álvares Cabral.','https://www.urbiaparques.com.br/parques/ibirapuera'),
 ('Parque das Bicicletas','Espaço municipal de esporte e lazer na Alameda Iraé, em Moema.','https://prefeitura.sp.gov.br/web/esportes/w/parque-das-bicicletas-natureza-e-esporte-em-meio-%C3%A0-cidade'),
 ('Parque Casa Modernista','Parque na Rua Santa Cruz, com a casa projetada por Gregori Warchavchik.','https://prefeitura.sp.gov.br/web/meio_ambiente/w/parques/regiao_sul/23886'),
 ('Parque da Aclimação','Parque municipal no bairro vizinho, na Rua Muniz de Sousa.','https://www.portalvilamariana.com/artigos/a-vila-mariana-que-voce-precisa-conhecer-em-30-lugares.asp')],
'Culinária':[('Restaurante Finesse','Tradição desde 1954 na Rua Pedro de Toledo, na Vila Clementino.','https://restaurantefinesse.com.br/'),
 ('Jabuti Frutos do Mar','Boteco tradicional de frutos do mar desde os anos 1960, na Avenida Conselheiro Rodrigues Alves.','https://diariosgastronomicos.com.br/jabuti-frutos-do-mar-2/'),
 ('Il Sogno di Anarello','Cantina italiana fundada pelo restaurateur Giovanni Bruno, na rua que leva o nome da casa.','https://ilsognodianarello.com.br/'),
 ('Pizzaria Carlitos','Pizzaria inaugurada em 1983, uma das mais tradicionais do bairro.','https://pizzariacarlitos.com.br/home/'),
 ('Veloso Bar','Bar conhecido pela coxinha e pelas caipirinhas, na Rua Conceição Veloso.','https://velosobar.com.br/')],
'Cultura':[('Cinemateca Brasileira','Preservação e exibição do cinema brasileiro no Largo Senador Raul Cardoso.','https://www.gov.br/pt-br/servicos/assistir-filmes-nas-salas-da-cinemateca-brasileira'),
 ('Museu Lasar Segall','Museu dedicado à obra do artista, na Rua Berta.','https://artsandculture.google.com/story/cQXBT9yPda8iJw'),
 ('Sesc Vila Mariana','Programação de cultura, esporte e lazer na Rua Pelotas.','https://www.sescsp.org.br/unidades/vila-mariana/')]}
tabs=''.join(f'<button type="button" class="ev-tab" aria-pressed="{"true" if i==0 else "false"}" data-ev="{i}">{k}</button>' for i,k in enumerate(L))
pan=''
for i,(k,v) in enumerate(L.items()):
    cards=''.join(f'<a class="ev-card" href="{u}" target="_blank" rel="noopener"><b>{n}</b><span>{d}</span><i>Saiba mais ↗</i></a>' for n,d,u in v)
    pan+=f'<div class="ev-pan" data-ev="{i}"{"" if i==0 else " hidden"}>{cards}</div>'
EV=f'''    <div id="estilo-de-vida" class="ev">
      <h3 class="ev-h">Estilo de vida na região</h3>
      <div class="ev-tabs" role="group" aria-label="Categorias">{tabs}</div>
      {pan}
      <p class="disclaimer">Lugares e informações conforme as fontes indicadas em cada quadro.</p>
    </div>
'''
i=s.index('<section id="localizacao">');j=s.index('    <iframe class="map"',i)
s=s[:j]+EV+s[j:]
open(p,'w',encoding='utf-8').write(s)
print('ok')
