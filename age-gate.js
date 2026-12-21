/* FRANK. 18+ age check: shown once per device, remembered after "Yes" */
(function(){
  var KEY='frank_age_ok';
  function ok(){try{if(localStorage.getItem(KEY)==='1')return true}catch(e){}return /(?:^|; )frank_age_ok=1/.test(document.cookie)}
  function remember(){try{localStorage.setItem(KEY,'1')}catch(e){}document.cookie='frank_age_ok=1; max-age=31536000; path=/; SameSite=Lax'}
  if(ok())return;
  var css='\
.ag{position:fixed;inset:0;z-index:9999;background:#2b2724;color:#111;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;font-family:Archivo,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-align:center}\
.ag-ph{position:absolute;left:24px;bottom:22px;font-weight:700;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:rgba(243,238,223,.45)}\
.ag-in{position:relative}\
.ag-logo{display:block;height:clamp(26px,3vw,34px);width:auto;margin:0 auto 34px}\
.ag h2{margin:0;font-weight:900;font-size:clamp(56px,9vw,120px);line-height:.88;letter-spacing:-.04em;text-transform:uppercase;color:#111;-webkit-text-stroke:.16em #f3eedf;paint-order:stroke fill}\
.ag h2 span{color:#b10116}\
.ag p{margin:26px auto 0;max-width:380px;font-weight:700;font-size:17px;line-height:1.45;color:#f3eedf}\
.ag-btns{display:flex;gap:clamp(28px,4vw,48px);justify-content:center;margin-top:clamp(26px,3.5vw,40px)}\
.ag button{font:900 clamp(30px,3.6vw,44px)/1 Archivo,Arial,sans-serif;letter-spacing:-.03em;text-transform:uppercase;padding:4px 6px;border:0;background:none;color:#111;cursor:pointer;-webkit-text-stroke:.2em #f3eedf;paint-order:stroke fill;transition:color .15s}\
.ag button:hover{color:#b10116}\
.ag small{display:block;margin-top:clamp(30px,4vw,44px);font-weight:700;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(243,238,223,.8)}\
.ag small a{color:inherit}\
.ag [hidden]{display:none}.ag button:focus{outline:none}.ag button:focus-visible{outline:2px solid #f3eedf;outline-offset:4px}\
html.ag-lock,html.ag-lock body{overflow:hidden}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var el=document.createElement('div');el.className='ag';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','ag-q');
  el.innerHTML='<span class="ag-ph" aria-hidden="true">Photo coming soon</span><div class="ag-in">'+
    '<img class="ag-logo" src="logo-cream.png" alt="FRANK.">'+
    '<div class="ag-ask"><h2 id="ag-q">Are you<br><span>18</span> or over?</h2>'+
    '<div class="ag-btns"><button type="button" class="yes">Yes</button><button type="button" class="no">No</button></div></div>'+
    '<div class="ag-sorry" hidden><h2>Sorry,<br><span>not yet.</span></h2>'+
    '<p>You need to be 18 or over to visit FRANK.</p></div>'+
    '<small>Please drink responsibly · <a href="https://www.drinkaware.co.uk/" rel="noopener">drinkaware.co.uk</a></small></div>';
  /* While the check is up, nothing behind it can be reached by scrolling, tabbing or screen readers */
  function lock(on){[].forEach.call(document.body.children,function(c){if(c!==el){if(on)c.setAttribute('inert','');else c.removeAttribute('inert');}});}
  function sorry(){el.querySelector('.ag-ask').hidden=true;el.querySelector('.ag-sorry').hidden=false;}
  function show(){document.body.insertBefore(el,document.body.firstChild);document.documentElement.classList.add('ag-lock');lock(true);
    try{if(sessionStorage.getItem('frank_age_no')==='1')sorry();}catch(e){}
    /* Anything added to the page later (pop-ups, footer) is locked too */
    if(window.MutationObserver)new MutationObserver(function(){if(el.isConnected)lock(true);}).observe(document.body,{childList:true});}
  el.querySelector('.yes').onclick=function(){remember();el.remove();lock(false);document.documentElement.classList.remove('ag-lock')};
  /* Saying no keeps the site closed, even after a refresh, until the browser is closed */
  el.querySelector('.no').onclick=function(){try{sessionStorage.setItem('frank_age_no','1')}catch(e){}sorry();};
  if(document.body)show();else document.addEventListener('DOMContentLoaded',show);
})();
