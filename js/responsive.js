(function(){
  'use strict';
  const toggle=document.getElementById('menuToggle'), close=document.getElementById('menuClose'), shade=document.getElementById('navShade'), sidebar=document.getElementById('sidebar'), view=document.getElementById('view'), header=document.querySelector('.mobile-header');
  const mobile=window.matchMedia('(max-width: 960px)');
  function setMenu(open,restore){
    open=Boolean(open&&mobile.matches);
    document.body.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    view.inert=open; header.inert=open;
    if(open){sidebar.setAttribute('role','dialog');sidebar.setAttribute('aria-modal','true');sidebar.setAttribute('aria-label','Navigation');close.focus();}
    else{sidebar.removeAttribute('role');sidebar.removeAttribute('aria-modal');sidebar.removeAttribute('aria-label');if(restore&&mobile.matches)toggle.focus();}
  }
  toggle.addEventListener('click',()=>setMenu(true));close.addEventListener('click',()=>setMenu(false,true));shade.addEventListener('click',()=>setMenu(false,true));
  sidebar.addEventListener('click',e=>{if(e.target.closest('a')){setMenu(false);view.focus({preventScroll:true});}});
  window.addEventListener('hashchange',()=>setMenu(false));
  const resize=()=>setMenu(false);if(mobile.addEventListener)mobile.addEventListener('change',resize);else mobile.addListener(resize);
  document.addEventListener('keydown',e=>{if(!document.body.classList.contains('menu-open'))return;if(e.key==='Escape'){e.preventDefault();setMenu(false,true);}if(e.key==='Tab'){const items=Array.from(sidebar.querySelectorAll('button,a[href]'));const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  function active(){document.querySelectorAll('#nav a').forEach(a=>{if(a.classList.contains('active'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
  window.addEventListener('hashchange',active);active();
})();
