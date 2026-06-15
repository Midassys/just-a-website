const loadingScreen =
document.getElementById("loading-screen");

const beginBtn =
document.getElementById("beginBtn");

const mainContent =
document.getElementById("mainContent");

const introScreen =
document.getElementById("intro-screen");

const envelope =
document.getElementById("envelope");

const websiteContent =
document.getElementById("websiteContent");

const music =
document.getElementById("music");

setTimeout(()=>{
loadingScreen.style.display="none";
},2500);

beginBtn.addEventListener("click",()=>{

introScreen.style.display="none";
mainContent.style.display="block";

});

envelope.addEventListener("click",()=>{

envelope.classList.add("open");

music.play().catch(()=>{});

setTimeout(()=>{

websiteContent.style.display="block";

websiteContent.scrollIntoView({
behavior:"smooth"
});

typeLetter();

},1200);

});

const relationshipDate =
new Date("2026-04-12");

function updateCounter(){

const now = new Date();

const diff =
now - relationshipDate;

const days =
Math.floor(diff / 86400000);

const counter =
document.getElementById(
"relationshipCounter"
);

if(days >= 0){

counter.innerHTML =
`${days} Days Together ❤️`;

}else{

counter.innerHTML =
`${Math.abs(days)} Days Until April 12, 2026 ❤️`;

}

}

setInterval(updateCounter,1000);
updateCounter();

const photos = [

"images/alika-1.jpeg",
"images/alika-2.jpeg",
"images/alika-3.jpeg"

];

let currentPhoto = 0;

const image =
document.getElementById(
"carouselImage"
);

document.getElementById(
"nextBtn"
).onclick = ()=>{

currentPhoto++;

if(currentPhoto >= photos.length)
currentPhoto = 0;

image.src =
photos[currentPhoto];

};

document.getElementById(
"prevBtn"
).onclick = ()=>{

currentPhoto--;

if(currentPhoto < 0)
currentPhoto =
photos.length-1;

image.src =
photos[currentPhoto];

};

setInterval(()=>{

currentPhoto++;

if(currentPhoto >= photos.length)
currentPhoto = 0;

image.src =
photos[currentPhoto];

},5000);

const letter =

`Dear Alika,

I wasn't sure how to put all of this into words.

Some people write paragraphs.
Some people buy flowers.

I ended up making a website.

Not because it's perfect,
but because I wanted something that would last a little longer than a message.

Every picture here reminds me of a moment.

Every moment reminds me of you.

Thank you for your smile.
Thank you for your kindness.
Thank you for being someone I always enjoy thinking about.

No matter how many days pass,
I hope life continues to be kind to you.

And if you're reading this right now...

I hope you're smiling.

❤️`;

let letterStarted = false;

function typeLetter(){

if(letterStarted) return;

letterStarted = true;

const target =
document.getElementById(
"typedLetter"
);

let i = 0;

const interval =
setInterval(()=>{

target.textContent +=
letter.charAt(i);

i++;

if(i >= letter.length){

clearInterval(interval);

}

},30);

}

const secretBtn =
document.getElementById(
"secretBtn"
);

const secretMessage =
document.getElementById(
"secretMessage"
);

secretBtn.addEventListener(
"click",
()=>{

secretMessage.style.display =
secretMessage.style.display ===
"block"
?
"none"
:
"block";

}
);

function createHeart(){

const heart =
document.createElement("div");

heart.className =
"heart";

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
(15+Math.random()*20)+"px";

heart.style.bottom="-20px";

document.body.appendChild(
heart
);

setTimeout(()=>{

heart.remove();

},8000);

}

function createPetal(){

const petal =
document.createElement("div");

petal.className =
"petal";

petal.innerHTML = "🌸";

petal.style.left =
Math.random()*100+"vw";

petal.style.top="-30px";

petal.style.fontSize =
(15+Math.random()*20)+"px";

document.body.appendChild(
petal
);

setTimeout(()=>{

petal.remove();

},12000);

}

setInterval(createHeart,600);
setInterval(createPetal,1200);