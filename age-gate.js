/* FRANK. 18+ age check: shown once per device, remembered after "Yes" */
(function(){
  var KEY='frank_age_ok';
  function ok(){try{if(localStorage.getItem(KEY)==='1')return true}catch(e){}return /(?:^|; )frank_age_ok=1/.test(document.cookie)}
  function remember(){try{localStorage.setItem(KEY,'1')}catch(e){}document.cookie='frank_age_ok=1; max-age=31536000; path=/; SameSite=Lax'}
  if(ok())return;
  var css='\
.ag{position:fixed;inset:0;z-index:9999;background:#eae3d0;color:#111;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;font-family:Archivo,Arial,sans-serif;-webkit-font-smoothing:antialiased}\
.ag-card{position:relative;width:min(100%,560px);padding:clamp(40px,6vw,64px) clamp(24px,5vw,56px);text-align:center}\
.ag-card .pen{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\
.ag-card .pen path{fill:none;stroke:#111;stroke-width:2.2px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}\
.ag-card .pen path.b{stroke-width:1.2px}\
.ag-logo{display:block;height:clamp(34px,4vw,44px);width:auto;margin:0 auto 30px}\
.ag h2{margin:0;font-weight:900;font-size:clamp(38px,6vw,60px);line-height:.92;letter-spacing:-.035em;text-transform:uppercase}\
.ag h2 span{color:#b10116}\
.ag p{margin:18px auto 0;max-width:380px;font-weight:500;font-size:16px;line-height:1.5;color:#5f5a52}\
.ag-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:30px}\
.ag button{font:700 12px Archivo,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;padding:16px 28px;border-radius:999px;cursor:pointer}\
.ag .yes{background:#b10116;color:#fff;border:0}.ag .yes:hover{background:#111}\
.ag .no{background:transparent;color:#111;border:1.5px solid #111}.ag .no:hover{background:#111;color:#fff}\
.ag small{display:block;margin-top:28px;font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#5f5a52}\
.ag small a{color:inherit}\
.ag [hidden]{display:none}.ag button:focus{outline:none}.ag button:focus-visible{outline:2px solid #111;outline-offset:3px}\
html.ag-lock,html.ag-lock body{overflow:hidden}\
@media(max-width:420px){.ag button{flex:1 1 100%}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var pen='<svg class="pen" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><path d="M34,6 C140,1 290,9 393,5 C397,90 391,200 395,295 C270,293 120,297 6,294 C3,200 9,100 4,8 C70,7 140,11 222,7"/><path class="b" d="M18,11 C130,6 270,12 386,9 C390,100 386,210 389,290 C260,289 130,292 12,289 C9,190 13,90 10,14"/></svg>';
  var el=document.createElement('div');el.className='ag';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','ag-q');
  el.innerHTML='<div class="ag-card">'+pen+
    '<img class="ag-logo" src="logo.png" alt="FRANK.">'+
    '<div class="ag-ask"><h2 id="ag-q">Are you 18<br><span>or over?</span></h2>'+
    '<p>FRANK. is a bar-strength cocktail, so this site is just for grown-ups.</p>'+
    '<div class="ag-btns"><button type="button" class="yes">Yes, I’m 18+</button><button type="button" class="no">No</button></div></div>'+
    '<div class="ag-sorry" hidden><h2>Sorry,<br><span>not yet.</span></h2>'+
    '<p>You need to be 18 or over to visit FRANK.</p></div>'+
    '<small>Please drink responsibly · <a href="https://www.drinkaware.co.uk/" rel="noopener">drinkaware.co.uk</a></small></div>';
  function show(){document.body.insertBefore(el,document.body.firstChild);document.documentElement.classList.add('ag-lock');}
  el.querySelector('.yes').onclick=function(){remember();el.remove();document.documentElement.classList.remove('ag-lock')};
  el.querySelector('.no').onclick=function(){el.querySelector('.ag-ask').hidden=true;el.querySelector('.ag-sorry').hidden=false};
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
