/* Busca MENOITA: procura nesta página (plantas, lazer, ficha, perguntas…) e nos outros empreendimentos atendidos pelo MENOITA */
(function(){
var EMP=[
 ['Cyrela Zen by Yoo','Vila Clementino','Rua Leopoldo de Bulhões, 40','https://zen.fernandomenoita.com'],
 ['Zen Apartments · Zen Studios','Vila Clementino','Rua Leopoldo de Bulhões, 80 · studios e 1 dorm.','https://zen-apartments.fernandomenoita.com'],
 ['Vista Cyrela Furnished by Armani/Casa','Jardim Guedala','Torres Venezia e Milano · Rua São Cassiano','https://vistacyrela.fernandomenoita.com'],
 ['The One Oscar Freire by Cyrela','Pinheiros','Rua Oscar Freire, 2150','https://theone.fernandomenoita.com'],
 ['Oscar Freire 1560 by Cyrela','Pinheiros','Rua Oscar Freire, 1560 · 174,10 a 431 m²','https://oscarfreire1560.fernandomenoita.com'],
 ['Epic Jardim Europa Design by Pininfarina','Pinheiros','Rua Joaquim Antunes, 377','https://epic.fernandomenoita.com'],
 ['Capri Lifestyle by Dolce&amp;Gabbana Casa','Pinheiros','Rua Joaquim Antunes, 378','https://capri.fernandomenoita.com'],
 ['Lis Moema','Moema','Av. Ibirapuera, 3068','https://lismoema.fernandomenoita.com'],
 ['Lis Moema Studios','Moema','Torre 3 · Avenida Cotovia · studios de 27,5 a 42 m²','https://lismoemastudios.fernandomenoita.com'],
 ['La Galerie','Moema','Rua Gaivota, 530','https://lagalerie.fernandomenoita.com'],
 ['Saffire by Elie Saab','Moema','Av. Indianópolis, 394','https://saffire.fernandomenoita.com'],
 ['The Palace · Oasis e Royal','Vila Mariana','Rua Dona Avelina, 294 · Rua Bartolomeu de Gusmão, 521','https://thepalace.fernandomenoita.com'],
 ['The Garden Klabin','Chácara Klabin','Rua Charles Astor, 33','https://thegardenklabin.fernandomenoita.com'],
 ['Brooklin Senses by Cyrela','Brooklin','Rua Michigan, 922 · apartamentos de 145 a 178 m²','https://brooklinsenses.fernandomenoita.com'],
 ['Giardino Apartments','Pinheiros','Rua Joaquim Antunes, 372 · studios de 23,60 a 37,45 m²','https://giardinoapartments.fernandomenoita.com'],
 ['Le Jardin Cyrela by Yoo','Pinheiros','Rua Cristiano Viana, 140 · apartamentos de 212 a 213,50 m²','https://lejardin.fernandomenoita.com'],
 ['Portrait Parque do Ibirapuera by Cyrela','Paraíso','Rua do Livramento, 18 · apartamentos de 232,50 a 355,50 m²','https://portrait.fernandomenoita.com'],
 ['Ayya Jardins','Jardins','Alameda Franca, 1.557 · apartamentos de 288 e 295 m² e cobertura de 484 m²','https://ayya.fernandomenoita.com'],
 ['Leaf Loefgren','Vila Clementino','Rua Loefgren, 2.270 · apartamentos de 125 e 165 m², pronto para morar','https://leaf.fernandomenoita.com'],
 ['Heritage Riviera','Porto Feliz','Estrada PFZ, 050 · interior de São Paulo','https://heritageriviera.fernandomenoita.com'],
 ['Escape Brooklin','Brooklin','Rua Flórida, 675','https://escapebrooklin.fernandomenoita.com'],
 ['Casa Ibirapuera Apartments','Vila Clementino','Torre 3 · studios e apartamentos de 27,5 a 89 m²','https://casaibirapuera-apartments.fernandomenoita.com'],
 ['Casa Ibirapuera Residences','Vila Clementino','Torres 1 e 2 · 254 a 454 m² · 4 suítes','https://casaibirapuera-residences.fernandomenoita.com'],
 ['Moema by Yoo','Moema','Alameda dos Jurupis · design Yoo Studio','https://moemabyyoo.fernandomenoita.com'],
 ['Green Garden','Vila Clementino','Av. Doutor Altino Arantes, 1223 · 111 a 190,50 m²','https://greengarden.fernandomenoita.com'],
 ['Casa Senses Residences','Brooklin','Rua Michigan, 316 · 251 a 436,70 m²','https://casasenses-residences.fernandomenoita.com'],
 ['Casa Senses Apartments','Brooklin','Rua Flórida, 291 · 31 a 32 m²','https://casasenses-apartments.fernandomenoita.com']
];
var NOME=window.MN_NOME||document.title.split('|')[0].trim();
EMP=EMP.filter(function(e){return e[3].indexOf('//'+location.hostname)<0;});
var SUG=['Plantas','3 dormitórios','Pé-direito duplo','Piscina','Rooftop','Vagas','Moema','Pinheiros'];
function norm(s){return (s||'').toString().normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();}
function txt(el){return el?el.textContent.replace(/\s+/g,' ').trim():'';}
function go(el,open){if(!el)return;if(open&&open.tagName==='DETAILS')open.open=true;var d=el.closest('details');if(d)d.open=true;setTimeout(function(){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('busca-alvo');setTimeout(function(){el.classList.remove('busca-alvo');},2200);},60);}
var IDX=null;
function build(){
 var R=[],sec=function(id){return document.getElementById(id);};
 function add(t,s,k,fn,grp){R.push({t:t,s:s||'',h:norm(t+' '+(s||'')+' '+(k||'')),fn:fn,g:grp||'Nesta página'});}
 // Seções
 [['projeto','O projeto'],['plantas','Plantas'],['diferenciais','Diferenciais'],['galeria','Arquitetura e fotos'],['lazer','Lazer'],['localizacao','Localização'],['credibilidade','Quem assina'],['faq','Perguntas frequentes'],['empreendimentos','Onde o MENOITA atende'],['visita','Agende sua visita']].forEach(function(a){var s=sec(a[0])||document.querySelector('.cta-final');if(!s)return;var h=s.querySelector('h2');add(a[1],h?txt(h):'',a[0]+' secao visita agendar whatsapp',function(){go(s);});});
 // Plantas (todas as metragens e versões)
 (window.MN_TORRES||[]).forEach(function(T,ti){T.tipos.forEach(function(K,ki){K.ops.forEach(function(O,oi){add(K.area+' · '+O.suites,T.nome+' · '+O.rot+(K.tag?' · '+K.tag:'')+' · '+K.vg,[K.fin,K.pav,K.pd,K.un,K.area.replace(',','.'),K.area.split(',')[0],'planta apartamento metragem m2 metros',(O.f||[]).join(' ').replace(/<[^>]+>/g,''),K.tag==='PD duplo'?'pe-direito duplo pe direito alto':''].join(' '),function(){if(window.MN_plan)window.MN_plan(ti,ki,oi);go(sec('plantas'));},'Plantas');});});});
 // Ficha técnica (resumida e completa)
 document.querySelectorAll('.ficha dt').forEach(function(dt){var dd=dt.nextElementSibling;add(txt(dt),txt(dd),'ficha tecnica',function(){var fc=dt.closest('#ficha-completa');if(fc&&fc.hidden){var b=document.getElementById('ver-ficha');if(b)b.click();else fc.hidden=false;}go(dt);},'Ficha técnica');});
 // Diferenciais
 document.querySelectorAll('#diferenciais .grid3>div').forEach(function(d){var h=d.querySelector('h3');add(txt(h),txt(d.querySelector('p')),'diferencial',function(){go(d);},'Diferenciais');});
 // Lazer: cada item e cada foto
 document.querySelectorAll('#lazer-g .lz-group').forEach(function(g){var h=g.querySelector('h3'),p=g.querySelector(':scope>p');(p?txt(p).split(' · '):[]).forEach(function(it){add(it.replace(/\s*\*$/,''),txt(h),'lazer area comum',function(){go(g);},'Lazer');});g.querySelectorAll('.lz-leg li').forEach(function(li){add(txt(li),txt(h)+' · planta numerada','lazer',function(){go(li);},'Lazer');});});
 document.querySelectorAll('.fuse-f img[data-cap]').forEach(function(im){var g=im.closest('.lz-group,section');add(im.getAttribute('data-cap'),'Foto · '+(g&&g.querySelector('h3,h2')?txt(g.querySelector('h3,h2')):''),'foto imagem perspectiva',function(){if(window.MN_openLb)window.MN_openLb(im);else go(im);},'Fotos');});
 // Localização (pontos do croqui)
 document.querySelectorAll('#localizacao li').forEach(function(li){add(txt(li),'Localização','perto proximo distancia',function(){go(li);},'Localização');});
 // Perguntas frequentes
 document.querySelectorAll('#faq details').forEach(function(d){var s=d.querySelector('summary');add(txt(s),txt(d.querySelector('p')).slice(0,110)+'…',txt(d.querySelector('p')),function(){d.open=true;go(d);},'Perguntas frequentes');});
 // Outros empreendimentos MENOITA
 EMP.forEach(function(e){add(e[0],e[1]+' · '+e[2],'empreendimento cyrela lancamento outro bairro '+e[3],function(){location.href=e[3];},'Outros empreendimentos MENOITA');});
 // Este empreendimento
 var eb=document.querySelector('.hero .eyebrow');add(NOME,(eb?txt(eb).replace(/^Cyrela apresenta · /,''):'')+' · você está aqui','empreendimento cyrela',function(){go(document.getElementById('topo'));},'Outros empreendimentos MENOITA');
 return R;
}
var ov,inp,list;
function ui(){
 ov=document.createElement('div');ov.className='busca';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Buscar');
 ov.innerHTML='<div class="busca-in"><div class="busca-top"><label class="busca-campo"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg><input type="search" placeholder="Buscar planta, lazer, bairro, empreendimento…" autocomplete="off" enterkeyhint="search" aria-label="Buscar"></label><button type="button" class="busca-x" aria-label="Fechar busca"><span></span><span></span></button></div><div class="busca-res" aria-live="polite"></div></div>';
 document.body.appendChild(ov);inp=ov.querySelector('input');list=ov.querySelector('.busca-res');
 ov.querySelector('.busca-x').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close();});
 inp.addEventListener('input',function(){draw(inp.value);});
 inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=list.querySelector('.busca-item');if(a)a.click();}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close();});
}
function draw(q){
 var n=norm(q);if(!IDX)IDX=build();
 if(!n){list.innerHTML='<p class="busca-rot">Sugestões</p><div class="busca-sug">'+SUG.map(function(s){return '<button type="button">'+s+'</button>';}).join('')+'</div>'+grp('Outros empreendimentos MENOITA',IDX.filter(function(r){return r.g==='Outros empreendimentos MENOITA';}));bind();return;}
 var tk=n.split(' ');var res=IDX.filter(function(r){return tk.every(function(t){return r.h.indexOf(t)>=0;});});var fr=res.filter(function(r){return r.h.indexOf(n)>=0;});if(fr.length)res=fr;
 res.forEach(function(r){var nt=norm(r.t);r.sc=(nt.indexOf(n)===0?3:nt.indexOf(n)>=0?2:0)+(r.g==='Plantas'?.5:0);});
 var order=['Plantas','Nesta página','Ficha técnica','Diferenciais','Lazer','Fotos','Localização','Perguntas frequentes','Outros empreendimentos MENOITA'];
 if(!res.length){list.innerHTML='<p class="busca-vazio">Nada encontrado para “'+q.replace(/</g,'&lt;')+'”. Pergunte direto ao Menoita:</p><a class="btn busca-wa" data-wa="busca" data-msg="Olá, Menoita! Estou no site do '+NOME+' e procurei por: '+q.replace(/"/g,'')+'">Falar com o Menoita</a>';var w=list.querySelector('.busca-wa');if(window.MN_wa)w.href=window.MN_wa(w.getAttribute('data-msg'));else w.href='https://wa.me/5511917740899?text='+encodeURIComponent(w.getAttribute('data-msg'));w.target='_blank';w.rel='noopener';return;}
 var best={};res.forEach(function(r){best[r.g]=Math.max(best[r.g]||0,r.sc);});order.sort(function(x,y){return (best[y]||0)-(best[x]||0);});list.innerHTML=order.map(function(g){var r=res.filter(function(x){return x.g===g;}).sort(function(a,b){return b.sc-a.sc;}).slice(0,g==='Fotos'?4:8);return r.length?grp(g,r):'';}).join('');bind(res);
 try{(window.dataLayer=window.dataLayer||[]).push({event:'busca_site',search_term:q.slice(0,60)});}catch(e){}
}
var CUR=[];
function grp(g,r){return '<p class="busca-rot">'+g+'</p><ul>'+r.map(function(x){CUR.push(x);return '<li><button type="button" class="busca-item" data-i="'+(CUR.length-1)+'"><b>'+x.t+'</b><span>'+x.s+'</span>'+(x.g==='Outros empreendimentos MENOITA'?'<i aria-hidden="true">↗</i>':'')+'</button></li>';}).join('')+'</ul>';}
function bind(){list.querySelectorAll('.busca-item').forEach(function(b){b.onclick=function(){var r=CUR[+b.getAttribute('data-i')];close();r.fn();};});list.querySelectorAll('.busca-sug button').forEach(function(b){b.onclick=function(){inp.value=b.textContent;draw(inp.value);inp.focus();};});}
var _draw=draw;draw=function(q){CUR=[];_draw(q);};
function open(){if(!ov)ui();IDX=null;ov.classList.add('open');document.documentElement.classList.add('busca-on');inp.value='';draw('');setTimeout(function(){inp.focus();},60);var nv=document.getElementById('nav');if(nv)nv.classList.remove('open');}
function close(){ov.classList.remove('open');document.documentElement.classList.remove('busca-on');}
document.addEventListener('click',function(e){if(e.target.closest('.busca-btn')){e.preventDefault();open();}});
document.addEventListener('keydown',function(e){if((e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName))||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){e.preventDefault();open();}});
})();
