/* A FRANK. cocktail pours into a glass as you scroll down the page, and the ingredients pop up as they go in */
(function(){
  var FACTS=[[.08,'Ice. Obviously.'],[.24,'Proper vodka, 8% ABV'],[.42,'Tart pomegranate'],[.6,'Floral hibiscus'],[.76,'A squeeze of lime'],[.92,'No added sugar. Cheers.']];
  var css='\
.fg{position:fixed;right:clamp(10px,1.6vw,24px);top:58%;transform:translateY(-50%);z-index:20;pointer-events:none;display:flex;align-items:flex-end;gap:10px;font-family:Archivo,Arial,sans-serif}\
.fg svg{width:clamp(56px,5.2vw,80px);height:auto;overflow:visible}\
.fg .o{fill:none;stroke:#111;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}\
.fg .h{fill:none;stroke:#f3eedf;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}\
.fg .liq{fill:#b10116}\
.fg .ice{fill:rgba(243,238,223,.55);stroke:#111;stroke-width:2;stroke-linejoin:round}\
.fg .stream{stroke:#b10116;stroke-width:6;stroke-linecap:round;fill:none}\
.fg .fact{margin-bottom:clamp(40px,5vw,70px);background:#f3eedf;color:#111;border:2px solid #111;border-radius:999px;padding:8px 15px;font-weight:900;font-size:13px;letter-spacing:.02em;white-space:nowrap;opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s}\
.fg .fact.on{opacity:1;transform:none}\
@media(max-width:620px){.fg .fact{font-size:11.5px;padding:6px 11px;margin-bottom:40px}}\
@media print{.fg{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  /* Hand-drawn tumbler: slightly wobbly sides, wider at the top */
  var glass='M8,18 C9,60 13,110 17,146 Q18,154 27,154 L73,154 Q82,154 83,146 C87,110 91,60 92,18';
  var svg='<svg viewBox="0 -120 100 280" aria-hidden="true">'+
    '<defs><clipPath id="fgclip"><path d="M10,18 C11,60 15,110 19,145 Q20,151 27,151 L73,151 Q80,151 81,145 C85,110 89,60 90,18 Z"/></clipPath></defs>'+
    '<path class="stream" d="M52,-120 C52,-60 50,-10 50,150"/>'+
    '<g clip-path="url(#fgclip)"><path class="liq" d=""/>'+
    '<rect class="ice" x="26" y="0" width="22" height="20" rx="4" transform="rotate(-12 37 10)"/><rect class="ice" x="52" y="0" width="20" height="19" rx="4" transform="rotate(9 62 10)"/></g>'+
    '<path class="h" d="'+glass+'"/><path class="o" d="'+glass+'"/>'+
    '<path class="h" d="M6,18 C30,15 70,21 94,17"/><path class="o" d="M6,18 C30,15 70,21 94,17"/></svg>';
  var el=document.createElement('div');el.className='fg';el.innerHTML='<p class="fact" role="status"></p>'+svg;
  function mount(){document.body.appendChild(el);tick();}
  var liq,ices,stream,fact,last=-1,t0=0,timer,phase=0,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function level(){var h=document.documentElement.scrollHeight-innerHeight;return h>0?Math.max(0,Math.min(1,scrollY/h)):1;}
  function draw(p){
    var top=151-(151-24)*p, w=calm?0:Math.sin(phase)*2.2;
    liq.setAttribute('d','M0,'+(top+w)+' C25,'+(top-3-w)+' 55,'+(top+3+w)+' 100,'+(top-w)+' L100,160 L0,160 Z');
    ices[0].setAttribute('y',Math.min(128,top-6+w));ices[1].setAttribute('y',Math.min(129,top-4-w));
    var i=-1;FACTS.forEach(function(f,k){if(p>=f[0])i=k;});
    if(i!==last){last=i;fact.classList.remove('on');if(i>=0){setTimeout(function(){fact.textContent=FACTS[i][1];fact.classList.add('on');},120);}}
  }
  function tick(){
    if(!liq){liq=el.querySelector('.liq');ices=el.querySelectorAll('.ice');stream=el.querySelector('.stream');fact=el.querySelector('.fact');}
    var p=level();draw(p);
    stream.style.opacity=(Date.now()-t0<350&&p<.995)?1:0;
  }
  addEventListener('scroll',function(){t0=Date.now();tick();clearTimeout(timer);timer=setTimeout(tick,380);},{passive:true});
  addEventListener('resize',tick);
  if(!calm)(function wob(){phase+=.05;if(liq)draw(level());requestAnimationFrame(wob);})();
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
