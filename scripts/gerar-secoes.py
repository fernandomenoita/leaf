"""Gera uma página própria para cada seção (/plantas, /lazer...) a partir do index.html.
Cada página tem título, descrição e URL próprios e já abre na seção. Rodar depois de editar o index.html."""
import os,re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEC={
 'projeto':('O projeto','Leaf Loefgren, na Rua Loefgren, 2.270, Vila Clementino: torre única com 4 apartamentos por andar e 64 unidades de 125 e 165 m². Arquitetura Perkins&Will. Pronto para morar.'),
 'plantas':('Plantas de 125 e 165 m²','Plantas do Leaf Loefgren: apartamentos de 165 m² com 3 suítes ou 4 dormitórios e de 125 m² com 3 suítes ou 2 suítes e sala de TV, todos com hall privativo e 2 vagas.'),
 'diferenciais':('Diferenciais','Diferenciais do Leaf Loefgren: arquitetura Perkins&Will premiada, hall privativo, varanda gourmet, lazer elevado com raia de 25 m e aplicativo Apepê.'),
 'galeria':('Galeria de imagens','Perspectivas ilustradas dos apartamentos de 125 e 165 m² do Leaf Loefgren, na Rua Loefgren, 2.270, Vila Clementino.'),
 'lazer':('Lazer','Lazer do Leaf Loefgren: lobby, coworking e fitness indoor e outdoor no térreo e piscina com raia de 25 m, festas, churrasqueira e brinquedoteca no 7º andar.'),
 'localizacao':('Localização','Leaf Loefgren na Rua Loefgren, 2.270, entre a Vila Mariana e a Vila Clementino, a 350 m do metrô e com vista para o Parque do Ibirapuera.'),
 'perguntas':('Perguntas frequentes','Dúvidas sobre o Leaf Loefgren: metragens, suítes, vagas, lazer, coberturas duplex e entrega.'),
 'quem-assina':('Quem assina','Leaf Loefgren: realização SKR, em joint venture com a Cyrela, arquitetura Perkins&Will, interiores Todos Arquitetura e paisagismo Rodrigo Oliveira.'),
 'empreendimentos':('Empreendimentos Cyrela em São Paulo','Empreendimentos Cyrela atendidos pelo MENOITA em São Paulo: Brooklin, Moema, Vila Clementino, Vila Mariana, Chácara Klabin, Jardim Guedala, Jardins, Paraíso e Pinheiros.'),
 'visita':('Agende sua visita','Agende sua visita ao Leaf Loefgren, pronto para morar na Vila Clementino. Atendimento direto com o Menoita, corretor exclusivo Cyrela.'),
}
html=open(os.path.join(ROOT,'index.html'),encoding='utf-8').read()
for slug,(nome,desc) in SEC.items():
    s=html
    s=re.sub(r'<title>.*?</title>',f'<title>{nome} | Leaf Loefgren | MENOITA</title>',s,count=1,flags=re.S)
    s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{desc}">',s,count=1)
    s=s.replace('<meta property="og:url" content="https://leaf.fernandomenoita.com/">',f'<meta property="og:url" content="https://leaf.fernandomenoita.com/{slug}">')
    s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="/">',1)
    s=s.replace('<html lang="pt-BR">',f'<html lang="pt-BR" data-secao="{slug}">',1)
    d=os.path.join(ROOT,slug);os.makedirs(d,exist_ok=True)
    open(os.path.join(d,'index.html'),'w',encoding='utf-8').write(s)
print('ok',len(SEC))
