const postId = '2135822867350560770';
const post = 'https://x.com/monokern/status/' + postId;
const get = selector => document.querySelector(selector);
get('#post').href = post;
const input = get('input');
const panels = ['#link','#follow','#links'].map(get);
const key = 'kits_' + postId;
function read(name) {
  return Number(document.cookie.split('; ').find(item => item.startsWith(name+'='))?.split('=')[1]) || 0;
}
function save(name,value) {
  document.cookie = name+'='+value+'; Path=/; Max-Age=31536000; SameSite=Lax';
  if(read(name)!==value) get('#saved').textContent='This session only';
}
let deadline = read('kits_until');
if(!deadline){
  deadline = Date.now()+12*3600000;
  save('kits_until',deadline);
}
function tick(){
  const remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
  const digits = [Math.floor(remaining/3600),Math.floor(remaining/60)%60,remaining%60]
    .map(n=>String(n).padStart(2,'0'));
  document.querySelectorAll('#clock b').forEach((el,i)=>el.textContent=digits[i]);
  get('#status').textContent=remaining?'Session timer':'Time elapsed';
}
tick();
setInterval(tick,1000);
let opened = Boolean(read(key+'_opened'));
let page = Math.min(3,read(key)) || 1;
function show(next,focus=true){
  page=next;
  save(key,page);
  panels.forEach((panel,index)=>panel.hidden=index+1!==page);
  document.querySelectorAll('.bars i').forEach((bar,index)=>{
    bar.className=page===3 || index+1<page?'filled':index+1===page?'active':'';
  });
  get('#step').textContent='Step '+page+' of 3';
  get('#done').textContent=(page===3?3:page-1)+' of 3 done';
  get('#back').hidden=page===1;
  get('#confirm').hidden=!opened;
  if(focus) panels[page-1].querySelector('h2').focus({preventScroll:true});
}
function validate(){
  const value=input.value.trim();
  let valid=false;
  try {
    const url=new URL(/^https?:\/\//i.test(value)?value:'https://'+value);
    valid=['x.com','www.x.com','twitter.com','www.twitter.com'].includes(url.host)
      && !url.username && !url.password
      && url.pathname.toLowerCase().replace(/\/$/,'')==='/monokern/status/'+postId;
  } catch {}
  get('form .primary').disabled=!valid;
  get('small').textContent=value&&!valid?'Use the link from the post above.':'';
  return valid;
}
input.addEventListener('input',validate);
get('#paste').onclick=async()=>{
  try {
    input.value=await navigator.clipboard.readText();
    validate();
  } catch {
    input.focus();
    get('small').textContent='Paste the link manually in the field above.';
  }
};
get('form').onsubmit=event=>{
  event.preventDefault();
  if(validate()) show(2);
};
get('#intent').onclick=()=>{
  opened=true;
  save(key+'_opened',1);
  get('#confirm').hidden=false;
};
get('#confirm').onclick=()=>{if(opened)show(3)};
get('#back').onclick=()=>show(page-1);
if(page>1 || opened) input.value=post;
validate();
show(page,false);

// Recorded results for the same brief from both local route.py scripts.
const tabs = document.querySelectorAll('.switch button');
function demo(index){
  const count = index ? 40 : 49;
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===index)));
  get('.matrix').replaceChildren(...Array.from({length:count},()=>document.createElement('b')));
  get('#report').textContent = '3 of '+count+' skills selected';
}
tabs.forEach((tab,index)=>tab.onclick=()=>demo(index));
demo(0);
