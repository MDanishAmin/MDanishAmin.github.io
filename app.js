const $ = id => document.getElementById(id);
function menu(open){
  $('nav').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',String(open));
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('nav').onclick=()=>menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
// Dark by default. Remember the visitor's choice if storage is available.
const themeButton = document.querySelector('#theme');
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  themeButton.textContent = mode === 'light' ? '☾' : '☀';
}
try { setTheme(localStorage.getItem('portfolioTheme') || 'dark'); }
catch { setTheme('dark'); }
themeButton.onclick = () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(next);
  try { localStorage.setItem('portfolioTheme', next); } catch {}
};

const title = document.querySelector('#role');
const primary = title.textContent; title.parentElement.setAttribute("aria-label",primary);
const roles = JSON.parse(title.dataset.roles);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pauseButton = document.querySelector('#pause');
let current, letters, deleting, timer;

function typeRole() {
  const role = roles[current];
  letters += deleting ? -1 : 1;
  title.textContent = role.slice(0, letters);
  let delay = deleting ? 31 : 66;
  if (letters === role.length) {
    deleting = true;
    delay = current === 0 ? 4200 : 1900;
  } else if (letters === 0) {
    current = (current + 1) % roles.length;
    deleting = false;
    delay = 180;
  }
  timer = setTimeout(typeRole, delay);
}

function setPlaying(playing) {
  clearTimeout(timer);
  title.classList.toggle('typing', playing);
  document.documentElement.dataset.playing = playing ? 'yes' : 'no';
  pauseButton.textContent = playing ? 'Pause motion' : 'Play motion';
  pauseButton.setAttribute('aria-label', pauseButton.textContent);
  pauseButton.onclick = () => setPlaying(!playing);
  title.textContent = primary;
  if (playing) {
    current = letters = 0;
    deleting = false;
    typeRole();
  }
}
setPlaying(!motion.matches);
motion.addEventListener('change', () => setPlaying(!motion.matches));
if(!motion.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      if(document.documentElement.dataset.playing === "yes") entry.target.animate([{opacity:.55,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('section').forEach(s=>observer.observe(s));
}

const site=JSON.parse($('profile-data').textContent);
const terminal=$('shell'), walker=$('walker'), input=$('input'), log=$('log');
const actions={
 help:'whoami · skills · projects · certifications · homelab · contact · clear · exit',
 whoami:site.name+' — '+site.roles[0]+'\n'+site.intro,
 skills:site.skills.map(s=>s.join(' — ')).join('\n'),
 projects:site.projects.map((p,i)=>(i+1)+'. '+p.title+'\n'+p.stack).join('\n\n'),
 certifications:site.credentials.map(c=>c.join(' · ')).join('\n'),
 homelab:'I’m setting up a home lab to practice Linux administration and self-hosting. My portfolio currently runs on GitHub Pages.',
 contact:site.email+'\n'+site.linkedin+'\n'+site.github
};
function openShell(){terminal.showModal();input.focus()}
$('launch').onclick=openShell;
$('close').onclick=()=>terminal.close();
terminal.onclick=e=>{if(e.target===terminal)terminal.close()};
let hide;
function run(raw){
 const key=raw.toLowerCase().trim();input.value='';
 if(!key)return;
 if(key==='exit'){terminal.close();return}
 if(key==='clear'){log.textContent='';input.focus();return}
 if(key==='penguin'){
  terminal.close();document.querySelector('.hero').scrollIntoView({block:'nearest'});
  clearTimeout(hide);walker.classList.remove('go','still');walker.style.display='block';walker.removeAttribute('hidden');
  void walker.getBoundingClientRect();
  if(motion.matches||document.documentElement.dataset.playing==='no'){
    walker.classList.add('still');hide=setTimeout(()=>walker.style.display='none',3500);
  }else walker.classList.add('go');
  return;
 }
 const line=document.createElement('b');line.textContent='\n~ $ '+key+'\n';log.append(line);
 log.append((Object.hasOwn(actions,key)?actions[key]:'Unknown command. Try help.')+'\n');
 log.scrollTop=log.scrollHeight;input.focus();
}
walker.addEventListener('animationend',e=>{if(e.animationName==='cross')walker.style.display='none'});
$('command').onsubmit=e=>{e.preventDefault();run(input.value)};
for(const c of ['whoami','skills','projects','certifications','homelab','contact','clear']){
 const btn=document.createElement('button');btn.textContent=c;btn.onclick=()=>run(c);$('shortcuts').append(btn)
}
document.addEventListener('visibilitychange',()=>{
 document.documentElement.classList.toggle('idle',document.hidden);
 if(document.hidden)clearTimeout(timer);else if(document.documentElement.dataset.playing==='yes')typeRole();
});
// Keep a clear rectangle around the heading, even when it wraps or fonts change.
const hero=document.querySelector('.hero'), heading=$('name');
function protectName(){
 const rect=heading.getBoundingClientRect();
 for(const side of document.querySelectorAll('.network')){
  const box=side.getBoundingClientRect();
  const top=rect.top-box.top-24, bottom=rect.bottom-box.top+24;
  const inset=side.classList.contains('right')?box.right-rect.right:rect.left-box.left;
  const limit=Math.max(0,inset-22);
  side.style.clipPath='polygon(0 0,100% 0,100% '+top+'px,'+limit+'px '+top+'px,'+limit+'px '+bottom+'px,100% '+bottom+'px,100% 100%,0 100%)';
 }
}
const sizeObserver=new ResizeObserver(protectName);
sizeObserver.observe(heading);sizeObserver.observe(hero);protectName();
const visibleParts=new IntersectionObserver(entries=>{
 for(const e of entries)e.target.classList.toggle('inview',e.isIntersecting);
});
document.querySelectorAll('.network').forEach(svg=>visibleParts.observe(svg));
