const shadowCard = {
  id:'shadow', label:'课本动一下', sub:'太阳与影子', series:'课本动一下 · 几何模型', theme:'sun',
  question:'太阳越高，影子为什么越短？',
  premise:'地面水平、杆子竖直，太阳光视为平行光。拖动高度角，比较虚线标出的 30° 影长。',
  challenge:'如果同一角度下，杆高翻倍？',
  answer:'影子也会变成两倍。在 45° 时，1 米杆的影子为 1 米，2 米杆的影子为 2 米。前提依然是平地、直杆、平行光。',
  start:()=>({deg:30,height:1,compare:true}),
  mount(scene,controls,state) {
    const dial=slider('altitude','太阳高度角', state.deg, 20,80,n=>n+'°',(n,announce)=>{state.deg=n;paint(announce);});
    const angleButtons=[30,45,60].map(n=>button(n+'°',()=>{state.deg=n;dial.update(n);paint(true);},'pill',{'aria-pressed':'false'}));
    const height=button('',()=>{state.height=3-state.height;paint(true);},'pill',{'aria-pressed':'false'});
    const compare=button('对照 30°',()=>{state.compare=!state.compare;paint(true);},'pill',{'aria-pressed':'true'});
    controls.append(dial.wrap,tag('div',{class:'control-row'},[...angleButtons,height,compare]));
    // One fixed scale for every frame and both pole heights.
    function paint(announce) {
      const h=55*state.height, origin=131, floor=226, top=floor-h;
      const length=TK.shadow(state.deg,state.height), end=origin+length*55;
      const base=TK.shadow(30,state.height), baseEnd=origin+base*55;
      const sunX=origin-57*Math.cos(state.deg*Math.PI/180),sunY=top-57*Math.sin(state.deg*Math.PI/180);
      scene.innerHTML=`<svg viewBox="0 0 490 276" aria-hidden="true">
        <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f4f7ff"/><stop offset="1" stop-color="#fffaf0"/></linearGradient>
        <pattern id="sun-grid" width="27.5" height="27.5" patternUnits="userSpaceOnUse"><path d="M27.5 0H0V27.5" fill="none" stroke="#5373ad" opacity=".12"/></pattern>
        <linearGradient id="shade"><stop stop-color="#2a58f0"/><stop offset="1" stop-color="#87a8f5"/></linearGradient></defs>
        <rect width="490" height="276" fill="url(#sky)"/><rect width="490" height="276" fill="url(#sun-grid)"/>
        <path d="M40 ${floor}H462" stroke="#8d9bbb" stroke-width="1.5"/>
        ${[0,1,2,3,4,5,6].map(i=>`<path d="M${origin+i*55} ${floor}v8" stroke="#a3aec5"/><text x="${origin+i*55}" y="251" text-anchor="middle" fill="#667791" font-size="12">${i} m</text>`).join('')}
        ${state.compare?`<path d="M${origin} ${floor-10}H${baseEnd.toFixed(2)}" stroke="#92703a" stroke-width="2" stroke-dasharray="5 5"/><path d="M${baseEnd.toFixed(2)} ${floor-26}V${floor}" stroke="#92703a" stroke-dasharray="3 3"/><text x="${baseEnd.toFixed(2)}" y="${floor-31}" text-anchor="middle" font-size="12" fill="#74571e">30° 对照</text>`:''}
        <path d="M${origin} ${floor}H${end.toFixed(2)}" stroke="url(#shade)" stroke-width="8" stroke-linecap="round"/>
        <path d="M${sunX.toFixed(2)} ${sunY.toFixed(2)}L${end.toFixed(2)} ${floor}" stroke="#bd7e20" stroke-width="1.8"/>
        <path d="M${origin} ${floor}V${top}" stroke="#112b5f" stroke-width="5" stroke-linecap="round"/>
        <circle cx="${sunX.toFixed(2)}" cy="${sunY.toFixed(2)}" r="14" fill="#ffd47d" stroke="#cc8b27" stroke-width="1.5"/>
        <circle cx="${end.toFixed(2)}" cy="${floor}" r="5" fill="#154cea" stroke="white" stroke-width="1.5"/>
        <text x="${origin-10}" y="${top+22}" text-anchor="end" fill="#213e71" font-weight="700" font-size="13">${state.height} m</text>
        <path d="M${end-25} ${floor}A25 25 0 0 1 ${end-25*Math.cos(state.deg*Math.PI/180)} ${floor-25*Math.sin(state.deg*Math.PI/180)}" fill="none" stroke="#bd7e20" stroke-width="1.4"/>
        <text x="463" y="30" text-anchor="end" fill="#74571e" font-weight="700" font-size="13">${state.deg}° · 高度角</text></svg>`;
      angleButtons.forEach((el,i)=>el.setAttribute('aria-pressed',String([30,45,60][i]===state.deg)));
      height.textContent=state.height===1?'杆高 1 m':'杆高 2 m';
      height.setAttribute('aria-label','杆高 '+state.height+' 米，点击切换');
      height.setAttribute('aria-pressed',state.height===2);
      compare.setAttribute('aria-pressed',state.compare);
      const answer=length.toFixed(2)+' 米';
      showResult('影长 · '+state.deg+'°'+(state.compare?' / 对照 '+base.toFixed(2)+' 米':''),answer,
        '光线、直杆和地面围出一个直角三角形。杆高不变时，光线越陡，杆顶的光线就越早碰到地面。影长 = 杆高 ÷ tan(太阳高度角)。');
      if(announce) changed(state.deg+' 度，杆高 '+state.height+' 米，影长 '+answer);
    }
    paint(false);
  }
};
const repeatCard = {
  id:'repeat', label:'场景英语', sub:'电话里没听清', series:'场景英语 · 英语合成示例', theme:'violet',
  question:'刚才没听清，怎么请对方再说一遍？',
  premise:'先听对方一句。轮到你时，试着说一句，再看示范。页面不录音，也不打分。',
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
      tag('span',{class:'call-dot','aria-hidden':'true',text:'●'}),
      tag('div',{},[tag('small',{text:c.label}),tag('strong',{text:c.role})]),
      tag('span',{class:'call-badge',text:'对话模拟'})
    ]);
    const message=tag('div',{class:'call-message'});
    const prompt=tag('div',{class:'call-prompt'});
    sceneContent.append(sceneTitle,message,prompt);
    scene.append(sceneContent);
    const tools=tag('div',{class:'call-tools'});
    const parts=tag('div',{class:'control-row phrase-parts','aria-label':'逐段重听'});
    const actions=tag('div',{class:'control-row'});
    const status=tag('p',{class:'micronote','aria-live':'polite',text:'合成英语示例 · 不会录音'});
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
        tag('p',{lang:state.caption?'en':'zh-CN',text:state.caption?(state.reply?c.answer:c.intro):'台词已隐藏 · 点击下方「显示台词」'})
      );
      if(state.caption) message.append(tag('small',{text:state.reply?c.answerZh:c.introZh}));
      prompt.replaceChildren(tag('small',{text:state.revealed?'示范 · 你可以这样说':'轮到你'}),tag('p',{lang:state.revealed?'en':'zh-CN',text:state.revealed?phrase:'刚才没听清？试着请对方再说一次。'}));
      sample.hidden=state.revealed;
      sampleAudio.hidden=reply.hidden=parts.hidden=!state.revealed;
      other.textContent='换场景 · '+TK.dialogue[1-state.scene].label;
      const currentText=state.revealed?'礼貌请求重复':state.phase==='your-turn'?'现在轮到你':'先听对方';
      showResult('听 · 说 · 对照',currentText,
        '漏听了刚才的话，可以礼貌地请对方重复；用 could you 和 please 表达请求。语音是合成示例，放慢版为同一音频变速。逐段重听是分开合成的，不等于自然语流。');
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
  id:'delay', label:'职场实用', sub:'两条任务谁要先催', series:'职场实用 · 简化排期模型', theme:'mint',
  question:'同样晚一天，哪件事会拖晚交付？',
  premise:'A、B 同时可开始。C 联合验证占 1 天，必须等 A、B 都完成。不计节假日、加班和资源冲突。',
  challenge:'如果 A、B 的基础工期互换？',
  answer:'不带任何延迟时，A 变成 4 天、B 变成 2 天，A 就变成瓶颈。试试「互换工期」，再分别增加 1 天核对。关键取决于谁最晚结束。',
  start:()=>({a:0,b:0,swapped:false}),
  mount(scene,controls,state) {
    const label=n=>n+' 天';
    const a=slider('delay-a','A · 资料确认晚开',state.a,0,4,label,(n,announce)=>{state.a=n;paint(announce);});
    const b=slider('delay-b','B · 环境准备晚开',state.b,0,4,label,(n,announce)=>{state.b=n;paint(announce);});
    const swap=button('互换工期',()=>{state.swapped=!state.swapped;paint(true);},'pill',{'aria-pressed':'false'});
    const preset=(delayA,delayB)=>{state.a=delayA;state.b=delayB;a.update(delayA);b.update(delayB);paint(true);};
    controls.append(a.wrap,b.wrap,tag('div',{class:'control-row'},[
      button('仅 A 晚 1 天',()=>preset(1,0),'pill'),
      button('仅 B 晚 1 天',()=>preset(0,1),'pill'),
      swap
    ]));
    function paint(announce) {
      const s=TK.schedule(state.a,state.b,state.swapped);
      const x=n=>77+42*n, y=[72,121,180];
      const points=(from,to,row)=>`M${x(from)} ${row}H${x(to)}`;
      const criticalA=s.critical.includes('A'), criticalB=s.critical.includes('B');
      const critical=s.critical==='AB'?'A、B 同时到达汇合点':s.critical+' 最晚到达汇合点';
      const segment=(start,end,row,name,critical)=>`<path d="M${x(start+0.15)} ${row}H${x(end-0.15)}" stroke="${critical?'#154cea':'#448775'}" stroke-width="26" stroke-linecap="round"/><text x="${x((start+end)/2)}" y="${row+5}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${name}</text>`;
      scene.innerHTML=`<svg viewBox="0 0 490 251" aria-hidden="true">
        <defs><linearGradient id="plan-bg" x2="1" y2="1"><stop stop-color="#f5fffa"/><stop offset="1" stop-color="#eef6f7"/></linearGradient></defs>
        <rect width="490" height="251" fill="url(#plan-bg)"/>
        ${Array.from({length:10},(_,i)=>`<path d="M${x(i)} 51V214" stroke="#c8ddda" stroke-dasharray="3 5"/><text x="${x(i)}" y="233" text-anchor="middle" fill="#48665f" font-size="12">${i}</text>`).join('')}
        <path d="M${x(5)} 43V212" stroke="#74695f" stroke-width="1.4" stroke-dasharray="4 5"/>
        <text x="${x(5)-5}" y="30" text-anchor="end" fill="#604c3c" font-size="12">基准交付 · 第 5 天</text>
        <path d="M${x(s.join)} 49V180M${x(s.endA)} 72H${x(s.join)}M${x(s.endB)} 121H${x(s.join)}" fill="none" stroke="#45647c" stroke-width="1.6"/>
        <path d="${points(0,state.a,72)} ${points(0,state.b,121)}" fill="none" stroke="#858f9a" stroke-width="3" stroke-dasharray="3 4"/>
        ${segment(state.a,s.endA,72,'A',criticalA)} ${segment(state.b,s.endB,121,'B',criticalB)} ${segment(s.join,s.delivery,180,'C',true)}
        <path d="M${x(s.delivery)} 159V201" stroke="#154cea" stroke-width="2"/><circle cx="${x(s.delivery)}" cy="180" r="5" fill="#9ff1d2" stroke="#154cea" stroke-width="1.4"/>
        <text x="27" y="78" fill="#274c44" font-size="13">资料</text><text x="27" y="127" fill="#274c44" font-size="13">环境</text><text x="27" y="186" fill="#274c44" font-size="13">验证</text>
        <text x="27" y="233" fill="#274c44" font-size="12">天</text>
      </svg>`;
      swap.setAttribute('aria-pressed',state.swapped);
      showResult('交付日 · '+(s.delivery===5?'与基准相同':'比基准晚 '+(s.delivery-5)+' 天'),'第 '+s.delivery+' 天',
        'A 在第 '+s.endA+' 天完成（工期 '+s.durationA+' 天），B 在第 '+s.endB+' 天完成（工期 '+s.durationB+' 天）。'+critical+'，所以 C 在第 '+s.join+' 天开工，再用 1 天交付。');
      if(announce)changed(critical+'，第 '+s.delivery+' 天交付。');
    }
    paint(false);
  }
};
const cards=[shadowCard,repeatCard,delayCard];
