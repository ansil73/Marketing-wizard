export function mountEmblem(stage, modest = false) {
  const art = stage.closest('.deck-art') || stage;
  const surface = art.closest('.studio-deck') || art;
  const wide = matchMedia('(min-width: 721px)');
  const halo = stage.querySelector('.halo');
  if (halo && !modest && 'ResizeObserver' in window) {
    new ResizeObserver(() => drawHalo(halo)).observe(halo);
  }
  let active=false, pending=0, x=0, y=0;
  function paint(){
    pending=0;
    stage.style.setProperty('--turn',x+'deg');
    stage.style.setProperty('--lift',y+'deg');
  }
  function move(horizontal,vertical){
    if(!active)return;
    x=Math.max(-12,Math.min(12,horizontal)); y=Math.max(-9,Math.min(9,vertical));
    if(!pending)pending=requestAnimationFrame(paint);
  }
  surface.addEventListener('pointermove',e=>{
    if(!active)return;
    // A laptop trackpad can steer the emblem from either side of the hero.
    const area = wide.matches && e.pointerType === 'mouse' ? surface : art;
    if (!area.contains(e.target)) return;
    const box=area.getBoundingClientRect();
    move(24*((e.clientX-box.left)/box.width-.5),18*(.5-(e.clientY-box.top)/box.height));
  });
  for(const event of ['pointerleave','pointercancel','pointerup']){
    surface.addEventListener(event,()=>move(0,0));
  }
  function orientation(event){
    if(Number.isFinite(event.gamma) && Number.isFinite(event.beta)) {
      move(event.gamma*.45,(event.beta-40)*.25);
    }
  }
  const touchDevice=matchMedia('(pointer: coarse)');
  return function setActive(awake){
    if(active===awake)return;
    active=awake;
    window.removeEventListener('deviceorientation',orientation);
    if(active && touchDevice.matches && window.DeviceOrientationEvent)window.addEventListener('deviceorientation',orientation);
    if(!active){cancelAnimationFrame(pending);x=y=0;paint()}
  };
}

// Paint the orbital dust once per size. CSS moves the layer with the emblem.
function drawHalo(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ratio = Math.min(devicePixelRatio, 2);
  const w = canvas.width = Math.round(canvas.clientWidth * ratio);
  const h = canvas.height = Math.round(canvas.clientHeight * ratio);
  if (!w || !h) return;
  let seed = 73;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  context.translate(w / 2, h / 2);
  context.rotate(-.39);
  for (let n = 0; n < 3800; n++) {
    const angle = random() * Math.PI * 2;
    const spread = (random() + random() + random() - 1.5) * (n % 3 ? .11 : .42);
    const x = Math.cos(angle) * (.405 + spread) * w;
    const y = Math.sin(angle) * (.217 + spread) * h;
    const size = (.23 + Math.pow(random(), 6) * 1.12) * ratio;
    context.fillStyle = n % 4 ? '#edca81' : '#fff9e9';
    context.globalAlpha = random() * .72;
    context.beginPath();
    context.arc(x,y,size,0,2*Math.PI);
    context.fill();
    if (n % 137 === 0) {
      context.fillRect(x - 5*ratio,y,10*ratio,ratio);
      context.fillRect(x,y - 5*ratio,ratio,10*ratio);
    }
  }
}
