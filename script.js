// Typing animation text
const text = 'Hey Maki, will you be my Valentine?';
const typedEl = document.getElementById('typed');
let idx = 0;
const caret = document.createElement('span');
caret.className = 'caret';
typedEl.appendChild(caret);

function typeNext(){
  if(idx < text.length){
    // insert character before caret
    caret.insertAdjacentText('beforebegin', text[idx]);
    idx++;
    setTimeout(typeNext, 90 + Math.random()*80);
  } else {
    // finished typing, remove caret after a moment
    setTimeout(()=>caret.style.opacity='0', 800);
  }
}
// start typing after small delay for cinematic feel
setTimeout(typeNext, 800);

// Yes/No button behavior
const yes = document.getElementById('yes');
const no = document.getElementById('no');
const buttons = document.getElementById('buttons');
const message = document.getElementById('message');
const bgmusic = document.getElementById('bgmusic');
const soundBtn = document.getElementById('soundBtn');

yes.addEventListener('click', ()=>{
  message.classList.remove('hidden');
  burstHearts();
  // gentle pulse to photo
  const photo = document.querySelector('.photo-frame img');
  photo.animate([{transform:'scale(1.02)'},{transform:'scale(1)'}],{duration:600,iterations:1,easing:'ease-out'});
});

// Make the "No" button impossible to click by moving it when the cursor approaches.
no.addEventListener('mouseenter', moveNoAway);
no.addEventListener('focus', moveNoAway);
no.addEventListener('keydown', (e)=>{ e.preventDefault(); no.blur(); moveNoAway(); });
no.addEventListener('click', (e)=>{ e.preventDefault(); moveNoAway(); return false; });

function moveNoAway(){
  const rect = buttons.getBoundingClientRect();
  const yesRect = yes.getBoundingClientRect();
  const noRect = no.getBoundingClientRect();
  const padding = 8;
  const containerWidth = rect.width;
  const maxX = Math.max(0, containerWidth - noRect.width - padding);
  let targetX = Math.random() * maxX;
  const yesCenter = (yesRect.left - rect.left) + yesRect.width/2;
  if (Math.abs(targetX - yesCenter) < 80){
    targetX = (targetX + 150) % Math.max(1, maxX);
  }
  no.style.transform = `translateX(${targetX - (noRect.left - rect.left)}px)`;
  no.style.transition = 'transform 220ms ease-out';
}

// Heart particle burst
function burstHearts(){
  for(let i=0;i<18;i++){
    const heart = document.createElement('div');
    heart.className = 'particle';
    heart.textContent = '❤';
    const x = window.innerWidth/2 + (Math.random()*200-100);
    const y = window.innerHeight/2 + (Math.random()*20-80);
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (14 + Math.random()*28) + 'px';
    document.body.appendChild(heart);
    requestAnimationFrame(()=>{
      heart.style.transition = 'transform 900ms ease-out, opacity 900ms linear, left 900ms linear, top 900ms linear';
      heart.style.transform = `translate(${(Math.random()*260-130)}px, ${-220 - Math.random()*160}px) scale(${1+Math.random()})`;
      heart.style.opacity = '0';
    });
    setTimeout(()=>heart.remove(), 950);
  }
}

// Sound controls - play/pause and visual toggle
let playing = false;
soundBtn.addEventListener('click', ()=>{
  if(!playing){
    bgmusic.play().catch(()=>{});
    soundBtn.textContent = '🔊';
    playing = true;
  } else {
    bgmusic.pause();
    soundBtn.textContent = '🔈';
    playing = false;
  }
});

// Autoplay behavior: try to play muted video and audio; many mobile browsers block autoplay with sound.
// We'll keep video muted; music must be unmuted by user action.
const bgvideo = document.getElementById('bgvideo');
try{ bgvideo.play().catch(()=>{}); }catch(e){}

// Accessibility: allow keyboard users to focus Yes easily
yes.setAttribute('tabindex','0');
no.setAttribute('tabindex','0');
