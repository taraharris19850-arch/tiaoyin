/* 腹部弹性 · 跳音
   老师只改这一张表。改完刷新浏览器即可，不用动模型。
   时间单位是秒。一圈默认 15 秒，自己循环。

   八分音符 0.5 秒 = 每分钟 60 拍。
   每个音：t 是音头，rise 是鼓到最满要多久，end 是从音头算起、收回去的时刻。
   end 比两个音的间隔短，肚子才是「弹一下就松开」，不是一直绷着。
   bulge 是肌腹向两侧变厚的最大距离，单位米。0.024 就是每一侧 2.4 厘米。
   比真人跳音夸张，正面才看得见轮廓变宽。腱划不跟着动。

   长音 hold 不放进 pulses，所以不会亮。
*/
window.TIAOYIN = {
  duration: 15,
  title: '腹部弹性训练（跳音）状态',
  mark: '发声解剖',

  pulses: [
    { t: 1.5, rise: 0.18, end: 0.35, n: '1', syl: '咪', group: 0 },
    { t: 2.0, rise: 0.18, end: 0.35, n: '3', syl: '咪', group: 0 },
    { t: 2.5, rise: 0.18, end: 0.35, n: '5', syl: '咪', group: 1 },
    { t: 3.0, rise: 0.18, end: 0.35, n: '3', syl: '咪', group: 1 },
    { t: 3.5, rise: 0.18, end: 0.35, n: '1', syl: '嘛', group: 2 },
    { t: 4.0, rise: 0.18, end: 0.35, n: '3', syl: '嘛', group: 2 },
    { t: 4.5, rise: 0.18, end: 0.35, n: '5', syl: '嘛', group: 3 },
    { t: 5.0, rise: 0.18, end: 0.35, n: '3', syl: '嘛', group: 3 },
  ],

  /* 长音。t 对齐第 8 个八分音符的下一拍，dur 两拍 = 2 秒 */
  hold: { t: 5.5, dur: 2.0, n: '1 -' },

  /* 跟着每个音亮一下的肌肉。写英文名里连续的一段即可。 */
  pulseMuscles: ['rectus abdominis', 'external abdominal oblique'],

  /* 留在画面里，不跟着弹。 */
  steadyMuscles: ['diaphragm'],

  /* 肌腹向两侧变厚的最大距离（米）。腱划不动。 */
  bulge: 0.024,

  /* 每个音上肚子来回震的次数，每秒几次。 */
  tremorHz: 9,

  /* 开头 1.5 秒里，膈肌穹窿下降多少（米）。八个音期间不再动。 */
  diaphragm: 0.016,

  /* 和画面同一条时间。1.5 秒处才是第一声咪。 */
  voice: 'voice.m4a',
};
