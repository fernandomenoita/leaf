/* Padrão do portal MENOITA: atalhos que acompanham a rolagem, quadros de características,
   plantas em mosaico, ficha em campos e estilo de vida. Não mexe em links de WhatsApp nem na conversão. */
(function(){
var hd=document.querySelector('header.top'),pj=document.querySelector('.pj');
/* logo sempre dentro da imagem da capa, nunca cortado na borda */
function poeLogo(){var hv=document.querySelector('.hero');if(hd&&hv){hd.style.setProperty('top',(hv.getBoundingClientRect().top+scrollY)+'px','important');}}
poeLogo();addEventListener('resize',poeLogo);addEventListener('load',poeLogo);
function top(){if(!hd||!pj)return;pj.style.setProperty('--pj-top','8px');}
top();addEventListener('resize',top);
/* botão flutuante só entre a capa e a chamada final (nelas o botão é o da própria seção; nunca cobre os logos do rodapé) */
var hero0=document.querySelector('.hero');function ph(){document.body.classList.toggle('pos-hero',!hero0||hero0.getBoundingClientRect().bottom<innerHeight*0.35);var cf=document.querySelector('.cta-final');document.body.classList.toggle('no-fim',!!cf&&cf.getBoundingClientRect().top<innerHeight-90);top();clearTimeout(ph.t);ph.t=setTimeout(top,360);}addEventListener('scroll',ph,{passive:true});ph();addEventListener('load',top);
/* atalhos: marcam a seção na tela; no celular a barra desliza até a opção ativa */
if(pj){var links=[].slice.call(pj.querySelectorAll('a[data-s]')),secs=links.map(function(a){return document.getElementById(a.getAttribute('data-s'));});
 var cur=null;function spy(){var y=(pj.getBoundingClientRect().bottom||120)+40,ix=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=y)ix=i;});
  if(ix===cur)return;cur=ix;links.forEach(function(a,i){a.setAttribute('aria-current',i===ix?'true':'false');});
  if(ix>-1){var a=links[ix],box=a.parentNode;box.scrollTo({left:a.offsetLeft-box.clientWidth/2+a.offsetWidth/2,behavior:'smooth'});}}
 var hero=document.querySelector('.hero');function vis(){if(hero)pj.classList.toggle('pj-off',hero.getBoundingClientRect().bottom>pj.getBoundingClientRect().bottom+40);}
 addEventListener('scroll',function(){spy();vis();},{passive:true});spy();vis();
 links.forEach(function(a,i){a.addEventListener('click',function(e){var s=secs[i];if(!s)return;e.preventDefault();var off=pj.getBoundingClientRect().bottom+12;scrollTo({top:s.getBoundingClientRect().top+scrollY-off,behavior:'smooth'});});});}
/* ficha: cada dt vira o rótulo cinza do campo */
document.querySelectorAll('.ficha dl').forEach(function(dl){var k='';[].slice.call(dl.children).forEach(function(e){if(e.tagName==='DT')k=e.textContent.trim();else if(e.tagName==='DD'&&k)e.setAttribute('data-k',k);});});
/* estilo de vida: categorias */
document.querySelectorAll('.ev-tab').forEach(function(b){b.addEventListener('click',function(){var n=b.getAttribute('data-ev');
 document.querySelectorAll('.ev-tab').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
 document.querySelectorAll('.ev-pan').forEach(function(p){p.hidden=p.getAttribute('data-ev')!==n;});});});
var M=window.MN_PL;if(!M)return;
/* características por tipo de unidade (dados das plantas desta página) */
var cg=document.getElementById('caract');
if(cg){var h='';M.T.forEach(function(T){T.tipos.forEach(function(K){var conf=[];K.ops.forEach(function(o){var c=o.suites.replace(/ · .*vagas?$/,'');if(conf.indexOf(c)<0)conf.push(c);});
 var f=[['Metragem',K.area+(K.fin?' · '+K.fin.toLowerCase():'')],['Configuração',conf.join(' ou ')||K.dorm||''],['Vagas',K.vg],['Unidades',K.un]].filter(function(x){return x[1];});
 h+='<div class="q-box"><h4>'+(T.tipos.length&&T.nome!=='Apartamentos'?T.nome:'Apartamento')+'</h4>'+f.map(function(x){return '<div class="q-f"><span>'+x[0]+'</span>'+x[1]+'</div>';}).join('')+'</div>';});});
 cg.innerHTML=h;}
/* plantas em mosaico: a escolhida grande e as próximas ao lado; tocar troca; a grande amplia (mesmos endereços /plantas-N) */
var v=document.getElementById('p-visual');if(!v)return;
var all=[];M.T.forEach(function(T,ti){T.tipos.forEach(function(K,ki){K.ops.forEach(function(O,oi){all.push({t:ti,k:ki,o:oi,img:M.P+(/\.(jpg|jpeg|png|webp)$/.test(O.img)?O.img.replace(/\.(jpg|jpeg|png)$/,'.webp'):O.img+'.webp'),cap:K.area+' · '+(K.pf||K.fin)+(K.ops.length>1?' · '+O.rot:'')});});});});
if(all.length<2)return;
var box=document.createElement('div');box.className='pl-mosaic';box.setAttribute('aria-label','Plantas');
var bt=document.createElement('p');bt.className='pl-all';bt.innerHTML='<button type="button" class="link">Ver todas as plantas ('+all.length+')</button>';
v.parentNode.insertBefore(box,v.nextSibling);box.parentNode.insertBefore(bt,box.nextSibling);
function idx(){var s=M.get();for(var i=0;i<all.length;i++){if(all[i].t===s.t&&all[i].k===s.k&&all[i].o===s.o)return i;}return -1;}
function draw(){var c=idx();v.style.display=c<0?'':'none';box.style.display=c<0?'none':'';if(c<0)return;
 var order=[c];for(var j=1;j<all.length&&order.length<5;j++)order.push((c+j)%all.length);
 box.innerHTML=order.map(function(i,n){var a=all[i];return '<button type="button" data-i="'+i+'"'+(n===0?' aria-current="true"':'')+' aria-label="Planta '+a.cap+'"><img src="'+a.img+'" alt="Planta ilustrada · '+a.cap+'" loading="lazy"><em>'+(i+1)+' / '+all.length+' · '+a.cap+'</em></button>';}).join('');}
box.addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var i=+b.getAttribute('data-i');
 if(b.getAttribute('aria-current')==='true'){var pi=v.querySelector('.planta-img');if(pi)pi.click();return;}var a=all[i];M.set(a.t,a.k,a.o);});
bt.querySelector('button').addEventListener('click',function(){var pi=v.querySelector('.planta-img');if(pi)pi.click();});
M.onrender=draw;draw();
})();
