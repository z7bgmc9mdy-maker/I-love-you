const photo = document.getElementById("herPhoto");
const canvas = document.getElementById("mosaic");
const ctx = canvas.getContext("2d");
const errorBox = document.getElementById("photoError");
const words = ["a lovely soul","your smile","little moments","stay magical","kind heart","beautiful day","shine on","✧","sweet memories","one of a kind","smile more","నీ నవ్వు","మధురం","సంతోషం"];
let width=0,height=0,frame=0,sourceCanvas,sourceCtx,ready=false;

function setup(){
  const rect=canvas.getBoundingClientRect();
  const dpr=Math.min(window.devicePixelRatio||1,2);
  width=Math.max(1,Math.round(rect.width*dpr));
  height=Math.max(1,Math.round(rect.height*dpr));
  canvas.width=width;canvas.height=height;
  if(photo.complete && photo.naturalWidth) prepare();
}
function prepare(){
  sourceCanvas=document.createElement("canvas");
  sourceCanvas.width=width;sourceCanvas.height=height;
  sourceCtx=sourceCanvas.getContext("2d",{willReadFrequently:true});
  sourceCtx.fillStyle="#08060b";sourceCtx.fillRect(0,0,width,height);
  const scale=Math.min(width/photo.naturalWidth,height/photo.naturalHeight);
  const dw=photo.naturalWidth*scale,dh=photo.naturalHeight*scale;
  sourceCtx.drawImage(photo,(width-dw)/2,(height-dh)/2,dw,dh);
  ready=true;errorBox.hidden=true;
}
function animate(){
  requestAnimationFrame(animate);
  if(!ready)return;
  ctx.clearRect(0,0,width,height);
  // Subtle, sparse text lets the actual photograph remain crisp and recognizable.
  const step=Math.max(28,Math.round(width/14));
  ctx.textAlign="center";ctx.textBaseline="middle";
  let i=0;
  for(let y=step/2;y<height;y+=step){
    for(let x=step/2;x<width;x+=step){
      const word=words[(i+Math.floor(frame/48))%words.length];
      ctx.font=`${Math.max(10,Math.round(step*.22))}px Georgia`;
      ctx.fillStyle=(i%3===0)?"rgba(255,190,222,.52)":"rgba(255,255,255,.38)";
      ctx.fillText(word,x,y,step*.94);
      i++;
    }
  }
  frame++;
}
photo.addEventListener("load",()=>{setup();});
photo.addEventListener("error",()=>{errorBox.hidden=false;});
window.addEventListener("resize",setup);
if(photo.complete){if(photo.naturalWidth)setup();else errorBox.hidden=false;}
animate();

const audio=document.getElementById("audio");
const picker=document.getElementById("songFile");
const choose=document.getElementById("chooseSong");
const play=document.getElementById("playSong");
choose.addEventListener("click",()=>picker.click());
picker.addEventListener("change",()=>{
  const file=picker.files&&picker.files[0];if(!file)return;
  audio.src=URL.createObjectURL(file);play.disabled=false;
  audio.play().then(()=>play.textContent="Pause song").catch(()=>play.textContent="Play song");
});
play.addEventListener("click",async()=>{
  if(audio.paused){try{await audio.play();play.textContent="Pause song";}catch{}}
  else{audio.pause();play.textContent="Play song";}
});
