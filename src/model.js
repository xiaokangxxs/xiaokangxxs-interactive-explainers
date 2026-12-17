const TK = (() => {
  function shadow(deg, height) {
    if (!Number.isInteger(deg) || deg < 20 || deg > 80 || ![1, 2].includes(height)) throw new RangeError('shadow inputs');
    return height / Math.tan(deg * Math.PI / 180);
  }
  function schedule(a, b, swapped) {
    if (![a, b].every(n => Number.isInteger(n) && n >= 0 && n <= 4)) throw new RangeError('schedule delays');
    const [durationA, durationB] = swapped ? [4, 2] : [2, 4];
    const endA = durationA + a, endB = durationB + b, join = Math.max(endA, endB);
    return {durationA, durationB, endA, endB, join, delivery:join+1, slackA:join-endA, slackB:join-endB,
            critical:endA === endB ? 'AB' : endA > endB ? 'A' : 'B'};
  }
  const dialogue = [
    {label:'酒店前台', role:'前台', intro:'Your meeting is in room fifteen.', introZh:'您的会议在 15 号房间。', answer:'Sure. Room fifteen.', answerZh:'当然。15 号房间。', track:'hotel'},
    {label:'火车站', role:'车站工作人员', intro:'The train leaves from platform nine.', introZh:'列车从 9 号站台发车。', answer:'Of course. Platform nine.', answerZh:'当然。9 号站台。', track:'station'}
  ];
  return {shadow,schedule,dialogue};
})();
if (typeof module !== 'undefined') module.exports = TK;
