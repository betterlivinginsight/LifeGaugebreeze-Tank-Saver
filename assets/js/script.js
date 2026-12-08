document.documentElement.classList.add('js');
var m=document.querySelector('.menu'),n=document.getElementById('nav'),t=document.getElementById('top');
if(m)m.addEventListener('click',function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))});
if(t){addEventListener('scroll',function(){t.style.display=scrollY>400?'block':'none'});t.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})})}
