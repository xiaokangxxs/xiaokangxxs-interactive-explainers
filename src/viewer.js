const $ = id => document.getElementById(id);
const tag = (name, props={}, children=[]) => {
  const el = document.createElement(name);
  for (const [key,val] of Object.entries(props)) {
    if (key === 'text') el.textContent = val;
    else el.setAttribute(key,val);
  }
  el.append(...children);
  return el;
};
const button = (label, action, cls='', attrs={}) => {
  const el = tag('button',{type:'button',class:cls,text:label,...attrs});
  el.addEventListener('click',action);
  return el;
};
const seq = n => String(n).padStart(2,'0');
const changed = text => { if ($('live').textContent !== text) $('live').textContent=text; };
function setText(id,value) { $(id).textContent=value; }
function showResult(metric,result,why) {
  setText('metric',metric);
  setText('result',result);
  $('result').classList.toggle('long',[...result].length>10);
  setText('explanation',why);
}
function slider(id,label,value,min,max,format,change) {
  const out = tag('output',{for:id,text:format(value)});
  const range = tag('input',{id,type:'range',min,max,step:1});
  range.value=value;
  const update=val => {range.value=val;out.value=format(val);range.setAttribute('aria-valuetext',format(val));};
  update(value);
  range.addEventListener('input',()=>{update(+range.value);change(+range.value,false);});
  range.addEventListener('change',()=>change(+range.value,true));
  return {wrap:tag('div',{class:'slider'},[tag('div',{class:'control-head'},[tag('label',{for:id,text:label}),out]),range]),update};
}
const icons = {
  'shadow':'<path d="M4 41h41m-27 0V16m0 0 21 25" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="9" cy="8" r="4" fill="#f6c96a"/>',
  'repeat':'<rect x="4" y="10" width="38" height="26" rx="9" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="m13 36-2 7 9-7m-7-13h21" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="23" r="4.5" fill="#d19efa" stroke="#f4edff" stroke-width="2"/>',
  'delay':'<path d="M4 16h20l6 10h12M4 35h20l6-9" stroke="currentColor" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="26" r="4.5" fill="#68cbab" stroke="#effff8" stroke-width="2"/>'
};
// SVG is illustrative; all pointer actions also have visible accessible ranges.
function pointerDrag(svg, starts, moves, ends) {
  let action=null, captured=null;
  const local=e=>{
    const m=svg.getScreenCTM();
    return m ? new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()) : null;
  };
  svg.addEventListener('pointerdown',e=>{
    if(action || e.button!==0 || !e.isPrimary)return;
    const target=e.target.closest('[data-drag]'),p=local(e);
    if(!target||!p)return;
    action=starts(target.dataset.drag,p);
    if(action==null)return;
    captured=e.pointerId;svg.setPointerCapture(captured);e.preventDefault();
  });
  svg.addEventListener('pointermove',e=>{
    if(action==null || e.pointerId!==captured)return;
    const p=local(e);if(p)moves(action,p);
  });
  function finish(e) {
    if(action==null || e.pointerId!==captured)return;
    const last=action;action=null;captured=null;
    if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);
    ends(last);
  }
  svg.addEventListener('pointerup',finish);
  svg.addEventListener('pointercancel',finish);
  svg.addEventListener('lostpointercapture',finish);
}
