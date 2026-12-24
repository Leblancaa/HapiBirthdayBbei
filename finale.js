const gifMusic = new Audio("music/gifs.mp3");
gifMusic.loop = true;


const unlockMusic = () => {
  gifMusic.muted = true;
  gifMusic.play().then(() => {
    gifMusic.pause();
    gifMusic.currentTime = 0;
    gifMusic.muted = false;
  }).catch(() => { gifMusic.muted = false; });
};
document.addEventListener("click", unlockMusic, { once: true });

window.startFinale = () => {
  
  const GIFS = {
    left: "gifs/crocodile.gif",
    middle: "gifs/frog.gif",
    right: "gifs/wolf.gif"
  };

  const MESSAGES = [
    "Happy Birthday, my Baobei  ♥",
    "Your smile is my favorite sight, and your happiness will always mean the world to me. Keep shining, my love. I will always love you, endlessly. 🤍"
  ];
 
  const LETTER = `To my Baobei,

Happy birthday to you, my Baby! 🤍🌸

I love you so much, and I hope you always know just how much you mean to me. You deserve all the love and happiness in this world, and I'm beyond grateful that you came into my life. I'm so proud to be the guy standing beside you, witnessing everything you've overcome and all the things you've accomplished. I'll always be your number one fan, cheering you on and supporting you in every step of your journey.

I hope you never lose that bright smile, your funny and childish side that always makes me smile, and that beautiful, caring personality that makes you who you are. I hope you continue to grow, achieve your dreams, and find happiness even in the smallest things. No matter how difficult things get, I hope you never forget how amazing you are and how much you deserve all the good things life has to offer.

Since birthday nimo ug Christmas magkasunod, duha akong gifts para nimo this time, kani and the flowers I sent you. I hope you like them, Baby. I may not always be there beside you to celebrate these special moments, but I hope these little gifts remind you that someone from afar is always thinking of you and finding ways to make you smile.

And let me remind you once again that you mean the world to me. I'm so thankful for all the memories we've shared, the little moments, the laughter, and everything that has brought us closer. I wouldn't trade what we have for anything, and I look forward to making so many more memories with you.

Happy birthday and Merry Christmass, my baby! Please take care of yourself always. I love youuu so much! 🤍🌷
Blanca, always loving you. 💙`;

  let stopSong = () => {};
  const letterMusic = new Audio("music/letter.mp3");
  letterMusic.loop = true;

  const root = document.getElementById("birthdayExperience");
  root.querySelector(".pause").remove();
  const css = document.createElement("style");
  css.textContent = `
    @font-face{font-family:"Dancing Script";src:url("dancing-script.woff2") format("woff2")}
    .fin{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:16px}
    .fin .msg{position:relative;width:min(560px,calc(100vw - var(--s) * 1.2 - 24px));min-height:150px;display:grid;place-items:center;padding:28px 36px;border-radius:24px;border:2px solid #8fd6ff;background:linear-gradient(145deg,rgba(18,48,105,.94),rgba(34,92,170,.9));color:#eaf6ff;text-align:center;text-shadow:0 0 8px rgba(143,214,255,.8);font:26px/1.4 "Dancing Script",cursive;box-shadow:0 0 14px #5fd8ff,0 0 40px rgba(47,155,255,.6),inset 0 0 24px rgba(143,214,255,.3);visibility:hidden}
    .fin .msg::after{content:"💙";position:absolute;top:12px;right:18px;font-size:22px}
    .fin .card{position:relative;display:flex;border:0;padding:0;background:none;cursor:pointer;perspective:1600px;transform:translateX(25%);transition:transform 1.1s ease}
    .fin .page{width:min(300px,45vw,34vh);aspect-ratio:3/4;border:3px solid #8fe0ff;border-radius:10px;overflow:hidden;background:white;box-shadow:0 0 8px #bdeeff,0 0 22px #2fb6ff,0 0 48px #1463ff;animation:glow 2s ease-in-out infinite alternate}
    @keyframes glow{to{box-shadow:0 0 12px #e0f7ff,0 0 34px #2fb6ff,0 0 70px #1463ff}}
    .fin .page img{width:100%;height:100%;object-fit:cover;display:block}
    .fin .slot-left,.fin .slot-right{visibility:hidden}
    .fin .leaf{position:absolute;left:0;top:0;width:50%;height:100%;transform-origin:right center;transform-style:preserve-3d}
    .fin .face{position:absolute;inset:0;width:100%;height:100%;-webkit-backface-visibility:hidden;backface-visibility:hidden;aspect-ratio:auto}
    .fin .back{transform:rotateY(180deg)}
    .heart{position:relative;width:min(92vw,72vh);aspect-ratio:1.1}
    .heart img{position:absolute;width:17%;aspect-ratio:1;object-fit:cover;border:3px solid #e6f4ff;border-radius:14%;box-shadow:0 0 18px #2f9bff;translate:-50% -50%;animation:pop .6s ease both}
    #birthdayExperience .galaxy{background:radial-gradient(ellipse 90% 35% at 30% 30%,rgba(60,90,200,.28),transparent 70%),radial-gradient(ellipse 80% 40% at 75% 70%,rgba(40,120,210,.22),transparent 70%),linear-gradient(160deg,#01030a,#06122b 55%,#02050f)}
    .gifs{display:flex;align-items:flex-start;justify-content:center;gap:2vw;width:100%}
    .gifs img{width:min(30vw,52vh,360px);border-radius:24px;box-shadow:0 0 30px #2f9bff;animation:pop .8s ease both}
    .gifs img.middle{margin-top:min(16vw,20vh)}
    .fin .page img.closing{object-fit:contain;object-position:bottom;background:#fcfbfd}
    @media (max-height:600px){.fin{gap:10px;padding:8px}.fin .msg{min-height:0;padding:10px 44px}.fin .msg::after{top:8px;right:12px;font-size:18px}}
    .fin .top{position:relative;--s:min(130px,22vw,15vh);margin:calc(var(--s) * .5) 0}
    .fin .buddy{position:absolute;z-index:2;width:var(--s);height:var(--s);pointer-events:none;opacity:0;transform:scale(.2);transition:opacity .5s,transform .6s cubic-bezier(.3,1.6,.5,1)}
    .fin .top.on .buddy{opacity:1;transform:none}
    .fin .buddy img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 6px #fff) drop-shadow(0 0 16px #5fd8ff);animation:float 3s ease-in-out infinite alternate}
    .fin .b1,.fin .b2{left:calc(var(--s) * -.6)}
    .fin .b3,.fin .b4{right:calc(var(--s) * -.6)}
    .fin .b1,.fin .b3{top:calc(var(--s) * -.7)}
    .fin .b2,.fin .b4{bottom:calc(var(--s) * -.7)}
    .fin .b3{transition-delay:.3s}.fin .b2{transition-delay:.15s}.fin .b4{transition-delay:.45s}
    @media (max-height:600px){.fin .top{--s:min(90px,17vh);margin:0;font-size:0}.fin .msg{width:min(520px,calc(100vw - var(--s) * 2 - 40px));font-size:21px}.fin .b1,.fin .b2{left:calc(var(--s) * -1)}.fin .b3,.fin .b4{right:calc(var(--s) * -1)}.fin .b1,.fin .b3{top:-12px}.fin .b2,.fin .b4{bottom:-12px}.fin .page{width:min(300px,45vw,30vh)}}
    .fin .b2 img{animation-delay:-.8s}.fin .b3 img{animation-delay:-1.6s}.fin .b4 img{animation-delay:-2.3s}
    @keyframes float{from{translate:0 -7px}to{translate:0 9px}}
    .fin .envelope{position:relative;width:min(380px,82vw,80vh);aspect-ratio:1.5;border:0;border-radius:12px;cursor:pointer;perspective:900px;background:linear-gradient(32deg,#cfe8ff 49.5%,transparent 50%),linear-gradient(-32deg,#bcdcff 49.5%,transparent 50%),#e8f4ff;box-shadow:0 0 35px #2f9bff;animation:pop .8s ease both}
    .fin .flap{position:absolute;left:0;top:0;width:100%;height:58%;background:#a9d0ff;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .8s ease}
    .fin .seal{position:absolute;left:50%;top:55%;translate:-50% -50%;font-size:52px;color:#1463ff;text-shadow:0 0 12px #fff;transition:opacity .3s}
    .fin .open .flap{transform:rotateX(180deg)}
    .fin .open .seal{opacity:0}
    .fin .letter{width:min(560px,92vw);max-height:88%;overflow-y:auto;padding:28px;border-radius:18px;background:#fafafa;color:#a35033;text-align:center;font:26px/1.5 "Dancing Script",cursive;box-shadow:0 0 35px #2f9bff;animation:pop .8s ease both}
    .fin .letter p{margin:0 0 16px;white-space:pre-line}
    .fin .done{border:0;border-radius:50%;width:52px;height:52px;background:#1463ff;color:#fff;font-size:26px;cursor:pointer}
    .fin .note{font-size:44px;color:#fff;text-shadow:0 0 16px #5fd8ff;animation:pop 1s ease infinite alternate}
    #birthdayExperience .goback{position:absolute;z-index:20;right:calc(14px + env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px));width:52px;height:52px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;box-shadow:0 0 16px #5fd8ff}
    .goback img{width:100%;height:100%;display:block}
    .fin-hearts{position:absolute;inset:0;z-index:5;overflow:hidden;pointer-events:none}
    .fin-hearts span{position:absolute;top:100%;font-size:clamp(22px,5vmin,36px);filter:drop-shadow(0 0 8px #5fd8ff);animation:rise linear infinite both}
    @keyframes rise{0%{transform:translate(0,0);opacity:0}10%{opacity:.95}50%{transform:translate(18px,-55vh)}85%{opacity:.8}100%{transform:translate(-10px,-110vh);opacity:0}}
    @media (prefers-reduced-motion:reduce){.fin-hearts{display:none}}
    @keyframes pop{from{opacity:0;scale:.3}}`;
  document.head.appendChild(css);
  const box = document.createElement("div");
  box.className = "fin";
  root.querySelector(".galaxy").appendChild(box);
  const photo = n => `<img src="images/${n}.jpg" alt="Photo ${n}">`;

  
  function playSong() {
    stopSong();
    const song = new Audio("music/song.mp3");
    const Context = window.AudioContext || window.webkitAudioContext;
    const audio = new Context();
    audio.resume();
    stopSong = () => { song.pause(); audio.close().catch(() => {}); };
    song.play().catch(() => {
      const notes = [
        [392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],
        [392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],
        [392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],
        [698,.75],[698,.25],[659,1],[523,1],[587,1],[523,3]
      ];
      let time = audio.currentTime + 0.05;
      notes.forEach(([frequency, beats]) => {
        const length = beats * 0.5;
        const tone = audio.createOscillator();
        const volume = audio.createGain();
        tone.type = "triangle";
        tone.frequency.value = frequency;
        volume.gain.setValueAtTime(0.25, time);
        volume.gain.exponentialRampToValueAtTime(0.001, time + length);
        tone.connect(volume).connect(audio.destination);
        tone.start(time);
        tone.stop(time + length);
        time += length;
      });
    });
  }

  let cover = `<div class="cover">For you<b>♥</b>Baobei</div>`;
  const probe = new Image();
  probe.onload = () => { cover = `<img src="images/cover.png" alt="Card cover">`; };
  probe.src = "images/cover.png";

  function startHearts() {
    if (root.querySelector(".fin-hearts")) return;
    const layer = document.createElement("div");
    layer.className = "fin-hearts";
    layer.setAttribute("aria-hidden", "true");
    ["💙", "🤍", "💙", "🤍", "💙"].forEach((emoji, i) => {
      const heart = document.createElement("span");
      heart.textContent = emoji;
      const place = () => { heart.style.left = `${i * 19 + 3 + Math.random() * 10}%`; };
      place();
      heart.addEventListener("animationiteration", place);
      heart.style.animationDuration = `${6 + Math.random() * 3}s`;
      heart.style.animationDelay = `${i * 1.3}s`;
      layer.appendChild(heart);
    });
    root.querySelector(".galaxy").appendChild(layer);
  }

  function showCard() {
    screen = "card";
    box.innerHTML = `<div class="top">
        <div class="msg" aria-live="polite"></div>
        ${[1, 2, 3, 4].map(n => `<div class="buddy b${n}"><img src="images/cinamon${n}.png" alt=""></div>`).join("")}
      </div>
      <button type="button" class="card" aria-label="Birthday card">
        <div class="page slot-left"></div>
        <div class="page slot-right"></div>
        <div class="leaf"><div class="page face"><img src="images/cover.png" alt="Card cover"></div><div class="page face back"></div></div>
      </button>`;
    const card = box.querySelector(".card"), msg = box.querySelector(".msg");
    const leftSlot = box.querySelector(".slot-left"), rightSlot = box.querySelector(".slot-right");
    const leaf = box.querySelector(".leaf");
    const [front, back] = leaf.querySelectorAll(".face");
    let step = 0, busy = false;

    
    card.addEventListener("click", () => {
      if (busy) return;
      busy = true;
      const closing = step === MESSAGES.length;
      
      box.querySelector(".top").classList.toggle("on", !closing);
      startHearts();
      if (step === 0) playSong();
      else front.innerHTML = leftSlot.innerHTML;
      back.innerHTML = closing ? `<img class="closing" src="gifs/closing.gif" alt="Waving goodbye">` : photo(step * 2 + 2);
      leftSlot.innerHTML = closing ? "" : photo(step * 2 + 1);
      leftSlot.style.visibility = closing ? "hidden" : "visible";
      leaf.style.display = "block";
      msg.style.visibility = "hidden";
      card.style.transform = closing ? "translateX(-25%)" : "none";
      const turn = leaf.animate(
        [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }],
        { duration: 1100, easing: "ease-in-out", fill: "forwards" }
      );
      turn.onfinish = () => {
        if (!card.isConnected) return;
        rightSlot.innerHTML = back.innerHTML;
        rightSlot.style.visibility = "visible";
        leaf.style.display = "none";
        turn.cancel();
        if (closing) { return later(showEnvelope, 3500); }
        msg.textContent = MESSAGES[step];
        msg.style.visibility = "visible";
        step++;
        busy = false;
      };
    });
  }

  function showEnvelope() {
    screen = "envelope";
    box.innerHTML = `<button type="button" class="envelope" aria-label="Open the letter">
      <span class="flap"></span><span class="seal">♥</span></button>`;
    const envelope = box.querySelector(".envelope");
    envelope.addEventListener("click", () => {
      envelope.classList.add("open");
      stopSong();
      letterMusic.currentTime = 0;
      letterMusic.play().catch(() => {});
      later(() => {
        box.innerHTML = `<div class="letter"><p></p>
          <button type="button" class="done" aria-label="Continue">♥</button></div>`;
        box.querySelector("p").textContent = LETTER;
        box.querySelector(".done").addEventListener("click", showHeart);
      }, 1100);
    }, { once: true });
  }

 
  let screen = "", timer = 0;
  const later = (action, delay) => { timer = setTimeout(action, delay); };
  function addBackButton() {
    if (root.querySelector(".goback")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "goback";
    button.setAttribute("aria-label", "Back");
    button.innerHTML = `<img src="images/back.png" alt="">`;
    button.addEventListener("click", event => {
      event.stopPropagation();
      clearTimeout(timer);
      letterMusic.pause();
      stopSong();
      gifMusic.pause();
      if (screen === "heart") showEnvelope();
      else if (screen === "envelope") showCard();
      else if (screen === "card") showGifs();
      else window.startBirthdayIntro({ onComplete: () => window.startFinale() });
    });
    root.appendChild(button);
  }

  function showHeart() {
    screen = "heart";
    const count = 26;
    box.innerHTML = `<div class="heart">${Array.from({ length: count }, (_, i) => {
      const t = i / count * Math.PI * 2;
      const x = 16 * Math.sin(t) ** 3;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return `<img src="images/${i % 4 + 1}.jpg" alt="" style="left:${50 + x * 2.55}%;top:${45 - y * 2.7}%;animation-delay:${i * 0.09}s">`;
    }).join("")}</div>`;
    addBackButton();
  }

  function showGifs() {
  screen = "gifs";
  root.querySelector(".fin-hearts")?.remove();
  box.innerHTML = `<div class="gifs">
    <img src="${GIFS.left}" alt="Dancing GIF">
    <img class="middle" src="${GIFS.middle}" alt="Birthday GIF">
    <img src="${GIFS.right}" alt="Dancing GIF">
  </div>`;

  
  box.style.cursor = "pointer";
  document.removeEventListener("click", unlockMusic);
  
  let waitingForMusic = false;
  gifMusic.play().catch(error => {
    if (error.name !== "NotAllowedError") return;
    waitingForMusic = true;
    box.insertAdjacentHTML("beforeend", `<div class="note" aria-hidden="true">♪</div>`);
  });
  box.tabIndex = 0;
  const next = event => {
    if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
    if (waitingForMusic) {
      waitingForMusic = false;
      gifMusic.play().catch(() => {});
      box.querySelector(".note")?.remove();
      return;
    }
    gifMusic.pause();
    box.removeEventListener("click", next);
    box.removeEventListener("keydown", next);
    box.removeAttribute("tabindex");
    box.style.cursor = "";
    const fade = box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: "forwards" });
    fade.onfinish = () => {
      showCard();
      fade.cancel();
      box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 });
    };
  };
  box.addEventListener("click", next);
  box.addEventListener("keydown", next);
  }

  showGifs();
};
