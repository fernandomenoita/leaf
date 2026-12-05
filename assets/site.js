(function(){
var CONV='';/* rótulo de conversão desta página: criar no Google Ads antes de ativar campanha */
var WA='https://wa.me/5511917740899?text=';
function waLink(msg){return WA+encodeURIComponent(msg);}

/* links de WhatsApp a partir de data-msg */
document.querySelectorAll('[data-wa][data-msg]').forEach(function(a){
  a.href=waLink(a.getAttribute('data-msg'));a.target='_blank';a.rel='noopener';
});

/* conversão Google Ads + dataLayer em todo clique em wa.me (sem bloquear a abertura) */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="https://wa.me"]');
  if(!a)return;
  var label=a.getAttribute('data-wa')||'outro';
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({event:'whatsapp_click',event_category:'contato',event_label:label});
  if(typeof gtag==='function'&&CONV){
    gtag('event','conversion',{send_to:CONV});
  }
},true);

/* menu celular */
var mb=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);}});

/* ficha completa */
var vf=document.getElementById('ver-ficha'),fc=document.getElementById('ficha-completa');
/* ficha técnica resumida: abre e fecha na setinha (fechada no celular, aberta no computador) */
[].forEach.call(document.querySelectorAll('#projeto .ficha'),function(f,n){if(f.closest('#ficha-completa'))return;var h=f.querySelector('h3');if(!h)return;
var corpo=document.createElement('div');corpo.className='ficha-corpo';corpo.id='ficha-resumo'+(n||'');while(h.nextSibling)corpo.appendChild(h.nextSibling);f.appendChild(corpo);
var b=document.createElement('button');b.type='button';b.className='ficha-tog';b.setAttribute('aria-controls',corpo.id);b.innerHTML='<span>'+h.innerHTML+'</span><i class="chev" aria-hidden="true"></i>';h.innerHTML='';h.appendChild(b);
function set(o){f.classList.toggle('fechada',!o);b.setAttribute('aria-expanded',o?'true':'false');try{window.dispatchEvent(new Event('resize'));}catch(e){}}
set(window.innerWidth>900);b.addEventListener('click',function(){set(f.classList.contains('fechada'));});});
/* Ficha técnica: resumo ao lado da torre; "Ver ficha técnica completa" embaixo da torre; a completa abre em largura total abaixo */
var fcDentro=false;
(function(){if(!vf||!fc)return;var pg=document.querySelector('#projeto .proj-grid'),fig=pg&&pg.querySelector('.proj-fach'),larga=document.querySelector('#projeto .proj-fach-larga');var pai=vf.parentNode;
 [].forEach.call(document.querySelectorAll('#projeto .ficha [data-go="plantas"], #projeto .ficha-corpo>[data-go="plantas"]'),function(x){x.remove();});
 var linha=document.createElement('p');linha.className='ficha-mais';linha.appendChild(vf);
 if(fig){var col=document.createElement('div');col.className='proj-col2';pg.insertBefore(col,fig);col.appendChild(fig);col.appendChild(linha);pg.parentNode.insertBefore(fc,pg.nextSibling);fcDentro=true;}
 else if(larga){larga.parentNode.insertBefore(linha,larga.nextSibling);larga.parentNode.insertBefore(fc,linha.nextSibling);fcDentro=true;}
 else if(pai){pai.parentNode.insertBefore(linha,pai);pai.parentNode.insertBefore(fc,linha.nextSibling);fcDentro=true;}
 if(pai&&pai.tagName==='P'&&!pai.textContent.trim())pai.remove();})();
var fcCasa=fc&&fc.parentNode,fcAntes=fc&&fc.nextSibling;
function fcPos(){if(fcDentro||!vf||!fc)return;if(window.innerWidth<=900){var alvo=vf.closest('.proj-txt')?vf.parentNode:(vf.closest('.split,.proj-grid')||null);if(alvo&&alvo.nextSibling!==fc){alvo.parentNode.insertBefore(fc,alvo.nextSibling);}fc.style.marginTop='24px';}else if(fc.parentNode!==fcCasa){fcCasa.insertBefore(fc,fcAntes);fc.style.marginTop='44px';}}
fcPos();window.addEventListener('resize',function(){if(fc&&!fc.hidden)fcPos();});
vf.setAttribute('aria-expanded','false');vf.setAttribute('aria-controls','ficha-completa');
vf.addEventListener('click',function(){fcPos();fc.hidden=!fc.hidden;vf.setAttribute('aria-expanded',fc.hidden?'false':'true');vf.textContent=fc.hidden?'Ver ficha técnica completa':'Ocultar ficha técnica completa';
 try{window.dispatchEvent(new Event('resize'));}catch(e){}
 if(!fc.hidden&&!fcDentro){var r=fc.getBoundingClientRect();if(r.top>window.innerHeight*0.6||r.top<0){var hh=(document.querySelector('header.top')||{}).offsetHeight||0;window.scrollTo({top:window.scrollY+r.top-hh-24,behavior:'smooth'});}}
 else{var b=vf.getBoundingClientRect();if(b.top<0)vf.scrollIntoView({block:'center'});}});

/* lightbox com navegação (setas, teclado e arrastar para o lado) */
var lb=document.getElementById('lb'),lbImg=lb.querySelector('img'),lbCap=lb.querySelector('p'),LBL=[],LBI=0;
lb.insertAdjacentHTML('beforeend','<button class="lb-nav lb-prev" aria-label="Foto anterior">&#8249;</button><button class="lb-nav lb-next" aria-label="Próxima foto">&#8250;</button><span class="lb-n"></span>');
var lbN=lb.querySelector('.lb-n');
var lbF=document.createElement('div');lbF.className='lb-frame';var lbBg=document.createElement('img');lbBg.className='lb-bg';lbBg.alt='';lbBg.setAttribute('aria-hidden','true');lbImg.parentNode.insertBefore(lbF,lbImg);lbF.appendChild(lbBg);lbF.appendChild(lbImg);
lbImg.addEventListener('load',function(){var r=lbImg.naturalWidth/lbImg.naturalHeight,pl=/plantas\/|imp-|sol|mapa/.test(lbImg.src);var fa=(/img\/fachada[^\/]*\.webp/.test(lbImg.src)&&!/detalhe/.test(lbImg.src))||(LBL[LBI]&&LBL[LBI].classList&&LBL[LBI].classList.contains('ct'));lbF.className='lb-frame '+(pl?'fit-plan':'fit-contain');lbF.style.setProperty('aspect-ratio',String(r),'important');lbF.style.setProperty('width','min(94vw,calc(84vh*'+r+'))','important');lbBg.removeAttribute('src');});
function capOf(el){var c=el.getAttribute('data-cap');if(c)return 'Perspectiva ilustrada · '+c;var f=el.querySelector&&el.querySelector('figcaption');if(f)return f.textContent;var i=el.tagName==='IMG'?el:el.querySelector('img');return i?i.alt:'';}
var LBP='';
function lbList(sx){return [].slice.call(sx.querySelectorAll('[data-full]')).filter(function(x){return !x.closest('.fuse-t')&&!x.classList.contains('fuse-f')});}
function lbUrl(el){try{if(el.getAttribute&&el.getAttribute('data-pl')){LBP='/plantas';history.replaceState(null,'','/plantas-'+(LBI+1)+location.search);return;}var sx=el.closest('section[id]'),b=sx&&SEC[sx.id];if(!b||b==='/plantas')return;var n=lbList(sx).indexOf(el)+1;if(n>0){LBP=b;history.replaceState(null,'',b+'-'+n+location.search);}}catch(e){}}
function showLb(k){if(!LBL.length)return;LBI=(k+LBL.length)%LBL.length;var el=LBL[LBI];lbImg.src=el.getAttribute('data-full');var c=capOf(el);lbImg.alt=c;lbCap.textContent=c;lbN.textContent=LBL.length>1?(LBI+1)+' / '+LBL.length:'';lb.classList.toggle('multi',LBL.length>1);lbUrl(el);}
function openLbEl(el){var sx0=el.closest('section[id]'),b0=sx0&&SEC[sx0.id];if(b0&&b0!=='/plantas'){var l0=lbList(sx0);if(l0.indexOf(el)>-1){LBL=l0;showLb(l0.indexOf(el));lb.classList.add('open');document.body.style.overflow='hidden';return;}}var box=el.closest('.fuse')||el.closest('.lz-group')||el.closest('.gal-group')||el.closest('section');LBL=box?[].slice.call(box.querySelectorAll('[data-full]')).filter(function(x){return !x.closest('.fuse-t')&&!(x.classList.contains('fuse-f'))}):[el];var k=LBL.indexOf(el);if(k<0){LBL=[el];k=0;}showLb(k);lb.classList.add('open');document.body.style.overflow='hidden';}
function openLb(src,cap){LBL=[];lbImg.src=src;lbImg.alt=cap||'';lbCap.textContent=cap||'';lbN.textContent='';lb.classList.remove('multi');lb.classList.add('open');document.body.style.overflow='hidden';}
function closeLb(){lb.classList.remove('open');lbImg.src='';document.body.style.overflow='';if(LBP){try{history.replaceState(null,'',LBP+location.search);}catch(e){}LBP='';}}
lb.addEventListener('click',function(e){if(e.target.closest('.lb-prev')){showLb(LBI-1);return}if(e.target.closest('.lb-next')){showLb(LBI+1);return}if(!e.target.closest('.lb-frame'))closeLb();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(LBI-1);if(e.key==='ArrowRight')showLb(LBI+1);});
var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>45&&LBL.length>1){showLb(LBI+(d<0?1:-1));}},{passive:true});
document.addEventListener('click',function(e){
  var el=e.target.closest&&e.target.closest('[data-full]');
  if(!el||lb.contains(el)||el.closest('.fuse-f'))return;
  openLbEl(el);
});
window.MN_openLb=openLbEl;

/* plantas */
var P='assets/plantas/';
var SEM_PLANTA='A planta da cobertura duplex não consta no material divulgado. Peça a planta e a disponibilidade ao Menoita pelo WhatsApp.';
var COM=[];
function F(a,b){return b.concat(a);}
var TORRES=[
 {id:'apto',nome:'Apartamentos',pa:'4 apartamentos por andar',tipos:[
  {area:'165 m²',fin:'Finais 1 e 2',pf:'Finais 1 e 2',pav:'',vg:'2 vagas',pd:'',un:'30 unidades',ops:[
   {rot:'Decorado',suites:'3 suítes · 2 vagas',img:'165-decorado',f:["Hall privativo", "Varanda gourmet", "Suíte principal com 6,33 m de armários", "Ventilação natural em todos os banheiros das suítes", "Amplos caixilhos com persianas de enrolar nos dormitórios", "Pontos de água quente em todas as bancadas dos banheiros e na cozinha"]},
   {rot:'Padrão',suites:'4 dormitórios, sendo 2 suítes · 2 vagas',img:'165-padrao',f:["Hall privativo", "Varanda gourmet", "Suíte principal com 6,33 m de armários", "Ventilação natural em todos os banheiros das suítes", "Amplos caixilhos com persianas de enrolar nos dormitórios", "Pontos de água quente em todas as bancadas dos banheiros e na cozinha"]},
   {rot:'Opção',suites:'4 dormitórios, sendo 2 suítes · 2 vagas',img:'165-opcao',f:["Hall privativo", "Varanda gourmet", "Suíte principal com 6,33 m de armários", "Ventilação natural em todos os banheiros das suítes", "Amplos caixilhos com persianas de enrolar nos dormitórios", "Pontos de água quente em todas as bancadas dos banheiros e na cozinha"]}]},
  {area:'125 m²',fin:'Finais 3 e 4',pf:'Finais 3 e 4',pav:'',vg:'2 vagas',pd:'',un:'32 unidades',ops:[
   {rot:'Padrão',suites:'3 suítes · 2 vagas',img:'125-padrao',f:["Hall privativo", "Varanda gourmet", "Piso nivelado entre o living e o terraço", "Ventilação natural em todos os banheiros das suítes", "Amplos caixilhos com persianas de enrolar nos dormitórios", "Pontos de água quente em todas as bancadas dos banheiros e na cozinha"]},
   {rot:'Decorado',suites:'2 suítes · sala de TV · 2 vagas',img:'125-decorado',f:["Sala de TV", "Hall privativo", "Varanda gourmet", "Piso nivelado entre o living e o terraço", "Ventilação natural em todos os banheiros das suítes", "Amplos caixilhos com persianas de enrolar nos dormitórios", "Pontos de água quente em todas as bancadas dos banheiros e na cozinha"]}]}
 ]},
 {id:'cob',nome:'Coberturas duplex',pa:'2 coberturas duplex',tipos:[
  {area:'222 m²',fin:'Final 1',pf:'Cobertura duplex',pav:'',vg:'',pd:'',un:'1 unidade',dorm:'Planta sob consulta',ops:[]},
  {area:'217 m²',fin:'Final 2',pf:'Cobertura duplex',pav:'',vg:'',pd:'',un:'1 unidade',dorm:'Planta sob consulta',ops:[]}
 ]}
];
var NOME='Leaf Loefgren';
var st={t:0,k:0,o:0};
var tabsEl=document.getElementById('torre-tabs'),tiposEl=document.getElementById('tipo-chips'),opsEl=document.getElementById('opcao-chips');
function btn(cls,txt,on,attr){var b=document.createElement('button');b.type='button';b.className=cls;b.textContent=txt;b.setAttribute(attr,on?'true':'false');return b;}
function render(){
  var T=TORRES[st.t],K=T.tipos[st.k],O=K.ops[st.o];
  tabsEl.innerHTML='';TORRES.forEach(function(t,i){var b=btn('chip',t.nome,i===st.t,'aria-pressed');b.onclick=function(){st={t:i,k:0,o:0};render();};tabsEl.appendChild(b);});
  tiposEl.innerHTML='';T.tipos.forEach(function(k,i){var b=btn('chip',k.area+(k.tag?' · '+k.tag:''),i===st.k,'aria-pressed');b.onclick=function(){st.k=i;st.o=0;render();};tiposEl.appendChild(b);});
  opsEl.innerHTML='';if(K.ops.length>1){K.ops.forEach(function(o,i){var b=btn('chip',o.rot,i===st.o,'aria-pressed');b.onclick=function(){st.o=i;render();};opsEl.appendChild(b);});}
  document.getElementById('opcao-wrap').style.display=K.ops.length>1?'block':'none';
  document.getElementById('p-torre').textContent='Área privativa · '+T.nome+(O&&K.ops.length>1?' · '+O.rot:'');
  document.getElementById('p-titulo').textContent=K.area;
  var rows=[[K.fin.indexOf('Finais')===0?'Finais':'Final',K.fin.replace(/^Finais? /,'')],['Configuração',O?O.suites:(K.dorm||'Planta não divulgada')],['Pavimentos',K.pav],['Por andar',T.pa],['Vagas',K.vg],['Pé-direito',K.pd],['Unidades',K.un]];
  document.getElementById('p-dados').innerHTML=rows.filter(function(r){return r[1];}).map(function(r){return '<li><span>'+r[0]+'</span><span><strong>'+r[1]+'</strong></span></li>';}).join('');
  var fe=document.getElementById('p-feat');fe.parentNode.style.display=O&&O.f?'block':'none';fe.innerHTML=O&&O.f?'<ul>'+O.f.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>':'';
  var msg='Olá, Menoita! Tenho interesse no Leaf Loefgren, '+T.nome.toLowerCase()+': '+K.area+(K.tag?' ('+K.tag+')':'')+(O&&K.ops.length>1?' ('+O.rot+')':'')+'. Pode me enviar a planta, os valores e a disponibilidade?';
  var wa=document.getElementById('p-wa');wa.href=waLink(msg);wa.target='_blank';wa.rel='noopener';wa.innerHTML=wa.querySelector('svg').outerHTML+'Falar com o Menoita';
  var v=document.getElementById('p-visual');
  if(O&&O.img){var cap='Planta ilustrada · '+T.nome+' · '+K.area+((K.pf||K.fin)?' · '+(K.pf||K.fin):'')+(K.ops.length>1?' · '+O.rot:'');
    v.innerHTML='<figure class="planta-img" data-full="'+P+O.img+'.webp"><img src="'+P+O.img+'.webp" alt="'+cap+' – '+O.suites+'"><figcaption class="caption">'+cap+'</figcaption><span class="pl-zoom">Ampliar planta</span></figure>';}
  else{v.innerHTML='<div class="sob-consulta"><p><strong>'+K.area+' · '+K.fin+'</strong></p><p>'+SEM_PLANTA+'</p></div>';}
  if(window.MN_PL&&MN_PL.onrender)MN_PL.onrender();
}
window.MN_PL={T:TORRES,P:P,get:function(){return st;},set:function(t,k,o){st={t:t,k:k,o:o};render();}};
render();

/* MN_PLANTAS: "Ampliar planta" abre todas as plantas do empreendimento, navegando com as setas */
document.addEventListener('click',function(e){var fg=e.target.closest&&e.target.closest('#p-visual .planta-img');if(!fg)return;e.stopPropagation();e.preventDefault();
 var L=[],cur=0;TORRES.forEach(function(T,ti){T.tipos.forEach(function(K,ki){K.ops.forEach(function(O,oi){var f=document.createElement('figure');f.setAttribute('data-pl','1');f.setAttribute('data-full',P+O.img.replace(/\.(jpg|png|webp)$/,'')+'.webp');var c=document.createElement('figcaption');c.textContent='Planta ilustrada · '+T.nome+' · '+K.area+(K.tag?' · '+K.tag:'')+' · '+O.rot+' · '+O.suites;f.appendChild(c);if(ti===st.t&&ki===st.k&&oi===st.o)cur=L.length;L.push(f);});});});
 if(!L.length)return;LBL=L;showLb(cur);lb.classList.add('open');document.body.style.overflow='hidden';},true);

/* galeria e lazer: linhas niveladas, sem corte */
var R={"acesso": 2.049, "fachada": 0.7, "fachada-loefgren": 0.7, "frente": 0.8, "torre-noite": 0.7, "detalhe-fachada": 2.198, "lobby": 1.504, "fitness": 2.027, "fitness-outdoor": 2.116, "coworking": 1.801, "piscina": 2.098, "festas": 2.7, "churrasqueira": 2.628, "brinquedoteca": 2.0, "teens": 3.5, "sala-165-varanda": 3.5, "sala-165": 1.728, "cozinha-165": 2.667, "sala-125": 2.4, "varanda-125": 2.419};
function fig(x,ar){
  var f=x[0],nome=x[1],tp=x[2]||'Perspectiva ilustrada';
  var fl=ar?'1 1 0':R[f]+' 1 0',st=ar?' style="aspect-ratio:'+ar+';object-fit:cover"':'';
  return '<figure style="flex:'+fl+'" data-full="assets/img/'+f+'.webp"><img loading="lazy" src="assets/img/sm-'+f+'.webp" width="1000" height="'+Math.round(1000/(ar||R[f]))+'"'+st+' alt="'+tp+': '+nome+' – '+NOME+'"><figcaption><b>'+nome+'</b><span>'+tp+'</span></figcaption></figure>';
}
/* fotos lado a lado: mesma largura e mesmo formato, para as colunas ficarem alinhadas de uma linha para a outra */
function rowAr(r){if(r.length<2)return 0;var rs=r.map(function(x){return R[x[0]];});var mn=Math.min.apply(null,rs),mx=Math.max.apply(null,rs);if(mn>=2.2)return 2;if(mn>=1.3)return 16/9;if(mx<=1.1)return mn;return 4/3;}
function group(g){return '<div class="lz-group"'+(g.id?' id="'+g.id+'"':'')+'><h3>'+g.t+'</h3>'+(g.d?'<p>'+g.d+'</p>':'')+(g.pl?planta.apply(null,g.pl):'')+fuse(g.rows)+'</div>';}
/* foto com formato muito diferente do card: aparece inteira, com o card preenchido pela própria foto desfocada */
function ctOf(n){return false;}
/* foto em pé (fachada) nunca entra no card horizontal: fica em "O projeto"; foto larga é ampliada para ocupar o card */
function fuse(rows){rows=rows.map(function(r){return r.filter(function(x){return !(R[x[0]]<1.2);});}).filter(function(r){return r.length;});if(!rows.length)return '';var L=[].concat.apply([],rows);if(L.length<2){var ar=rowAr(rows[0]);return rows.map(function(r){return '<div class="prow">'+r.map(function(x){return fig(x,ar);}).join('')+'</div>';}).join('');}
 return '<div class="fuse"><div class="fuse-f">'+L.map(function(x,i){return '<img '+(i?'data-src':'loading="lazy" src')+'="assets/img/sm-'+x[0]+'.webp" data-full="assets/img/'+x[0]+'.webp" data-cap="'+x[1]+'" alt="Perspectiva ilustrada · '+x[1]+'"'+((i?'':'on')+(ctOf(x[0])?' ct':'')?' class="'+((i?'':'on')+(ctOf(x[0])?' ct':'')).trim()+'"':'')+(ctOf(x[0])?' style="background-image:url(assets/img/bg-'+x[0]+'.webp)"':'')+'>';}).join('')+'</div><p class="caption fuse-c">Perspectiva ilustrada · '+L[0][1]+'</p><div class="fuse-t">'+L.map(function(x,i){return '<button type="button" aria-label="Ver '+x[1]+'"'+(i?'':' class="on"')+'><img loading="lazy" src="assets/img/sm-'+x[0]+'.webp" alt=""></button>';}).join('')+'</div></div>';}
var GAL=[
 {t:'Apartamento de 165 m²',d:'Living integrado à varanda gourmet, com amplas áreas envidraçadas e cozinha integrada, com interiores de Todos Arquitetura.',rows:[[['sala-165','Living integrado · 165 m²'],['sala-165-varanda','Living e varanda · 165 m²'],['cozinha-165','Cozinha integrada · 165 m²']]]},
 {t:'Apartamento de 125 m²',d:'Generosa entrada de luz natural, materiais naturais e texturas acolhedoras, com piso nivelado entre o living e o terraço.',rows:[[['sala-125','Living integrado · 125 m²'],['varanda-125','Living e varanda gourmet · 125 m²']]]}
];
function planta(img,tit,leg,ini){return '<details class="lz-pl" open><summary>Ver planta do '+tit.replace(/ ·.*/,'').toLowerCase().replace('º pavimento','º pavimento')+' com a numeração</summary><div class="lz-planta'+(R[img]<1?' vert':'')+'"><figure class="planta-nivel" data-full="assets/img/'+img+'.webp"><img loading="lazy" src="assets/img/sm-'+img+'.webp" width="1000" height="'+Math.round(1000/R[img])+'" alt="'+tit+' ilustrado do '+NOME+' com a numeração das áreas de lazer"><figcaption class="caption">'+tit+' ilustrado · toque para ampliar</figcaption></figure><ol class="lz-leg" start="'+ini+'">'+leg.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol></div></details>';}
var LZ=[
 {id:'lz-terreo',t:'Térreo · Lobby, coworking e fitness',d:'Lobby com madeiras, pedras e vidros · Lounge e coworking com Grab \'n\' Go (minimercado) · Fitness indoor com equipamentos de alta performance e fitness outdoor · Pet place · Espaço delivery com lockers inteligentes',rows:[[['lobby','Lobby'],['coworking','Lounge e coworking']],[['fitness','Fitness indoor'],['fitness-outdoor','Fitness outdoor']]]},
 {id:'lz-7andar',t:'7º andar · Lazer elevado',d:'Piscina com raia de 25 m e deck molhado · Solário · Salão de festas gourmet · Churrasqueira com varanda · Brinquedoteca assinada por Erê Lab · Espaço teens e open lounge · Rooftop lounge',rows:[[['piscina','Piscina com raia de 25 m'],['festas','Salão de festas gourmet']],[['churrasqueira','Churrasqueira com varanda'],['brinquedoteca','Brinquedoteca por Erê Lab'],['teens','Espaço teens e open lounge']]]}
];
document.getElementById('gal').innerHTML=GAL.map(group).join('');
document.getElementById('lazer-g').innerHTML=LZ.map(group).join('');
document.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.getAttribute('data-go'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}});});

/* cookies */
var ck=document.getElementById('cookie');
try{if(!localStorage.getItem('mn_ck'))ck.classList.add('show');}catch(e){ck.classList.add('show');}
ck.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('data-ck');ck.classList.remove('show');try{localStorage.setItem('mn_ck',v);}catch(e){}if(typeof gtag==='function'){var st=v==='1'?'granted':'denied';gtag('consent','update',{ad_storage:st,ad_user_data:st,ad_personalization:st,analytics_storage:st});}});});
var rc=document.getElementById('rever-cookies');if(rc)rc.addEventListener('click',function(e){e.preventDefault();ck.classList.add('show');});

/* URLs por seção (/plantas, /lazer...) para sitelinks do Google Ads */
var SEC={projeto:'/projeto',plantas:'/plantas',diferenciais:'/diferenciais',galeria:'/galeria',lazer:'/lazer',localizacao:'/localizacao',faq:'/perguntas',credibilidade:'/quem-assina',empreendimentos:'/empreendimentos',visita:'/visita'};
var PATH={};Object.keys(SEC).forEach(function(k){PATH[SEC[k]]=k;});
function goTo(id,smooth){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:smooth?'smooth':'auto'});}
var start=location.pathname.replace(/\/$/,'');
if(PATH[start]){var tries=0,user=false;['wheel','touchstart','keydown','pointerdown'].forEach(function(ev){window.addEventListener(ev,function(){user=true;},{once:true,passive:true});});var fix=function(){if(user)return;goTo(PATH[start],false);if(++tries<12)setTimeout(fix,250);};setTimeout(fix,50);window.addEventListener('load',function(){if(!user)goTo(PATH[start],false);});}
var mp=location.pathname.match(/^(\/[a-z]+)-(\d+)\/?$/);
if(mp&&mp[1]==='/plantas'){var cc=[];TORRES.forEach(function(T,ti){T.tipos.forEach(function(K,ki){K.ops.forEach(function(O,oi){cc.push({t:ti,k:ki,o:oi});});});});var c0=cc[mp[2]-1];if(c0){st=c0;render();setTimeout(function(){goTo('plantas',false);var pi=document.querySelector('#p-visual .planta-img');if(pi)pi.click();},80);}}
if(mp&&PATH[mp[1]]&&mp[1]!=='/plantas'){var sx=document.getElementById(PATH[mp[1]]),ex=sx&&lbList(sx)[mp[2]-1];if(ex){setTimeout(function(){goTo(PATH[mp[1]],false);openLbEl(ex);},80);}}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a)return;
  var p=a.getAttribute('href');
  if(p==='/'){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});history.replaceState(null,'','/'+location.search);return;}
  if(PATH[p]){e.preventDefault();goTo(PATH[p],true);history.replaceState(null,'',p+location.search);}
});
if('IntersectionObserver' in window){
  var cur='';
  var io=new IntersectionObserver(function(en){if(lb.classList.contains('open'))return;en.forEach(function(x){if(x.isIntersecting){var p=SEC[x.target.id];if(p&&p!==cur){cur=p;history.replaceState(null,'',p+location.search);}}});},{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(SEC).forEach(function(k){var el=document.getElementById(k);if(el)io.observe(el);});
  var top=document.querySelector('.hero');if(top){new IntersectionObserver(function(en){if(en[0].isIntersecting&&cur){cur='';history.replaceState(null,'','/'+location.search);}},{rootMargin:'-45% 0px -50% 0px'}).observe(top);}
}
window.MN_TORRES=TORRES;window.MN_plan=function(t,k,o){st={t:t,k:k,o:o};render();};window.MN_wa=waLink;window.MN_NOME=NOME;
})();
