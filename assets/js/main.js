(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var O=0,C=0;var BG=[[['Straw beach tote','Seagrass tote','Oversized straw tote'],'m1','A roomy, breathable bag that lets damp towels air and shakes free of sand.','Zip or drawstring top'],[['Small market basket','Jute shopper','Large rattan market basket'],'m5','Sturdy weave and a flat base for fruit, flowers and bread.','Stiff base, long handles'],[['Raffia clutch','Crochet raffia bag','Woven bucket bag'],'m2','Soft, light and pretty, with just enough room for the essentials.','Inner zip pocket'],[['Canvas crossbody','Canvas tote','Structured woven tote'],'m6','Washable and tough, with space for a laptop sleeve when needed.','Lined interior and pockets'],[['Woven bucket bag','Large woven tote','Canvas weekender with leather trim'],'m3','A shape that holds its form and carries a weekend&rsquo;s worth of things.','Reinforced corners']];
function fd(){var v=+$('fd-v').value;$('fd-vv').textContent=['Light','Medium','Lots'][v-1];var b=BG[O],n=b[0][v-1];$('fd-n').innerHTML=n;$('fd-d').innerHTML=b[2];$('fd-s').className='pv-swatch '+b[1];
 $('fd-l').innerHTML=[['Size',['About 8 litres','About 15 litres','About 25 litres'][v-1]],['Carry',['Long shoulder handles','Short top handles','Adjustable crossbody strap'][C]],['Look for',b[3]],['Care','Brush and spot clean only']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('fd-v')){$('fd-v').addEventListener('input',fd);grp('fd-o',function(v){O=+v;},fd);grp('fd-c',function(v){C=+v;},fd);fd();}
var W=0;
function pk(){var g=+$('pk-g').value,h=+$('pk-h').value;$('pk-gv').textContent=g;$('pk-hv').textContent=h;var water=Math.ceil(g*h*(W===0?.4:.25)*2)/2;
 var L=['Picnic blanket'+(g>6?' x2':''),g+' plates and cups',g+' sets of cutlery','Napkins','Knife and small board','Insulated cool bag','Ice packs','Water, '+water+' litres','Sandwiches or wraps for '+g,'Fruit and snacks','Rubbish bags','Hand wipes'];if(W===0){L.push('Sun cream');L.push('Sun hats');L.push('Beach umbrella or shade');}if(W===2){L.push('Warm layers');L.push('Flask of hot drink');L.push('Blanket to wrap up');}if(h>=4){L.push('Games or a ball');L.push('Small first aid kit');}
 var kg=(1.5+g*.9+water+(W===0?1:0)).toFixed(0),bags=Math.max(1,Math.ceil(kg/6));$('pk-b').textContent=bags+(bags>1?' bags':' bag');$('pk-kg').textContent='about '+kg+' kg to carry';
 $('pk-l').innerHTML=L.map(function(x,i){return '<li style="animation-delay:'+(i*25)+'ms">'+x+'</li>';}).join('');[].slice.call(document.querySelectorAll('#pk-l li')).forEach(function(li){li.addEventListener('click',function(){li.classList.toggle('done');});});}
if($('pk-g')){$('pk-g').addEventListener('input',pk);$('pk-h').addEventListener('input',pk);grp('pk-w',function(v){W=+v;},pk);pk();}
})();
