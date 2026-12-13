(()=>{
'use strict';
'use strict';
const urls={"adora": "https://www.adorabled.com/", "pomona": "https://villa-pomona-bled.com/", "isak": "https://isakzvegelj.com/", "gallery": "https://gallerybled.com/", "maxis": "https://maxisbled.com/", "breakfast": "https://adorabreakfast.com/", "zakistar": "https://try.zakistar.com/"};
const art=[["GO-P001", "Roses in a dark frame", "The framed painting of pink, white and yellow roses.", [["sculpture_IMG_8390", 1200, 900, "108 117 996 648"]]], ["GO-P002", "Surreal rotunda and floating figures", "The painting of a domed interior with floating figures.", [["sculpture_IMG_8406", 900, 1200, "0 96 900 888"]]], ["GO-P003", "Portrait of a white-haired man", "The dark portrait in the brown and gold frame.", [["sculpture_IMG_8407", 900, 1200, "225 360 621 660"]]], ["GO-P004", "Alpine lake and church landscape", "The mountain landscape with a lake, church tower and bridge in an ornate gold frame.", [["sculpture_IMG_8411", 1200, 900, "0 0 1200 900"], ["sculpture_IMG_8410", 900, 1200, "45 0 792 1152"]]], ["GO-P005", "Seaside town and boats", "The coastal town painting with blue sea in the large foreground frame.", [["painting_IMG_8450", 1200, 900, "12 45 1164 846"]]], ["GO-P006", "White horse in a landscape", "The white horse painting in the front-right frame, not the tree painting behind it.", [["sculpture_IMG_8398", 1200, 900, "408.00000000000006 486.00000000000006 696 414"]]], ["GO-P007", "Yellow tiger on a dark background", "The painting of the yellow tiger. A foreground object obscures part of the left edge.", [["sculpture_IMG_8413", 1200, 900, "144 0 1056 900"]]], ["GO-S001", "Lady Justice in a green-toned dress", "The tall blindfolded figure holding scales, wearing a green-toned dress.", [["sculpture_IMG_8395", 900, 1200, "243.00000000000003 120 549 1056"]]], ["GO-S002", "Gold-and-black decorative bull", "The large gold-and-black bull in the foreground. The woman behind it is a separate work.", [["painting_IMG_8400", 900, 1200, "22.5 480 855 468"]]], ["GO-S003", "Seated dog with a collar", "The tall seated dog with long ears and a ring on its collar.", [["painting_IMG_8420", 900, 1200, "225 120 351 1080"]]], ["GO-S004", "Horse and rider", "The large horse and rider in the foreground, not the bust or small figures behind and below it.", [["painting_IMG_8393", 1200, 900, "156 0 912 900"]]], ["GO-S005", "Rhinoceros", "The large brown rhinoceros on the cabinet. Its nose extends beyond the original photo.", [["painting_IMG_8392", 1200, 900, "360 396 840 414"]]], ["GO-S006", "Pale seated lion", "The pale lion with a mane, seated on a rectangular base in the foreground.", [["painting_IMG_8396", 900, 1200, "225 204.00000000000003 423 972.0000000000001"]]], ["GO-S007", "Bearded man’s head", "The bearded head on the small rectangular stone-coloured base.", [["painting_IMG_8399", 900, 1200, "207 156 522 816.0000000000001"]]], ["GO-S008", "Sculpted hand on a plate", "The metal-coloured hand on the rectangular barred plate, lying in the foreground.", [["painting_IMG_8401", 900, 1200, "207 468 594 516"]]], ["GO-S009", "Figure holding a child", "The large dark figure holding a child at the right of the photograph.", [["painting_IMG_8402", 900, 1200, "495.00000000000006 54 405 744"]]], ["GO-S010", "Horse with lowered head — left", "The left foreground horse with its head lowered, on the rectangular base.", [["painting_IMG_8403", 900, 1200, "135 528 387 672.0000000000001"]]], ["GO-S011", "Horse with raised head — right", "The right foreground horse with its head raised, on the reddish base.", [["painting_IMG_8403", 900, 1200, "432 540 387 660"]]], ["GO-S012", "Standing horse", "The large standing horse at the front right on an oval base.", [["painting_IMG_8404", 900, 1200, "432 336.00000000000006 468 768"]]], ["GO-S013", "Standing male figure", "The tall dark male figure in the centre, with its head lowered.", [["painting_IMG_8405", 900, 1200, "333 288 342 888"]]], ["GO-S014", "Lady Justice on a round base", "The dark figure holding scales and a sword, standing on a round base.", [["sculpture_IMG_8397", 900, 1200, "198 36 477 1116"]]], ["GO-S015", "Winged figure with a raised arm", "The winged figure at the left, not the rhinoceros beside it.", [["painting_IMG_8392", 1200, 900, "72 117 324 666"]]], ["GO-S016", "Woman holding fruit", "The coloured female figure with grapes and fruit behind the bull. The lower part is obscured in the source photo.", [["painting_IMG_8400", 900, 1200, "324 0 297 576"]]]];
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],stage=$('#stage'),urlFor=name=>'/design26/photos/'+(name.includes('.')?name:name+'.webp'),num=n=>String(n).padStart(2,'0');
const titles={adora:'Villa Adora',pomona:'Villa Pomona',isak:'Isak Žvegelj',gallery:'Galerija Omerzel',maxis:'Maxis Penthouse'};
const key='gallery',live=urls[key],siteName=titles[key];
const routes={
 adora:{hotel:'The hotel',rooms:'Rooms & suites',dining:'Dining',events:'Private stays',contact:'Contact'},
 pomona:{bedrooms:'Stays',garden:'Pool & sauna',gallery:'Gallery',visit:'Location',contact:'Contact'},
 isak:{about:'About',results:'Results',media:'Media',projects:'Websites',creator:'Creator',contact:'Work with me'},
 gallery:{collection:'Collection',about:'About',visit:'Plan a visit',contact:'Contact'},
 maxis:{'stay-info':'Apartment',gallery:'Gallery',reviews:'Reviews',visit:'Bled guide',book:'Check dates'}
}[key];
const purposes={adora:'Plan a stay',pomona:'Plan a stay',isak:'Work with me',gallery:'Collection',maxis:'Check dates'};
const addresses={adora:['Cesta svobode 35','evita.vilebled@gmail.com','+386 51 603 858'],pomona:['Črtomirova ulica 2','info@villa-pomona-bled.com'],gallery:['Cesta svobode 19','info@gallerybled.com','+386 40 855 755'],maxis:['Prešernova cesta 15','info@maxisbled.com']};
document.body.dataset.site=key;
stage.classList.add(key);

const paths={
 arrow:'M3 12h18m-7-7 7 7-7 7',north:'M5 19 19 5M6 5h13v13',left:'M21 12H3m7-7-7 7 7 7',
 down:'M12 3v18m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
 zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 waves:'M2 11Q4 8 7 11T12 11T17 11T22 11 M2 16Q4 13 7 16T12 16T17 16T22 16',
 tick:'M4 12l5 5L20 6',
 pin:'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0ZM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
 bed:'M2 20V6m0 11h20v3m0-4v-3a3 3 0 0 0-3-3H11v7M6.5 9a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 car:'M3 18v2m18-2v2M2 17v-6l3-6h14l3 6v6H2Zm0-6h20M6 14h2m8 0h2',
 guests:'M9 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6M2 20c0-9 14-9 14 0m0-16c4 0 4 6 0 6m2 4q4 1 4 6',
 clock:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20m0 4v6l4 2'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'}
function link(url,label,cls=''){if(url.startsWith(live)&&url!==live&&['cta','under','inline'].includes(cls)) return heroLink(url,label,cls);return '<a target="_blank" rel="noopener noreferrer" href="'+url+'" class="'+cls+'">'+label+'</a>'}
const el=(tag,cls,contents)=>'<'+tag+' class="'+cls+'">'+contents+'</'+tag+'>';
const div=(cls,c)=>el('div',cls,c), pic=(src,alt,cls='')=>'<img src="'+urlFor(src)+'" alt="'+alt+'" class="'+cls+'">';
const label=s=>el('p','eyebrow',s), title=s=>el('h2','title',s), body=s=>el('p','body',s);
const cta=(href,txt)=>link(href,txt+ico('arrow'),'cta');
function masthead(brand,nav){return el('header','mast',div('brand',brand)+el('nav','',nav.map(([text,href])=>link(href,text)).join('')))}
function controls(len){return div('arrows','<button data-dir="-1" aria-label="Previous view">'+ico('left')+'</button><span><b data-index>01</b> / '+num(len)+'</span><button data-dir="1" aria-label="Next view">'+ico('arrow')+'</button>')}
function pick(opts,cls='tabs'){return div(cls,opts.map((t,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===0)+'" '+(i===1?'':'')+'>'+t+'</button>').join(''))}
function status(cls=''){return '<div class="status '+cls+'" aria-live="polite" aria-atomic="true"></div>'}
function visual(cls=''){return div('visual '+cls,'')}
function appear(elem,html){
 elem.innerHTML=div('fresh',html)
}
function changeImage(src,alt){
 const frame=stage.querySelector('.visual');
 if(!frame||frame.dataset.last===src)return;
 const image=new Image();image.alt=alt;image.src=urlFor(src);frame.dataset.last=src;
 const old=frame.querySelector('img:last-of-type');
 if(!old){frame.append(image);return}
 image.decode().catch(()=>{}).then(()=>{
  if(!frame.isConnected||frame.dataset.last!==src)return;
  frame.replaceChildren(old,image);
  old.alt='';image.className='incoming';
  setTimeout(()=>{if(image===frame.lastElementChild)old.remove()},850);
 });
}
function sequence(rows,update){
 let active=0;
 const draw=next=>{
  const n=rows.length;active=(next+n)%n;
  stage.querySelectorAll('[data-idx]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.idx===active)));
  stage.querySelectorAll('[data-index]').forEach(x=>x.textContent=num(active+1));
  stage.style.setProperty('--pos',active);
  stage.style.setProperty('--progress',((active+1)/n*100)+'%');
  stage.dataset.slide=active;update(rows[active],active)
 };
 stage.querySelectorAll('[data-dir],[data-idx]').forEach(x=>x.onclick=()=>draw(x.dataset.dir?active+Number(x.dataset.dir):Number(x.dataset.idx)));
 let touch;
 const frame=stage.querySelector('.visual');
 if(frame){
  frame.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  frame.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)draw(active+(dx<0?1:-1));touch=null},{passive:true});
 }
 draw(0);return draw
}
const logoA='Villa Adora';
const templates={};
function build(id){stage.replaceChildren();stage.removeAttribute('style');templates[id](urls[id])}
templates.gallery=u=>{
 const works=[['roses','Roses in a dark frame','GO-P001','Painting'],['rotunda','Surreal rotunda and floating figures','GO-P002','Painting'],['dog','Seated dog with a collar','GO-S003','Sculpture'],['lady','Lady Justice in a green-toned dress','GO-S001','Sculpture']];
 stage.innerHTML=masthead('<span>GO</span> Galerija Omerzel',[['Collection',u+'gallery/'],['Plan a visit',u+'contact/']])+div('gallery-floor','<button id="enlarge" aria-label="Show artwork detail" aria-pressed="false">'+visual()+'<span class="magnify">'+ico('zoom')+'<span>Detail</span></span></button>'+div('wall',label('Selected works  /  Bled')+status()+pick(works.map(([img,n])=>pic('gallery-'+img,n)),'thumbs')+div('actions',link(u+'gallery/','Full collection '+ico('down'),'under')+link(u+'contact/','Visit the gallery '+ico('down'),'under'))));
 const zoom=val=>{$('#enlarge').setAttribute('aria-pressed',String(val));$('#enlarge').setAttribute('aria-label',val?'Show full photograph':'Show artwork detail');$('.magnify span').textContent=val?'Full view':'Detail'};
 $('#enlarge').onclick=()=>zoom($('#enlarge').getAttribute('aria-pressed')!=='true');
 sequence(works,([img,n,id,kind])=>{zoom(false);changeImage('gallery-'+img,n);appear($('.status'),title(n)+body(id+' &nbsp; / &nbsp; '+kind))})
};
paths.close='M5 5l14 14M19 5 5 19';paths.menu='M2 8h20M2 16h20';paths.up='M12 21V3m-7 7 7-7 7 7';paths.save='M5 21V3h14v18l-7-5Z';
const pages={},collections={},modal=$('#modal'),panel=$('#panel');
const local=(id,t,c='')=>`<a href="#${id}" class="${c}">${t}</a>`;
const ext=(url,t,c='line')=>link(url,t+ico('north'),c);
const action=(cmd,t,c='line',icon='arrow',extra='')=>`<button class="${c}" data-act="${cmd}" ${extra}>${t}${icon?ico(icon):''}</button>`;
const img=(name,alt='',cls='')=>`<img loading="lazy" decoding="async" class="${cls}" src="${urlFor(name)}" alt="${alt}">`;
const kicker=t=>el('p','kicker',t),copy=t=>el('p','prose',t),intro=(sub,t,s='')=>div('intro',kicker(sub)+el('h2','display',t)+(s?copy(s):''));
const section=(id,c,s)=>`<section class="${c}" id="${id}">${s}</section>`;
const tabs=(id,opts)=>`<div class="filter" id="${id}" role="group" aria-label="Filter by ${id}">${opts.map((t,i)=>`<button aria-pressed="${i===0}" data-filter="${id}" data-i="${i}">${t}</button>`).join('')}</div>`;
const row=(a,b)=>`<div class="item"><dt>${a}</dt><dd>${b}</dd></div>`;
const list=pairs=>el('dl','detailList',pairs.map(v=>row(...v)).join(''));
const faq=items=>section('faq','wrap faq',intro('Before you arrive','Good to <i>know.</i>')+div('answers',items.map(([q,a])=>`<details><summary>${q}${ico('plus')}</summary>${copy(a)}</details>`).join('')));
const note=t=>el('p','small',t);
const menus=()=>Object.entries(routes).map(([k,t])=>local(k,t)).join('');
const menuToggle=action('menu',ico('menu'),'menuToggle','', 'aria-label="Open menu"');
const findUs=()=>ext('https://maps.google.com/?q='+encodeURIComponent(addresses[key][0]+', Bled, Slovenia'),'Directions');
const inquire=(subject,t='Enquire',c='line')=>action('draft',t,c,'arrow','data-subject="'+subject+'"');
const strip=(id,photos,limit=photos.length)=>{collections[id]=photos;return div('strip',photos.slice(0,limit).map(([file,t],i)=>action('photos',img(file,t)+`<span>${i===limit-1&&photos.length>limit?'View all '+photos.length+' photos':t}${ico('zoom')}</span>`,'shot','','data-set="'+id+'" data-at="'+i+'"')).join(''))};
const contact=(heading,subject,desc='')=>{
 let [street,mail,tel]=addresses[key];
 return section('contact','wrap contact',div('reach',intro('Contact',heading,desc)+inquire(subject,'Prepare an enquiry','solid'))+div('address',kicker('Bled · Slovenia')+el('h3','',street+'<br>4260 Bled')+findUs()+div('ways',`<a href="mailto:${mail}">${mail}</a>`+(tel?`<a href="tel:${tel.replaceAll(' ','')}">${tel}</a>`:''))))};
const modalTitle=t=>`<h2 class="display" id="modalHeading">${t}</h2>`;
function show(html,type=''){
 modal.className=type;panel.innerHTML=html;modal.scrollTop=0;
 if(!modal.open)modal.showModal();else $('#close').focus({preventScroll:true})
}
function openMenu(){
 show(modalTitle(siteName)+`<nav class="menuList">${menus()}</nav>`+"<a href=\"/international/\" hreflang=\"sl\" class=\"line\">Sloven\u0161\u010dina</a> <a href=\"/gallery/\" class=\"line\">Full gallery</a>",'side')
}
function draft(subject){
 const sport=key==='isak',hotel=key==='adora'||key==='pomona'||key==='maxis',visit=key==='gallery'&&!subject.startsWith('GO-');
 const prompt=sport?(subject==='Sponsorship'?'My brand, partnership goals and timing':'My current website, goals, budget and launch date'):hotel?'My dates, number of guests and any questions':visit?'Preferred day and time':'Questions about the work or a viewing';
 const base=sport?'Hello Isak,':key==='gallery'?'Hello Anton,':'Hello '+siteName+',';
 const ask=sport?(subject==='Sponsorship'?'I’d like to discuss a sponsorship and see your partnership deck.':'I’d like to discuss a website project.'):(key==='gallery'&&!visit?'Could you share the price, dimensions and availability for '+subject+'?':'I’d like to ask about '+subject+'.');
 const recipient=sport?(subject==='Sponsorship'?'sponsor@isakzvegelj.com':'inquire@isakzvegelj.com'):addresses[key][1];
  show(kicker(siteName)+modalTitle('Your enquiry')+copy(subject)+`<label class="msg">${prompt}<textarea id="msg" rows="7"></textarea></label>`+div('actions',action('copy','Copy message','solid','')+`<a class="line" id="compose">Open email app ${ico('north')}</a>`)+note('Review and send the draft in your email app.')+'<div role="status" id="copied"></div>','side');
 const msg=$('#msg');
 const fields=sport?(subject==='Sponsorship'?['Brand','Partnership goals','Timing']:['Business and current website','Main goal','Budget range','Ideal launch date']):hotel?['Preferred arrival','Departure','Guests'+(subject.includes('entire Villa Pomona')?' (up to 8)':key==='maxis'?' (up to 2)':''),'Questions or requests']:visit?['Preferred day','Time']:['Further questions'];
 msg.value=base+'\n\n'+ask+'\n\n'+fields.map(f=>f+' — ').join('\n');
 function sync(){$('#compose').href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg.value);$('#copied').textContent=''}
 sync();msg.oninput=sync;
}
async function copyMsg(){
 let ok=false;
 try{await navigator.clipboard.writeText($('#msg').value);ok=true}catch{if($('#msg')){$('#msg').select();try{ok=document.execCommand('copy')}catch{}}}
 if($('#copied'))$('#copied').textContent=ok?'Copied to clipboard.':'The draft is selected. Use Copy on your device.'
}
const pager=(i,n,caption='')=>div('pager',action('prev','','circle','left','aria-label="Previous"')+`<span aria-live="polite">${num(i+1)} &nbsp;/&nbsp; ${num(n)}${caption?' &nbsp; '+caption:''}</span>`+action('next','','circle','arrow','aria-label="Next"'));
let step=null;
function viewer(id,i=0){
 const items=collections[id],n=items.length;
 const update=d=>{i=(i+d+n)%n;const [src,t]=items[i];
 panel.innerHTML=`<h2 class="sr" id="modalHeading">${t}</h2>`+img(src,t,'fullImg')+pager(i,n,t)};
 show('','lightbox');step=update;update(0)
}
function bottom(){
 const extra=[["gallery/", "Full gallery"], ["about/", "About the gallery"], ["contact/", "Gallery enquiries"], ["international/", "Slovenščina"]];
 return div('wrap footer',div('footerTop',local('top',siteName,'sig')+local('top','Back to top '+ico('up'),'line'))+div('sitemap',`<nav>${menus()}</nav>`+el('nav','',extra.map(([a,t])=>`<a href="${a}">${t}</a>`).join('')))+div('fine',`<span>© 2026 ${siteName}</span><a href="/design26/credits.html">Font licences</a>`))
}
const saved=new Set();let artFilter=0,visible=[],serial=0;
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
const seenWorks=new Set();
let reveals;

function watchReveals(){
 if(!('IntersectionObserver' in window))return;
 // Add animations only on entry. Content is visible even if observation fails.
 reveals=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting||!target.isConnected)continue;
   reveals.unobserve(target);
   if(target.matches('.artcard'))seenWorks.add(target.firstElementChild.dataset.at);
   if(motion.matches)target.classList.add('revealed');
  }
 },{rootMargin:'0px 0px 16px'});
 all('#featured .wall, #content .intro, #about .unframed, #visit .detailList').forEach(el=>reveals.observe(el));
}
function artPhoto(i,j=0,full=false){
 const [,t,,photos]=art[i],[src,w,h,box]=photos[j],id='piece'+(++serial),[x,y,width,height]=box.split(' ');
 return `<svg class="artImage fade" role="img" aria-label="${t}" viewBox="${full?'0 0 '+w+' '+h:box}"><defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}"/></clipPath></defs><image href="${urlFor(src)}" width="${w}" height="${h}" ${full?'':'clip-path="url(#'+id+')"'} /></svg>`
}
function showCollection(){
 const term=$('#search').value.trim().toLowerCase();
 visible=art.map((v,i)=>i).filter(i=>(!artFilter||(artFilter===3?saved.has(i):art[i][0][3]===(artFilter===1?'P':'S')))&&art[i].slice(0,3).join(' ').toLowerCase().includes(term));
 $('#match').textContent=visible.length+(visible.length===1?' work':' works');
 $('#medium button:last-child').textContent='Saved ('+saved.size+')';
 const catalogue=$('#catalogue');
 if(reveals)for(const card of catalogue.children)reveals.unobserve(card);
 catalogue.innerHTML=visible.map(i=>{
 const [ref,t]=art[i];return `<article class="artcard"><button data-act="art" data-at="${i}"><span class="artShell">${artPhoto(i)}</span><span class="kicker">${ref}</span><span class="artTitle">${t}</span></button>${action('save','','bookmark','save','aria-label="Save '+ref+'" data-at="'+i+'" aria-pressed="'+saved.has(i)+'"')}</article>`
 }).join('')||div('empty',copy(artFilter===3&&!saved.size?'Use the bookmark beside a work to save it here.':'No matches. Try another description or reference.')+action('reset','Show all works'));
 // Filtering and saving rebuild the grid. Only unveil a work once.
 if(reveals)for(const card of catalogue.querySelectorAll('.artcard')){
  if(!seenWorks.has(card.firstElementChild.dataset.at))reveals.observe(card);
 }
 $('#savedBar').innerHTML=saved.size?inquire([...saved].map(i=>art[i][0]).join(', '),'Enquire about saved works ('+saved.size+')','solid')+note('Your selection lasts until you leave this page.'):''
}
function workDetail(i){
 let group=visible.includes(i)?visible:art.map((_,j)=>j),current=group.indexOf(i);
 show('','wide exhibit');
 const draw=d=>{
  current=(current+d+group.length)%group.length;i=group[current];
  const [ref,n,t,photos]=art[i],savedNow=saved.has(i);
  panel.innerHTML=div('roomView',div('roomPhoto',action('uncrop',artPhoto(i)+'<span>View source photo</span>','artShell','','data-at="'+i+'" aria-pressed="false"')+pager(current,group.length))+
   div('roomText',kicker(ref+'  /  '+(ref[3]==='P'?'Painting':'Sculpture'))+modalTitle(n)+copy(t)+(photos.length>1?action('alternate','See second photograph','line','zoom','data-at="'+i+'"'):'')+div('actions',inquire(ref+' · '+n,'Ask about this work','solid')+action('save',savedNow?'Saved':'Save work','line','save','data-at="'+i+'" aria-pressed="'+savedNow+'"'))+note('Contact the gallery for attribution, dimensions, price and availability.')));
 };step=draw;draw(0)
}
function featurePhoto(i,j,full){
 const btn=$('.exhibit .artShell');btn.dataset.j=j;btn.setAttribute('aria-pressed',full);btn.innerHTML=artPhoto(i,j,full)+'<span>'+(full?'Focus on work':'View source photo')+'</span>'
}
pages.gallery=()=>section('collection','wrap catalogue',div('align',intro('01  /  Gallery index','The <i>collection.</i>')+`<label class="search"><span class="sr">Search by description or reference</span><input id="search" type="search" placeholder="Search title or reference"></label>`)+
 div('align',tabs('medium',['All works','Paintings','Sculptures','Saved (0)'])+'<span id="match" role="status"></span>')+'<div id="savedBar"></div><div id="catalogue"></div>')+
 section('about','wrap pair artStory',div('unframed',img(art[3][3][0][0],'Painting of a lake and church in the gallery'))+div('text',intro('02  /  About','A collector’s <i>eye.</i>','Anton Omerzel began collecting Slovenian art and founded this gallery in Bled. Today he shows work by local and international artists, from Alpine landscapes to contemporary sculpture.')+copy('If you’d like to see a work in person, share its reference with Anton when you arrange your visit.')+inquire('a conversation with Anton','Contact Anton')))+
 section('visit','wrap localGuide',intro('03  /  Visit','See it <i>in person.</i>','Cesta svobode 19, Bled. Please call ahead to confirm hours before travelling.')+div('',list([['Tuesday – Friday','10:00 – 18:00'],['Saturday','10:00 – 16:00'],['Sunday & Monday','Closed']])+findUs()))+
 contact('Arrange <i>a viewing.</i>','a gallery visit','Ask about a piece, arrange a visit or discuss collection and shipping.');

function wireHero(){
 const bar=$('.mast'),logo=$('.mast .brand'),brand=logo.innerHTML;
 bar.innerHTML=local('top',brand,'brand')+el('nav','',menus())+menuToggle;
 const primary=key==='isak'?'contact':key==='gallery'?'collection':'book';
 const dock=$('#dock');
 dock.innerHTML=local('top',siteName,'dockName')+el('nav','',menus())+local(primary,purposes[key],'jump')+menuToggle+'<div class="scrollTrack"></div>';
 for(const menu of [bar,dock]){
  menu.querySelector('.menuToggle').insertAdjacentHTML('beforebegin','<a class="langLink" hreflang="sl" href="/international/">SL</a>');
 }
 const entrance=stage.querySelector('.welcome')||stage;
 const frame=$('#enlarge .visual');
 const clamp=value=>Math.min(1,Math.max(0,value));
 let pending=false;
 function renderScroll(){
  pending=false;
  const {top,bottom,height}=entrance.getBoundingClientRect();
  const past=bottom<=69;
  const length=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  if(motion.matches){
   // The frame is shorter on phones. Finish opening it as the work comes into view.
   const opening=clamp((innerHeight-bottom)/Math.min(frame.offsetHeight,innerHeight*.78));
   entrance.style.setProperty('--travel',clamp(-top/height));
   frame.style.setProperty('--veil',1-opening*opening);
  }
  if(dock.classList.contains('on')!==past){
   dock.classList.toggle('on',past);
   dock.inert=!past;
  }
  dock.style.setProperty('--reading',clamp(scrollY/length));
 }
 function scheduleScroll(){
  if(!pending){pending=true;requestAnimationFrame(renderScroll)}
 }
 addEventListener('scroll',scheduleScroll,{passive:true});
 addEventListener('resize',scheduleScroll);
 motion.addEventListener('change',()=>{
  all('.revealed').forEach(el=>el.classList.remove('revealed'));
  scheduleScroll();
 });
 renderScroll();
 if(key==='maxis')$('.tour .visual').insertAdjacentHTML('afterend',action('heroZoom','','heroZoom','zoom','aria-label="Open full-size photo"'));
 if(key==='gallery')$('.wall .actions').insertAdjacentHTML('afterbegin',action('featured','View work','solid'));
}
function heroLink(url,t,c){
 const part=url.slice(live.length),id=part.replace(/^#/,'');
 if(part.endsWith('.html'))return action('heroDetail',t,c,'');
 if(id==='book')return action('heroBook',t,c,'');
 return local(id==='gallery/'?'collection':id==='contact/'?'visit':id,t,c)
}
function bootstrap(){
 const welcome=stage.querySelector('.welcome');
 build(key);
 const featured=stage.querySelector('.gallery-floor');
 featured.id='featured';
 if(welcome)featured.before(welcome);
 const sections=pages[key]();if(!$('#content').children.length)$('#content').innerHTML=sections;if(!$('footer').children.length)$('footer').innerHTML=bottom();$('#close').innerHTML=ico('close');
 wireHero();
 watchReveals();
 $('#search').oninput=showCollection;showCollection();
 if(location.hash){let dest=document.getElementById(location.hash.slice(1));if(dest)requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}))}
}
const filterFns={medium:i=>{artFilter=i;showCollection()}};
function toggleSave(b,i){
 if(saved.has(i))saved.delete(i);else saved.add(i);
 showCollection();
 if(modal.open){
  b.setAttribute('aria-pressed',saved.has(i));b.firstChild.textContent=saved.has(i)?'Saved':'Save work'
 }else{const back=$('#catalogue [data-act="save"][data-at="'+i+'"]')||$('#medium button:last-child');back.focus({preventScroll:true})}
}
const act={menu:openMenu,draft:b=>draft(b.dataset.subject),copy:copyMsg,photos:(b,i)=>viewer(b.dataset.set,i),next:()=>step?.(1),prev:()=>step?.(-1), featured:()=>workDetail([0,1,9,7][+stage.dataset.slide]),art:(b,i)=>workDetail(i),save:toggleSave,
 reset:()=>{$('#search').value='';$('#medium button').click()},
 uncrop:(b,i)=>featurePhoto(i,+(b.dataset.j||0),b.getAttribute('aria-pressed')!=='true'),
 alternate:(b,i)=>{const j=+($('.exhibit .artShell').dataset.j||0);featurePhoto(i,1-j,false);b.firstChild.textContent=j?'See second photograph':'See first photograph'},
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.id==='close'){modal.close();return}
 if(b.hasAttribute('data-filter')){
  b.parentElement.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',n===b));filterFns[b.dataset.filter](+b.dataset.i);
 }
 if(Object.hasOwn(act,b.dataset.act))act[b.dataset.act](b,Number(b.dataset.at||0));
 if(b.matches('a')&&modal.open)modal.close()
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{step=null;panel.replaceChildren()});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.matches('input,textarea,select'))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(modal.open){if(modal.matches('.lightbox,.wide')&&step){e.preventDefault();step(d)}return}
 if(stage.contains(e.target)&&e.target.closest('.thumbs,.tabs,.arrows')){
  const btn=$('#stage [data-dir="'+d+'"]');if(btn)btn.click();else{let buttons=all('#stage [data-idx]');let target=buttons[(+stage.dataset.slide+d+buttons.length)%buttons.length];target?.click();target?.focus()}
 }
});
let firstTouch=null;
modal.addEventListener('touchstart',e=>firstTouch=e.touches.length===1&&e.target.closest('.roomPhoto,.fullImg')?e.touches[0]:null,{passive:true});
modal.addEventListener('touchend',e=>{if(!firstTouch)return;const dx=e.changedTouches[0].clientX-firstTouch.clientX,dy=e.changedTouches[0].clientY-firstTouch.clientY;firstTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step?.(dx<0?1:-1)},{passive:true});
bootstrap();

})();

(()=>{const links={};function follow(){const id=location.hash.slice(1);if(Object.hasOwn(links,id))document.getElementById(links[id])?.scrollIntoView()}follow();addEventListener('hashchange',follow)})();
