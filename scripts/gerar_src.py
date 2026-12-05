import re
# Fonte única do Leaf Loefgren: parte do index.src.html do Ayya (torre única, pronto para morar, SKR) e troca todo o conteúdo pelo material/dados.md.
# O mapa "Onde o MENOITA atua" vem da página The Palace (versão atual) e é ajustado depois pelo add26.py.
G='/home/claude/ayya/scripts/index.src.html'
O='/home/claude/leaf/scripts/index.src.html'
s=open(G,encoding='utf-8').read()
def sec(s,start,end_marker='</section>'):
    i=s.index(start);j=s.index(end_marker,i)+len(end_marker);return i,j
def rep(s,start,new,end_marker='</section>'):
    i,j=sec(s,start,end_marker);return s[:i]+new+s[j:]
NM='Leaf Loefgren'
FULL='Leaf Loefgren'
DOM='leaf.fernandomenoita.com'
WA='{{WA}}'
s=s.replace('ayya.fernandomenoita.com',DOM)
s=re.sub(r'<title>.*?</title>',f'<title>{FULL} | SKR e Cyrela | Apartamentos de 125 e 165 m² | Vila Clementino | MENOITA</title>',s,count=1,flags=re.S)
s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{FULL}, da SKR em parceria com a Cyrela, na Rua Loefgren, 2.270, entre a Vila Mariana e a Vila Clementino: torre única com 4 apartamentos por andar, 64 unidades de 125 e 165 m² e coberturas duplex de 217 e 222 m², 2 vagas. Arquitetura Perkins&amp;Will, interiores Todos Arquitetura e paisagismo Rodrigo Oliveira. Pronto para morar. Fale com o corretor MENOITA.">',s,count=1)
s=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{FULL} | Pronto para morar na Vila Clementino | SKR e Cyrela">',s,count=1)
s=re.sub(r'<meta property="og:description" content="[^"]*">','<meta property="og:description" content="Torre única na Rua Loefgren com apartamentos de 125 e 165 m², arquitetura Perkins&amp;Will, interiores Todos Arquitetura e paisagismo Rodrigo Oliveira. Pronto para morar. Atendimento exclusivo MENOITA.">',s,count=1)
s=re.sub(r'<script type="application/ld\+json">.*?</script>',f'<script type="application/ld+json">\n{{"@context":"https://schema.org","@type":"Residence","name":"{FULL}","address":{{"@type":"PostalAddress","streetAddress":"Rua Loefgren, 2.270 – Vila Clementino","addressLocality":"São Paulo","addressRegion":"SP","addressCountry":"BR"}},"description":"Torre única com 4 apartamentos por andar e 64 unidades: apartamentos de 125 e 165 m² e 2 coberturas duplex de 217 e 222 m². Lazer elevado no 7º andar com piscina de raia de 25 m. Pronto para morar. SKR em parceria com a Cyrela.","url":"https://{DOM}/"}}\n</script>',s,count=1,flags=re.S)
s=s.replace('assets/img/sm-vista.webp','assets/img/sm-acesso.webp')
# mapa atual (25 itens) vindo da página The Palace
P=open('/home/claude/palaceoasis/scripts/index.src.html',encoding='utf-8').read()
pi,pj=sec(P,'<section id="empreendimentos"')
i,j=sec(s,'<section id="empreendimentos"')
s=s[:i]+P[pi:pj]+s[j:]
_i=s.index('<section id="empreendimentos"');_j=s.index('</section>',_i)+10
s=s[:_i].replace('Ayya Jardins',NM)+s[_i:_j]+s[_j:].replace('Ayya Jardins',NM)
# ---------- hero
s=s.replace('<span class="eyebrow">Cyrela e SKR apresentam · Jardins, São Paulo</span>','<span class="eyebrow">SKR e Cyrela apresentam · Vila Clementino, São Paulo</span>')
i=s.index('<h1>');j=s.index('</p>',s.index('<p class="lead">',i))+4
s=s[:i]+f'<h1>{FULL}: apartamentos de 125&nbsp;e&nbsp;165&nbsp;m², prontos para morar</h1>\n    <p class="lead">Na Rua Loefgren, 2.270, entre a Vila Mariana e a Vila Clementino, torre única com 4 apartamentos por andar<span class="lead-dot">.</span><span class="lead-x">, com arquitetura de Perkins&amp;Will, interiores de Todos Arquitetura e paisagismo de Rodrigo Oliveira. Vencedor do <strong>Urban Design &amp; Architecture Design Awards 2022</strong>.</span></p>'+s[j:]
s=s.replace('Olá, Menoita! Tenho interesse no '+NM+', nos Jardins.','Olá, Menoita! Tenho interesse no '+NM+', na Vila Clementino.')
# ---------- destaques (tarja preta: Entrega sempre no último item)
i,j=sec(s,'<div class="highlights">','</div>\n  </div>\n</section>')
s=s[:i]+'''<div class="highlights">
      <div><b>125 e 165 m²</b><span><i>Até 3 suítes · 2 vagas</i><i>Coberturas duplex de 217 e 222 m²</i></span></div>
      <div><b>4 por andar</b><span><i>Torre única</i><i>64 apartamentos</i></span></div>
      <div><b>Vila Clementino</b><span><i>Rua Loefgren, 2.270</i><i>A 350 m do metrô</i></span></div>
      <div><b>Entrega</b><span><i>Prevista para março/2026</i><i>Pronto para morar</i></span></div>
    </div>
  </div>
</section>'''+s[j:]
# ---------- voo
s=rep(s,'<section class="voo"',f'''<section class="voo" id="voo" aria-label="Voo pelo {NM}">
  <div class="wrap">
    <div class="voo-track">
      <div class="voo-pin">
        <figure class="voo-l"><img src="assets/img/acesso.webp" width="2400" height="1171" alt="Perspectiva ilustrada do acesso do {FULL} pela Rua Loefgren"></figure>
        <figure class="voo-l"><img loading="lazy" src="assets/img/sala-165.webp" width="2400" height="1389" alt="Perspectiva ilustrada do living integrado do apartamento de 165 m² do {NM}"></figure>
        <figure class="voo-l"><img loading="lazy" src="assets/img/piscina.webp" width="2400" height="1144" alt="Perspectiva ilustrada da piscina com raia do {NM} no 7º andar"></figure>
        <figure class="voo-l"><img loading="lazy" src="assets/img/lobby.webp" width="2400" height="1596" alt="Perspectiva ilustrada do lobby do {NM}"></figure>
        <div class="voo-cap">
          <div class="voo-t"><span class="eyebrow">Rua Loefgren, 2.270 · Vila Clementino</span><h2>Torre única com 4&nbsp;apartamentos por andar</h2></div>
          <div class="voo-t"><span class="eyebrow">125 e 165&nbsp;m²</span><h2>Living integrado à varanda gourmet</h2></div>
          <div class="voo-t"><span class="eyebrow">7º andar · lazer elevado</span><h2>Piscina com raia de 25&nbsp;m e deck molhado</h2></div>
          <div class="voo-t"><span class="eyebrow">Interiores Todos Arquitetura</span><h2>Madeiras, pedras e vidros em uma natureza tropical</h2></div>
        </div>
        <p class="voo-note">Perspectivas ilustradas</p>
        <div class="voo-dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
      </div>
    </div>
  </div>
</section>''')
# ---------- números
s=rep(s,'<section class="num"','''<section class="num" id="numeros" aria-label="O empreendimento em números">
  <div class="wrap">
    <span class="eyebrow">O empreendimento em números</span>
    <div class="num-grid">
      <div class="num-i"><b><span data-n="64">64</span></b><span>apartamentos na torre</span></div>
      <div class="num-i"><b><span data-n="4">4</span></b><span>apartamentos por andar</span></div>
      <div class="num-i"><b><span data-n="165">165</span><em>m²</em></b><span>no maior apartamento-tipo</span></div>
      <div class="num-i"><b><span data-n="25">25</span><em>m</em></b><span>de raia na piscina</span></div>
      <div class="num-i"><b><span data-n="2">2</span></b><span>vagas por apartamento</span></div>
      <div class="num-i"><b><span data-n="7">7</span><em>º</em></b><span>andar com lazer elevado</span></div>
    </div>
  </div>
</section>''')
# ---------- projeto
s=rep(s,'<section id="projeto">',f'''<section id="projeto">
  <div class="wrap">
    <div class="proj-grid">
      <div class="proj-txt">
      <span class="eyebrow">O projeto</span>
      <h2>Um organismo vivo para morar na Vila Clementino</h2>
    <p class="lead">Torre única na <strong>Rua Loefgren, 2.270</strong>, entre a Vila Mariana e a Vila Clementino, com <strong>4 apartamentos por andar</strong> e <strong>64 unidades</strong>, cada uma com <strong>hall privativo</strong>. A arquitetura distribui os apartamentos ao redor das laterais do terreno, cada um com uma vista particular.</p>
    <p class="lead">Apartamentos de <strong>125 e 165 m²</strong>, com 2 vagas, e <strong>coberturas duplex de 217 e 222 m²</strong>. Arquitetura de <strong>Perkins&amp;Will</strong>, interiores de <strong>Todos Arquitetura</strong> e paisagismo de <strong>Rodrigo Oliveira</strong>.</p>
    <div class="ficha">
      <h3>Ficha técnica</h3>
      <dl>
        <dt>Endereço</dt><dd>Rua Loefgren, 2.270 – Vila Clementino</dd>
        <dt>Torre</dt><dd>Torre única · 16 pavimentos · terreno de 2.277,34 m²</dd>
        <dt>Unidades</dt><dd><strong>64</strong> apartamentos</dd>
        <dt>Por andar</dt><dd><strong>4 apartamentos</strong>, com hall privativo</dd>
        <dt>Metragens</dt><dd><strong>125 m²</strong> (finais 3 e 4) e <strong>165 m²</strong> (finais 1 e 2) · coberturas duplex de <strong>217 e 222 m²</strong></dd>
        <dt>Vagas</dt><dd>2 vagas demarcadas por apartamento</dd>
        <dt>Lazer</dt><dd>Térreo com lobby, coworking e fitness indoor e outdoor · lazer elevado no 7º andar com piscina de raia de 25 m</dd>
        <dt>Entrega</dt><dd><strong>Pronto para morar</strong></dd>
      </dl>
    </div>
    <p style="margin-top:28px"><button class="link" id="ver-ficha">Ver ficha técnica completa</button></p>

  <div class="sec-cta"><a class="btn" data-wa="projeto" data-msg="Olá, Menoita! Quero saber mais sobre o {FULL}: plantas, valores e disponibilidade.">{WA}Falar com o Menoita</a></div>
      </div>
      <figure class="proj-fach" data-full="assets/img/fachada.webp"><img loading="lazy" src="assets/img/sm-fachada.webp" width="910" height="1300" alt="Perspectiva ilustrada da fachada do {FULL}, torre inteira com jardins na fachada"><figcaption class="caption">Perspectiva ilustrada · Fachada · toque para ampliar</figcaption></figure>
    </div>

    <div class="prow">
      <figure style="flex:1 1 0" data-full="assets/img/acesso.webp"><img loading="lazy" src="assets/img/sm-acesso.webp" style="aspect-ratio:1.7;object-fit:cover" alt="Perspectiva ilustrada do acesso do {NM} pela Rua Loefgren"><figcaption class="caption">Perspectiva ilustrada · Acesso pela Rua Loefgren</figcaption></figure>
      <figure style="flex:1 1 0" data-full="assets/img/detalhe-fachada.webp"><img loading="lazy" src="assets/img/sm-detalhe-fachada.webp" style="aspect-ratio:1.7;object-fit:cover" alt="Perspectiva ilustrada do detalhe da fachada do {NM}"><figcaption class="caption">Perspectiva ilustrada · Detalhe da fachada</figcaption></figure>
    </div>
    <div class="prow">
      <figure style="flex:1 1 0" data-full="assets/img/fachada-loefgren.webp"><img loading="lazy" src="assets/img/sm-fachada-loefgren.webp" style="aspect-ratio:0.7;object-fit:cover" alt="Perspectiva ilustrada da fachada do {NM} vista da Rua Loefgren"><figcaption class="caption">Perspectiva ilustrada · Fachada pela Rua Loefgren</figcaption></figure>
      <figure style="flex:1 1 0" data-full="assets/img/frente.webp"><img loading="lazy" src="assets/img/sm-frente.webp" style="aspect-ratio:0.7;object-fit:cover" alt="Perspectiva ilustrada da fachada frontal do {NM}"><figcaption class="caption">Perspectiva ilustrada · Fachada frontal</figcaption></figure>
      <figure style="flex:1 1 0" data-full="assets/img/torre-noite.webp"><img loading="lazy" src="assets/img/sm-torre-noite.webp" style="aspect-ratio:0.7;object-fit:cover" alt="Perspectiva ilustrada da torre do {NM} ao entardecer"><figcaption class="caption">Perspectiva ilustrada · Torre ao entardecer</figcaption></figure>
    </div>

    <div id="ficha-completa" hidden style="margin-top:44px">
      <div class="ficha">
        <h3>Apartamentos</h3>
        <dl>
          <dt>165 m²</dt><dd>Finais 1 e 2 (165,98 e 165,71 m²) · 30 unidades · 3 suítes, ou 4 dormitórios com 2 suítes · 2 vagas · suíte principal com 6,33 m de armários</dd>
          <dt>125 m²</dt><dd>Finais 3 e 4 (124,76 e 125,24 m²) · 32 unidades · 3 suítes, ou 2 suítes com sala de TV · 2 vagas · piso nivelado entre o living e o terraço</dd>
          <dt>Coberturas duplex</dt><dd>222,25 m² (final 1) e 217,92 m² (final 2) · 1 unidade cada</dd>
          <dt>Apartamento</dt><dd>Hall privativo · varanda gourmet · possibilidade de integração da cozinha com o estar e de ampliação da sala · portas do terraço social com 2,40 m de altura · terraço técnico para condensadora</dd>
          <dt>Conforto</dt><dd>Ventilação natural em todos os banheiros das suítes · caixilharia com dimensões generosas · janelas com persianas de enrolar integradas e infraestrutura para automatização · água quente nas torneiras dos banheiros e da cozinha · tomadas USB nos dormitórios</dd>
          <dt>Instalações</dt><dd>Medidores individualizados de água e gás entregues instalados</dd>
        </dl>
        <h3 style="margin-top:36px">Empreendimento</h3>
        <dl>
          <dt>Terreno</dt><dd>2.277,34 m²</dd>
          <dt>Acessos</dt><dd>Pedestres pela Rua Francisco Aquarone, 77 · garagem pela Rua Loefgren, 2.270</dd>
          <dt>Elevadores</dt><dd>4 sociais e 1 de serviço · gerador que atende todos os elevadores</dd>
          <dt>Lazer no térreo</dt><dd>Lobby · lounge e coworking com Grab 'n' Go (minimercado) · fitness indoor com equipamentos de alta performance e fitness outdoor · pet place · espaço delivery com lockers inteligentes</dd>
          <dt>Lazer no 7º andar</dt><dd>Piscina com raia de 25 m e deck molhado · solário · salão de festas gourmet · churrasqueira com varanda · brinquedoteca assinada por Erê Lab · espaço teens e open lounge · rooftop lounge</dd>
          <dt>Serviços</dt><dd>Aplicativo exclusivo Apepê: lockers inteligentes, minimercado, reservas, avisos e contratação de serviços</dd>
          <dt>Segurança</dt><dd>Controle de acesso digital · clausura de pedestres e de veículos · circuito fechado de TV nos acessos · central de controle e segurança</dd>
          <dt>Sustentabilidade</dt><dd>Iluminação 100% LED · bacias dual flux · sensores de presença nos halls · água de reúso para limpeza e irrigação · coleta seletiva</dd>
          <dt>Garagem</dt><dd>2 vagas demarcadas por apartamento · 2 carregadores de carro elétrico de uso comum · bicicletário</dd>
          <dt>Arquitetura</dt><dd>Perkins&amp;Will</dd>
          <dt>Interiores</dt><dd>Todos Arquitetura · Maurício Arruda, Fabio Mota e Lais Delbianco</dd>
          <dt>Paisagismo</dt><dd>Rodrigo Oliveira</dd>
        </dl>
      </div>
    </div>
  </div>
</section>''')
# ---------- plantas
i=s.index('<span class="eyebrow">Plantas</span>');j=s.index('</p>',s.index('<p class="lead">',i))+4
s=s[:i]+'<span class="eyebrow">Plantas</span>\n    <h2>Plantas de 125 e 165 m², com até 3 suítes</h2>\n    <p class="lead">Escolha a área e a versão. O apartamento de <strong>165 m²</strong> tem 3 suítes ou 4 dormitórios com 2 suítes. O de <strong>125 m²</strong> tem 3 suítes ou 2 suítes com sala de TV. Todos com <strong>hall privativo</strong>, varanda gourmet e 2 vagas.</p>'+s[j:]
i=s.index('<p class="disclaimer">Plantas ilustradas');j=s.index('</p>',i)+4
s=s[:i]+'<p class="disclaimer">Plantas ilustradas com sugestão de decoração, sem escala. Móveis, objetos, equipamentos, louças, metais e revestimentos não fazem parte do contrato; os acabamentos entregues constam do memorial descritivo. As medidas são internas e de face a face das paredes.</p>'+s[j:]
i=s.index('<div class="sol-wrap">');j=s.index('</div>\n  </div>\n</section>',i)
s=s[:i]+'''<div class="sol-wrap">
      <a class="esq-base esq-ground" href="#lz-terreo" data-go="lz-terreo"><b>Térreo</b><span>Lobby, lounge e coworking, fitness indoor e outdoor e pet place</span></a>
      <a class="esq-base" href="#lz-7andar" data-go="lz-7andar"><b>7º andar · lazer elevado</b><span>Piscina com raia de 25 m, festas, churrasqueira, brinquedoteca e espaço teens</span></a>
    '''+s[j:]
# ---------- diferenciais
s=rep(s,'<section id="diferenciais">',f'''<section id="diferenciais">
  <div class="wrap">
    <span class="eyebrow">Diferenciais</span>
    <h2>Arquitetura premiada, hall privativo e lazer elevado</h2>
    <div class="grid3">
      <div><h3>Pronto para morar</h3><p>Torre única com <strong>4 apartamentos por andar</strong> e <strong>hall privativo</strong> em cada unidade, na Rua Loefgren.</p></div>
      <div><h3>Arquitetura premiada</h3><p>Projeto <strong>Perkins&amp;Will</strong>, vencedor do <strong>Urban Design &amp; Architecture Design Awards 2022</strong>.</p></div>
      <div><h3>Varanda gourmet</h3><p>Cozinha integrada à churrasqueira e <strong>living com amplas áreas envidraçadas</strong>, com possibilidade de integração da cozinha com o estar.</p></div>
      <div><h3>Lazer no 7º andar</h3><p>Piscina com <strong>raia de 25 m</strong> e deck molhado, solário, salão de festas gourmet, churrasqueira e brinquedoteca assinada por <strong>Erê Lab</strong>.</p></div>
      <div><h3>Serviços Apepê</h3><p>Aplicativo exclusivo com <strong>lockers inteligentes</strong>, minimercado Grab 'n' Go, reservas e contratação de serviços.</p></div>
      <div><h3>Conforto</h3><p>Persianas de enrolar integradas com <strong>infraestrutura para automatização</strong>, banheiros das suítes ventilados e 2 carregadores de carro elétrico de uso comum.</p></div>
    </div>
    <div class="sec-cta"><a class="btn" data-wa="diferenciais" data-msg="Olá, Menoita! Quero saber mais sobre os diferenciais do {FULL}.">{WA}Falar com o Menoita</a></div>
  </div>
</section>''')
# ---------- galeria
s=rep(s,'<section id="galeria">',f'''<section id="galeria">
  <div class="wrap">
    <span class="eyebrow">O apartamento</span>
    <h2>Living integrado, com generosa entrada de luz natural</h2>
    <p class="lead">Medidas generosas nas áreas sociais, <strong>cozinha integrada à churrasqueira</strong> e amplas áreas envidraçadas ao redor da sala, com interiores de Todos Arquitetura.</p>
    <div class="gal-group" id="gal"></div>
    <div class="sec-cta"><a class="btn" data-wa="galeria" data-msg="Olá, Menoita! Vi as imagens do {FULL} e quero mais informações.">{WA}Falar com o Menoita</a></div>
  </div>
</section>''')
# ---------- lazer
s=rep(s,'<section id="lazer">',f'''<section id="lazer">
  <div class="wrap">
    <span class="eyebrow">Lazer</span>
    <h2>Lazer no térreo e no 7º andar</h2>
    <p class="lead">No térreo, <strong>lobby</strong>, <strong>lounge e coworking</strong>, <strong>fitness indoor e outdoor</strong> e pet place. No 7º andar, lazer elevado com <strong>piscina de raia de 25 m</strong>, salão de festas gourmet, churrasqueira, brinquedoteca e espaço teens.</p>
    <div id="lazer-g"></div>
    <p class="disclaimer">Áreas comuns entregues conforme o memorial descritivo. Vegetação representada com porte adulto. Perspectivas ilustradas.</p>
    <div class="sec-cta"><a class="btn" data-wa="lazer" data-msg="Olá, Menoita! Quero saber mais sobre o lazer do {FULL}.">{WA}Falar com o Menoita</a></div>
  </div>
</section>''')
# ---------- localização
s=rep(s,'<section id="localizacao">',f'''<section id="localizacao">
  <div class="wrap">
    <span class="eyebrow">Localização</span>
    <h2 class="h-case">Na Rua Loefgren, na Vila Clementino</h2>
    <p class="lead">Entre o melhor da <strong>Vila Clementino</strong> e da <strong>Vila Clementino</strong>, a apenas <strong>350 m do metrô</strong>, em um bolsão verde entre ruas residenciais. Do empreendimento se vê o <strong>Parque do Ibirapuera</strong>.</p>
    <div class="loc-cols">
      <div>
        <h3 class="eyebrow">Na vizinhança</h3>
        <ul>
          <li>Metrô · 350 m</li>
          <li>Parque das Bicicletas · a poucos passos</li>
          <li>Clubes e praças da região</li>
        </ul>
      </div>
      <div>
        <h3 class="eyebrow">Vista</h3>
        <ul>
          <li>Parque do Ibirapuera, visto do empreendimento</li>
        </ul>
      </div>
      <div>
        <h3 class="eyebrow">Acessos</h3>
        <ul>
          <li>Pedestres · Rua Francisco Aquarone, 77</li>
          <li>Garagem · Rua Loefgren, 2.270</li>
        </ul>
      </div>
    </div>
    <p><strong>{FULL}:</strong> Rua Loefgren, 2.270 – Vila Clementino, São Paulo. Para conhecer o apartamento, <strong>agende a visita com o Menoita</strong> pelo WhatsApp.</p>
    <p class="disclaimer">Distâncias aproximadas conforme o book do empreendimento.</p>
    <iframe class="map" loading="lazy" title="Localização do {FULL}: Rua Loefgren, 2.270, Vila Clementino" src="https://www.google.com/maps?q=Rua+Loefgren,+2270,+S%C3%A3o+Paulo&z=16&output=embed" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <div class="sec-cta"><a class="btn" data-wa="localizacao" data-msg="Olá, Menoita! Quero agendar uma visita para conhecer o {FULL}.">{WA}Falar com o Menoita</a></div>
  </div>
</section>''')
# ---------- credibilidade
s=rep(s,'<section id="credibilidade"',f'''<section id="credibilidade" class="cred-sec">
  <div class="wrap">
    <span class="eyebrow">Quem assina</span>
    <h2>SKR e Cyrela, com assinaturas premiadas</h2>
    <div class="cred-grid">
       <div class="cred-txt">
        <p class="lead">O {FULL} é uma realização <strong>SKR</strong>, em joint venture com a <strong>Cyrela</strong> desde 2007, com arquitetura de <strong>Perkins&amp;Will</strong>, interiores de <strong>Todos Arquitetura</strong> e paisagismo de <strong>Rodrigo Oliveira</strong>.</p>
        <p>A <strong>Perkins&amp;Will</strong>, fundada em 1935, tem 27 estúdios pelo mundo. A <strong>Todos Arquitetura</strong>, de Maurício Arruda, Fabio Mota e Lais Delbianco, resgata madeiras, pedras e muxarabis em versão contemporânea. <strong>Rodrigo Oliveira</strong> é referência em paisagismo biofílico, e a brinquedoteca é assinada por <strong>Erê Lab</strong>.</p>
      </div>
      <dl class="cred-num">
        <div><dt>1935</dt><dd>fundação da Perkins&amp;Will</dd></div>
        <div><dt>1985</dt><dd>início da SKR</dd></div>
        <div><dt>2007</dt><dd>joint venture SKR e Cyrela</dd></div>
        <div><dt>2022</dt><dd>Urban Design &amp; Architecture Design Awards</dd></div>
      </dl>
    </div>
    <p class="disclaimer">Informações institucionais conforme o material oficial do empreendimento.</p>
    <div class="sec-cta"><a class="btn light" data-wa="credibilidade" data-msg="Olá, Menoita! Quero saber mais sobre o {FULL}, da SKR e da Cyrela.">{WA}Falar com o Menoita</a></div>
  </div>
</section>''')
# ---------- FAQ
i=s.index('<div style="margin-top:30px">');j=s.index('<p class="legal"',i)
faq='''<div style="margin-top:30px">
      <details><summary>Quais as metragens?</summary><p>São apartamentos de 165 m², nos finais 1 e 2, e de 125 m², nos finais 3 e 4, além de 2 coberturas duplex, de 217 e 222 m².</p></details>
      <details><summary>Quantas suítes?</summary><p>O apartamento de 165 m² tem 3 suítes, ou 4 dormitórios com 2 suítes. O de 125 m² tem 3 suítes, ou 2 suítes com sala de TV.</p></details>
      <details><summary>Quantas vagas?</summary><p>2 vagas demarcadas por apartamento. A garagem tem 2 carregadores de carro elétrico de uso comum e bicicletário.</p></details>
      <details><summary>Quantos apartamentos por andar?</summary><p>4 apartamentos por andar, em torre única com 64 unidades, cada uma com hall privativo.</p></details>
      <details><summary>O prédio está pronto?</summary><p>Sim, o Leaf Loefgren está pronto para morar. Para conhecer, agende a visita com o Menoita pelo WhatsApp.</p></details>
      <details><summary>O que tem de lazer?</summary><p>No térreo, lobby, lounge e coworking com minimercado, fitness indoor e outdoor e pet place. No 7º andar, piscina com raia de 25 m e deck molhado, solário, salão de festas gourmet, churrasqueira com varanda, brinquedoteca assinada por Erê Lab, espaço teens, open lounge e rooftop lounge.</p></details>
      <details><summary>E as coberturas duplex?</summary><p>São 2 coberturas duplex, de 222 m² (final 1) e 217 m² (final 2). Peça a planta e a disponibilidade ao Menoita pelo WhatsApp.</p></details>
      <details><summary>O que é o aplicativo Apepê?</summary><p>É o aplicativo exclusivo do condomínio, com lockers inteligentes para entregas, minimercado Grab 'n' Go, reservas de áreas comuns, avisos e contratação de serviços.</p></details>
      <details><summary>Quem assina o projeto?</summary><p>Realização SKR, em joint venture com a Cyrela, com arquitetura de Perkins&amp;Will, interiores de Todos Arquitetura e paisagismo de Rodrigo Oliveira. O projeto venceu o Urban Design &amp; Architecture Design Awards 2022.</p></details>
      <details><summary>Onde fica?</summary><p>Na Rua Loefgren, 2.270, entre a Vila Mariana e a Vila Clementino, a 350 m do metrô. O acesso de pedestres é pela Rua Francisco Aquarone, 77, e o da garagem, pela Rua Loefgren.</p></details>
      <details><summary>Como agendar uma visita?</summary><p>Fale com o Menoita pelo WhatsApp para receber plantas, valores, condições e agendar o seu atendimento.</p></details>
    </div>
    '''
s=s[:i]+faq+s[j:]
i=s.index('<p class="legal"');j=s.index('</p>',i)+4
s=s[:i]+'<p class="legal" style="margin-top:40px">'+FULL+'. Realização e construção SKR. Incorporadora responsável: SK Loefgreen Empreendimentos Imobiliários Ltda. Projeto arquitetônico: Perkins&amp;Will. Projeto de interiores: Todos Arquitetura. Projeto paisagístico: Rodrigo Oliveira. O empreendimento está localizado na Rua Loefgren, 2.270 – Vila Clementino – São Paulo – SP. As perspectivas e plantas são meramente ilustrativas e possuem sugestão de decoração. Móveis, objetos, equipamentos, louças, metais e revestimentos são sugestões e não fazem parte do contrato; os acabamentos entregues constam do memorial descritivo. Vegetação representada com porte adulto. Página mantida por MENOITA – Menoita Negócios Imobiliários Ltda. (CRECI/SP 53961-J). Corretor responsável: Fernando Menoita (CRECI/SP 299784-F). <a href="privacidade.html">Política de privacidade</a></p>'+s[j:]
# ---------- CTA, rodapé (logo do projeto)
s=s.replace('<p class="cta-neg">Negocie direto com a Cyrela</p>','<p class="cta-neg">Negocie direto com a Cyrela</p>')
s=s.replace('<img class="lg-cyrela" src="assets/logos/cyrela-2.png" alt="Cyrela" loading="lazy">','<img class="lg-cyrela" src="assets/logos/cyrela-2.png" alt="Cyrela" loading="lazy">\n      <img class="lg-skr" src="assets/logos/skr.png" alt="SKR" loading="lazy">\n      <img class="lg-escape" src="assets/logos/leaf.png" alt="'+FULL+'" loading="lazy">',1)
assert 'leaf.png' in s
_i=s.index('<section id="empreendimentos"');_j=s.index('</section>',_i)+10
s=s[:_i].replace('Ayya Jardins',NM).replace('Ayya',NM)+s[_i:_j]+s[_j:].replace('Ayya Jardins',NM).replace('Ayya',NM)
open(O,'w',encoding='utf-8').write(s)
print(len(s))
t=s[:_i]+s[_j:]
for w in ['Ayya','Jardins','Franca','Morettin','Paoliello','Architects','Core and Shell','288','295','484','Consolação','studio','Studio']:
    c=t.count(w)
    if c: print('SOBRA',w,c)
