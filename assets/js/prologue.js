(() => {
  const story = document.querySelector('.prologue');
  const hero = story.querySelector('.gateway');
  const scene = hero.querySelector('.landscape');
  const images = [...scene.querySelectorAll('img')];
  const text = [...hero.querySelectorAll('.intro')];
  const steps = [...hero.querySelectorAll('.chapters button')];
  const relic = hero.querySelector('.relic');
  const canvas = scene.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const {sin, cos, PI} = Math;
  const tau = 2*PI;
  const clamp = n => Math.min(1,Math.max(0,n));
  const ease = n => n*n*(3-2*n);
  let width, height, interval, compact, part = -1, progress = 0;
  let paused, visible = false, frame, previous = 0, time = 0;
  let spin = 0, tilt = 0, pointer = 0, drag;
  const active = () => !document.hidden && visible;

  function measure() {
    width = scene.clientWidth;
    height = scene.clientHeight;
    compact = height < hero.offsetHeight-10;
    const scale = Math.min(devicePixelRatio,1.6,2100/width);
    canvas.width = width*scale;
    canvas.height = height*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    story.style.setProperty('--stage',hero.offsetHeight+'px');
    interval = (story.offsetHeight-hero.offsetHeight)/2;
    update();
  }
  function jump(index) {
    const top = scrollY+story.getBoundingClientRect().top;
    window.scrollTo({top:top+interval*index,behavior:paused?'instant':'smooth'});
  }
  hero.querySelectorAll('[data-step]').forEach(button => {
    button.onclick = () => jump(Number(button.dataset.step));
  });
  function update() {
    progress = clamp(-story.getBoundingClientRect().top/(2*interval))*2;
    const next = Math.round(progress);
    if (part !== next) {
      const moveFocus = text[part]?.contains(document.activeElement);
      part = next;
      hero.dataset.part = part;
      text.forEach((item,i) => {
        item.hidden = part !== i;
        if (i === part) steps[i].setAttribute('aria-current','step');
        else steps[i].removeAttribute('aria-current');
      });
      if (moveFocus) steps[part].focus({preventScroll:true});
      relic.querySelector('span').textContent = part ? 'Drag to rotate' : 'Enter the chamber';
      relic.setAttribute('aria-label',part ? 'Rotate the model with the arrow keys, or press to turn' : 'Enter the crystal chamber');
    }
    request();
  }
  relic.onpointerdown = event => {
    drag = {x:event.clientX, spin, moved:false};
    relic.setPointerCapture(event.pointerId);
  };
  hero.onpointermove = event => {
    if (drag && event.buttons) {
      const dx = event.clientX-drag.x;
      if (Math.abs(dx)>4) drag.moved = true;
      spin = drag.spin+dx*.015;
    } else if (!paused && event.pointerType === 'mouse') {
      pointer = event.clientX/width-.5;
      tilt = event.clientY/height-.5;
    }
    request();
  };
  relic.onpointercancel = () => { drag = null; };
  relic.onclick = event => {
    if (!event.detail || !drag?.moved) {
      if (part === 0) jump(1);
      else spin += PI/4;
    }
    drag = null;
    request();
  };
  relic.onkeydown = event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    spin += event.key === 'ArrowLeft' ? -.16 : .16;
    request();
  };

  function glow(x,y,r,color) {
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,color.slice(0,7)+'00');
    ctx.fillStyle = g;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function stroke(a,b,color,size) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    ctx.lineTo(b[0],b[1]);
    ctx.stroke();
  }
  function sphere([x,y,z],r,color) {
    r *= 5/(5-z);
    const g = ctx.createRadialGradient(x-r*.36,y-r*.42,0,x,y,r);
    g.addColorStop(0,'#ffffff');
    g.addColorStop(.18,'#fff7cb');
    g.addColorStop(.46,color);
    g.addColorStop(.88,'#102934');
    g.addColorStop(1,color);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x,y,r,0,tau);
    ctx.fill();
  }
  // Perspective projection of a rotating specimen, in units of the orbital radius.
  function model(radius) {
    const angle = time*.33+spin+progress*2.5+pointer*.6;
    const pitch = part ? -.33+tilt*.42 : tilt*.15;
    const warm = part === 2;
    const gold = '#ffd07a', jade = '#4be3ce';
    function project(x,y,z,yaw=angle,lean=pitch) {
      const u = x*cos(yaw)-z*sin(yaw), v = x*sin(yaw)+z*cos(yaw);
      const d = v*cos(lean)+y*sin(lean);
      const k = radius*5/(5-d);
      return [u*k,(y*cos(lean)-v*sin(lean))*k,d];
    }
    glow(0,0,radius*1.45,warm?'#ff6f3388':'#29ffee77');
    // Draw the rear and front halves separately to occlude the orbit paths.
    function orbits(front) {
      for (const j of [-1,1]) {
        const lean = j*.38+sin(time*.61)*.2;
        function orbit(a,r=1) {
          const [x,y,z] = project(cos(a)*r,0,sin(a)*r,0,lean);
          const b = j*.61+sin(time*.32)*.14;
          return [x*cos(b)-y*sin(b),y*cos(b)+x*sin(b),z];
        }
        for(let i=0; i<96; i++) {
          const a = tau*i/96+angle*.28;
          const p = orbit(a);
          if ((p[2]>0) !== front) continue;
          stroke(p,orbit(a+tau/96),front?'#ffe7a9':'#fbd6968a',front?1.8:1.1);
          if (i%2===0) stroke(p,orbit(a,i%8 ? .975 : .94),'#ffe5a6cc',1);
          if (i%32===0) {
            glow(p[0],p[1],radius*.13,'#ffd260d9');
            sphere(p,radius*.036,gold);
          }
        }
      }
    }
    orbits(false);
    if (!part) {
      const peak = project(0,-.81,0), tip = project(0,.86,0);
      const rim = (i,y) => project(.338*cos(i*PI/4),y,.338*sin(i*PI/4));
      const faces = [];
      for(let i=0; i<8; i++) {
        const a=rim(i,-.28), b=rim(i+1,-.28), c=rim(i+.3,.24), d=rim(i+1.3,.24);
        for (const tri of [[peak,a,b],[a,b,c],[c,b,d],[tip,c,d]]) {
          faces.push({tri,z:tri.reduce((s,p)=>s+p[2],0)});
        }
      }
      for (const {tri,z} of faces.sort((a,b)=>a.z-b.z)) {
        const [a,b,c]=tri;
        const g = ctx.createLinearGradient(...a.slice(0,2),...c.slice(0,2));
        const shine = sin(z*4+time*.8+a[1]/radius);
        g.addColorStop(0,shine>.65?'#f8ffff':'#04d8b2');
        g.addColorStop(.6,shine>.2?'#057882':'#003a52');
        g.addColorStop(1,'#8effea');
        ctx.fillStyle=g;
        ctx.strokeStyle='#cefffad9';
        ctx.lineWidth=.8;
        ctx.beginPath();
        ctx.moveTo(a[0],a[1]);
        ctx.lineTo(b[0],b[1]);
        ctx.lineTo(c[0],c[1]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      glow(0,0,radius*.38,'#b8fffbd9');
    } else {
      const atoms = [];
      function atom(x,y,z,r,color) {
        const p=project(x,y,z);
        atoms.push({p,r:r*radius,color});
        return p;
      }
      // The gold ring marks one unoccupied oxygen site on a cube face.
      const edge=.46;
      const centre=atom(0,0,0,.15,gold);
      for(const x of [-edge,edge]) for(const y of [-edge,edge]) for(const z of [-edge,edge]) {
        const p = atom(x,y,z,.089,jade);
        if(x>0)stroke(p,project(-x,y,z),'#abfff5bc',1.5);
        if(y>0)stroke(p,project(x,-y,z),'#abfff5bc',1.5);
        if(z>0)stroke(p,project(x,y,-z),'#abfff5bc',1.5);
      }
      for(const a of [-edge,edge]) {
        for(const xyz of [[a,0,0],[0,a,0],[0,0,a]]) {
          const empty = !warm && xyz[1]<0;
          const p=atom(...xyz,.075,empty?null:'#e9f7ff');
          if(!empty)stroke(centre,p,'#f2ffffa6',radius*.023);
        }
      }
      if (warm) {
        for (let i=0;i<2;i++) for (let x=i-1;x<=1;x++) for (let z=i-1;z<=1;z++) {
          atom((x-i*.5)*.154,-.62-.124*i,(z-i*.5)*.154,.079,'#ffad48');
        }
      }
      for(const {p,r,color} of atoms.sort((a,b)=>a.p[2]-b.p[2])) {
        if(color) sphere(p,r,color);
        else {
          glow(p[0],p[1],r*2.4,'#ffc655b8');
          ctx.strokeStyle=gold;
          ctx.lineWidth=3;
          ctx.beginPath();
          ctx.arc(p[0],p[1],r*(1.1+.1*sin(time*3)),0,tau);
          ctx.stroke();
        }
      }
    }
    orbits(true);
  }

  function camp(x,y,w,h) {
    const fx=x+.792*w, fy=y+.742*h;
    const flicker=1+.13*sin(time*13)+.1*sin(time*21);
    glow(fx,fy,h*.076*flicker,'#ff9c31b0');
    // Sparks and thin tongues of light rise from the wood, below the birds.
    for(let i=0;i<8;i++){
      const base=fx+h*.014*sin(i*3.5);
      const flame=h*(.024+.012*sin(time*12+i*2)+.009*cos(i+time*17));
      ctx.beginPath();
      ctx.moveTo(base-h*.006,fy+.01*h);
      ctx.quadraticCurveTo(base+h*.008,fy,base+h*.007*sin(i+time*5),fy-flame);
      ctx.quadraticCurveTo(base+h*.003,fy,base+h*.006,fy+.01*h);
      ctx.fillStyle=i%2?'#ffe680ad':'#ff9b33ae';
      ctx.fill();
    }
    for(let i=0;i<32;i++){
      const t=(time*(.48+.26*sin(i))+i*.73)%1;
      const dx=sin(16*i)*.016+sin(7*t+i)*.007+t*t*.025;
      const dy=t*(.055+.045*cos(i));
      ctx.fillStyle='rgba(255,226,112,'+(1-t)+')';
      ctx.beginPath();
      ctx.arc(fx+dx*h,fy-dy*h,1.7-t,0,tau);
      ctx.fill();
    }
    // A small flock crossing the valley at different depths.
    for (let i=0;i<7;i++) {
      const depth=.6+.36*cos(i);
      const u=(time*.022+i*.008)%1;
      const bx=x+w*(.28+u*.5), by=y+h*(.24+.057*sin(7*u)+i*.012);
      const s=(.65+depth)*h*.008;
      ctx.fillStyle='rgba(8,35,46,'+Math.min(.88,sin(u*PI)*2)+')';
      ctx.beginPath();
      ctx.moveTo(bx-s,by+s*sin(time*5+i)*.6);
      ctx.lineTo(bx,by);
      ctx.lineTo(bx+s,by+s*sin(time*5+i)*.6);
      ctx.lineTo(bx,by+s*.24);
      ctx.fill();
    }
    // Leaves drift past the camera at several depths.
    for(let i=0;i<12;i++){
      const t=(time*(.042+.014*cos(i))+i*.41)%1;
      const size=(.4+.6*((i*13)%7)/6)*height*.013;
      ctx.save();
      ctx.translate(width*((i*.38)%1+t*.2+.04*sin(8*t+i)),height*t);
      ctx.rotate(t*7+i);
      ctx.scale(1,.5+.48*sin(time*2+i));
      ctx.fillStyle=i%2?'#d9c35aaf':'#9cb962bb';
      ctx.beginPath();
      ctx.moveTo(-size,0);
      ctx.quadraticCurveTo(0,-size*.8,size,0);
      ctx.quadraticCurveTo(0,size*.62,-size,0);
      ctx.fill();
      ctx.restore();
    }
  }

  function render(now) {
    frame=0;
    if (!active()) return;
    if (!paused) time+=Math.min((now-previous)/1000,.05);
    previous=now;
    const blend = p => paused ? Number(p>=.5) : ease(clamp((p-.26)/.48));
    const cave=blend(progress), forge=blend(progress-1);
    const alpha=[1-cave,cave*(1-forge),forge];
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<3;i++) {
      const img=images[i];
      img.style.opacity = i===0 ? 1 : i===1 ? cave : forge;
      if (!alpha[i]) continue;
      const amount=paused?0:progress-i;
      const scale=1.014+Math.max(0,amount)*(i===0 ? .48 : .16);
      const w=Math.max(width,height*1672/941)*scale;
      const h=w*941/1672;
      const focusX=i===0 ? .837 : i===1 ? .72 : .71;
      const focusY=i===0 ? .254 : .404;
      const target=compact ? (i===0 ? .76 : .5) : (i===0 ? .84 : .72);
      const x=Math.min(0,Math.max(width-w,width*target-w*focusX+pointer*6));
      const y=Math.min(0,Math.max(height-h,(height-h)*focusY+tilt*5));
      img.style.width=w+'px';
      img.style.height=h+'px';
      img.style.transform='translate3d('+x+'px,'+y+'px,0)';
      if (i===0) {
        ctx.globalAlpha=alpha[0];
        camp(x,y,w,h);
        ctx.globalAlpha=1;
      }
      if(i!==part)continue;
      const cx=x+w*focusX, cy=y+h*focusY;
      const radius=Math.min(width*(part ? .39 : .19),h*(part ? .246 : .113),height*.26);
      relic.style.left=cx+'px';
      relic.style.top=cy+'px';
      relic.style.width=relic.style.height=radius*2.06+'px';
      ctx.save();
      ctx.translate(cx,cy+sin(time*1.45)*radius*.027);
      ctx.globalAlpha=alpha[i];
      if(i>0) {
        const bottom=h*.27;
        const beam=ctx.createLinearGradient(0,0,0,bottom);
        beam.addColorStop(0,'#fff6a500');
        beam.addColorStop(1,i===1?'#36ffe64d':'#ff9a3e66');
        ctx.fillStyle=beam;
        ctx.beginPath();
        ctx.moveTo(-radius*.5,0);
        ctx.lineTo(radius*.5,0);
        ctx.lineTo(radius*.16,bottom);
        ctx.lineTo(-radius*.16,bottom);
        ctx.fill();
        glow(0,bottom,radius*.38,i===1?'#63fff7cc':'#ffe289cc');
      }
      model(radius);
      ctx.restore();
    }
    if(!paused) request();
  }
  function request() {
    if (!frame && active()) frame=requestAnimationFrame(render);
  }
  function motion() {
    paused=document.body.classList.contains('paused');
    if(paused) pointer=tilt=0;
    request();
  }
  hero.addEventListener('motionchange',motion);
  motion();
  new ResizeObserver(measure).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting;
    if(visible) update();
  }).observe(hero);
  document.addEventListener('visibilitychange',request);
  window.addEventListener('scroll',update,{passive:true});
  measure();
})();
