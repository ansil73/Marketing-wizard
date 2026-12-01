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
  function orientation(event){
    if(Number.isFinite(event.gamma) && Number.isFinite(event.beta)) {
      move(event.gamma*.45,(event.beta-40)*.25);
    }
  }
  const touchDevice=matchMedia('(pointer: coarse)');
  function sync(){
    active=visible && !document.hidden && !motion.matches;
    stage.classList.toggle('awake',active);
    window.removeEventListener('deviceorientation',orientation);
    if(active && touchDevice.matches && window.DeviceOrientationEvent)window.addEventListener('deviceorientation',orientation);
    if(!active){cancelAnimationFrame(pending);x=y=0;paint()}
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(stage);
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
}
