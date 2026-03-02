const mail=document.getElementById("mail");
const popup1=document.getElementById("popup1");
const popup2=document.getElementById("popup2");
const popup3=document.getElementById("popup3");
const overlay=document.getElementById("overlay");
const bgm=document.getElementById("bgm");
const noBtn=document.getElementById("noBtn");

/* Floating hearts */
function createHeart(){
const heart=document.createElement("div");
heart.classList.add("heart");
heart.innerHTML="💖";
heart.style.left=Math.random()*100+"vw";
heart.style.animationDuration=3+Math.random()*3+"s";
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),6000);
}
setInterval(createHeart,500);

/* Confetti */
function createConfetti(){
for(let i=0;i<30;i++){
const conf=document.createElement("div");
conf.classList.add("confetti");
conf.style.left=Math.random()*100+"vw";
conf.style.background=`hsl(${Math.random()*360},100%,70%)`;
document.body.appendChild(conf);
setTimeout(()=>conf.remove(),3000);
}
}

/* Typewriter */
/* TULIS PESAN PERTAMA DI SINI */
const message="Eitssss gak bisa pencet tidak yaaa";
const typewriter=document.getElementById("typewriter");

function typeEffect(){
let i=0;
typewriter.innerHTML="";
const interval=setInterval(()=>{
typewriter.innerHTML+=message[i];
i++;
if(i>=message.length)clearInterval(interval);
},40);
}

/* Slide */
let currentSlide=1;
function nextSlide(){
document.getElementById("slide"+currentSlide).classList.remove("active");
currentSlide++;
if(currentSlide>3)currentSlide=1;
document.getElementById("slide"+currentSlide).classList.add("active");
}

/* Envelope click */
mail.addEventListener("click",()=>{
popup1.classList.add("active");
overlay.classList.add("active");
bgm.play();
});

/* Tombol Tidak kabur 😈 */
noBtn.addEventListener("mouseover",()=>{
const x=Math.random()*200-100;
const y=Math.random()*200-100;
noBtn.style.transform=`translate(${x}px,${y}px)`;
});

/* Kirim hug */
function sendHug(){
popup1.classList.remove("active");
popup2.classList.add("active");

setTimeout(()=>{
popup2.classList.remove("active");
popup3.classList.add("active");
createConfetti();
typeEffect();
},2000);
}