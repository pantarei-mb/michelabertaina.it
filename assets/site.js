(function(){
  const PARENT={projects:'about-me',skills:'about-me',training:'about-me',mindset:'about-me',wrapped:'about-me',passioni:'about-me',community:'blog',engagement:'blog','apps-script':'blog','engagement-at-events':'blog'};
  const id=document.body.dataset.page,top=PARENT[id]||id;
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===top));
})();


// Photo mosaics (home + talk): every 3.5s each photo moves one slot to the right, rising or lowering to the new slot height
document.querySelectorAll('.mos').forEach(box=>{
  const imgs=[...box.querySelectorAll('img')];
  const cols=[1,1.2,1,1.2,1],H=[.7,1,.85,1,.7],gap=16;
  let pos=imgs.map((_,i)=>i<5?i:4-i),timer;            // slots 0-4 visible, negative = waiting on the left, 5 = leaving on the right
  function geo(s){
    const W=box.clientWidth,unit=(W-gap*4)/cols.reduce((a,b)=>a+b),h=box.clientHeight;
    if(s<0)return{l:-(unit+gap),w:unit,h:h*.7};
    if(s>4)return{l:W+gap,w:unit,h:h*.7};
    let l=0;for(let i=0;i<s;i++)l+=cols[i]*unit+gap;
    return{l,w:cols[s]*unit,h:h*H[s]};
  }
  function place(){imgs.forEach((im,i)=>{const g=geo(pos[i]);im.style.left=g.l+'px';im.style.width=g.w+'px';im.style.height=g.h+'px'})}
  function step(){
    const out=imgs.map((_,i)=>i).filter(i=>pos[i]>4);
    if(out.length){let m=Math.min(...pos);out.forEach(i=>{pos[i]=--m;imgs[i].classList.add('jump')});place();box.offsetHeight;out.forEach(i=>imgs[i].classList.remove('jump'))}
    requestAnimationFrame(()=>{pos=pos.map(p=>p+1);place()});
  }
  function snap(){if(!box.clientWidth)return;imgs.forEach(im=>im.classList.add('jump'));place();box.offsetHeight;imgs.forEach(im=>im.classList.remove('jump'))}
  new ResizeObserver(snap).observe(box);
  const start=()=>{clearInterval(timer);timer=setInterval(()=>{if(box.clientWidth)step()},3500)};
  box.addEventListener('mouseenter',()=>clearInterval(timer));
  box.addEventListener('mouseleave',start);
  const go=()=>{start();['scroll','pointerdown','keydown','mousemove','touchstart'].forEach(ev=>removeEventListener(ev,go))};
  ['scroll','pointerdown','keydown','mousemove','touchstart'].forEach(ev=>addEventListener(ev,go,{once:true,passive:true}));setTimeout(go,6000);
});
// ===== TALK PAGE: events data, destinations, interactive globe =====
(function(){
  if(!document.getElementById('globe'))return;
  // role: S = speaker, M = Master of Ceremonies, X = talk selected (from the talk pages)
  const C={IT:'Italy',ES:'Spain',GB:'United Kingdom',NO:'Norway',DK:'Denmark',DE:'Germany',PL:'Poland',GR:'Greece',BE:'Belgium',ON:'Online'};
  const DESC={IT:'Home base in the Langhe · DevFests, Codemotion, Come To Code and community meetups',ES:'Codemotion Madrid as speaker and MC',GB:'NDC London and International Women Day Glasgow',NO:'NDC Oslo and DevOps Days Oslo',DK:'NDC Copenhagen',DE:'Developer Week Nürnberg',PL:'Code Europe Kraków',GR:'Devoxx Greece',BE:'Techorama Belgium',ON:'Online conferences and job fairs'};
  const CITY={Torino:[45.07,7.69],Milano:[45.46,9.19],Bari:[41.12,16.87],Pisa:[43.72,10.4],Pescara:[42.46,14.21],Napoli:[40.85,14.27],Genova:[44.41,8.93],Rovigo:[45.07,11.79],Trento:[46.07,11.12],Roma:[41.9,12.5],Catania:[37.5,15.09],Firenze:[43.77,11.26],"Torre dell'Orso":[40.27,18.43],London:[51.51,-0.13],Glasgow:[55.86,-4.25],Madrid:[40.42,-3.7],'Kraków':[50.06,19.94],Oslo:[59.91,10.75],'Nürnberg':[49.45,11.08],Copenhagen:[55.68,12.57],Athens:[37.98,23.73],Antwerp:[51.22,4.4]};
  const L=(u)=>'https://'+u;
  window.EVENTS=[
    // Speaker
    [2025,'NDC London','S','GB','London',L('ndclondon.com/speakers/michela-bertaina')],
    [2025,'BONANNI A TUTTI','S','IT','Torino',L('gdg.community.dev/events/details/google-gdg-cloud-torino-presents-bonanni-a-tutti/cohost-gdg-cloud-torino')],
    [2024,'Tech Jobs Fair 2024 Online','S','ON','',L('techjobsfair.it/sessions/gestire-i-bias-inconsci/')],
    [2024,'International Women Day Glasgow','S','GB','Glasgow',L('wtmscotland.com/about-us/#speakers')],
    [2024,'DevFest Pisa','S','IT','Pisa'],
    [2024,'Codemotion Madrid','S','ES','Madrid',L('conferences.codemotion.com/madrid2024/en/home/')],
    [2024,'CodeEurope','S','PL','Kraków',L('www.codeeurope.pl/en/speakers/michela-bertaina')],
    [2024,'NDC Oslo','S','NO','Oslo',L('ndcoslo.com/agenda/the-4-keys-to-indistractable-focus-0jyp/031nouioni0')],
    [2024,'Developer Week Nurnberg','S','DE','Nürnberg',L('www.developer-week.de/en/speaker/#/speaker/22011-michela-bertaina')],
    [2024,'NDC Copenhagen','S','DK','Copenhagen',L('cphdevfest.com/agenda/the-community-power-in-the-developers-life-0xei/0zi41we2j74')],
    [2024,'GDG Genova','S','IT','Genova'],
    [2024,'BIG Genova','S','IT','Genova'],
    [2024,'DevFest Bari','S','IT','Bari',L('gdg.community.dev/events/details/google-gdg-bari-presents-devfest-bari-2024/')],
    [2023,'DevFest Pisa','S','IT','Pisa',L('gdg.community.dev/events/details/google-gdg-pisa-presents-gdg-iwd-devfest-pisa-2023/')],
    [2023,'DevOps Days Oslo x 2','S','NO','Oslo',L('devopsdays.org/events/2023-oslo/speakers')],
    [2023,'Droidcon Torino','S','IT','Torino',L('it.droidcon.com/2023/speakers/')],
    [2023,'Come To Code','S','IT','',L('2023.cometocode.it/agenda.html')],
    [2023,'DevFest Pescara','S','IT','Pescara',L('gdg.community.dev/events/details/google-gdg-pescara-presents-devfest-pescara-2023/')],
    [2023,'DevFest Bari','S','IT','Bari',L('gdg.community.dev/events/details/google-gdg-bari-presents-devfest-bari-2023/')],
    [2022,'Come To Code','S','IT','',L('2022.cometocode.it/agenda.html')],
    [2022,'Ada Lovelace Day Torino','S','IT','Torino',L('gdg.community.dev/events/details/google-gdg-cloud-torino-presents-ada-lovelace-day-donne-nella-scienza-e-nella-tecnologia/')],
    [2022,'PUG Rovigo','S','IT','Rovigo',L('www.meetup.com/it-IT/pug-rovigo/events/289041282/')],
    [2022,'DevFest Pescara','S','IT','Pescara',L('devfest.gdgpescara.it/sessions/106')],
    [2022,'DevFest Napoli','S','IT','Napoli',L('gdg.community.dev/events/details/google-gdg-napoli-presents-gdg-napoli-devfest-2022/')],
    [2022,'DevFest Bari','S','IT','Bari',L('gdg.community.dev/events/details/google-gdg-bari-presents-devfest-bari-2022/')],
    [2021,'Xmas DevFest Torino','S','IT','Torino',L('gdg.community.dev/events/details/google-gdg-cloud-torino-presents-xmas-devfest/')],
    [2019,'Campus Party Milano','S','IT','Milano'],
    [2019,'DevFest Trento','S','IT','Trento',L('gdg.community.dev/events/details/google-gdg-trento-presents-devfest-trento-2019-a-journey-to-the-cloud/')],
    [2018,'DevFest Levante','S','IT',"Torre dell'Orso"],
    [2018,'DevFest Trento','S','IT','Trento'],
    // Master of Ceremonies
    [2024,'Codemotion Milan','M','IT','Milano'],[2024,'Codemotion Workshop Fest','M','IT',''],[2024,'Blazor Conf','M','IT',''],
    [2024,'AperiTech Roma: coppa 3 frontenders + 1','M','IT','Roma'],[2024,'IWD Torino','M','IT','Torino'],[2024,'IWD Bari','M','IT','Bari'],
    [2024,'Codemotion Madrid','M','ES','Madrid'],[2024,'Come To Code','M','IT',''],[2024,'Codemotion Milano','M','IT','Milano'],
    [2024,'angularday','M','IT',''],[2024,'WebDay','M','IT',''],
    [2023,'DevFest Pescara','M','IT','Pescara',L('gdg.community.dev/events/details/google-gdg-pescara-presents-devfest-pescara-2023/')],[2023,'DevFest Bari','M','IT','Bari'],
    [2023,'Codemotion Milano','M','IT','Milano'],[2023,'Codemotion Madrid','M','ES','Madrid'],[2023,'Kubernetes Community Days Milano','M','IT','Milano'],
    [2023,'Webday','M','IT',''],[2023,'Codemotion Workshop Fest','M','IT',''],[2023,'Crypto Expo Milano','M','IT','Milano'],
    [2023,'Accessibility Days','M','IT',''],[2023,'DevFlorence Meetup','M','IT','Firenze'],[2023,'AperiTech Catania','M','IT','Catania'],
    [2022,'Ada Lovelace Day Torino','M','IT','Torino',L('gdg.community.dev/events/details/google-gdg-cloud-torino-presents-ada-lovelace-day-donne-nella-scienza-e-nella-tecnologia/')],[2022,'Codemotion Milano','M','IT','Milano'],
    [2021,'Web Marketing Festival','M','IT',''],[2021,'Xmas DevFest Torino','M','IT','Torino',L('gdg.community.dev/events/details/google-gdg-cloud-torino-presents-xmas-devfest/')],
    [2020,'phpday PUG Edition Online','M','ON',''],
    // Talks selected in (listed under each talk)
    [2026,'Open Source Day','X','IT','Firenze'],[2026,'IWD Torino','X','IT','Torino'],[2026,'DevFest Pisa','X','IT','Pisa'],[2026,'Come to Code','X','IT',''],
    [2025,'Codemotion Madrid','X','ES','Madrid'],[2025,'Techorama Belgium','X','BE','Antwerp'],[2025,'Come to Code','X','IT',''],
    [2025,'Devoxx Greece','X','GR','Athens',L('www.youtube.com/watch?v=jBsrZxeGvcc')]
  ];
  const ROLE={S:'speaker',M:'MC',X:'talk'};
  const byC={};EVENTS.forEach(e=>{(byC[e[3]]=byC[e[3]]||[]).push(e)});
  const order=Object.keys(byC).sort((a,b)=>a==='ON'?1:b==='ON'?-1:byC[b].length-byC[a].length);
  if(!document.getElementById('globe'))return;
  document.getElementById('cnt-countries').textContent=order.filter(c=>c!=='ON').length;

  // destinations grid
  const dest=document.getElementById('dest');
  dest.innerHTML=order.map(c=>`<button data-c="${c}"><div class="top"><div><span class="cc">${c==='ON'?'WWW':c}</span><span class="nm">${C[c]}</span></div><span class="cnt">${byC[c].length} ${byC[c].length>1?'events':'event'}</span></div><p>${DESC[c]}</p></button>`).join('');
  dest.addEventListener('click',e=>{const b=e.target.closest('button');if(b)selectCountry(b.dataset.c,true)});

  // year lists
  function yearList(role,el){
    const ys=[...new Set(EVENTS.filter(e=>e[2]===role).map(e=>e[0]))].sort((a,b)=>b-a);
    document.getElementById(el).innerHTML=ys.map(y=>`<div class="yr-row"><b>${y}</b><div>${EVENTS.filter(e=>e[2]===role&&e[0]===y).map(e=>e[5]?`<a href="${e[5]}" target="_blank" rel="noopener">${e[1]}</a>`:`<span>${e[1]}</span>`).join('')}</div></div>`).join('');
  }
  yearList('S','yrs-speaker');yearList('M','yrs-mc');

  const modal=document.getElementById('ev-modal'),body=document.getElementById('ev-body');
  const closeM=()=>{modal.classList.remove('on');document.body.style.overflow='';selected=null;if(globe){globe.polygonsData(globe.polygonsData());globe.controls().autoRotate=true}dest.querySelectorAll('button').forEach(b=>b.classList.remove('on'))};
  modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.ev-close'))closeM()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('on'))closeM()});
  let globe=null,selected=null;
  window.selectCountry=function(c,fromList){
    selected=c;
    dest.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c===c));
    const ev=byC[c]||[];const ys=[...new Set(ev.map(e=>e[0]))].sort((a,b)=>b-a);
    const sp=ev.filter(e=>e[2]==='S').length,mc=ev.filter(e=>e[2]==='M').length,x=ev.filter(e=>e[2]==='X').length;
    body.innerHTML=`<h3>${C[c]}</h3><div class="sub">${ev.length} ${ev.length>1?'events':'event'} · ${sp} as speaker · ${mc} as MC${x?' · '+x+(x>1?' talks':' talk')+' selected':''}</div>`+ys.map(y=>`<div class="yr"><b>${y}</b><div class="evs">${ev.filter(e=>e[0]===y).map(e=>`<span>${e[1]}${e[4]?' · '+e[4]:''}<em>${ROLE[e[2]]}</em></span>`).join('')}</div></div>`).join('');
    modal.classList.add('on');document.body.style.overflow='hidden';modal.querySelector('.ev-card').scrollTop=0;
    if(globe&&c!=='ON'){const pts=ev.filter(e=>CITY[e[4]]);const p=pts.length?CITY[pts[0][4]]:null;if(p){globe.controls().autoRotate=false;globe.pointOfView({lat:p[0],lng:p[1],altitude:1.4},1200)}globe.polygonsData(globe.polygonsData())}
  };

  // globe (loaded only when the Talk page is opened)
  const NAME={Italy:'IT',Spain:'ES','United Kingdom':'GB',Norway:'NO',Denmark:'DK',Germany:'DE',Poland:'PL',Greece:'GR',Belgium:'BE'};
  function load(src){return new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
  let started=false;
  window.initGlobe=async function(){
    if(started)return;started=true;
    const box=document.getElementById('globe');
    try{
      await load('https://cdn.jsdelivr.net/npm/globe.gl@2/dist/globe.gl.min.js');
      await load('https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js');
      const topo=await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r=>r.json());
      const feats=topojson.feature(topo,topo.objects.countries).features.filter(f=>f.properties.name!=='Antarctica');
      const max=Math.max(...Object.values(byC).map(a=>a.length));
      const cities={};EVENTS.forEach(e=>{if(CITY[e[4]]){cities[e[4]]=cities[e[4]]||{name:e[4],lat:CITY[e[4]][0],lng:CITY[e[4]][1],n:0};cities[e[4]].n++}});
      const col=f=>{const c=NAME[f.properties.name];if(!c)return 'rgba(255,255,255,0.06)';const k=byC[c].length/max;return c===selected?'#FFFFFF':`rgba(229,85,90,${0.55+0.45*Math.sqrt(k)})`};
      const G=window.Globe;let gl;try{gl=G()(box)}catch(e){gl=new G(box)}
      globe=gl
        .width(box.clientWidth).height(box.clientHeight)
        .backgroundColor('rgba(0,0,0,0)')
        .showGlobe(true).showAtmosphere(true).atmosphereColor('#8FA3C7').atmosphereAltitude(0.18)
        .polygonsData(feats)
        .polygonCapColor(col)
        .polygonSideColor(()=> 'rgba(0,0,0,0.15)')
        .polygonStrokeColor(()=> 'rgba(255,255,255,0.22)')
        .polygonAltitude(f=>NAME[f.properties.name]?(NAME[f.properties.name]===selected?0.04:0.02):0.006)
        .polygonLabel(f=>{const c=NAME[f.properties.name];return c?`<div style="background:#fff;color:#17233B;padding:8px 12px;border-radius:10px;font:500 13px Jost,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.25)"><b style="font-family:Marcellus,serif;font-size:15px">${f.properties.name}</b><br>${byC[c].length} events · click for details</div>`:`<div style="font:12px Jost,sans-serif;color:#fff;opacity:.7">${f.properties.name}</div>`})
        .onPolygonClick(f=>{const c=NAME[f.properties.name];if(c)selectCountry(c)})
        .onPolygonHover(h=>{box.style.cursor=h&&NAME[h.properties.name]?'pointer':'grab'})
        .polygonsTransitionDuration(300);
      const mat=globe.globeMaterial();mat.color&&mat.color.set('#24345A');
      globe.pointOfView({lat:47,lng:10,altitude:2.1});
      const ctr=globe.controls();ctr.autoRotate=true;ctr.autoRotateSpeed=0.45;ctr.enableZoom=true;
      box.addEventListener('mouseenter',()=>ctr.autoRotate=false);
      new ResizeObserver(()=>{if(box.clientWidth)globe.width(box.clientWidth).height(box.clientHeight)}).observe(box);
    }catch(err){document.getElementById('g-fallback').style.display='grid';console.warn('Globe not loaded',err)}
  };
})();

// ===== Tabs, in-page jumps, blog videos =====
document.querySelectorAll('[data-tabs]').forEach(t=>{
  const scope=t.parentElement;
  t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    t.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    scope.querySelectorAll(':scope > .tab-p').forEach(p=>p.classList.toggle('on',p.dataset.p===b.dataset.t));});
});
document.addEventListener('click',e=>{const c=e.target.closest('[data-cs]');if(c){const tr=c.closest('.cs').querySelector('.cs-track');tr.scrollBy({left:+c.dataset.cs*tr.clientWidth*0.8,behavior:'smooth'})}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-jump]');if(!a)return;e.preventDefault();
  const el=document.getElementById(a.dataset.jump);if(el)window.scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:'smooth'});});
(function(){
  const V=[
    ['UWmSkXnZ0s4','The community power in the developers life','Networking, sharing and growth. Based on the State Of European Tech Communities, created with Codemotion with 250 communities from 33 European countries: the impact of active participation, why to take part in community life, and success stories of people who built a career as active members.',[['Watch the talk at NDC Copenhagen','https://www.youtube.com/watch?v=UWmSkXnZ0s4&list=PLT4xs9fpxnS7bLub09k_88N6mH7Igq3W1']]],
    ['kU9uoMUpNJk','Focus and concentration with Michela Bertaina, Gitbar','Mauro Murru and the Gitbar team hosted me on their podcast to talk about focus and concentration in software development: notifications, external distractions and the constant FOMO.',[['Listen on Gitbar','https://www.gitbar.it/episodes/ep206-focus-con-michela-bertaina-codemotion'],['Spotify','https://open.spotify.com/episode/3xohOsuEde6u6sfj8xgkTv'],['Watch the video','https://www.youtube.com/watch?v=kU9uoMUpNJk']]],
    ['1PaPPHIfg2E','The 4 keys to indistractable focus','Become immune to overwhelm and develop powerful focus. Discover how to rise above distractions, own your time, and regain your peak focus and performance, no matter what is going on inside you or around you.',[['Watch the talk at NDC Oslo','https://www.youtube.com/watch?v=1PaPPHIfg2E']]],
    ['BMYDma5GAZg','Managing unconscious biases','Biases? What are they and how do they affect our reality? A hands-on talk on recognizing and managing unconscious biases to build more accessible, diverse, inclusive and competitive teams, products and services.',[['Watch the talk at Droidcon','https://www.youtube.com/watch?v=BMYDma5GAZg&list=PLT4xs9fpxnS7bLub09k_88N6mH7Igq3W1']]],
    ['YQGShjBrXoQ','State Of European Tech Communities 2023','The State Of presentation: we commented on the results together, shared practical solutions to the biggest struggles of organizers and held an AMA session with some of the community managers of the project.',[['Watch the video','https://www.youtube.com/watch?v=YQGShjBrXoQ'],['Read the report','https://stateoftechcommunities.codemotion.it']]],
    ['CJMyLfrbuRI','Develop your Second Brain','Practical strategies to unlock the potential of a "second brain": simple methods to capture, store and retrieve ideas quickly and effectively, freeing your mind for creative work and informed decisions.',[['Watch the video','https://www.youtube.com/watch?v=CJMyLfrbuRI&list=PLT4xs9fpxnS7bLub09k_88N6mH7Igq3W1']]],
    ['NM0M_NLq9Xc','Video interview: community, diversity and impostor syndrome','My very first video interview: a guest on Diana Bernabei\'s Twitch channel to tell my story and talk about impostor syndrome.',[['Watch the video','https://www.youtube.com/watch?v=NM0M_NLq9Xc&list=PLT4xs9fpxnS7bLub09k_88N6mH7Igq3W1']]],
    ['Tet5jXTj95M','Podcast: Girls code it better','Girls write code. Some even say they write it better. Edoardo Dusi and Claudio Serena of SparkFabrik interviewed me together with Costanza Turrini, Jessica Redeghieri and Giulia Tosato.',[['Listen to the podcast','https://www.youtube.com/watch?v=Tet5jXTj95M']]],
    ['QUv06BiMzOM','Making of DevParty Together Italia: how to create a huge online event','With COVID many live events moved online, and preparing them is even more complex than it looks. DevParty Together Italia, the party of the Italian Google Developer Groups, got an incredible response.',[['Watch the video','https://www.youtube.com/watch?v=QUv06BiMzOM&list=PLT4xs9fpxnS7bLub09k_88N6mH7Igq3W1']]]
  ];
  const el=document.getElementById('vids');if(!el)return;
  el.innerHTML=V.map(v=>`<article class="vid"><a class="th" href="${v[3][0][1]}" target="_blank" rel="noopener" style="background-image:url(https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg)" aria-label="${v[1]}"><span><svg class="i"><use href="#i-play"/></svg></span></a><div class="b"><h3>${v[1]}</h3><p>${v[2]}</p><div class="links">${v[3].map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]} <svg class="i"><use href="#i-ext"/></svg></a>`).join('')}</div></div></article>`).join('');
})();

// ===== Winery collection (two collections, clickable bottles) =====
(function(){
  const DATA=[[{"n": "Incontro", "d": "PIEMONTE D.O.C. ROSSO", "s": "The compass guides us through the constant changes of direction we need to discover ourselves, and to celebrate the unexpected beauty of other people.", "t": "<b>Barbera, Dolcetto, Nebbiolo</b> · 20 months in tonneaux and barrique", "c": "#E0606E", "sym": "/assets/img/wine-s0.webp"}, {"n": "Pantarei", "d": "DOGLIANI D.O.C.G.", "s": "The vortex represents the vastness of the unknown, while the name encourages us not to resist change, but to steer our boat along the flowing river of life.", "t": "<b>100% Dolcetto</b> · no oak, pure fruit · smooth and velvety", "c": "#EE9A70", "sym": "/assets/img/wine-s1.webp"}, {"n": "Errante", "d": "RUCHÈ DI CASTAGNOLE MONFERRATO D.O.C.G.", "s": "The golden cage with its door open symbolises the courage to travel and leave comfort behind, learning that making mistakes is essential to growth.", "t": "<b>100% Ruchè</b> · stainless steel · rose, violet, white pepper", "c": "#B784D6", "sym": "/assets/img/wine-s2.webp"}, {"n": "Attimo", "d": "ROERO ARNEIS D.O.C.G.", "s": "The clock reminds us of the urgency of living in the here and now, enjoying the present without the need for great possessions.", "t": "<b>100% Arneis</b> · harvested at the exact moment of balance · worked in reduction", "c": "#79C776", "sym": "/assets/img/wine-s3.webp"}, {"n": "Oltre", "d": "BARBARESCO D.O.C.G.", "s": "The open padlock invites us to overcome prejudice and take a broader view, reminding us that the Langhe do not end with Barolo alone.", "t": "<b>100% Nebbiolo</b> · tonneau · a softer, readier Barbaresco", "c": "#8094D6", "sym": "/assets/img/wine-s4.webp"}, {"n": "Orizzonte", "d": "BAROLO D.O.C.G.", "s": "The antique pen nib symbolises the ability to put our goals down in black and white, aiming at the horizon as a destination to surpass again and again.", "t": "<b>100% Nebbiolo</b> · tonneau · a Barolo to enjoy now", "c": "#B8B8B8", "sym": "/assets/img/wine-s5.webp"}, {"n": "Sogno", "d": "COLLI TORTONESI D.O.C. TIMORASSO", "s": "The mirror reflects our reality and, at the same time, reveals our deepest desires and the person we aspire to become.", "t": "<b>100% Timorasso</b> · 12 months in acacia · a “white Barolo”", "c": "#4DBB8A", "sym": "/assets/img/wine-s6.webp"}, {"n": "Meraviglia", "d": "LANGHE D.O.C. NEBBIOLO", "s": "The hot-air balloon evokes the lightness of childhood, inviting us to let go of disillusion and rediscover a sense of wonder in the beauty of the world.", "t": "<b>100% Nebbiolo</b> · 17 months in tonneaux · an accessible luxury", "c": "#EE9A60", "sym": "/assets/img/wine-s7.webp"}, {"n": "Segreto", "d": "CHARDONNAY OAKED", "s": "The winged key stands for an intimate journey of personal growth: the key opens our inner world, the wings let us explore it freely. It teaches us to keep precious thoughts in our heart, accepting that not everything must be understood or shared.", "t": "<b>100% Chardonnay</b> · 7 months in acacia barrique · creamy and elegant", "c": "#E3C04A", "sym": "/assets/img/wine-s8.webp"}, {"n": "Eccezione", "d": "SAUVIGNON", "s": "The secret diary is the intimate place where we keep the wish to break free from a dull routine, proudly embracing the feeling of being a “white fly”: someone unique and unconventional.", "t": "<b>Sauvignon Blanc of Roero and Langhe</b> · cryomaceration and hyper-reduction", "c": "#5ACFC0", "sym": "/assets/img/wine-s9.webp"}, {"n": "Incanto", "d": "ALTA LANGA D.O.C.G. · EXTRA BRUT", "s": "The rose embodies the perfection of nature and the magic that, by pricking us, awakens us into an enchanted world where everything is possible.", "t": "<b>Pinot Noir, Chardonnay</b> · Metodo Classico · 50 months on the lees", "c": "#7FD3F0", "sym": "/assets/img/wine-s10.webp"}],[{"n": "Attimo", "d": "ROERO ARNEIS D.O.C.G.", "s": "The clock reminds us of the urgency of living in the here and now, enjoying the present without the need for great possessions.", "t": "<b>100% Arneis</b> · on the fine lees, with bâtonnage · Traditional Collection", "c": "#5DBBA0", "sym": "/assets/img/wine-s11.webp"}, {"n": "Sogno", "d": "COLLI TORTONESI D.O.C. TIMORASSO", "s": "The mirror reflects our reality and, at the same time, reveals our deepest desires and the person we aspire to become.", "t": "<b>100% Timorasso</b> · oak barrique · Traditional Collection", "c": "#4DAA82", "sym": "/assets/img/wine-s12.webp"}, {"n": "Pantarei", "d": "LANGHE D.O.C. DOLCETTO", "s": "The vortex represents the vastness of the unknown, while the name encourages us not to resist change, but to steer our boat along the flowing river of life.", "t": "<b>100% Dolcetto</b> · classic maceration, about a week at 20 to 25 °C · Traditional Collection", "c": "#C98FBE", "sym": "/assets/img/wine-s13.webp"}, {"n": "Infinito", "d": "BARBERA D'ASTI SUPERIORE D.O.C.G.", "s": "The moon comes back night after night, always the same and always new: a reminder that what we truly love has no end, it only changes shape.", "t": "<b>100% Barbera</b> · large casks, 2,500 to 3,000 litres · Traditional Collection", "c": "#D9705E", "sym": "/assets/img/wine-s14.webp"}, {"n": "Meraviglia", "d": "LANGHE D.O.C. NEBBIOLO", "s": "The hot-air balloon evokes the lightness of childhood, inviting us to let go of disillusion and rediscover a sense of wonder in the beauty of the world.", "t": "<b>100% Nebbiolo</b> · large casks, 2,000 to 3,000 litres · Traditional Collection", "c": "#C8B49E", "sym": "/assets/img/wine-s15.webp"}, {"n": "Oltre", "d": "BARBARESCO D.O.C.G.", "s": "The open padlock invites us to overcome prejudice and take a broader view, reminding us that the Langhe do not end with Barolo alone.", "t": "<b>100% Nebbiolo</b> · large casks, at least 30 months · Traditional Collection", "c": "#7F9CC8", "sym": "/assets/img/wine-s16.webp"}, {"n": "Orizzonte", "d": "BAROLO D.O.C.G.", "s": "The antique pen nib symbolises the ability to put our goals down in black and white, aiming at the horizon as a destination to surpass again and again.", "t": "<b>100% Nebbiolo</b> · large casks · Traditional Collection", "c": "#B0B0B0", "sym": "/assets/img/wine-s17.webp"}]];
  const sec=document.getElementById('collection');if(!sec)return;
  let col=0;
  function show(i){const w=DATA[col][i];const d=document.getElementById('wdet');
    sec.querySelectorAll('.shelf[data-col="'+col+'"] .wbot').forEach((b,k)=>b.classList.toggle('on',k===i));
    sec.style.setProperty('--acc',w.c);
    document.getElementById('wd-sym').src=w.sym;document.getElementById('wd-sym').alt=w.n+' symbol';
    document.getElementById('wd-n').textContent=w.n;document.getElementById('wd-d').textContent=w.d;
    document.getElementById('wd-s').textContent=w.s;document.getElementById('wd-t').innerHTML=w.t;
    d.style.animation='none';d.offsetHeight;d.style.animation='';}
  sec.querySelectorAll('.wcol-tabs button').forEach(b=>b.addEventListener('click',()=>{col=+b.dataset.col;
    sec.querySelectorAll('.wcol-tabs button').forEach(x=>x.classList.toggle('on',x===b));
    sec.querySelectorAll('.shelf').forEach(s=>s.hidden=+s.dataset.col!==col);show(DATA[col].length-1)}));
  sec.querySelectorAll('.shelf').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('.wbot');if(b)show(+b.dataset.i)}));
  show(DATA[0].length-1);
})();

// ===== Contact form: opens the email app with a ready message (same logic as the winery site) =====
(function(){
  const f=document.getElementById('cform');if(!f)return;
  const TO='bertaina.m@gmail.com',err=document.getElementById('cf-err');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const v=n=>(f.elements[n]&&f.elements[n].value||'').trim();
    const email=v('email'),ok=document.getElementById('cf-ok').checked;
    if(!v('name')||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!ok){err.style.display='inline';return}
    err.style.display='none';
    const need=(f.querySelector('input[name="need"]:checked')||{}).value||'Request';
    const who=v('company')||v('name');
    const subject='['+need+'] Request from '+who+(v('country')?' ('+v('country')+')':'');
    const refs=['Name: '+v('name'),v('company')?'Company / event: '+v('company'):'','Email: '+email,v('phone')?'Phone: '+v('phone'):'',v('country')?'Country: '+v('country'):''].filter(Boolean);
    const body='Hi Michela,\n\n'+(v('message')||'I would like to receive more information about: '+need+'.')+'\n\nHere are all my references to get in touch with me:\n'+refs.join('\n');
    const a=document.createElement('a');a.href='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);a.target='_top';document.body.appendChild(a);a.click();a.remove();
    document.getElementById('cf-text').textContent='To: '+TO+'\nSubject: '+subject+'\n\n'+body;
    document.getElementById('cf-sent').style.display='block';
  });
  document.getElementById('cf-copy').addEventListener('click',e=>{
    const txt=document.getElementById('cf-text').textContent;const b=e.currentTarget;
    const done=()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy the message',1800)};
    if(navigator.clipboard)navigator.clipboard.writeText(txt).then(done,()=>{});else{const r=document.createRange();r.selectNodeContents(document.getElementById('cf-text'));getSelection().removeAllRanges();getSelection().addRange(r);document.execCommand('copy');done()}
  });
})();


if(window.initGlobe&&document.getElementById('globe'))window.addEventListener('load',()=>initGlobe());

// ===== Cookie consent: Google Analytics runs only after "Accept" =====
(function(){
  const KEY='mb-consent',GA='G-E5PRW7DSCC';
  function loadGA(){if(window.gtag)return;const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA,{anonymize_ip:true});}
  let v=null;try{v=localStorage.getItem(KEY)}catch(e){}
  const bar=document.getElementById('cc');
  if(v==='yes')loadGA();else if(!v&&bar)bar.classList.add('on');
  if(bar)bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const yes=b.classList.contains('ok');try{localStorage.setItem(KEY,yes?'yes':'no')}catch(e){}bar.classList.remove('on');if(yes)loadGA();});
  document.querySelectorAll('[data-consent-reset]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();try{localStorage.removeItem(KEY)}catch(x){}bar&&bar.classList.add('on')}));
  const ev=(n,p)=>{if(window.gtag)gtag('event',n,p||{})};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');
    if(h.startsWith('mailto:'))ev('contact_email');else if(/linkedin|sessionize/.test(h))ev('profile_click',{link_url:h});});
  const f=document.getElementById('cform');if(f)f.addEventListener('submit',()=>{if(f.querySelector('#cf-ok')&&f.querySelector('#cf-ok').checked)ev('generate_lead')});
})();
