(function(){var nav=document.querySelector('.sitenav');var t=document.querySelector('.navtoggle');var mq=window.matchMedia('(max-width:900px)');
function closeAll(){document.querySelectorAll('.has-drop.open').forEach(function(l){l.classList.remove('open');var b=l.querySelector('.navbtn');if(b)b.setAttribute('aria-expanded','false');});}
if(t){t.addEventListener('click',function(){var o=nav.classList.toggle('nav-open');t.setAttribute('aria-expanded',o?'true':'false');if(!o)closeAll();});}
document.querySelectorAll('.navbtn').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var li=b.parentElement;var was=li.classList.contains('open');closeAll();if(!was){li.classList.add('open');b.setAttribute('aria-expanded','true');}});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();if(nav.classList.contains('nav-open')){nav.classList.remove('nav-open');if(t)t.setAttribute('aria-expanded','false');}}});
document.addEventListener('click',function(e){if(!e.target.closest('.has-drop'))closeAll();});
})();
