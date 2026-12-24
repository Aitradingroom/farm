/* AITR: one small wooden "tok" for every tap, the same everywhere. Off/on = localStorage aitr-snd (the hand button in the Greenhouse) */
(()=>{let A=null,B=null,last=0;const on=()=>{try{return localStorage.getItem('aitr-snd')!=='0'}catch(_){return true}};
const tok=window.aitrTok=force=>{if(!force&&!on())return;try{A=A||new(window.AudioContext||window.webkitAudioContext)();if(A.state!=='running')A.resume().catch(()=>{});const t=A.currentTime+.002;
 if(!B){const n=Math.round(A.sampleRate*.018);B=A.createBuffer(1,n,A.sampleRate);const d=B.getChannelData(0);let s=7;for(let i=0;i<n;i++){s=(s*16807)%2147483647;d[i]=(s/1073741823.5-1)*Math.exp(-i/(A.sampleRate*.0028))}}
 const s=A.createBufferSource(),bp=A.createBiquadFilter(),g=A.createGain();s.buffer=B;bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=.8;g.gain.value=.5;s.connect(bp).connect(g).connect(A.destination);s.start(t);
 const o=A.createOscillator(),q=A.createGain();o.type='triangle';o.frequency.setValueAtTime(1250,t);o.frequency.exponentialRampToValueAtTime(480,t+.03);q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(.2,t+.002);q.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(q).connect(A.destination);o.start(t);o.stop(t+.06)}catch(_){}};
const HIT='button,a,summary,select,label,input,textarea,[role=button],[data-tok],canvas,.stage';
document.addEventListener('click',e=>{const t=e.target;if(!e.isTrusted||!t||!t.closest||t.closest('#snd')||!t.closest(HIT))return;const n=performance.now();if(n-last<45)return;last=n;tok()},true)})();
