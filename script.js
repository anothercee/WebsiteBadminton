/* =====================
HAMBURGER MENU
===================== */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
navLinks.classList.toggle("active");
});


/* =====================
LOADER
===================== */
window.addEventListener("load", () => {
document.getElementById("loader").style.display = "none";
});


/* =====================
SCROLL ANIMATION
===================== */
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
sections.forEach(sec => {

const top = sec.getBoundingClientRect().top;
const trigger = window.innerHeight * 0.8;

if(top < trigger){
sec.classList.add("show");
}

});
});


/* =====================
LIGHTBOX GALERI
===================== */
const images = document.querySelectorAll(".galeri-img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

images.forEach(img => {
img.addEventListener("click", () => {
lightbox.style.display = "flex";
lightboxImg.src = img.src;
});
});

lightbox.addEventListener("click", () => {
lightbox.style.display = "none";
});


/* =====================
BACKGROUND PARTICLES
===================== */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i=0;i<70;i++){
particles.push({
x: Math.random()*canvas.width,
y: Math.random()*canvas.height,
size: Math.random()*2,
speed: Math.random()*0.5
});
}

function animateParticles(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{
p.y -= p.speed;

if(p.y < 0){
p.y = canvas.height;
}

ctx.fillStyle = "rgba(56,189,248,0.5)";
ctx.beginPath();
ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
ctx.fill();
});

requestAnimationFrame(animateParticles);
}

animateParticles();


/* =====================
LOCAL STORAGE SETUP
===================== */
let prestasiData = JSON.parse(localStorage.getItem("prestasi")) || [];
let pengumumanData = JSON.parse(localStorage.getItem("pengumuman")) || [];


/* =====================
RENDER PRESTASI
===================== */
function renderPrestasi(){

const container = document.getElementById("prestasiContainer");
container.innerHTML = "";

prestasiData.forEach(item => {

container.innerHTML += `
<div class="prestasi-card">
<img src="${item.gambar}">
<p>${item.judul}</p>
</div>
`;

});

document.getElementById("totalPrestasi").innerText = prestasiData.length;
}


/* =====================
TAMBAH PRESTASI
===================== */
function tambahPrestasi(){

const judul = document.getElementById("judulPrestasi").value;
const file = document.getElementById("gambarPrestasi").files[0];

if(!judul || !file) return alert("Isi dulu semua");

const reader = new FileReader();

reader.onload = function(e){

prestasiData.push({
judul: judul,
gambar: e.target.result
});

localStorage.setItem("prestasi", JSON.stringify(prestasiData));

renderPrestasi();
};

reader.readAsDataURL(file);
}


/* =====================
RENDER PENGUMUMAN
===================== */
function renderPengumuman(){

const container = document.getElementById("pengumumanContainer");
container.innerHTML = "";

pengumumanData.forEach(item => {

container.innerHTML += `
<div class="pengumuman-card">
<h3>${item.judul}</h3>
<p>${item.isi}</p>
</div>
`;

});

document.getElementById("totalPengumuman").innerText = pengumumanData.length;
}


/* =====================
TAMBAH PENGUMUMAN
===================== */
function tambahPengumuman(){

const judul = document.getElementById("judulPengumuman").value;
const isi = document.getElementById("isiPengumuman").value;

if(!judul || !isi) return alert("Isi dulu semua");

pengumumanData.push({
judul: judul,
isi: isi
});

localStorage.setItem("pengumuman", JSON.stringify(pengumumanData));

renderPengumuman();
}


/* =====================
INIT LOAD DATA
===================== */
renderPrestasi();
renderPengumuman();
