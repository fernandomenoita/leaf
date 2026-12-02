/* TESTE enxuto (The Garden Klabin): voo curto, números contando e títulos em máscara. Só vale em /teste-animada-2. */
(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('av');
function clamp(v,a,b){return v<a?a:(v>b?b:v)}
/* 1) Voo ligado à rolagem */
var track=document.querySelector('.voo-track');
if(track&&!reduce){
  var L=[].slice.call(track.querySelectorAll('.voo-l')),T=[].slice.call(track.querySelectorAll('.voo-t')),D=[].slice.call(track.querySelectorAll('.voo-dots i')),n=L.length,tick=false;
  function upd(){
    tick=false;
    var r=track.getBoundingClientRect(),h=r.height-innerHeight;
    if(r.bottom<-200||r.top>innerHeight+200)return;
    var x=clamp(-r.top/h,0,1)*n,cur=Math.min(n-1,Math.floor(x));
    for(var i=0;i<n;i++){
      var fi=i===0?1:clamp((x-i)/.22,0,1),fo=i===n-1?1:clamp((i+1-x)/.22,0,1),op=Math.min(fi,fo);
      var t=clamp((x-i+.22)/1.44,0,1);
      L[i].style.opacity=i===0?1:fi; /* a foto nova entra por cima da anterior: sem escurecer na troca */
      L[i].style.transform='scale('+(1.02+.36*t).toFixed(4)+') translate3d('+((i%2?1:-1)*2.5*t).toFixed(3)+'%,'+(-3*t).toFixed(3)+'%,0)';
      T[i].style.opacity=op;
      T[i].style.transform='translate3d(0,'+((1-op)*28).toFixed(1)+'px,0)';
      D[i].className=i===cur?'on':'';
    }
  }
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
}
/* 2) Números da faixa de destaques contam até o valor (o texto final é o mesmo da página) */
var bs=[].slice.call(document.querySelectorAll('.hl-band .highlights b'));
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io.unobserve(e.target);
    var b=e.target,m=b.textContent.match(/\d+/);if(!m)return;
    var end=parseInt(m[0],10),pre=b.textContent.slice(0,m.index),pos=b.textContent.slice(m.index+m[0].length),t0=null;
    function f(ts){if(!t0)t0=ts;var p=clamp((ts-t0)/1300,0,1),v=Math.round(end*(1-Math.pow(1-p,3)));b.textContent=pre+v+pos;if(p<1)requestAnimationFrame(f)}
    b.textContent=pre+'0'+pos;requestAnimationFrame(f);
  })},{threshold:.6});
  bs.forEach(function(b){io.observe(b)});
}
/* 3) Torre sobe da base */
var rise=[].slice.call(document.querySelectorAll('.av-rise'));
if('IntersectionObserver' in window&&!reduce){
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target._av.classList.add('av-in');io2.unobserve(e.target)}})},{threshold:.2});
  rise.forEach(function(r){var o=r.parentElement;o._av=r;io2.observe(o)});
}else{rise.forEach(function(r){r.classList.add('av-in')})}

/* 4) Números grandes: entram em sequência e contam */
var ni=[].slice.call(document.querySelectorAll('.num-i'));
if('IntersectionObserver' in window&&!reduce){
  var io3=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;io3.unobserve(e.target);var it=e.target;it.classList.add('in');
    var b=it.querySelector('b'),n=b&&b.querySelector('[data-n]');if(!n)return;
    var end=parseFloat(n.getAttribute('data-n')),t0=null,sep=n.getAttribute('data-sep')||'';
    function fmt(v){var t=String(v);return sep?t.replace(/\B(?=(\d{3})+(?!\d))/g,sep):t}
    function f(ts){if(!t0)t0=ts;var p=clamp((ts-t0)/1700,0,1),v=Math.round(end*(1-Math.pow(1-p,4)));n.textContent=fmt(v);if(p<1)requestAnimationFrame(f)}
    n.textContent='0';requestAnimationFrame(f);
  })},{threshold:.5});
  ni.forEach(function(x){io3.observe(x)});
}else{ni.forEach(function(x){x.classList.add('in')})}
/* 5) Títulos de seção entram em máscara, linha a linha */
var hs=[].slice.call(document.querySelectorAll('#projeto h2,#plantas h2,#diferenciais h2,#galeria h2,#lazer h2,#localizacao h2,#credibilidade h2,.num .eyebrow'));
if('IntersectionObserver' in window&&!reduce){
  hs.forEach(function(h){if(h.classList.contains('eyebrow'))return;var w=document.createElement('span');while(h.firstChild)w.appendChild(h.firstChild);h.appendChild(w);h.classList.add('av-t')});
  var io4=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io4.unobserve(e.target)}})},{threshold:.3});
  hs.forEach(function(h){if(h.classList.contains('av-t'))io4.observe(h)});
}

/* 6) Até o fim da página: tudo entra ao rolar; barra de progresso no topo */
function fim(){
  var bar=document.createElement('div');bar.className='av-bar';document.body.appendChild(bar);
  var tk=false;function pb(){tk=false;var m=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?clamp(scrollY/m,0,1):0).toFixed(4)+')'}
  addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(pb)}},{passive:true});pb();
  if(reduce||!('IntersectionObserver' in window))return;
  var UP='#projeto .tw-col,#projeto .ficha,#projeto .sec-cta,#projeto .lead,#plantas .lead,#plantas .pl-group,#plantas .pl-detail,#plantas .disclaimer,#plantas .sec-cta,#diferenciais .grid3>*,#diferenciais .sec-cta,#galeria .lead,#galeria .gal-group>*,#galeria .sec-cta,#lazer .lead,#lazer .disclaimer,#lazer .sec-cta,#localizacao .lead,#localizacao .eixo-box,#localizacao .loc-cols>*,#localizacao .sec-cta,#credibilidade .cred-txt,#faq details,#faq .sec-cta,#empreendimentos .lead,#empreendimentos .sp-box,#empreendimentos .sec-cta,.cta-final .wrap>*';
  var IM='#galeria .fuse,#lazer .fuse,#galeria figure img,#lazer figure img,#localizacao figure img,#credibilidade .cred-grid img,#projeto .tw-full img';
  var ups=[].slice.call(document.querySelectorAll(UP)).filter(function(e){return !e.closest('.voo,.num,.av-rise')});
  var ims=[].slice.call(document.querySelectorAll(IM)).filter(function(e){return !e.closest('.voo,.num,.av-rise')});
  var seen=new Map();
  function dl(el,list){var par=el.parentElement,k=seen.get(par)||0;seen.set(par,k+1);el.style.setProperty('--d',Math.min(k,4)*.12+'s')}
  var io5=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io5.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -9% 0px'});
  ups.forEach(function(e){dl(e);e.classList.add('av-up');io5.observe(e)});
  /* fotos: o recorte entra por cima da foto (observa o recipiente, pois a foto recortada não "aparece" ao navegador) */
  var io6=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target._im.forEach(function(i){i.classList.add('in')});io6.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -9% 0px'});
  var gp=new Map(),ix=0;
  ims.forEach(function(i){var box=i.closest('.lz-group')||i.closest('figure')||i.parentElement;if(!gp.has(box))gp.set(box,[]);gp.get(box).push(i);i.classList.add('av-im');if((ix++)%2)i.classList.add('l')});
  gp.forEach(function(arr,box){box._im=arr;io6.observe(box)});
}
/* versão enxuta: sem entradas ao rolar nem barra de progresso */
})();
