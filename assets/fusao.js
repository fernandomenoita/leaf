(function(){
var v=document.getElementById('hv');if(!v)return;
var m=window.matchMedia&&matchMedia('(max-width:700px)').matches;
v.poster=(m?v.getAttribute('data-poster-m'):v.getAttribute('data-poster-d'))||v.poster;
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
function go(){v.src=m?'assets/video/hero-mobile-1.mp4':'assets/video/hero-desktop-1.mp4';v.load();var p=v.play();if(p&&p.catch)p.catch(function(){});}
if(document.readyState==='complete')go();else window.addEventListener('load',go);
document.addEventListener('visibilitychange',function(){if(document.hidden)v.pause();else if(v.src)v.play().catch(function(){})});
})();

(function(){
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.fuse'),function(b){
 var f=b.querySelector('.fuse-f'),im=[].slice.call(f.querySelectorAll('img')),th=[].slice.call(b.querySelectorAll('.fuse-t button')),cap=b.querySelector('.fuse-c'),i=0,t=null,loaded=false,vis=false;
 function load(){if(loaded)return;loaded=true;im.forEach(function(x){var d=x.getAttribute('data-src');if(d){x.src=d;x.removeAttribute('data-src')}})}
 function show(n){if(n===i)return;var o=im[i];o.classList.add('off');o.classList.remove('on');setTimeout(function(){o.classList.remove('off')},1800);th[i]&&th[i].classList.remove('on');i=n;var x=im[i];x.classList.remove('off');void x.offsetWidth;x.classList.add('on');th[i]&&th[i].classList.add('on');cap.style.opacity=0;setTimeout(function(){cap.textContent='Perspectiva ilustrada · '+im[i].getAttribute('data-cap');cap.style.opacity=1},500)}
 function next(){var n=(i+1)%im.length;if(im[n].complete&&im[n].naturalWidth)show(n)}
 function run(){clearInterval(t);if(!red)t=setInterval(function(){if(vis&&!document.hidden)next()},5000)}
 th.forEach(function(x,n){x.addEventListener('click',function(){load();show(n);run()})});
 var sx=null,moved=false;
 f.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;moved=false},{passive:true});
 f.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>40){moved=true;setTimeout(function(){moved=false},400);load();show((i+(d<0?1:-1)+im.length)%im.length);run();}},{passive:true});
 f.addEventListener('click',function(){if(moved){moved=false;return}load();if(window.MN_openLb)window.MN_openLb(im[i]);});
 var pv=document.createElement('button'),nx=document.createElement('button');pv.className='fuse-nav fuse-prev';nx.className='fuse-nav fuse-next';pv.setAttribute('aria-label','Foto anterior');nx.setAttribute('aria-label','Próxima foto');pv.innerHTML='&#8249;';nx.innerHTML='&#8250;';f.appendChild(pv);f.appendChild(nx);
 pv.addEventListener('click',function(e){e.stopPropagation();load();show((i-1+im.length)%im.length);run()});nx.addEventListener('click',function(e){e.stopPropagation();load();show((i+1)%im.length);run()});
 if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis){load()}},{rootMargin:'300px'}).observe(f)}else{vis=true;load()}
 run();
});
})();

(function(){
var sec=document.getElementById('empreendimentos');if(!sec)return;
var red=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(){[].forEach.call(sec.querySelectorAll('[data-to]'),function(el){var to=+el.getAttribute('data-to');if(red){el.textContent=to;return}var t0=null,D=1600;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/D);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
if(!('IntersectionObserver' in window)){sec.classList.add('sp-on');count();return}
var go=function(){sec.classList.add('sp-on');count()};var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){if(window.MN_globo)window.MN_globo(go);else go();io.disconnect()}},{threshold:.25});io.observe(sec);
})();

(function(){if(window.matchMedia&&matchMedia('(max-width:700px)').matches){[].forEach.call(document.querySelectorAll('details.lz-pl'),function(d){d.open=false})}})();
/* Cabeçalho: transparente no topo da página, cápsula preta ao rolar */
(function(){var h=document.querySelector('header.top');if(!h)return;var t=0;function u(){var nav=document.getElementById('nav');var top=window.scrollY<40&&!(nav&&nav.classList.contains('open'));h.classList.toggle('no-topo',top)}u();window.addEventListener('scroll',function(){if(!t){t=requestAnimationFrame(function(){t=0;u()})}},{passive:true});document.addEventListener('click',function(e){if(e.target.closest('.menu-btn'))setTimeout(u,0)})})();
/* Cabeçalho inteligente: esconde ao descer, mostra ao subir */
(function(){var h=document.querySelector('header.top');if(!h)return;var y0=window.scrollY,t=0;function u(){var y=window.scrollY,nav=document.getElementById('nav'),aberto=(nav&&nav.classList.contains('open'))||document.documentElement.classList.contains('busca-on');if(aberto||y<120||y<y0-4){h.classList.remove('esconde');}else if(y>y0+4){h.classList.add('esconde');}y0=y;}window.addEventListener('scroll',function(){if(!t){t=requestAnimationFrame(function(){t=0;u();})}},{passive:true});h.addEventListener('focusin',function(){h.classList.remove('esconde');});})();
/* Altura real da barra fixa (para a primeira tela e o rodapé ficarem milimétricos) */
(function(){var m=document.querySelector('.mbar');if(!m)return;function u(){var h=getComputedStyle(m).display==='none'?0:Math.ceil(m.getBoundingClientRect().height*100)/100;document.documentElement.style.setProperty('--mb',h+'px');}u();window.addEventListener('resize',u);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(u);})();
/* "O projeto": fachada inteira com o mesmo topo e a mesma base da coluna de texto */
(function(){var g=document.querySelector('.proj-grid');if(!g)return;var t=g.querySelector('.proj-txt'),f=g.querySelector('.proj-fach'),im=f&&f.querySelector('img'),cap=f&&f.querySelector('.caption');if(!t||!im)return;var ims=[].slice.call(f.querySelectorAll('img'));
function fit(){if(window.innerWidth<=900){g.style.gridTemplateColumns='';f.classList.remove('fit-h');return;}var ar=0,ok=true;ims.forEach(function(x){if(!x.naturalWidth)ok=false;else ar+=x.naturalWidth/x.naturalHeight;});if(!ok||!ar)return;var gap=ims.length>1?12*(ims.length-1):0;var gw=g.clientWidth,ch=cap?cap.offsetHeight+parseFloat(getComputedStyle(cap).marginTop||0):0;var ml=g.querySelector('.proj-col2 .ficha-mais');if(ml)ch+=ml.offsetHeight+18;
g.style.alignItems='start';for(var i=0;i<5;i++){var h=t.offsetHeight-ch;var w=Math.max(260,Math.min(h*ar+gap,gw*(parseFloat(g.getAttribute('data-max'))||0.5)));g.style.gridTemplateColumns='minmax(0,1fr) '+Math.round(w)+'px';}g.style.alignItems='';
 var hh=t.offsetHeight-ch,need=hh*ar+gap>w+2&&(hh*ar+gap)/w<=1.12;f.classList.toggle('fit-h',need);f.style.setProperty('--fh',Math.round(hh)+'px');}
ims.forEach(function(x){if(x.complete)fit();else x.addEventListener('load',fit);});window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);})();

/* Mapa: no celular, pinos maiores desenhados no tamanho certo (sem escala CSS, que desalinha no Safari) */
(function(){var m=document.querySelector('.sp-map');if(!m||window.innerWidth>700)return;[].forEach.call(m.querySelectorAll('.pin'),function(a){var c=a.querySelectorAll('circle:not(.hit)'),t=a.querySelector('text');[].forEach.call(c,function(x){var r=parseFloat(x.getAttribute('r'));if(r)x.setAttribute('r',(r*1.6).toFixed(1));[].forEach.call(x.querySelectorAll('animate'),function(an){an.setAttribute('values',an.getAttribute('values').split(';').map(function(v){return (parseFloat(v)*1.6).toFixed(1);}).join(';'));});});if(t){var fs=parseFloat(t.getAttribute('font-size'))||11;t.setAttribute('font-size',(fs*1.6).toFixed(1));var cy=parseFloat((c[0]||{getAttribute:function(){return 0}}).getAttribute('cy'));t.setAttribute('y',(cy+fs*1.6*0.36).toFixed(1));}});})();
/* Linhas "ficha + torre": a torre fica com a altura exata da ficha ao lado; todas as linhas com a mesma largura de torre (se preciso, corta só o céu das laterais) */
(function(){var rows=[].slice.call(document.querySelectorAll('.tw-row'));if(!rows.length)return;
function parts(r){return{f:r.querySelector('.ficha'),im:r.querySelector('.tw-fach img'),cap:r.querySelector('.tw-fach .caption')};}
function fit(){var mob=window.innerWidth<=900,ok=true;rows.forEach(function(r){var p=parts(r);if(mob){r.style.gridTemplateColumns='';if(p.im)p.im.style.removeProperty('--th');r.style.alignItems='';}else if(!p.im||!p.im.naturalWidth)ok=false;});if(mob||!ok)return;
var w=0;for(var i=0;i<5;i++){var ws=rows.map(function(r){var p=parts(r);r.style.alignItems='start';p.im.style.setProperty('--th','10px');var ch=p.cap?p.cap.offsetHeight+10:0,h=p.f.offsetHeight-ch;return Math.max(220,Math.min(h*p.im.naturalWidth/p.im.naturalHeight,r.clientWidth*0.42));});
w=Math.min.apply(null,ws);rows.forEach(function(r){r.style.gridTemplateColumns='minmax(0,1fr) '+Math.round(w)+'px';});}
rows.forEach(function(r){var p=parts(r),ch=p.cap?p.cap.offsetHeight+10:0;p.im.style.setProperty('--th',Math.round(p.f.offsetHeight-ch)+'px');p.im.style.objectPosition='center bottom';r.style.alignItems='';});}
rows.forEach(function(r){var im=parts(r).im;if(im){im.loading='eager';im.addEventListener('load',fit);}});
window.addEventListener('resize',fit);document.addEventListener('DOMContentLoaded',fit);window.addEventListener('load',fit);fit();})();
/* Padrão MENOITA de tipografia: número nunca separado da unidade (m², suítes, vagas…), inclusive no conteúdo montado pelo script */
(function(){var NB='\u00a0';
var RUAS=/(^|[^\w.])(Av\.|Avenida|Rua|R\.|Alameda|Al\.|Estrada|Rodovia|Praça|Travessa|Largo|Prof\.|Professor|Professora|Dr\.|Doutor|Dona|Pres\.|Presidente|Brig\.|Brigadeiro|Eng\.|Engenheiro|Gen\.|General|Cel\.|Coronel|Marechal|Senador|Deputado) (?=[A-ZÀ-Ú0-9])/g;function fx(t){t=t.replace(RUAS,'$1$2'+NB);if(!/\d/.test(t))return t;return t.replace(new RegExp('(\\d)'+NB+'(a|e|até|ou|x)'+NB+'(?=\\d)','g'),'$1 $2 ').replace(new RegExp('(^|[\\s(])(de|a|até|nº)'+NB+'(?=\\d)','g'),'$1$2 ').replace(/(\d[\d.,]*[ºª°]?) (?!(?:a|e|até|ou|x)(?![\wÀ-ú]))(?=[^\s<])/g,'$1'+NB);}
function run(root){var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA'?2:1;}}),n,l=[];while(n=w.nextNode())l.push(n);l.forEach(function(n){var v=fx(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});}
function go(){run();if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){run();},60);}).observe(document.body,{childList:true,subtree:true});}}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();

/* Ficha técnica completa de cada torre: abre dentro do card; as torres abrem e fecham juntas */
(function(){function go(){var bs=[].slice.call(document.querySelectorAll('.tw-tog'));if(!bs.length)return;
bs.forEach(function(b){b.addEventListener('click',function(){var abrir=b.getAttribute('aria-expanded')!=='true';
bs.forEach(function(x){var full=x.parentNode.nextElementSibling;if(full)full.hidden=!abrir;x.setAttribute('aria-expanded',abrir?'true':'false');x.textContent=abrir?'Ocultar ficha técnica completa':'Ver ficha técnica completa';});
try{window.dispatchEvent(new Event('resize'));}catch(e){}});});}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go);})();
