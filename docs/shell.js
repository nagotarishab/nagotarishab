'use strict';
// Fixed commands only. Everything typed stays in this tab.
const log = document.querySelector('#log');
const input = document.querySelector('#prompt');
const stage = document.querySelector('#stage');
const github = 'https://github.com/nagotarishab/';
const commands = ['help','whoami','trace','projects','skills','contact','bloom','collision','replay','play','activity','clear','pspsps','pet','tuna','yarn'];
const routes = {bloom:'lab/', collision:'lab/#collision', replay:'replay/', play:'arcade/'};
const previous = [];
let cursor = 0, session = 0;
const cat = document.querySelector('#cat');
const summon = document.querySelector('#summon');
const sprite = document.querySelector('#cat-sprite');
const meow = document.querySelector('#meow');
const hearts = document.querySelector('#hearts');
const reactions = {
  pet:['Prrrr. That fixed the latency.', 'One more scratch behind the ears?', 'I just made you a biscuit.'],
  tuna:['Tuna received. Can you resend it?', 'No duplicates found. Send more.', 'I was told this was an endless stream.'],
  yarn:['I caught a thread! Was it important?', 'I may have tangled the event loop.', 'Race condition? I won.']
};
const counts = {pet:0, tuna:0, yarn:0};
const gift = document.querySelector('#gift');
const keepsake = document.querySelector('#keepsake');
const board = document.querySelector('#pet-board');
const savedGift = 'cache.windowSeat.v1';
function crown() {
  cat.classList.add('king');
  keepsake.hidden=false;
  hearts.textContent='♥♥♥';
  cat.querySelectorAll('#cat-actions [data-paw]').forEach(b=>b.classList.add('done'));
}
try {
  if(localStorage.getItem(savedGift)==='earned') crown();
} catch { /* The gift also works without storage. */ }
keepsake.onclick=()=>gift.showModal();
document.querySelector('#gift-close').onclick=()=>gift.close();
function showCat(show) {
  board.hidden = !show;
  cat.hidden = !show;
  log.hidden = show;
  summon.setAttribute('aria-expanded',String(show));
  if(!show && location.hash==='#cache') history.replaceState(null,'',location.pathname+location.search);
}
function greet(action) {
  let line = cat.classList.contains('king') ? 'Your gift is still here. Try sudo, too.' : 'I guard the server. Try all three buttons.';
  showCat(true);
  if (Object.hasOwn(counts,action)) {
    const choices = reactions[action];
    line = choices[counts[action]++ % choices.length];
    const level = cat.classList.contains('king') ? 3 : Object.values(counts).filter(Boolean).length;
    hearts.textContent = '♥'.repeat(level)+'♡'.repeat(3-level);
    cat.querySelector('#cat-actions [data-paw="'+action+'"]').classList.add('done');
    const won = level===3 && !cat.classList.contains('king');
    if(won) {
      crown();
      try { localStorage.setItem(savedGift,'earned'); } catch { /* Session only. */ }
      line = 'Three hearts! Open your gift or try sudo.';
      gift.showModal();
    }
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      sprite.animate([{transform:'translateY(0)'},{transform:'translateY(-6px) rotate(-5deg)'},{transform:'translateY(0)'}],{duration:340});
      const treat = document.createElement('span');
      treat.textContent = won ? '✨' : {pet:'🧡', tuna:'🐟', yarn:'🧶'}[action];
      treat.setAttribute('aria-hidden','true');
      sprite.append(treat);
      treat.animate([{transform:'translate(0,10px)',opacity:1},{transform:'translate(8px,-20px)',opacity:0}],{duration:850}).onfinish=()=>treat.remove();
    }
  }
  meow.textContent = line;
}
cat.querySelectorAll('[data-paw]').forEach(b=>b.onclick=()=>greet(b.dataset.paw));
document.querySelector('#cat-close').onclick=()=>{showCat(false);input.focus()};
document.addEventListener('keydown',e=>{
  if (e.key==='Escape'&&!gift.open&&!cat.hidden) {showCat(false);input.focus()}
});
function print(text, cls='', href='') {
  const row = document.createElement('div');
  row.className = cls;
  if (href) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = text + ' ↗';
    row.append(link);
  } else row.textContent = text;
  log.append(row);
  while (log.childElementCount>100) log.firstElementChild.remove();
  log.scrollTop = log.scrollHeight;
}
function reset() {
  showCat(false);
  log.replaceChildren();
  stage.textContent='';
  input.value='';
  session++;
}
function trace(n) {
  const steps = [
    ['01 / Put()', 'MiniDB gives the write a sequence number.'],
    ['02 / MemTable', 'The active table stores the key and value in memory.'],
    ['03 / Freeze', 'When the buffer fills, new writes switch to a fresh table.'],
    ['04 / SSTable', 'A background worker writes sorted entries to disk.']
  ];
  steps.forEach(([name, text], i) => {
    setTimeout(() => {
      if(n!==session) return;
      stage.textContent=name;
      print(name+'  '+text, 'phase');
      if(i===3) print('Read the C++ implementation','',github+'Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/db_impl.cc#L30-L211');
    },matchMedia('(prefers-reduced-motion: reduce)').matches?0:i*780);
  });
}
async function run(value) {
  const cmd = value.trim().toLowerCase().replace(/^\.\//,'') || 'help';
  previous.push(cmd);
  cursor = previous.length;
  input.value='';
  stage.textContent='';
  const n = ++session;
  if (cmd==='clear') {reset();return}
  if (['pspsps','cat','cache','pet','tuna','yarn'].includes(cmd)) {
    greet(cmd);
    return;
  }
  showCat(false);
  print(cmd,'cmd');
  if(Object.hasOwn(routes,cmd)){ location.assign(routes[cmd]); return }
  switch(cmd){
    case 'help': print('whoami · skills · projects · contact · activity\ntrace     Follow a MiniDB write\nbloom     Test a key     | collision  Find a false hit\nreplay    Crash a worker | play       Packet Rush\nclear     Clear the screen');break;
    case 'whoami': print('Rishab Nagota · Software engineer in India. I work on storage engines, streaming systems and tools for querying data.');break;
    case 'trace': trace(n);break;
    case 'projects':
      for(const [name,desc] of [['Mini-DB','C++ storage engine'],['Log-Monitoring-System','Kafka pipeline'],['Smart-SQL-Assistant','SQL generation and evaluation'],['RSS-Feed-Aggregator','Concurrent polling in Go'],['Mini-Elixir','Team compiler project'],['EEG_Analysis','Graph features for brain signals']]) print(name+' · '+desc,'',github+name);
      break;
    case 'skills': print('Storage    C++20 · PostgreSQL · MongoDB\nStreaming  Java · Kafka · Docker · Grafana\nWeb        Go · Node.js · React · TypeScript\nData       Python · NumPy · NetworkX');break;
    case 'contact':
      print('Email Rishab','','mailto:rishabnagota@gmail.com');
      print('LinkedIn','','https://www.linkedin.com/in/rishab-nagota/');
      print('GitHub','',github);break;
    case 'activity':
      try{
        const response=await fetch('activity.json');
        const days=await response.json();
        if(n!==session)return;
        const peak=days.reduce((a,b)=>a.count>b.count?a:b);
        print(days.reduce((sum,day)=>sum+day.count,0)+' contributions · '+days[0].date+' to '+days.at(-1).date+'\nBusiest day · '+peak.date+' ('+peak.count+')');
        print('Play the calendar in Packet Rush','','arcade/');
      }catch{if(n===session)print('View the contribution graph on GitHub','',github)}
      break;
    case 'sudo':
      print(cat.classList.contains('king') ?
        'Purrmission granted. You can now open the fridge.\n/fridge contains 47 cans of tuna and one suspiciously warm laptop.' :
        'Permission denied. The administrator is asleep. Try pspsps.', 'phase');
      break;
    default: print('Unknown command. Try help or press Tab to complete a command.','hint');
  }
}
document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();run(input.value)});
document.querySelector('#clear').onclick=()=>{reset();input.focus()};
document.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>run(b.dataset.cmd));
input.addEventListener('keydown',e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
    e.preventDefault();
    cursor=Math.max(0,Math.min(previous.length,cursor+(e.key==='ArrowUp'?-1:1)));
    input.value=previous[cursor]||'';
  }
  if(e.key==='Tab'&&!e.shiftKey&&input.value){
    const list=commands.filter(c=>c.startsWith(input.value.toLowerCase()));
    if(list.length===1&&input.value!==list[0]){e.preventDefault();input.value=list[0]}
  }
});
if(location.hash==='#trace')run('trace');
if(location.hash==='#cache')run('pspsps');
window.addEventListener('hashchange',()=>{if(location.hash==='#cache')run('pspsps');else showCat(false)});
