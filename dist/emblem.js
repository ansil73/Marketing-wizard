export function mountEmblem(stage) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let active=false, visible=false, pending=0, x=0, y=0;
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
  stage.addEventListener('pointermove',e=>{
    const box=stage.getBoundingClientRect();
    move(24*((e.clientX-box.left)/box.width-.5),18*(.5-(e.clientY-box.top)/box.height));
  });
  stage.addEventListener('pointerleave',()=>move(0,0));
  function orientation(e){if(e.gamma!==null)move(e.gamma*.45,(e.beta-40)*.25)}
  let tilt=false;
  const button=stage.querySelector('.tilt-enable');
  if(window.DeviceOrientationEvent && matchMedia('(pointer:coarse)').matches)button.hidden=false;
  button.addEventListener('click',async()=>{
    try{
      if(!tilt && typeof DeviceOrientationEvent.requestPermission==='function' && await DeviceOrientationEvent.requestPermission()!=='granted')return;
      tilt=!tilt;button.setAttribute('aria-pressed',String(tilt));sync();
    }catch{button.hidden=true}
  });
  function sync(){
    active=visible && !document.hidden && !motion.matches;
    stage.classList.toggle('awake',active);
    window.removeEventListener('deviceorientation',orientation);
    if(active && tilt)window.addEventListener('deviceorientation',orientation);
    if(!active){cancelAnimationFrame(pending);x=y=0;paint()}
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
}
