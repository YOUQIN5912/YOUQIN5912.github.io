(() => {
  const panel = document.querySelector('.specimen');
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const slider = panel.querySelector('input');
  const buttons = panel.querySelectorAll('button');
  const notes = panel.querySelectorAll('p');
  let state = 0;

  // Cubic ABO3, with the B site at the origin. Draw from back to front.
  function render() {
    const angle = slider.value * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const project = ([x,y,z]) => {
      const u = x*cos-z*sin, v = x*sin+z*cos;
      return [280+110*u,240+110*(.92*y-.39*v),.92*v+.39*y];
    };
    const atoms = [];
    const centre = project([0,0,0]);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    function bond(a,b,style) {
      ctx.strokeStyle = style;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(...a.slice(0,2));
      ctx.lineTo(...b.slice(0,2));
      ctx.stroke();
    }
    for (const x of [-1,1]) for (const y of [-1,1]) for (const z of [-1,1]) {
      const corner = project([x,y,z]);
      atoms.push([corner,22,'#48d3bc']);
      [x,y,z].forEach((n,i) => {
        if (n === 1) return;
        const next = [x,y,z];
        next[i] = 1;
        bond(corner,project(next),'#83c9bc80');
      });
    }
    atoms.push([centre,30,'#f6bb50']);
    [[1,0,0],[-1,0,0],[0,1,0],[0,0,-1],[0,0,1],[0,-1,0]].forEach((site,i) => {
      const pos = project(site);
      const missing = state === 1 && i === 5;
      if (!missing) bond(centre,pos,'#eed698a8');
      atoms.push([pos,17,missing ? null : '#f5f7ec']);
    });
    if (state === 2) {
      for (const x of [-.32,0,.32]) for (const z of [-.32,0,.32])
        atoms.push([project([x,-1.28,z]),19,'#edaa50']);
      for (const x of [-.16,.16]) for (const z of [-.16,.16])
        atoms.push([project([x,-1.55,z]),19,'#edaa50']);
    }
    atoms.sort((a,b) => a[0][2]-b[0][2]);
    for (const [[x,y,z],radius,color] of atoms) {
      const r = radius*(1+z*.08);
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      if (!color) {
        ctx.strokeStyle = '#ffb279';
        ctx.lineWidth = 4;
        ctx.setLineDash([6,4]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        const fill = ctx.createRadialGradient(x-r*.35,y-r*.4,1,x,y,r);
        fill.addColorStop(0,'white');
        fill.addColorStop(.5,color);
        fill.addColorStop(1,'#285359');
        ctx.fillStyle = fill;
        ctx.fill();
      }
    }
  }
  slider.oninput = render;
  buttons.forEach((button,index) => {
    button.onclick = () => {
      state = index;
      buttons.forEach((entry,i) => {
        entry.setAttribute('aria-pressed', String(i === state));
        notes[i].hidden = i !== state;
      });
      render();
    };
  });
  render();
})();
