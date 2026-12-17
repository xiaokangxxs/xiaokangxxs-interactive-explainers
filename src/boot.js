let selected=-1;
let dispose;
const states=cards.map(card=>card.start());
const nav=$('topics');
const lesson=$('lesson');
function show(index,{reset=false,move=false,remount=false}={}) {
  if(index===selected && !reset && !remount) {
    if(move){$('question').focus({preventScroll:true});lesson.scrollIntoView({block:'start'});}
    return;
  }
  dispose?.();
  selected=index;
  const c=cards[index];
  if (reset) states[index]=c.start();
  for (const [i,node] of Array.from(nav.children).entries()) {
    if(i===index)node.setAttribute('aria-current','true');else node.removeAttribute('aria-current');
  }
  lesson.hidden=false;
  lesson.dataset.theme=c.theme;
  setText('eyebrow',seq(index+1)+' / '+c.series);
  setText('plate-index','PLATE '+seq(index+1)+'  /  '+['LIGHT','VOICE','TIME'][index]);
  setText('plate-hint',['拖太阳或拨动刻度','按播放键开始','拖任务条或拨动刻度'][index]);
  setText('question',c.question);
  setText('premise',c.premise);
  setText('reason-heading',index===1?'这句什么时候用？':'为什么？');
  setText('challenge',c.challenge);
  setText('answer',c.answer);
  setText('position',seq(index+1)+' / '+seq(cards.length));
  setText('next',index===2?'回到第一张 →':'下一张 →');
  $('transfer').open=false;
  const scene=$('scene'),controls=$('controls');
  scene.replaceChildren();controls.replaceChildren();
  dispose=c.mount(scene,controls,states[index]);
  if(move) {
    $('question').focus({preventScroll:true});
    lesson.scrollIntoView({block:'start'});
  }
}
for (const [i,c] of cards.entries()) {
  const tile=button('',()=>show(i,{move:true}),'tile',{'data-theme':c.theme,'data-card':c.id});
  const illustration=tag('span',{class:'tile-icon','aria-hidden':'true'});
  illustration.innerHTML='<svg viewBox="0 0 48 48">'+icons[c.id]+'</svg>';
  tile.append(illustration,tag('span',{},[tag('small',{text:seq(i+1)+' · '+c.label}),tag('strong',{text:c.sub})]),tag('span',{class:'tile-arrow','aria-hidden':'true',text:'↗'}));
  nav.append(tile);
}
$('reset').addEventListener('click',()=>{show(selected,{reset:true});changed('已复位：'+cards[selected].sub);});
$('next').addEventListener('click',()=>show((selected+1)%cards.length,{move:true}));
$('guide-open').addEventListener('click',()=>$('guide').showModal());
$('guide-close').addEventListener('click',()=>$('guide').close());
document.addEventListener('card-refresh',()=>show(selected,{remount:true}));
const deep=cards.findIndex(c=>location.hash==='#'+c.id);
show(deep<0?0:deep);

const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const applyMotionPreference=()=>document.documentElement.toggleAttribute('data-reduced-motion',motionPreference.matches);
applyMotionPreference();
motionPreference.addEventListener('change',applyMotionPreference);
