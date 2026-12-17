const shadowCard = {
  id:'shadow', label:'课本动一下', sub:'太阳与影子', series:'课本动一下 · 几何模型', theme:'sun',
  question:'太阳越高，影子为什么越短？',
  premise:'让太阳升高，看光线落点和 30° 的旧影如何分开。',
  challenge:'同一角度，杆高翻倍会怎样？',
  answer:'影长也翻倍。45° 时，1 米杆的影子为 1 米，2 米杆的影子为 2 米。条件是地面水平、杆竖直、太阳光近似平行。计算式是影长 = 杆高 ÷ tan(高度角)。',
  start:()=>({deg:30,height:1,compare:true}),
  mount(scene,controls,state) {
    const dial=slider('altitude','太阳高度角',state.deg,20,80,n=>n+'°',(n,a)=>{state.deg=n;paint(a)});
    const angles=[30,45,60].map(n=>button(n+'°',()=>update(n,true),'pill',{'aria-pressed':'false'}));
    const height=button('',()=>{state.height=3-state.height;paint(true)},'pill',{'aria-pressed':'false'});
    const compare=button('30° 旧影',()=>{state.compare=!state.compare;paint(true)},'pill',{'aria-pressed':'true'});
    controls.append(dial.wrap,tag('div',{class:'control-row'},[...angles,height,compare]));
    const origin=173,floor=233;
    const ticks=Array.from({length:7},(_,i)=>`<path d="M${origin+i*56} 233v8" stroke="#9bb0ae"/><text x="${origin+i*56}" y="257" text-anchor="middle" fill="#d2dcd4">${i} m</text>`).join('');
    scene.innerHTML=`<svg viewBox="0 0 559 281" aria-hidden="true">
      <defs>
        <linearGradient id="observatory" x2="0" y2="1"><stop stop-color="#1a3945"/><stop offset="1" stop-color="#0d222c"/></linearGradient>
        <radialGradient id="light-halo"><stop stop-color="#ffc074" stop-opacity=".45"/><stop offset="1" stop-color="#ffc074" stop-opacity="0"/></radialGradient>
        <radialGradient id="sun-disc" cx=".3" cy=".28" r=".78"><stop stop-color="#fff3cf"/><stop offset=".55" stop-color="#f9c381"/><stop offset="1" stop-color="#d98e52"/></radialGradient>
        <linearGradient id="shadow-fill" x2="1"><stop stop-color="#92c2b5"/><stop offset="1" stop-color="#5f918d"/></linearGradient>
        <pattern id="observatory-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#8eb0ae" stroke-width=".56" opacity=".38"/></pattern>
      </defs>
      <rect width="559" height="281" fill="url(#observatory)"/><rect width="559" height="281" fill="url(#observatory-grid)"/>
      <path d="M26 233H534M26 247h109" stroke="#a4b7ac" opacity=".7" stroke-width=".82"/>
      <path d="M26 26h12m-6-6v12m486 0h12m-6-6v12" stroke="#97b5b7" opacity=".8"/>
      <g font-family="monospace" font-size="11" letter-spacing=".28">${ticks}<text x="36" y="43" fill="#b8c9c7" letter-spacing="1.5">ELEVATION</text><text x="36" y="60" fill="#d6c3a2">平地 / 平行光</text></g>
      <g id="shadow-live"></g></svg>`;
    const svg=scene.firstElementChild;
    const live=scene.querySelector('#shadow-live');
    function update(n,announce) {state.deg=n;dial.update(n);paint(announce);}
    function paint(announce) {
      // Horizontal and vertical dimensions share the same physical scale (56 px per meter).
      const topPhysical=floor-56*state.height;
      const radians=state.deg*Math.PI/180;
      const length=TK.shadow(state.deg,state.height), end=origin+length*56;
      const baseline=TK.shadow(30,state.height), oldEnd=origin+baseline*56;
      const arc=92, sx=origin-arc*Math.cos(radians),sy=topPhysical-arc*Math.sin(radians);
      const toFixed=n=>n.toFixed(2);
      live.innerHTML=`
        <path d="M${origin-arc*Math.cos(Math.PI/9)} ${topPhysical-arc*Math.sin(Math.PI/9)} A${arc} ${arc} 0 0 1 ${origin-arc*Math.cos(Math.PI*4/9)} ${topPhysical-arc*Math.sin(Math.PI*4/9)}" fill="none" stroke="#dfb781" stroke-width="1.2" stroke-dasharray="3 5" opacity=".82"/>
        ${state.compare?`<path d="M${origin} 215H${oldEnd}v18" stroke="#e3bf8c" stroke-width="1.4" stroke-dasharray="5 5" fill="none"/><text x="${oldEnd}" y="205" text-anchor="middle" font-size="11" fill="#f0d3a3">30° 旧影</text>`:''}
        <path d="M${origin} ${floor}H${end}" stroke="url(#shadow-fill)" stroke-width="8" stroke-linecap="round"/>
        <path d="M${sx} ${sy}L${end} ${floor}" stroke="#f3c084" stroke-width="1.5"/>
        <path d="M${origin} ${floor}V${topPhysical}" stroke="#e1ecdb" stroke-width="6" stroke-linecap="round"/>
        <path d="M${origin} ${floor-9}h9v9" stroke="#b8c8b9" stroke-width="1" fill="none" opacity=".7"/>
        <circle cx="${origin}" cy="${topPhysical}" r="3" fill="#ffe1ad"/>
        <circle cx="${end}" cy="${floor}" r="5.2" fill="#c7ede0" stroke="#0c222b" stroke-width="1.8"/>
        <text x="${origin-11}" y="${topPhysical+21}" text-anchor="end" fill="#e5ebdc" font-size="12" font-weight="700">${state.height} m</text>
        <path d="M${end-21} ${floor} A21 21 0 0 1 ${end-21*Math.cos(radians)} ${floor-21*Math.sin(radians)}" fill="none" stroke="#f3c084" stroke-width="1.2"/>
        <g data-drag="sun" transform="translate(${sx} ${sy})">
          <circle r="33" fill="url(#light-halo)" pointer-events="none"/><circle r="24" class="grab-ring" fill="none" stroke="#f4c08b" stroke-width="1.2" stroke-dasharray="3 4"/>
          <circle r="13" fill="url(#sun-disc)" stroke="#fae4b3" stroke-width="1"/><circle r="22" fill="transparent"/>
        </g>
        <text x="522" y="58" fill="#f7d4a3" text-anchor="end" font-family="monospace" font-size="22">${state.deg}°</text>`;
      angles.forEach((el,i)=>el.setAttribute('aria-pressed',String([30,45,60][i]===state.deg)));
      height.textContent='杆高 '+state.height+' m';
      height.setAttribute('aria-label','杆高 '+state.height+' 米，点击切换');
      height.setAttribute('aria-pressed',state.height===2);
      compare.setAttribute('aria-pressed',state.compare);
      const result=toFixed(length)+' 米';
      showResult('高度角 '+state.deg+'°'+(state.compare?' · 旧影 '+toFixed(baseline)+' 米':''),result,'光线越陡，从杆顶出发就越快碰到地面。杆高不变，影子便缩短。');
      if(announce)changed(state.deg+' 度，杆高 '+state.height+' 米，影长 '+result);
    }
    pointerDrag(svg,()=>true,(_,p)=>{
      const top=floor-56*state.height;
      const angle=Math.round(Math.atan2(top-p.y,origin-p.x)*180/Math.PI);
      const next=Math.max(20,Math.min(80,angle));
      if(next!==state.deg)update(next,false);
    },()=>paint(true));
    paint(false);
  }
};
const repeatCard = {
  id:'repeat', label:'场景英语', sub:'电话里没听清', series:'场景英语 · 英语合成示例', theme:'violet',
  question:'刚才没听清，怎么请对方再说一遍？',
  premise:'听一句，自己接话，再跟示范对照。',
  challenge:'听清了每个词，但没懂意思呢？',
  answer:'这时请对方解释更合适，比如 “What do you mean by that?”；听不清是请重复，速度太快可以请对方放慢，名字写法不确定则请对方拼写。',
  start:()=>({scene:0,slow:false,caption:false,revealed:false,reply:false,phase:'listen'}),
  mount(scene,controls,state) {
    const c = TK.dialogue[state.scene];
    const player = new Audio();
    player.preload='none';
    let current='', playingButton, watch, active=true, ticket=0;
    const phrase='Could you say that again, please?';
    const sceneContent=tag('div',{class:'call'});
    const sceneTitle=tag('div',{class:'call-title'},[
      tag('span',{class:'call-dot','aria-hidden':'true',text:'☎'}),
      tag('div',{},[tag('small',{text:c.label}),tag('strong',{text:c.role})]),
      tag('span',{class:'call-badge',text:'LOCAL AUDIO'})
    ]);
    const message=tag('div',{class:'call-message'});
    const prompt=tag('div',{class:'call-prompt'});
    const steps=tag('ol',{class:'call-steps','aria-label':'练习进度'},['01 听一句','02 自己接','03 对照'].map(text=>tag('li',{text})));
    sceneContent.append(sceneTitle,steps,message,prompt);
    scene.append(sceneContent);
    const tools=tag('div',{class:'call-tools'});
    const parts=tag('div',{class:'control-row phrase-parts','aria-label':'逐段重听'});
    const actions=tag('div',{class:'control-row'});
    const status=tag('p',{class:'micronote','aria-live':'polite',text:'合成英语 · 不录音'});
    function setStatus(text) { if(active) status.textContent=text; }
    function clearPlayback() {
      ticket++;
      clearTimeout(watch);
      player.pause();
      current='';
      if(playingButton) playingButton.removeAttribute('data-playing');
      playingButton=undefined;
      pause.disabled=true;
      pause.textContent='暂停';
    }
    function fallback() {
      if(!current) return;
      clearPlayback();
      setStatus('当前设备无法播放语音，可显示台词继续。');
    }
    player.addEventListener('playing',()=>clearTimeout(watch));
    player.addEventListener('error',fallback);
    const play = (track,source) => {
      clearPlayback();
      if(!TRACKS[track]) {setStatus('没有可播放的语音，可显示台词。');return;}
      const id=ticket;
      current=track;
      playingButton=source;
      source.setAttribute('data-playing','true');
      player.src=TRACKS[track];
      player.playbackRate=state.slow ? .78 : 1;
      pause.disabled=false;pause.textContent='暂停';
      setStatus(state.slow?'放慢版 · 尝试播放':'常速 · 尝试播放');
      watch=setTimeout(()=>{if(id===ticket && player.readyState<2 && !player.paused) fallback();},3500);
      player.play().then(()=>{
        if(id===ticket && active)setStatus(state.slow?'正在播放 · 放慢版':'正在播放 · 常速');
      }).catch(()=>{if(id===ticket && active)fallback();});
    };
    const pause=button('暂停',()=>{
      if(!current)return;
      if(player.paused){
        const id=ticket;
        player.play().then(()=>{
          if(id!==ticket||!active)return;
          pause.textContent='暂停';setStatus('正在播放。');
        }).catch(()=>{if(id===ticket && active)fallback();});
      } else {player.pause();pause.textContent='继续';setStatus('已暂停。');}
    },'pill');
    pause.disabled=true;
    player.onended=()=>{clearPlayback();setStatus('播放结束。');};
    const initial=button('听对方一句',()=>{
      if(!state.revealed)state.phase='your-turn';
      render(false);play(c.track,initial);
    },'primary');
    const speed=button('',()=>{
      state.slow=!state.slow;player.playbackRate=state.slow ? .78 : 1;render(false);
      setStatus(state.slow?'放慢版 · 0.78×':'常速 · 1×');
    },'pill',{'aria-pressed':'false'});
    const caption=button('显示台词',()=>{
      state.caption=!state.caption;
      if(state.caption && !state.revealed)state.phase='your-turn';
      render(true);
    },'pill',{'aria-pressed':'false'});
    const sample=button('看示范',()=>{state.revealed=true;state.phase='example';render(true);},'primary');
    const sampleAudio=button('听完整示范',()=>play('repeat',sampleAudio),'pill');
    const reply=button('听对方回应',()=>{
      state.reply=true;render(true);play(c.track+'-answer',reply);
    },'pill');
    const other=button('',()=>{
      state.scene=1-state.scene;state.caption=false;state.revealed=false;state.reply=false;state.phase='listen';
      document.dispatchEvent(new Event('card-refresh'));
      $('controls').querySelector('button').focus();
    },'pill');
    for (const [text,track] of [['Could you','could-you'],['say that','say-that'],['again, please?','again-please']]) {
      const part=button(text,()=>play(track,part),'pill',{lang:'en'});
      parts.append(part);
    }
    tools.append(initial,speed,pause,caption);
    actions.append(sample,sampleAudio,reply,other);
    controls.append(tools,actions,parts,status);
    function render(announce) {
      speed.setAttribute('aria-pressed',state.slow);speed.textContent=state.slow?'放慢 0.78×':'常速 1×';
      caption.setAttribute('aria-pressed',state.caption);
      caption.textContent=state.caption?'隐藏台词':'显示台词';
      message.replaceChildren(
        tag('small',{text:state.reply?'对方回应':'对方先说'}),
        tag('p',{lang:state.caption?'en':'zh-CN',text:state.caption?(state.reply?c.answer:c.intro):'台词已隐藏'})
      );
      if(state.caption) message.append(tag('small',{text:state.reply?c.answerZh:c.introZh}));
      prompt.replaceChildren(tag('small',{text:state.revealed?'示范 · 你可以这样说':'轮到你'}),tag('p',{lang:state.revealed?'en':'zh-CN',text:state.revealed?phrase:'试着请对方再说一次。'}));
      sample.hidden=state.revealed;
      sampleAudio.hidden=reply.hidden=parts.hidden=!state.revealed;
      other.textContent='换场景 · '+TK.dialogue[1-state.scene].label;
      const currentText=state.revealed?'请重复一次':state.phase==='your-turn'?'现在轮到你':'先听对方';
      const stage=state.revealed?2:state.phase==='your-turn'?1:0;
      [...steps.children].forEach((li,i)=>{if(i===stage)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});
      showResult('当前练习',currentText,
        '漏听了刚才的话，就请对方重复。Could you 和 please 让请求更礼貌。');
      if(announce)changed(state.caption ? currentText+'。'+(state.reply?c.answerZh:c.introZh):currentText);
    }
    const pauseOnHide=()=>{
      if(document.hidden && current && !player.paused) {player.pause();pause.textContent='继续';setStatus('切到后台时已暂停。');}
    };
    document.addEventListener('visibilitychange',pauseOnHide);
    render(false);
    return () => {active=false;clearPlayback();player.src='';document.removeEventListener('visibilitychange',pauseOnHide);};
  }
};
const delayCard = {
  id:'delay', label:'职场实用', sub:'哪件事会拖晚交付', series:'职场实用 · 简化排期模型', theme:'mint',
  question:'同样晚一天，哪件事会拖晚交付？',
  premise:'A 和 B 并行。两条都结束了，C 才能开始。',
  challenge:'把 A、B 的基础工期互换呢？',
  answer:'基准会变为 A 4 天、B 2 天，A 变成瓶颈。用「互换工期」核对。现实还要考虑节假日、缓冲和资源冲突。',
  start:()=>({a:0,b:0,swapped:false}),
  mount(scene,controls,state) {
    const label=n=>n+' 天';
    const a=slider('delay-a','A · 资料确认晚开',state.a,0,4,label,(n,announce)=>setDelay('a',n,announce));
    const b=slider('delay-b','B · 环境准备晚开',state.b,0,4,label,(n,announce)=>setDelay('b',n,announce));
    const swap=button('互换工期',()=>{state.swapped=!state.swapped;paint(true)},'pill',{'aria-pressed':'false'});
    const preset=(delayA,delayB)=>{state.a=delayA;state.b=delayB;a.update(delayA);b.update(delayB);paint(true)};
    controls.append(a.wrap,b.wrap,tag('div',{class:'control-row'},[
      button('仅 A 晚 1 天',()=>preset(1,0),'pill'),
      button('仅 B 晚 1 天',()=>preset(0,1),'pill'),swap
    ]));
    const x=n=>89+48*n;
    scene.innerHTML=`<svg viewBox="0 0 559 261" aria-hidden="true">
      <defs>
        <linearGradient id="time-bg" x2="1" y2="1"><stop stop-color="#223f42"/><stop offset="1" stop-color="#0f242f"/></linearGradient>
        <linearGradient id="critical" x2="1"><stop stop-color="#f5d1a3"/><stop offset="1" stop-color="#d89e62"/></linearGradient>
        <pattern id="time-dot" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="#b1d3cc" opacity=".34"/></pattern>
      </defs>
      <rect width="559" height="261" fill="url(#time-bg)"/><rect width="559" height="261" fill="url(#time-dot)"/>
      <g fill="#deebe3" font-family="monospace" font-size="11">
        <text x="27" y="90">资料</text><text x="27" y="139">环境</text><text x="27" y="186">验证</text><text x="27" y="239">天</text>
        ${Array.from({length:10},(_,i)=>`<path d="M${x(i)} 55V218" stroke="#9cbeb8" stroke-opacity=".5" stroke-dasharray="3 5"/><text x="${x(i)}" y="239" text-anchor="middle">${i}</text>`).join('')}
      </g>
      <path d="M${x(5)} 42V219" stroke="#aac2b6" stroke-width="1.3" stroke-dasharray="5 4"/>
      <text x="${x(5)-7}" y="29" text-anchor="end" fill="#dfe7d9" font-size="12">基准交付 · 第 5 天</text>
      <g id="time-live"></g></svg>`;
    const svg=scene.firstElementChild,live=scene.querySelector('#time-live');
    function setDelay(l,n,announce) {
      state[l]=n;
      (l==='a'?a:b).update(n);
      paint(announce);
    }
    function paint(announce) {
      const s=TK.schedule(state.a,state.b,state.swapped);
      const critical=s.critical==='AB'?'A、B 同时完成':s.critical+' 最晚完成';
      const yA=85,yB=134,yC=181;
      const segment=(start,end,row,name,key,loud)=>{
        const left=x(start)+1,right=x(end)-1,cx=(left+right)/2;
        return `<g${key?' data-drag="'+key+'"':''}><rect x="${left}" y="${row-13}" width="${right-left}" height="26" rx="5" fill="${loud?'url(#critical)':'#97bdb2'}"/>
          ${key?`<path class="grab-ring" d="M${left+10} ${row-4}v8m4-8v8m4-8v8" stroke="#23352f" stroke-width="1.2"/>`:''}
          <text x="${cx+(key?6:0)}" y="${row+4}" text-anchor="middle" fill="#172a31" font-weight="750" font-size="13">${name}</text>
          ${key?`<rect x="${left-3}" y="${row-20}" width="${right-left+6}" height="40" fill="transparent"/>`:''}</g>`;
      };
      live.innerHTML=`
        <text x="528" y="29" text-anchor="end" fill="#edc18d" font-size="12">交付 · 第 ${s.delivery} 天</text>
        <path d="M${x(s.join)} 52V${yC}M${x(s.endA)} ${yA}H${x(s.join)}M${x(s.endB)} ${yB}H${x(s.join)}" fill="none" stroke="#b6d9d0" stroke-width="1.5"/>
        <path d="M${x(0)} ${yA}H${x(state.a)}M${x(0)} ${yB}H${x(state.b)}" fill="none" stroke="#c4d9d0" stroke-width="2" stroke-dasharray="4 4"/>
        ${segment(state.a,s.endA,yA,s.critical.includes('A')?'A · 关键':'A','a',s.critical.includes('A'))}
        ${segment(state.b,s.endB,yB,s.critical.includes('B')?'B · 关键':'B','b',s.critical.includes('B'))}
        ${segment(s.join,s.delivery,yC,'C',null,true)}
        <path d="M${x(s.delivery)} 53V212" stroke="#f4c58f" stroke-width="1.1" opacity=".85"/>
        <circle cx="${x(s.delivery)}" cy="${yC}" r="4.6" fill="#f9d5a9" stroke="#213b42" stroke-width="1.4"/> `;
      swap.setAttribute('aria-pressed',state.swapped);
      showResult(s.delivery===5?'和基准同一天':'比基准晚 '+(s.delivery-5)+' 天','第 '+s.delivery+' 天',
        'A 第 '+s.endA+' 天完工，B 第 '+s.endB+' 天完工。'+critical+'，C 要等到第 '+s.join+' 天，再用 1 天。');
      if(announce)changed(critical+'，第 '+s.delivery+' 天交付。');
    }
    pointerDrag(svg,(drag,p)=>({drag,startX:p.x,start:state[drag]}),(d,p)=>{
      const value=Math.min(4,Math.max(0,d.start+Math.round((p.x-d.startX)/48)));
      if(value!==state[d.drag])setDelay(d.drag,value,false);
    },()=>paint(true));
    paint(false);
  }
};
const cards=[shadowCard,repeatCard,delayCard];
