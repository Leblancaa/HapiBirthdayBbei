(() => {
  const WORDS = ["HAPPY", "BIRTHDAY", "MY", "YANG"];
  const PINK = "#2f9bff";
  const MESSAGES = [
    "Happy Birthday, My baobei ♥",
  
  ];

  const css = document.createElement("style");
  css.textContent = `
    #birthdayExperience{position:fixed;inset:0;z-index:99999;overflow:hidden;background:#03070f;color:white;font-family:Arial,sans-serif}
    #birthdayExperience *{box-sizing:border-box}
    #birthdayExperience canvas{position:absolute;inset:0;width:100%;height:100%}
    #birthdayExperience .scene-copy{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:96%;text-align:center;font-weight:900;line-height:1;font-size:clamp(58px,15vw,150px);letter-spacing:.04em;color:#c4e6ff;text-shadow:0 0 12px ${PINK},0 0 35px ${PINK};pointer-events:none}
    #birthdayExperience .galaxy{position:absolute;inset:0;opacity:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(41,91,180,.42),transparent 52%),radial-gradient(ellipse at 18% 80%,rgba(35,67,145,.28),transparent 45%),radial-gradient(ellipse at 83% 20%,rgba(37,79,160,.25),transparent 40%),linear-gradient(145deg,#020817,#071735 55%,#030b20);transition:opacity 2s ease}
    #birthdayExperience .galaxy.visible{opacity:1;pointer-events:auto}
    #birthdayExperience .pause{position:absolute;right:18px;top:18px;z-index:20;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.55);color:white;cursor:pointer}
  `;
  document.head.appendChild(css);

  window.startBirthdayIntro = function startBirthdayIntro(options = {}) {
    const onComplete = typeof options.onComplete === "function" ? options.onComplete : () => {};
    document.getElementById("birthdayExperience")?.remove();

    const root = document.createElement("div");
    root.id = "birthdayExperience";
    root.innerHTML = `
      <canvas class="matrix"></canvas>
      <canvas class="dots" role="img" aria-label="Happy birthday to Yang"></canvas>
      <div class="galaxy">
        <canvas class="stars"></canvas>
              </div>
      <button class="pause" type="button" aria-label="Pause animation">Ⅱ</button>`;
    document.body.appendChild(root);

    const matrix = root.querySelector(".matrix");
    const mctx = matrix.getContext("2d");
    const starCanvas = root.querySelector(".stars");
    const sctx = starCanvas.getContext("2d");
    const dotCanvas = root.querySelector(".dots");
    const dctx = dotCanvas.getContext("2d");
    let particles = [], currentText = "", dotRadius = 4;
    let cell = 26, rowGap = 25, glyphs = {}, morph = 0, sparks = [], last = performance.now();
    const galaxy = root.querySelector(".galaxy");
    const bookStage = root.querySelector(".book-stage");
    const fileInput = root.querySelector(".photo-input");
    const pauseButton = root.querySelector(".pause");

    let w = 0, h = 0, dpr = 1, streams = [], stars = [];
    let raf = 0, paused = false, pausedAt = 0, started = performance.now(), finished = false;
    let finaleStarted = false;
    let pageIndex = 0, selectedSlot = 0, photoUrls = [];

    function sizeCanvas(canvas, context) {
      w = root.clientWidth; h = root.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w*dpr); canvas.height = Math.floor(h*dpr);
      context.setTransform(dpr,0,0,dpr,0,0);
    }
    function resize() {
      sizeCanvas(matrix,mctx); sizeCanvas(starCanvas,sctx); sizeCanvas(dotCanvas,dctx);
      currentText = "";
      cell=26;rowGap=cell*.955;
      const rows=Math.ceil(h/rowGap)+1;
      streams=Array.from({length:Math.ceil(w/cell)},()=>{
        
        const period=(18+Math.random()*10)*rowGap;
        return {
    
          start:Math.floor(Math.random()*14),
          period, travel:Math.random()*period*8, speed:.20+Math.random()*.09,
          length:(11+Math.random()*6)*rowGap,
          tones:Array.from({length:16},()=>Math.random()<.5?0:2),
        
          front:performance.now()-started<2600?-Math.random()*rowGap*4:Infinity,
          race:(h+rowGap*5)/(800+Math.random()*1600)
        };
      });
      makeGlyphs();
      stars = Array.from({length:Math.floor(w*h/1400)},()=>{
        const near=Math.random()**3;
        return {x:Math.random()*w,y:Math.random()*h,r:.3+near*1.4,speed:.008+near*.045,
          phase:Math.random()*6.28,blink:.001+Math.random()*.0015,color:["#ffffff","#cfe4ff","#8ec5ff"][Math.floor(Math.random()*3)]};
      });
    }
  
    function makeGlyphs() {
      glyphs={};
      for(const char of "HAPYBIRTD") {
        glyphs[char]=["#1463ff","#9cc4ff","#5fd8ff","#e6fbff"].map(color=>{
          const g=document.createElement("canvas");
          g.width=g.height=Math.ceil(cell*2*dpr);
          const c=g.getContext("2d");
          c.scale(dpr,dpr);
          c.font=`bold ${cell*.92}px Consolas, monospace`;
          c.textAlign="center";c.textBaseline="middle";
          c.fillStyle=color;c.shadowColor=color;c.shadowBlur=8*dpr;
          c.fillText(char,cell,cell);
          return g;
        });
      }
    }
 
    function drawMatrix(dt) {
      const phrase="HAPPYBIRTHDAY ";
      mctx.globalAlpha=1;
      mctx.fillStyle="#03070f";mctx.fillRect(0,0,w,h);
      const rows=Math.ceil(h/rowGap)+1;
      streams.forEach((stream,i)=>{
        stream.travel+=stream.speed*dt;
        stream.front+=stream.race*dt;
        for(let j=0;j<rows;j++){
          const y=j*rowGap+rowGap/2;
          const char=phrase[(stream.start+j)%phrase.length];
          if(char===" "||y>stream.front)continue;
          const distance=stream.travel-y;
          const behind=((distance%stream.period)+stream.period)%stream.period;
          if(behind>stream.length)continue;
          const drop=Math.floor(distance/stream.period);
          const tone=stream.tones[((drop%16)+16)%16];
          mctx.globalAlpha=Math.pow(1-behind/stream.length,1.3);
          mctx.drawImage(glyphs[char][tone+(behind<rowGap?1:0)],
            i*cell-cell/2,y-cell,cell*2,cell*2);
        }
      });
      mctx.globalAlpha=1;
    }
    function drawStars(now,dt) {
      sctx.clearRect(0,0,w,h);
      stars.forEach(star=>{
        star.y-=star.speed*dt;
        if(star.y<-2){star.y=h+2;star.x=Math.random()*w;}
        const glow=(Math.sin(now*star.blink+star.phase)+1)/2;
        sctx.globalAlpha=.5+.4*glow;
        sctx.fillStyle=star.color;
        sctx.beginPath();sctx.arc(star.x,star.y,star.r,0,Math.PI*2);sctx.fill();
      });
      sctx.globalAlpha=1;
    }
  
    function drawHeart(c) {
      const width=Math.min(w*.164,h*.45)*(w<600?2.4:1), height=width*.735;
      const left=w/2-width/2, top=h*.48-height/2;
      const X=v=>left+v*width, Y=v=>top+v*height;
      c.beginPath();c.moveTo(X(.5),Y(.16));
      c.bezierCurveTo(X(.57),Y(.03),X(.65),Y(0),X(.76),Y(0));
      c.bezierCurveTo(X(.91),Y(0),X(1),Y(.12),X(1),Y(.29));
      c.bezierCurveTo(X(1),Y(.58),X(.68),Y(.74),X(.5),Y(1));
      c.bezierCurveTo(X(.32),Y(.74),X(0),Y(.58),X(0),Y(.29));
      c.bezierCurveTo(X(0),Y(.12),X(.09),Y(0),X(.24),Y(0));
      c.bezierCurveTo(X(.35),Y(0),X(.43),Y(.03),X(.5),Y(.16));
      c.fill();
    }
  
    function explode() {
      for(let i=0;i<600 && particles.length;i++){
        const from=particles[Math.floor(Math.random()*particles.length)];
        const angle=Math.random()*6.283, speed=.1+Math.random()*1.2;
        sparks.push({x:from.x,y:from.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed*.65,
          r:1.5+Math.random()*Math.random()*5,age:0,life:1400+Math.random()*1200});
      }
    }

    function textPoints(text) {
      const off=document.createElement("canvas");
      off.width=w;off.height=h;
      const c=off.getContext("2d",{willReadFrequently:true});
      c.font="900 100px Arial, sans-serif";
      const size=Math.min(100*w*(w<700?.95:.86)/c.measureText(text).width,h*.45);
      c.font=`900 ${size}px Arial, sans-serif`;
      c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";
      if(text==="♥")drawHeart(c);else c.fillText(text,w/2,h/2);
      const step=text==="♥"?Math.max(4,Math.round(Math.min(w,h*2)*.0043)):Math.max(3,Math.round(size/30));
      const data=c.getImageData(0,0,w,h).data;
      const points=[];
      for(let x=step;x<w;x+=step)for(let y=step;y<h;y+=step){
        if(data[(y*w+x)*4+3]>128)points.push({x,y});
      }
      dotRadius=step*.52;
      return points;
    }
 
    function showWord(text) {
      if(text===currentText)return;
      currentText=text;morph=0;
      explode();
      const targets=textPoints(text);
      const old=particles.sort((a,b)=>a.y-b.y);
      targets.sort((a,b)=>a.y-b.y);
      particles=targets.map((t,i)=>{
        const from=old.length?old[Math.floor(i*old.length/targets.length)]:{x:t.x,y:t.y};
        const angle=Math.random()*6.28, spread=Math.random()*dotRadius*9;
        return {
          x:from.x,y:from.y,fx:from.x,fy:from.y,tx:t.x,ty:t.y,
          dx:Math.cos(angle)*spread,dy:Math.sin(angle)*spread,
          size:Math.random()*1.9-.4,fade:Math.random()*.65
        };
      });
    }
    function drawDots(dt) {
      morph=Math.min(1,morph+dt/1600);
      const ease=morph*morph*(3-2*morph), burst=Math.sin(Math.PI*morph);
      dctx.clearRect(0,0,w,h);
      dctx.fillStyle="#62bcff";
      sparks=sparks.filter(k=>(k.age+=dt)<k.life);
      const drag=Math.exp(-dt/750), turn=dt*.0006;
      sparks.forEach(k=>{
        const vx=k.vx*drag, vy=k.vy*drag;
        k.vx=vx-vy*turn;k.vy=vy+vx*turn;
        k.x+=k.vx*dt;k.y+=k.vy*dt;
        dctx.globalAlpha=.9*(1-k.age/k.life);
        dctx.beginPath();dctx.arc(k.x,k.y,k.r,0,Math.PI*2);dctx.fill();
      });
      particles.forEach(p=>{
        p.x=p.fx+(p.tx-p.fx)*ease+p.dx*burst;
        p.y=p.fy+(p.ty-p.fy)*ease+p.dy*burst;
        dctx.globalAlpha=1-p.fade*burst;
        dctx.beginPath();
        dctx.arc(p.x,p.y,dotRadius*Math.max(.5,1+p.size*burst),0,Math.PI*2);
        dctx.fill();
      });
      dctx.globalAlpha=1;
    }
    function finishIntro() {
      if (finaleStarted) return;
      finaleStarted = true;
      dotCanvas.style.opacity="0";
      galaxy.classList.add("visible");
            setTimeout(()=>onComplete(),1500);
    }
    function animate(now) {
      if(finished)return;
      const dt=Math.min(50,Math.max(0,now-last));last=now;
      if(!paused) {
  
        const elapsed=now-started-2600;
        if(!finaleStarted) {
          drawMatrix(dt);
          if(elapsed>=0) {
            if(elapsed<5700) showWord(String(3-Math.floor(elapsed/1900)));
            else if(elapsed<14900) showWord(WORDS[Math.floor((elapsed-5700)/2300)]);
            else if(elapsed<17900) showWord("♥");
            else {dotCanvas.style.transition="opacity 1.8s ease";dotCanvas.style.opacity="0";}
            drawDots(dt);
            if(elapsed>=19700) finishIntro();
          }
        }
        if(galaxy.classList.contains("visible"))drawStars(now,dt);
      }
      raf=requestAnimationFrame(animate);
    }

    pauseButton.addEventListener("click",()=>{
      paused=!paused;
      if(paused)pausedAt=performance.now();else started+=performance.now()-pausedAt;
      pauseButton.textContent=paused?"▶":"Ⅱ";
    });

    function cleanup() {
      finished=true;cancelAnimationFrame(raf);
      window.removeEventListener("resize",resize);
      
      root.remove();css.remove();
    }
    window.addEventListener("resize",resize);
    resize();raf=requestAnimationFrame(animate);
    return cleanup;
  };
})();
