/* Movimento (exemplo): marca os blocos e revela cada um quando entra na tela. */
(function(){
  if(!('IntersectionObserver' in window))return;
  var d=document.documentElement;d.classList.add('mv');
  function tag(sel,cls,stagger){document.querySelectorAll(sel).forEach(function(el){
    if(el.closest('.hero')||el.classList.contains('mv-up'))return;
    el.classList.add(cls);
    if(stagger){var sib=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=Math.min(sib,5)*0.1+'s';}
  });}
  tag('main section .eyebrow','mv-up');tag('main section h2','mv-up');tag('main section > .wrap > .lead','mv-up');
  tag('.highlights > div','mv-up',true);
  tag('.pal-duo > *','mv-up',true);
  tag('.prow > figure, .pgrid > figure, .persp-pair > figure, .towers > figure, .implant > figure','mv-up',true);
  tag('.lz-group h3, .lz-group > p','mv-up');
  tag('.map-duo > figure','mv-up',true);
  tag('.faq details, main details','mv-up',true);
  tag('.sec-cta','mv-up');
  tag('.cta-final h2, .cta-final .btn','mv-up');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('mv-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  function watch(){document.querySelectorAll('.mv-up,.mv-left,.mv-right,.mv-fade').forEach(function(el){if(!el.classList.contains('mv-in'))io.observe(el);});}
  watch();
  /* fotos em movimento só enquanto aparecem na tela (economiza bateria) */
  var io2=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('mv-play',e.isIntersecting);});});
  var MSEL='.prow > figure, .pgrid:not(.fach):not(.wide) > figure, .persp-pair > figure, .tw-col > figure, .twr-fach, .proj-fach-larga';
  function play(){document.querySelectorAll(MSEL).forEach(function(f){
    if(f.dataset.mvp)return;var im=f.querySelector('img');if(!im)return;f.dataset.mvp=1;
    var r=parseFloat((f.style.flex||'').split(' ')[0]);
    if(!r){var b=im.getBoundingClientRect();r=b.height?b.width/b.height:0;}
    var torre=r&&r<1.05;
    if(!im.parentNode.classList.contains('mv-clip')){
      var cs=getComputedStyle(im);im.style.aspectRatio=cs.aspectRatio;im.style.objectFit=cs.objectFit;im.style.objectPosition=cs.objectPosition;
      var w=document.createElement('div');w.className='mv-clip';im.parentNode.insertBefore(w,im);w.appendChild(im);}
    var fach=!!(f.closest('#projeto')||/fach/.test(f.className)||f.closest('.tw-col'));f.classList.add('mv-kb');if(fach||torre)f.classList.add('mv-kbt');io2.observe(f);});
    /* fachada inteira (torre única): sem zoom, para nunca cortar a torre; só luz suave */
    document.querySelectorAll('.proj-fach img').forEach(function(im){if(im.dataset.mvp)return;im.dataset.mvp=1;im.classList.add('mv-zoomf');var fg=im.closest('figure');if(fg)io2.observe(fg);});}
  play();
  /* conteúdo montado depois (plantas, galeria, lazer) */
  new MutationObserver(function(){tag('.prow > figure, .pgrid > figure','mv-up',true);tag('.lz-group h3, .lz-group > p','mv-up');watch();play();}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
  /* link direto para uma seção: mostrar tudo que já está acima, sem tela vazia */
  window.addEventListener('load',function(){document.querySelectorAll('.mv-up').forEach(function(el){if(el.getBoundingClientRect().bottom<0)el.classList.add('mv-in');});});
})();
