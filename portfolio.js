const profile = window.securityPortfolio;
const $ = selector => document.querySelector(selector);
const icons = {
  network: '<rect x="9" y="2" width="6" height="5" rx="1"/><path d="M12 7v5M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4M6 8l3 2-3 2m6 0h5"/>',
  pulse: '<path d="M2 12h5l3-9 4 18 3-9h5"/>',
  logs: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h.1m0 4H7m0 4h.1M11 8h6m-6 4h6m-6 4h4"/>'
};
function element(tag, text, cls){
  const e = document.createElement(tag);
  if (cls) e.className=cls;
  if (text) e.textContent=text;
  return e;
}
function link(text, url){
  const a=element('a',text+' ↗');
  const parsed=new URL(url);
  if(parsed.protocol!=='https:') throw Error('Use a public HTTPS address');
  a.href=parsed.href;
  return a;
}
function card(item){
  if (!['project','lab'].includes(item.type) || !item.title || !item.summary) throw Error('Missing title, summary or type');
  const lab=item.type==='lab';
  const box=element('article',null,item.type);
  box.dataset.type=item.type;
  const head=element('div',null,'card-top');
  const symbol=element('div',null,'symbol');
  const path=Object.hasOwn(icons,item.icon)?icons[item.icon]:icons[lab?'pulse':'network'];
  symbol.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg>';
  head.append(symbol,element('span',lab?'Lab':'Project','type'));
  if(item.area)head.append(element('span',item.area,'area'));
  box.append(head,element('h3',item.title),element('p',item.summary));
  const tags=element('div',null,'tags');
  for(const tag of item.tools||[]) tags.append(element('span',tag));
  box.append(tags);
  const actions=element('div',null,'actions');
  actions.append(link(item.label||(lab?'Open lab':'Open project'),item.url));
  if(item.source) actions.append(link('Source code',item.source));
  box.append(actions);
  if(item.notes){
    const details=element('details');
    details.append(element('summary',lab?'Lab notes':'Project notes'),element('p',item.notes));
    box.append(details);
  }
  return box;
}

$('.brand span').textContent=profile.name;
$('#bio').textContent=profile.intro;
$('#resume').href=profile.resume;
const cards=[];
for(const item of profile.work){
  try{cards.push(card(item))}
  catch(error){console.error('Check content.js entry',item.title,error)}
}
if(cards.length) $('#work').replaceChildren(...cards);
const filters=[...document.querySelectorAll('#filters button')];
$('#filters').hidden=!cards.length;
for(const button of filters){
  const type=button.dataset.type;
  button.hidden=type!=='all'&&!cards.some(c=>c.dataset.type===type);
  button.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    cards.forEach(c=>c.hidden=type!=='all'&&type!==c.dataset.type);
    $('#count').textContent=cards.filter(c=>!c.hidden).length+' entries shown';
  };
}
const v=profile.volunteer;
$('#experience').append(element('div',v.dates,'dates'),element('h3',v.role),element('strong',v.organization),element('p',v.description));
$('#courses').append(element('h3','Selected coursework'));
for(const [course,provider] of profile.courses){
  const row=element('div',null,'course');
  row.append(element('strong',course),element('span',provider));
  $('#courses').append(row);
}
$('#courses').append(link('All training',profile.training));
const email=element('a',profile.email);
email.href='mailto:'+profile.email;
const topLink=element('a','Back to top ↑');
topLink.href='#top';
$('#links').replaceChildren(email,link('LinkedIn',profile.linkedin),link('GitHub',profile.github),link('Résumé',profile.resume),topLink);

function menu(open){
  $('#toggle').setAttribute('aria-expanded',String(open));
  $('#toggle').textContent=open?'×':'☰';
  $('#menu').classList.toggle('open',open);
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))menu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#menu').classList.contains('open')){menu(false);$('#toggle').focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)});
