new Typed("#typing",{
strings:[
"Full Stack Developer",
"Frontend Developer",
"React Developer",
"Student"
],
typeSpeed:80,
backSpeed:50,
loop:true
});

document.addEventListener("mousemove",(e)=>{
const cursor=document.querySelector(".cursor");

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";
});

ScrollReveal().reveal('.hero-content',{
distance:'80px',
duration:2000,
origin:'top'
});

ScrollReveal().reveal('.card,.project-card',{
distance:'80px',
duration:2000,
origin:'bottom',
interval:200
});