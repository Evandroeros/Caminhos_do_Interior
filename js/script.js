function toggleMenu(){
    document.getElementById("menu").classList.toggle("active");
}

/* FECHAR MENU AO CLICAR */

document.querySelectorAll('#menu a').forEach(item=>{

item.addEventListener('click',()=>{

document.getElementById('menu').classList.remove('active');

});

});

/* ANIMAÇÃO AO ROLAR */

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add('show');

}

});

});

document.querySelectorAll('.card').forEach(card=>{

observer.observe(card);

});

const topo = document.getElementById('topo');

window.addEventListener('scroll',()=>{

if(window.scrollY > 300){

topo.style.display='block';

}else{

topo.style.display='none';

}

});

topo.addEventListener('click',()=>{

window.scrollTo({

top:0,
behavior:'smooth'

});

});