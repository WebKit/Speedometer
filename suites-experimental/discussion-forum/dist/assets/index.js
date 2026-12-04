function it(s){let t=s>>>0;function e(){t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}return{next:e,int(o,i){return o+Math.floor(e()*(i-o+1))},pick(o){return o[Math.floor(e()*o.length)]},chance(o){return e()<o},skewed(o,i=3){return Math.floor(Math.pow(e(),i)*o)}}}function kt(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}const Ot="0123456789abcdefghijklmnopqrstuvwxyz";function nt(s,t=7){let e="";for(let o=0;o<t;o++)e+=Ot[s.int(0,Ot.length-1)];return e}const Me=[["#fde68a","#f97316"],["#bae6fd","#1d4ed8"],["#fbcfe8","#7c3aed"],["#d9f99d","#0f766e"],["#e0e7ff","#312e81"],["#fecaca","#b91c1c"],["#ccfbf1","#0e7490"]],Le=["#14532d","#3f6212","#1e293b","#78350f","#334155","#365314","#4c1d95"],Pe=["#fcd9b6","#e0ac69","#c68642","#8d5524","#f1c27d","#ffdbac"],Ie=["#fee2e2","#ffedd5","#fef9c3","#dcfce7","#cffafe","#dbeafe","#ede9fe","#fce7f3"],Ne=["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#0f172a"];function wt(s){return`data:image/svg+xml,${encodeURIComponent(s)}`}function Y(s,t,e){const o=it(s),[i,n]=o.pick(Me),r=o.pick(Le),a=o.int(10,90)*t/100,l=o.int(15,45)*e/100,m=o.int(6,14)*Math.min(t,e)/100;let g="";const f=o.int(2,3);for(let $=0;$<f;$++){const _=e*(.55+$*.12);let I=`0,${e} `;const zt=o.int(4,7);for(let ct=0;ct<=zt;ct++)I+=`${Math.round(t*ct/zt)},${Math.round(_-o.int(0,30)*e/100)} `;I+=`${t},${e}`,g+=`<polygon points="${I}" fill="${r}" opacity="${(.55+$*.2).toFixed(2)}"/>`}const x=`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${e}" viewBox="0 0 ${t} ${e}"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${i}"/><stop offset="1" stop-color="${n}"/></linearGradient></defs><rect width="${t}" height="${e}" fill="url(#s)"/><circle cx="${a}" cy="${l}" r="${m}" fill="#fff7ed" opacity="0.85"/>${g}</svg>`;return wt(x)}function He(s){const t=it(s),e=t.pick(Ie),o=t.pick(Pe),i=t.pick(Ne),n=t.int(28,32),r=t.chance(.5)?'<path d="M22 40 q8 6 16 0" stroke="#1f2937" stroke-width="2" fill="none"/>':'<circle cx="30" cy="41" r="3" fill="#1f2937"/>',a=`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" fill="${e}"/><ellipse cx="30" cy="34" rx="17" ry="16" fill="${o}"/><path d="M12 26 q18 -22 36 0 z" fill="${i}"/><circle cx="23" cy="${n}" r="2.5" fill="#1f2937"/><circle cx="37" cy="${n}" r="2.5" fill="#1f2937"/>${r}</svg>`;return wt(a)}function Re(s,t){const e=['<circle cx="30" cy="30" r="12" fill="#fff"/>','<rect x="18" y="18" width="24" height="24" rx="4" fill="#fff"/>','<polygon points="30,14 46,44 14,44" fill="#fff"/>','<path d="M16 34 q14 -24 28 0 q-14 14 -28 0z" fill="#fff"/>'],o=`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><rect width="60" height="60" rx="30" fill="${t}"/>${e[s%e.length]}</svg>`;return wt(o)}const ze=[{name:"BreadScience",topic:"baking",color:"#c2410c",nouns:["sourdough starter","rye loaf","levain","crumb shot","baguette","proofing basket","dutch oven","hydration chart"]},{name:"NightSkyPhotos",topic:"astrophotography",color:"#1e3a8a",nouns:["star trail","tracking mount","wide-field lens","moon halo","meteor shot","dark-sky site","long exposure","light pollution filter"]},{name:"RetroKeyboards",topic:"keyboards",color:"#4d7c0f",nouns:["keycap set","switch tester","vintage board","stabilizer","coiled cable","plate foam","lubed switch","artisan cap"]},{name:"TrailRunning",topic:"running",color:"#b45309",nouns:["trail shoe","hydration vest","ultra plan","hill repeat","headlamp","race bib","pace chart","recovery run"]},{name:"HomeBrewLab",topic:"brewing",color:"#a16207",nouns:["fermenter","yeast starter","hop schedule","bottling day","grain bill","airlock","gravity reading","wort chiller"]},{name:"CityCycling",topic:"cycling",color:"#0f766e",nouns:["cargo bike","bike lane","pannier","commute route","tire pump","fixie","rain cape","chain lube"]},{name:"BoardGameNights",topic:"board games",color:"#7c3aed",nouns:["deck builder","game night","rulebook","expansion","meeple","card sleeve","co-op campaign","box insert"]},{name:"PlantClinic",topic:"houseplants",color:"#15803d",nouns:["monstera","fiddle leaf","grow light","repotting","fungus gnat","terracotta pot","propagation jar","moss pole"]},{name:"LearnToCodeTogether",topic:"programming",color:"#2563eb",nouns:["side project","pull request","linked list","code review","regex","test suite","debugger","first job offer"]},{name:"OldMapsArchive",topic:"cartography",color:"#92400e",nouns:["survey map","atlas","compass rose","coastline","city plan","sea chart","boundary line","map legend"]},{name:"FermentAllTheThings",topic:"fermentation",color:"#be123c",nouns:["kimchi jar","kombucha","hot sauce","brine","miso batch","pickle crock","water kefir","airlock lid"]},{name:"ModelRailways",topic:"model trains",color:"#475569",nouns:["layout","locomotive","turnout","scenery","DCC decoder","freight car","station kit","track plan"]},{name:"WoodshopBasics",topic:"woodworking",color:"#78350f",nouns:["dovetail","hand plane","workbench","cutting board","chisel set","finish coat","router table","clamp rack"]},{name:"TidePoolLife",topic:"marine life",color:"#0369a1",nouns:["sea star","anemone","hermit crab","tide chart","nudibranch","kelp forest","rock pool","low tide"]},{name:"SynthBuilders",topic:"synthesizers",color:"#a21caf",nouns:["oscillator","patch cable","filter kit","sequencer","eurorack case","envelope","drum machine","soldering job"]},{name:"AskTheCommons",topic:"questions",color:"#e11d48",nouns:["life hack","first apartment","job interview","road trip","childhood snack","group chat","weekend plan","kitchen gadget"]},{name:"TodayILearnedThat",topic:"facts",color:"#0891b2",nouns:["lighthouse","ancient recipe","postal route","museum archive","river delta","language quirk","patent","old newspaper"]},{name:"CozyGamesClub",topic:"games",color:"#db2777",nouns:["farming sim","puzzle game","save file","fishing minigame","village layout","soundtrack","co-op mode","seasonal event"]},{name:"HistoryNerdsUnite",topic:"history",color:"#854d0e",nouns:["manuscript","trade route","castle ruin","diary entry","census record","museum piece","old photograph","city charter"]},{name:"SpaceDispatch",topic:"space",color:"#312e81",nouns:["launch window","rover photo","orbital path","telescope image","solar flare","booster landing","comet tail","mission patch"]},{name:"KitchenMishaps",topic:"cooking",color:"#ea580c",nouns:["cast iron pan","smoke alarm","souffle","knife skill","spice rack","slow cooker","burnt toast","recipe card"]},{name:"UrbanSketchers",topic:"drawing",color:"#9333ea",nouns:["sketchbook","watercolor set","ink pen","street corner","perspective study","travel journal","color palette","quick sketch"]},{name:"BirdwatchingDaily",topic:"birds",color:"#16a34a",nouns:["feeder","binocular pair","migration route","nest box","field guide","heron","song recording","spotting scope"]},{name:"TinyApartments",topic:"small spaces",color:"#0d9488",nouns:["loft bed","fold-out desk","storage hack","studio layout","balcony garden","shelf system","murphy bed","rug choice"]}],Oe=[{text:"Discussion",color:"#dbeafe",ink:"#1e3a8a"},{text:"Question",color:"#fef3c7",ink:"#78350f"},{text:"Show and Tell",color:"#dcfce7",ink:"#14532d"},{text:"Help",color:"#fee2e2",ink:"#7f1d1d"},{text:"Guide",color:"#ede9fe",ink:"#4c1d95"},{text:"Meta",color:"#e2e8f0",ink:"#0f172a"},{text:"News",color:"#cffafe",ink:"#164e63"},{text:"Weekly Thread",color:"#fce7f3",ink:"#831843"}],je=["What's the most underrated {noun} you've ever tried?","Finally finished my first {noun} after {n} months","Is it normal for a {noun} to look like this?","PSA: check your {noun} before the weekend","My {noun} vs. the one from the guide. Where did I go wrong?","{n} years in, here is everything I wish I knew about the {noun}","Unpopular opinion: the {noun} is overrated","Found this {noun} at a flea market for {price}","Weekly thread: show us your {noun}","Does anyone else give their {noun} a name?","The most {adj} {noun} I've ever seen","Help! My {noun} stopped working overnight","Small win today: my {noun} turned out {result}","What would you do with a spare {noun}?","I made a chart comparing every {noun} I could find","After {n} attempts, the {noun} finally worked","Beginner question about choosing a {noun}","Took my {noun} on a {n}-day trip, here's what happened","Is a {noun} still worth it in {year}?","Rate my {noun} setup, be honest","What's a {noun} opinion that would get you in trouble here?","The {noun} my grandparents left me, any idea how old it is?","Three months of progress on the {noun}","Which {noun} mistake cost you the most?"],Be=["beautiful","ridiculous","satisfying","chaotic","wholesome","cursed","elegant","unexpected","overengineered","perfect"],Ue=["better than expected","almost perfect","surprisingly decent","exactly like the photo","a little lopsided","way too big","great on the second try"],Ve=["$3","$5","$12","two dollars","a handshake","$20","a box of cookies"],De=["Honestly,","For what it's worth,","Quick update:","So","Not sure if this is the right place, but","Long story short,","Funny enough,","In my experience,","Last weekend","To be fair,","Okay,","Small tip:","Weirdly,","As someone who started last year,"],qe=["I","my neighbor","a friend of mine","my partner","our little group","the shop owner","my roommate","everyone at the meetup","my uncle","the person who taught me"],Fe=["tried","rebuilt","tested","measured","swapped out","finally fixed","compared","cleaned","borrowed","replaced","sketched","documented","took apart","upgraded"],We=["the {noun}","an old {noun}","a secondhand {noun}","my first {noun}","the cheap {noun}","a borrowed {noun}"],Ze=["over the weekend","after reading the wiki","with a cheap kit","using the method from the sidebar","for the first time","without any instructions","in about an hour","on a whim","twice in one week","before work","during a power outage","at two in the morning"],Ge=["It worked better than expected.","The difference was obvious right away.","Results were mixed, to be honest.","Not perfect, but I'm happy with it.","It took way longer than the guide said.","I would absolutely do it again.","Lesson learned: measure twice.","Turns out the problem was much simpler.","Would love some feedback on the process.","Happy to answer questions in the comments.","My hands still smell like it, which is a mixed blessing.","Next time I'm writing down every step."],Ke=["I think {topic} gets a lot of unfair criticism.","People underestimate how much patience {topic} takes.","The best advice I got was to start small and stay curious.","Cheap tools are fine until they suddenly aren't.","Nobody tells you how much cleanup is involved.","The community here has taught me more than any book on {topic}.","Half the fun is figuring out what went wrong.","Every expert I've met started with something embarrassing."],Je=["This is the way.","Came here to say exactly this.","Saving this for later.","The detail on this is incredible.","Honestly the best answer in the thread.","Can confirm, happened to me too.","Underrated comment.","I laughed way too hard at this.","Genuinely curious, where did you read that?","Okay but why is this so relatable","Not the hero we deserved, but the one we needed.","Take my upvote and leave.","I needed this today, thank you.","Hard disagree, but I respect the confidence.","Wait, that actually works?","Bookmarking this whole thread."],Ye=["Did you have to do anything special with the {noun}?","How long did the whole thing take you?","Where did you find a {noun} like that?","Any tips for someone who just started?","What would you do differently next time?","Is that the standard {noun} or a custom one?"],ie=["example.com","example.org","example.net"],ne=["guide","wiki","archive","notes","blog/post","articles/long-read","docs/getting-started","gallery"],Qe=["quiet","brave","lunar","rusty","sunny","clever","mossy","tidal","amber","velvet","fuzzy","polar","salty","humble","cosmic","sleepy","spicy","gentle","wobbly","electric"],Xe=["Otter","Falcon","Teapot","Lantern","Maple","Pebble","Comet","Badger","Walrus","Fern","Harbor","Biscuit","Kettle","Heron","Thistle","Pretzel","Glacier","Sparrow","Noodle","Compass"],re=[{value:"best",label:"Best"},{value:"top",label:"Top"},{value:"new",label:"New"},{value:"controversial",label:"Controversial"},{value:"old",label:"Old"}],ts=[{value:"best",label:"Best"},{value:"hot",label:"Hot"},{value:"new",label:"New"},{value:"top",label:"Top"},{value:"rising",label:"Rising"}],A=Date.UTC(2026,0,15,12,0,0),D=60*1e3,pt=25,Ct=10;function X(s,t){return s.replace(/\{(\w+)\}/g,(e,o)=>t[o])}function es(s){return s.charAt(0).toUpperCase()+s.slice(1)}function jt(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,48)}function ss(s,t){const e=[],o=new Set;for(;e.length<t;){let i=s.pick(Qe)+s.pick(Xe);if(s.chance(.6)?i+=s.int(1,9999):s.chance(.3)&&(i=`${i}_`),o.has(i))continue;o.add(i);const n=kt(i);e.push({name:i,id:`t2_${nt(s,8)}`,karma:s.skewed(25e4,2)+10,cakeDay:A-s.int(30,4e3)*24*60*D,avatar:He(n)})}return e}function os(s){return ze.map((t,e)=>({...t,id:`t5_${nt(s,6)}`,members:s.skewed(4e6,2)+1200,online:s.int(20,4e3),icon:Re(e,t.color),description:`A community for people who love ${t.topic}. Share your ${t.nouns[0]}s, ask questions, and help each other get better.`,created:A-s.int(400,5e3)*24*60*D}))}function ae(s,t){const e=t.split(" ");if(e.length<6||!s.chance(.35))return[{kind:"text",value:t}];const o=s.int(1,e.length-3),i=s.int(1,3),n=s.pick(["strong","em","link","code","strong","link"]),r=[{kind:"text",value:`${e.slice(0,o).join(" ")} `}],a=e.slice(o,o+i).join(" ");n==="link"?r.push({kind:n,value:a,href:`https://${s.pick(ie)}/${s.pick(ne)}/${s.int(100,9999)}`}):r.push({kind:n,value:a});const l=e.slice(o+i).join(" ");return r.push({kind:"text",value:l?` ${l}`:""}),r}function le(s,t){const e=s.pick(t.nouns);switch(s.int(0,4)){case 0:case 1:{const o=s.pick(De),i=s.pick(qe),n=X(s.pick(We),{noun:e}),r=`${o} ${i} ${s.pick(Fe)} ${n} ${s.pick(Ze)}.`;return es(r.trim())}case 2:return s.pick(Ge);case 3:return X(s.pick(Ke),{topic:t.topic});default:return X(s.pick(Ye),{noun:e})}}function mt(s,t,e){const o=[];for(let i=0;i<e;i++)i>0&&o.push({kind:"text",value:" "}),o.push(...ae(s,le(s,t)));return{kind:"p",parts:o}}function ft(s,t,e){const o=[];for(let i=0;i<e;i++){const n=s.next();i>0&&n<.12?o.push({kind:"quote",parts:mt(s,t,s.int(1,2)).parts}):i>0&&n<.22?o.push({kind:"list",items:Array.from({length:s.int(2,4)},()=>ae(s,le(s,t)))}):o.push(mt(s,t,s.int(1,4)))}return o}function is(s,t){const e=s.next();return e<.3?[{kind:"p",parts:[{kind:"text",value:s.pick(Je)}]}]:e<.75?[mt(s,t,s.int(1,3))]:ft(s,t,s.int(2,3))}function ns(s,t){return X(s.pick(je),{noun:s.pick(t.nouns),n:s.int(2,14),price:s.pick(Ve),adj:s.pick(Be),result:s.pick(Ue),year:2026})}const rs=["text","text","text","text","image","image","image","gallery","link","link","video"];function as(s,t,e){if(t==="image"){const o=s.pick([640,800,720]),i=s.pick([480,600,800,540]);return{images:[{src:Y(e,o,i),width:o,height:i}]}}if(t==="gallery"){const o=s.int(3,6),i=[];for(let n=0;n<o;n++)i.push({src:Y(e+n*7919,640,640),width:640,height:640,caption:s.chance(.5)?`Photo ${n+1} of ${o}`:""});return{images:i}}if(t==="link"){const o=s.pick(ie);return{link:{url:`https://${o}/${s.pick(ne)}/${s.int(1e3,99999)}`,domain:o,thumbnail:Y(e,140,100)}}}return t==="video"?{video:{duration:s.int(8,600),poster:Y(e,640,360),width:640,height:360}}:{}}function ls(s,t,e,o){const i=s.pick(e),n=s.pick(o),r=t===1,a=r?"text":s.pick(rs),l=nt(s),m=ns(s,i),g=kt(l),f=r?1874:s.skewed(3e3,3)+s.int(0,40);return{id:`t3_${l}`,shortId:l,index:t,featured:r,community:i,author:n,title:m,slug:jt(m),permalink:`/c/${i.name}/comments/${l}/${jt(m)}/`,type:a,body:a==="text"?ft(s,i,r?5:s.int(1,4)):a==="link"||s.chance(.6)?null:ft(s,i,1),flair:s.chance(.55)?s.pick(Oe):null,score:r?14873:s.skewed(4e4,3)+s.int(1,60),upvoteRatio:(s.int(62,99)/100).toFixed(2),commentCount:f,created:A-s.int(4,1320)*D,awards:s.chance(.3)?s.int(1,9):0,spoiler:s.chance(.05),originalContent:s.chance(.12),locked:s.chance(.03),language:"en",media:as(s,a,g)}}const Bt=[[0,0,1,1,2,2,3,3,4,5,6],[0,0,0,1,1,2,2,3,4],[0,0,0,1,1,2,3],[0,0,0,1,1,2]];function cs(s,t,e){const o=it(kt(`${s.id}:comments`)),i=new Map;function n(a,l){const m=o.chance(.04)?s.author:o.pick(t),g=(l?l.created:s.created)+o.int(1,240)*D,f=a===0?o.skewed(9e3,4)-o.int(0,12):o.skewed(1500,4)-o.int(0,8),x={id:`t1_${nt(o,9)}`,postId:s.id,parentId:l?l.id:s.id,author:m,isOp:m===s.author,depth:a,score:f,created:Math.min(g,A-D),controversy:o.next(),awards:o.chance(.08)?o.int(1,4):0,edited:o.chance(.06),body:is(o,s.community),children:[]};if(i.set(x.id,x),a<9){const $=Bt[Math.min(a,Bt.length-1)],_=o.pick($);for(let I=0;I<_;I++)x.children.push(n(a+1,x))}return x}const r=[];for(let a=0;a<e;a++)r.push(n(0,null));return{topLevel:r,byId:i}}function _t(s,t){const e=s.slice();switch(t){case"top":e.sort((o,i)=>i.score-o.score);break;case"new":e.sort((o,i)=>i.created-o.created);break;case"old":e.sort((o,i)=>o.created-i.created);break;case"controversial":e.sort((o,i)=>i.controversy-o.controversy);break;default:e.sort((o,i)=>i.score/(1+(A-i.created)/36e5)-o.score/(1+(A-o.created)/36e5))}return e}function ce(s){let t=s.children.length;for(const e of s.children)t+=ce(e);return t}function ds(){const s=it(1592594996),t=ss(s,240),e=os(s),o=[];for(let r=0;r<pt*Ct;r++)o.push(ls(s,r,e,t));const i=new Map(o.map(r=>[r.shortId,r])),n=new Map;return{users:t,communities:e,posts:o,featuredPost:o[1],viewer:{loggedIn:!1,name:null},getPost(r){return i.get(r)},getCommentTree(r){let a=n.get(r.id);return a||(a=cs(r,t,r.featured?80:Math.max(3,Math.min(40,Math.ceil(r.commentCount/25)))),n.set(r.id,a)),a}}}const k=(s,t,e)=>`M${s-e} ${t}a${e} ${e} 0 1 0 ${2*e} 0a${e} ${e} 0 1 0 ${-2*e} 0`,de={upvote:"M10 3 L17 11 H13 V17 H7 V11 H3 Z",downvote:"M10 17 L3 9 H7 V3 H13 V9 H17 Z",comment:"M4 4 H16 A1 1 0 0 1 17 5 V13 A1 1 0 0 1 16 14 H9 L5 17 V14 H4 A1 1 0 0 1 3 13 V5 A1 1 0 0 1 4 4 Z",share:"M11 4 L17 9.5 L11 15 V12 C7 12 4.5 13 3 16 C3.5 11 6 8 11 7.5 Z",award:"M10 2 L12.4 7 L18 7.6 L13.8 11.3 L15 17 L10 14.1 L5 17 L6.2 11.3 L2 7.6 L7.6 7 Z",ellipsis:`${k(4,10,1.2)} ${k(10,10,1.2)} ${k(16,10,1.2)}`,plusCircle:`${k(10,10,7.5)} M10 6.5V13.5 M6.5 10H13.5`,minusCircle:`${k(10,10,7.5)} M6.5 10H13.5`,search:`${k(8.5,8.5,5.5)} M12.5 12.5 L17 17`,back:"M16 10H4 M9 5 L4 10 L9 15",chevronDown:"M5 8 L10 13 L15 8",chevronLeft:"M12 4 L6 10 L12 16",chevronRight:"M8 4 L14 10 L8 16",close:"M5 5 L15 15 M15 5 L5 15",play:"M6 4 L16 10 L6 16 Z",pause:"M6 4 V16 M14 4 V16",volume:"M3 8 H6 L10 4 V16 L6 12 H3 Z M13 7 Q15 10 13 13 M15 5 Q19 10 15 15",settings:`${k(10,10,3)} M10 2V4 M10 16V18 M2 10H4 M16 10H18 M4.3 4.3L5.7 5.7 M14.3 14.3L15.7 15.7 M4.3 15.7L5.7 14.3 M14.3 5.7L15.7 4.3`,fullscreen:"M3 7V3H7 M13 3H17V7 M17 13V17H13 M7 17H3V13",captions:"M3 5H17V15H3Z M6 9H9 M6 12H12 M11 9H14",home:"M3 9 L10 3 L17 9 V17 H12 V12 H8 V17 H3 Z",popular:"M3 14 L8 9 L11 12 L17 6 M13 6 H17 V10",explore:`${k(10,10,7.5)} M13 7 L11 11 L7 13 L9 9 Z`,menu:"M3 5H17 M3 10H17 M3 15H17",reply:"M8 5 L3 10 L8 15 M3 10 H12 C15 10 17 12 17 16",save:"M5 3H15V17L10 13L5 17Z",report:"M4 17V3 M4 3H15L13 7L15 11H4",hide:"M2 10 Q10 3 18 10 Q10 17 2 10Z M3 3 L17 17",bell:"M5 14V9a5 5 0 0 1 10 0v5l1.5 2h-13Z M8.5 18h3",link:"M8 12 L12 8 M7 9 L5 11 a2.8 2.8 0 0 0 4 4 L11 13 M9 7 L11 5 a2.8 2.8 0 0 1 4 4 L13 11",copy:"M7 7H16V16H7Z M4 13V4H13",embed:"M7 6 L3 10 L7 14 M13 6 L17 10 L13 14",crosspost:"M4 7H14 L11 4 M16 13H6 L9 16",image:`M3 4H17V16H3Z M3 13 L8 9 L12 13 L14 11 L17 14 ${k(13,7.5,1)}`,external:"M11 3H17V9 M17 3 L9 11 M14 12V17H3V6H8",pin:"M7 3H13L12 8L15 11H5L8 8Z M10 11V18",plus:"M10 4V16 M4 10H16",user:`${k(10,6.5,3.5)} M3 17 C4 12.5 16 12.5 17 17`,community:`${k(7,7,2.5)} ${k(14,8,2)} M2 16 C3 12 11 12 12 16 M12 13 C14 11.5 17 12 18 15`,info:`${k(10,10,7.5)} M10 9V14 M10 6.5V6.6`,check:"M4 10 L8 14 L16 6",lock:"M5 9H15V17H5Z M7 9V6a3 3 0 0 1 6 0V9",sparkle:"M10 2 L11.5 8.5 L18 10 L11.5 11.5 L10 18 L8.5 11.5 L2 10 L8.5 8.5 Z"};function M(s,t="w-5 h-5"){return`<svg viewBox="0 0 20 20" class="${t}" aria-hidden="true"><path d="${de[s]}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}const hs={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function v(s){return String(s).replace(/[&<>"']/g,t=>hs[t])}function z(s){let t="";for(const e in s){const o=s[e];o===!1||o===null||o===void 0||(t+=o===!0?` ${e}`:` ${e}="${v(o)}"`)}return t}function et(s){return new Date(s).toISOString()}function dt(s){let t="";for(const e of s){const o=v(e.value);switch(e.kind){case"strong":t+=`<strong>${o}</strong>`;break;case"em":t+=`<em>${o}</em>`;break;case"code":t+=`<code>${o}</code>`;break;case"link":t+=`<a href="${v(e.href)}" rel="noopener nofollow ugc" target="_blank">${o}</a>`;break;default:t+=o}}return t}function he(s){let t="";for(const e of s)e.kind==="quote"?t+=`
        <blockquote><p>${dt(e.parts)}</p></blockquote>`:e.kind==="list"?t+=`
        <ul>${e.items.map(o=>`
          <li>${dt(o)}</li>`).join("")}
        </ul>`:t+=`
        <p>${dt(e.parts)}</p>`;return t}const bt=16,Ut=10,ue=4,Vt=[4,3,2,2,1];function us(s){return Vt[Math.min(s,Vt.length-1)]}function pe(s,t){return`${s.permalink}comment/${t.id.slice(3)}/`}function ps(s,t,e,o,i){return`
          <tl-partial loading="action" name="more-replies" src="/svc/replies/${s.shortId}/${t.id}?sort=${e}&amp;offset=${o}" class="block">
            <button type="button" class="flex items-center gap-xs text-12 font-semibold text-tone2 bg-transparent border-0 px-xs py-xs cursor-pointer hover:underline">
              ${M("plusCircle","w-4 h-4")}
              <span>${i} more ${i===1?"reply":"replies"}</span>
            </button>
            <div slot="loading" class="flex items-center gap-xs text-12 text-tone2 px-xs py-xs"><tl-loader size="small"></tl-loader><span>Loading replies</span></div>
          </tl-partial>`}function ms(s,t,e,o){if(!t.children.length)return"";if(t.depth+1>=o)return`
          <a href="${pe(s,t)}" class="inline-flex items-center gap-xs text-12 font-semibold text-link no-underline px-xs py-xs hover:underline">${M("chevronRight","w-4 h-4")}<span>Continue this thread</span></a>`;const i=_t(t.children,e),n=us(t.depth);let r="";for(let a=0;a<i.length&&a<n;a++)r+=St(s,i[a],e,o);if(i.length>n){let a=0;for(let l=n;l<i.length;l++)a+=1+ce(i[l]);r+=ps(s,t,e,n,a)}return r}function St(s,t,e,o){const i=v(t.author.name),n=pe(s,t);return`
  <tl-comment${z({"thing-id":t.id,"post-id":t.postId,"parent-id":t.parentId,author:t.author.name,depth:t.depth,score:t.score,created:et(t.created),permalink:n,"award-count":t.awards,"content-type":"text","is-op":t.isOp,edited:t.edited,"reply-permalink":`${n}?reply=1`,"aria-label":`Comment by ${t.author.name}`,class:"block"})}>
    <details open class="group">
      <summary class="list-none flex items-center gap-sm cursor-pointer py-xs min-h-8">
        <a href="/u/${i}/" class="shrink-0 relative z-10"><img src="${t.author.avatar}" alt="" width="32" height="32" class="${t.depth===0?"w-8 h-8":"w-6 h-6"} rounded-full block"></a>
        <span class="flex items-center gap-xs text-12 min-w-0">
          <tl-tracker noun="user" source="comment">
            <tl-hovercard kind="user" name="${i}">
              <a href="/u/${i}/" class="font-semibold text-tone1 no-underline hover:underline truncate">${i}</a>
            </tl-hovercard>
          </tl-tracker>
          <tl-comment-badges${z({op:t.isOp,edited:t.edited,awards:t.awards||null})}></tl-comment-badges>
          <span class="text-tone3" aria-hidden="true">•</span>
          <tl-timeago ts="${et(t.created)}" class="text-tone2 whitespace-nowrap"></tl-timeago>
        </span>
      </summary>
      <div class="ps-10 xs:ps-[40px]">
        <div id="${t.id}-comment-rtjson-content" class="md text-14 text-tone1">${he(t.body)}
        </div>
        <tl-comment-action-row${z({"thing-id":t.id,score:t.score,author:t.author.name,permalink:n,"award-count":t.awards,depth:t.depth})}></tl-comment-action-row>
        <div class="comment-children">${ms(s,t,e,o)}
        </div>
      </div>
    </details>
  </tl-comment>`}function gt(s,t,e,o,i){const n=_t(t.topLevel,e);let r="";const a=Math.min(n.length,o+i);for(let l=o;l<a;l++)r+=St(s,n[l],e,ue);return a<n.length&&(r+=`
  <tl-partial loading="lazy" name="more-comments" src="/svc/more-comments/${s.shortId}?sort=${e}&amp;offset=${a}" class="block">
    <div slot="loading" class="flex items-center justify-center gap-sm text-12 text-tone2 py-md"><tl-loader></tl-loader><span>Loading more comments</span></div>
  </tl-partial>`),r}function fs(s,t,e,o,i){const n=t.byId.get(e),r=_t(n.children,o);let a="";for(let l=i;l<r.length;l++)a+=St(s,r[l],o,r[l].depth+ue);return a}function me(s,t,e,o){const i=t.find(r=>r.value===e),n=t.map(r=>`
      <li data-value="${r.value}" class="m-0"><div role="menuitem" tabindex="-1" class="flex items-center justify-between gap-md px-lg py-sm text-14 text-tone1 cursor-pointer hover:bg-surface-hover"${r.value===e?' aria-checked="true"':""}><span>${r.label}</span></div></li>`).join("");return`
    <tl-sort-dropdown id="${s}" value="${e}" label="${v(o)}" telemetry-source="${s.replace("-","_")}">
      <span slot="selected">${i.label}</span>
      <ul slot="items" role="menu" class="m-0 p-0 py-xs list-none">${n}
      </ul>
    </tl-sort-dropdown>`}function bs(s,t,e){return`
    <div class="flex items-center gap-sm my-sm text-12 text-tone2">
      <span>Sort by:</span>${me("comment-sort",re,e,"Sort comments")}
      <tl-comment-search post-id="${s.id}" class="ms-sm"></tl-comment-search>
    </div>
    <tl-comment-tree post-id="${s.id}" sort="${e}" total-comments="${s.commentCount}" class="block pb-xl">${gt(s,t,e,0,bt)}
    </tl-comment-tree>`}function gs(s,t){const e=s.community,o=t?`
      <tl-back-button class="me-xs" label="Back"></tl-back-button>`:"",i=t?`
      <span class="text-tone3" aria-hidden="true">•</span>
      <tl-tracker noun="user" source="post_credit_bar">
        <tl-hovercard kind="user" name="${v(s.author.name)}">
          <a href="/u/${v(s.author.name)}/" class="text-tone2 no-underline hover:underline">u/${v(s.author.name)}</a>
        </tl-hovercard>
      </tl-tracker>`:"";return`
    <span slot="credit-bar" class="flex items-center gap-xs text-12 min-w-0 relative z-10">${o}
      <tl-tracker noun="community" source="post_credit_bar">
        <tl-hovercard kind="community" name="${e.name}">
          <a href="/c/${e.name}/" class="flex items-center gap-xs font-semibold text-tone1 no-underline hover:text-link">
            <img src="${e.icon}" alt="" class="w-6 h-6 rounded-full shrink-0" width="24" height="24">
            <span class="truncate">c/${e.name}</span>
          </a>
        </tl-hovercard>
      </tl-tracker>
      <span class="text-tone3" aria-hidden="true">•</span>
      <tl-timeago ts="${et(s.created)}" class="text-tone2 whitespace-nowrap"></tl-timeago>${i}
    </span>`}function vs(s){const t=s.media,e=v(s.title);if(t.images&&s.type==="image"){const o=t.images[0];return`
    <div slot="media" class="relative mt-sm rounded-2xl overflow-hidden bg-surface-alt z-10">
      <tl-tracker noun="media" source="post">
        <tl-zoomable-image width="${o.width}" height="${o.height}" class="block">
          <img src="${o.src}" alt="${e}" width="${o.width}" height="${o.height}" class="block mx-auto max-h-[540px] w-auto max-w-full object-contain" decoding="async">
        </tl-zoomable-image>
      </tl-tracker>
    </div>`}if(t.images){const o=t.images.map((i,n)=>`
      <figure slot="slide" class="m-0 shrink-0 w-full flex flex-col items-center justify-center" data-index="${n}">
        <img src="${i.src}" alt="${e}, image ${n+1}" width="${i.width}" height="${i.height}" class="block max-h-[480px] w-auto max-w-full object-contain" decoding="async">${i.caption?`
        <figcaption class="text-12 text-tone2 py-xs">${v(i.caption)}</figcaption>`:""}
      </figure>`).join("");return`
    <tl-gallery slot="media" count="${t.images.length}" class="block relative mt-sm rounded-2xl overflow-hidden bg-surface-alt z-10">${o}
    </tl-gallery>`}if(t.link){const o=t.link;return`
    <tl-link-preview slot="media" href="${o.url}" domain="${o.domain}" class="block mt-sm relative z-10">
      <a href="${o.url}" target="_blank" rel="noopener nofollow ugc" class="flex items-center justify-between gap-md p-md rounded-2xl border border-solid border-divider no-underline text-tone2 hover:bg-surface-hover">
        <span class="flex flex-col min-w-0">
          <span class="text-12 truncate">${o.domain}</span>
          <span class="text-14 text-link truncate">${v(o.url)}</span>
        </span>
        <img src="${o.thumbnail}" alt="" width="140" height="100" class="w-[140px] h-[100px] rounded-lg object-cover shrink-0">
      </a>
    </tl-link-preview>`}if(t.video){const o=t.video;return`
    <tl-player slot="media" duration="${o.duration}" width="${o.width}" height="${o.height}" class="block relative mt-sm rounded-2xl overflow-hidden bg-black z-10">
      <img slot="poster" src="${o.poster}" alt="" width="${o.width}" height="${o.height}" class="block w-full h-auto">
    </tl-player>`}return""}function xs(s,t){return s.body?`
    <tl-text-body slot="text-body" view="${t}" class="block relative z-10">
      <tl-tracker noun="body" source="post">
        <div id="${s.id}-post-rtjson-content" class="md text-14 text-tone1">${he(s.body)}
        </div>
      </tl-tracker>
    </tl-text-body>`:""}function fe(s,{view:t="feed"}={}){const e=s.community,o=t==="post-detail",i=z({id:s.id,permalink:s.permalink,"content-href":s.media.link?s.media.link.url:`https://threadline.example${s.permalink}`,"view-context":t,"comment-count":s.commentCount,"feed-index":s.index,"award-count":s.awards,"created-timestamp":et(s.created),domain:s.media.link?s.media.link.domain:`self.${e.name}`,"post-title":s.title,"post-type":s.type,"post-language":s.language,score:s.score,"upvote-ratio":s.upvoteRatio,"community-id":e.id,"community-name":e.name,"community-prefixed-name":`c/${e.name}`,"author-id":s.author.id,author:s.author.name,icon:e.icon,spoiler:s.spoiler,"original-content":s.originalContent,locked:s.locked,"is-awardable":!0,"is-embeddable":s.type!=="link","item-state":"unmoderated","recommendation-source":o?null:"popular",class:o?"block relative px-md pt-sm pb-xs":"block relative bg-surface hover:bg-surface-hover xs:rounded-2xl px-md py-xs my-xs"}),n=o?"":`
    <a slot="full-post-link" href="${s.permalink}" class="absolute inset-0 z-0" tabindex="-1"><tl-sr-text>${v(s.title)}</tl-sr-text></a>`,r=o?"":`
    <tl-join-button slot="join" community="${e.name}" community-id="${e.id}"></tl-join-button>`,a=o?`
    <h1 slot="title" id="post-title-${s.id}" class="text-20 xs:text-24 font-semibold text-tone1 m-0 mt-xs mb-xs [overflow-wrap:anywhere]">${v(s.title)}</h1>`:`
    <a slot="title" id="post-title-${s.id}" href="${s.permalink}" class="block text-16 xs:text-18 font-semibold text-tone1 no-underline mt-xs mb-xs relative z-10 [overflow-wrap:anywhere] visited:text-tone2">
      <tl-tracker noun="title" source="post">${v(s.title)}</tl-tracker>
    </a>`,l=`
    <tl-post-tags slot="tags"${z({spoiler:s.spoiler,"original-content":s.originalContent,locked:s.locked})}></tl-post-tags>`,m=s.flair?`
    <tl-post-flair slot="flair" text="${v(s.flair.text)}"><span class="inline-block text-12 font-medium px-sm py-2xs rounded-full" style="background-color:${s.flair.color};color:${s.flair.ink}">${v(s.flair.text)}</span></tl-post-flair>`:"";return`
<article class="w-full m-0" aria-label="${v(s.title)}" data-post-id="${s.id}">
  <tl-post${i}>${n}${gs(s,o)}${r}
    <tl-overflow-menu slot="overflow" thing-id="${s.id}" kind="post" class="relative z-10"></tl-overflow-menu>${a}${l}${m}${xs(s,t)}${vs(s)}
  </tl-post>
  <hr class="border-0 border-b border-solid border-divider m-0">
</article>`}const ys='<svg viewBox="0 0 32 32" class="w-8 h-8" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="currentColor"/><path d="M9 11h14M9 16h10M9 21h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';function N(s,t,e,o=""){return`
        <li class="m-0"><a href="${s}" class="flex items-center gap-md px-md py-sm rounded-lg text-14 text-tone1 no-underline hover:bg-surface-hover"${o}>${M(t)}<span>${e}</span></a></li>`}function $s(s){return`
          <li class="m-0"><a href="/c/${s.name}/" class="flex items-center gap-md px-md py-sm rounded-lg text-14 text-tone1 no-underline hover:bg-surface-hover"><img src="${s.icon}" alt="" width="24" height="24" class="w-6 h-6 rounded-full"><span class="truncate">c/${s.name}</span></a></li>`}function ht(s,t){return`
      <details open class="group border-0 border-t border-solid border-divider py-sm">
        <summary class="list-none flex items-center justify-between px-md py-sm text-12 uppercase tracking-wide text-tone2 cursor-pointer">${s}${M("chevronDown","w-4 h-4 group-open:rotate-180")}</summary>
        <ul class="list-none m-0 p-0">${t}
        </ul>
      </details>`}function ks(s){const t=["Internet Culture","Games","Q&As","Technology","Pop Culture","Movies & TV","Hobbies","Science","Food & Drink","Travel"];return`
<tl-app>
  <header slot="header" class="sticky top-0 z-50 h-14 flex items-center gap-md px-md bg-surface border-0 border-b border-solid border-divider">
    <button id="nav-toggle" type="button" class="xl:hidden flex items-center justify-center w-10 h-10 rounded-full bg-transparent border-0 text-tone1 cursor-pointer hover:bg-surface-hover" aria-label="Open navigation" aria-controls="left-nav">${M("menu","w-6 h-6")}</button>
    <a id="home-link" href="/" class="flex items-center gap-xs text-brand no-underline" aria-label="Threadline home">${ys}<span class="hidden xs:inline text-20 font-bold tracking-tight text-tone1">threadline</span></a>
    <tl-search class="flex-1 min-w-0 max-w-[560px] mx-auto" placeholder="Search Threadline"></tl-search>
    <div class="flex items-center gap-xs shrink-0">
      <tl-button appearance="secondary" class="hidden l:inline-flex">${M("sparkle","w-4 h-4")}<span>Get the app</span></tl-button>
      <tl-button appearance="primary" id="login-button">Log In</tl-button>
      <tl-overflow-menu kind="header" label="Open settings menu"></tl-overflow-menu>
    </div>
  </header>
  <tl-left-nav slot="nav" id="left-nav">
    <nav aria-label="Primary" class="px-sm py-md">
      <ul class="list-none m-0 p-0 pb-sm">${N("/","home","Home",' id="nav-home"')}${N("/popular/","popular","Popular")}${N("/explore/","explore","Explore")}${N("/all/","community","All")}
      </ul>${ht("Communities",s.communities.slice(0,12).map($s).join(""))}${ht("Topics",t.map(e=>N(`/t/${e.toLowerCase().replace(/[^a-z]+/g,"-")}/`,"info",v(e))).join(""))}${ht("Resources",["About Threadline","Help","Blog","Careers","Press","Best of Threadline"].map(e=>N(`/r/${e.toLowerCase().replace(/[^a-z]+/g,"-")}/`,"external",e)).join(""))}
      <p class="px-md text-12 text-tone3">Threadline is a fictional community site. All content is generated.</p>
    </nav>
  </tl-left-nav>
  <div id="page" slot="main" class="min-w-0"></div>
</tl-app>`}function be(s,t){let e="";const o=(t-1)*pt;for(let i=o;i<o+pt;i++)e+=fe(s.posts[i]);return t<Ct?e+=`
<tl-partial loading="lazy" name="feed-page" src="/svc/feed?page=${t+1}" class="block">
  <div slot="loading" class="flex flex-col gap-sm py-md">
    <tl-loader></tl-loader>
  </div>
</tl-partial>`:e+=`
<p class="text-center text-14 text-tone2 py-xl">You've reached the end of the feed.</p>`,e}function ws(s,t){return be(s,t)}function Cs(s,t){return`
      <li class="m-0 flex items-center gap-sm px-md py-sm">
        <img src="${s.icon}" alt="" width="32" height="32" class="w-8 h-8 rounded-full shrink-0">
        <span class="flex flex-col min-w-0 flex-1">
          <a href="/c/${s.name}/" class="text-14 font-semibold text-tone1 no-underline truncate hover:underline">c/${s.name}</a>
          <span class="text-12 text-tone2"><tl-number number="${s.members}"></tl-number> members</span>
        </span>${`
        <tl-join-button community="${s.name}" community-id="${s.id}" size="small"></tl-join-button>`}
      </li>`}function ge(s){return`
      <li class="m-0 px-md py-sm border-0 border-b border-solid border-divider">
        <a href="/c/${s.community.name}/" class="flex items-center gap-xs text-12 text-tone2 no-underline"><img src="${s.community.icon}" alt="" width="20" height="20" class="w-5 h-5 rounded-full"><span>c/${s.community.name}</span></a>
        <a href="${s.permalink}" class="block text-14 font-semibold text-tone1 no-underline my-xs hover:underline line-clamp-2">${v(s.title)}</a>
        <span class="text-12 text-tone2"><tl-number number="${s.score}"></tl-number> upvotes · <tl-number number="${s.commentCount}"></tl-number> comments</span>
      </li>`}function _s(s){return`
  <aside class="hidden l:block w-[316px] shrink-0 py-md" aria-label="Popular communities">
    <section class="sticky top-[72px] bg-surface-alt rounded-2xl overflow-hidden">
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Popular communities</h2>
      <ul class="list-none m-0 p-0">${s.communities.slice(0,10).map(t=>Cs(t)).join("")}
      </ul>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Recent posts</h2>
      <ul class="list-none m-0 p-0">${s.posts.slice(40,46).map(ge).join("")}
      </ul>
    </section>
  </aside>`}function Ss(s){return`
<div class="flex gap-lg justify-center px-sm xs:px-md">
  <main id="main-content" class="w-full max-w-[756px] min-w-0">
    <div class="flex items-center gap-sm py-sm text-12 text-tone2">${me("feed-sort",ts,"best","Sort posts")}
      <tl-view-switcher value="card" class="ms-auto"></tl-view-switcher>
    </div>
    <hr class="border-0 border-b border-solid border-divider m-0">
    <tl-feed id="home-feed" feed="home" sort="best" class="block">${be(s,1)}
    </tl-feed>
  </main>${_s(s)}
</div>`}function As(s,t){const e=t.community,o=s.posts.filter(n=>n.community===e&&n!==t).slice(0,5),i=["Be kind and stay on topic","No spam or self-promotion","Credit the original creator","Use descriptive titles","Flair your posts"];return`
  <aside class="hidden l:block w-[316px] shrink-0 py-md" aria-label="About c/${e.name}">
    <section class="bg-surface-alt rounded-2xl overflow-hidden">
      <div class="h-12" style="background-color:${e.color}"></div>
      <div class="px-md pb-md">
        <div class="flex items-center gap-sm -mt-md">
          <img src="${e.icon}" alt="" width="48" height="48" class="w-12 h-12 rounded-full border-4 border-solid border-surface-alt">
          <h2 class="m-0 mt-md text-16 font-bold">c/${e.name}</h2>
        </div>
        <p class="text-14 text-tone1">${v(e.description)}</p>
        <div class="flex gap-xl text-12 text-tone2">
          <span class="flex flex-col"><strong class="text-16 text-tone1"><tl-number number="${e.members}"></tl-number></strong>Members</span>
          <span class="flex flex-col"><strong class="text-16 text-tone1"><tl-number number="${e.online}"></tl-number></strong>Online</span>
        </div>
        <tl-join-button community="${e.name}" community-id="${e.id}" class="block mt-md"></tl-join-button>
      </div>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">Rules</h2>
      <ol class="m-0 px-md pb-md ps-xl text-14 text-tone1">${i.map(n=>`
        <li class="py-xs">${n}</li>`).join("")}
      </ol>
      <h2 class="m-0 px-md pt-md pb-sm text-12 uppercase tracking-wide text-tone2">More from c/${e.name}</h2>
      <ul class="list-none m-0 p-0">${o.map(ge).join("")}
      </ul>
    </section>
  </aside>`}function Es(s,t,e){const o=s.getCommentTree(t);return`
<div class="flex gap-lg justify-center px-sm xs:px-md">
  <main id="main-content" class="w-full max-w-[756px] min-w-0 py-sm">${fe(t,{view:"post-detail"})}
    <tl-composer-trigger post-id="${t.id}" class="block my-md"></tl-composer-trigger>${bs(t,o,e)}
  </main>${As(s,t)}
</div>`}function Ts(s){return`
<ul role="menu" class="list-none m-0 p-0 py-xs min-w-[200px]" data-thing-id="${s}">${[["copy","Copy link"],["crosspost","Crosspost"],["embed","Embed"],["link","Share via message"]].map(([e,o])=>`
  <li class="m-0"><div role="menuitem" tabindex="-1" data-action="${e}" class="flex items-center gap-md px-lg py-sm text-14 text-tone1 cursor-pointer hover:bg-surface-hover">${M(e)}<span>${o}</span></div></li>`).join("")}
</ul>`}function Ms(s,t,e){if(t==="community"){const i=s.communities.find(n=>n.name===e);return i?`
<div class="w-[280px] p-md">
  <div class="flex items-center gap-sm"><img src="${i.icon}" alt="" width="40" height="40" class="w-10 h-10 rounded-full"><strong class="text-16">c/${i.name}</strong></div>
  <p class="text-14 text-tone1">${v(i.description)}</p>
  <p class="text-12 text-tone2"><tl-number number="${i.members}"></tl-number> members · <tl-number number="${i.online}"></tl-number> online</p>
</div>`:""}const o=s.users.find(i=>i.name===e);return o?`
<div class="w-[260px] p-md">
  <div class="flex items-center gap-sm"><img src="${o.avatar}" alt="" width="40" height="40" class="w-10 h-10 rounded-full"><strong class="text-16">u/${v(o.name)}</strong></div>
  <p class="text-12 text-tone2"${z({"data-karma":o.karma})}><tl-number number="${o.karma}"></tl-number> karma</p>
</div>`:""}class Ls{#t;#e=new Map;#s=new MessageChannel;#o=[];constructor(t){this.#t=t,this.#s.port1.onmessage=()=>{const{resolve:e,html:o}=this.#o.shift();e(o)}}renderShell(){return ks(this.#t)}prerender(){const t=this.#t;this.#i("/svc/home");for(let i=2;i<=Ct;i++)this.#i(`/svc/feed?page=${i}`);const e=t.featuredPost,o=t.getCommentTree(e);this.#i(`/svc/post/${e.shortId}`);for(const{value:i}of re){this.#i(`/svc/comments/${e.shortId}?sort=${i}`);for(let n=bt;n<o.topLevel.length;n+=Ut)this.#i(`/svc/more-comments/${e.shortId}?sort=${i}&offset=${n}`)}for(const i of t.posts)this.#i(`/svc/share-menu?thing=${i.id}`)}#i(t){this.#e.set(t,this.#n(t))}#r(t){const e=/src="(\/svc\/replies\/[^"]+)"/g;for(const o of t.matchAll(e)){const i=o[1].replace(/&amp;/g,"&");this.#e.has(i)||this.#i(i)}}#n(t){const e=this.#t,o=new URL(t,"https://threadline.example"),i=o.pathname.split("/").filter(Boolean),n=o.searchParams,r=n.get("sort")||"best";let a="";switch(i[1]){case"home":a=Ss(e);break;case"feed":a=ws(e,Number(n.get("page")));break;case"post":{const l=e.getPost(i[2]);a=l?Es(e,l,r):"";break}case"comments":{const l=e.getPost(i[2]);a=gt(l,e.getCommentTree(l),r,0,bt);break}case"more-comments":{const l=e.getPost(i[2]);a=gt(l,e.getCommentTree(l),r,Number(n.get("offset")),Ut);break}case"replies":{const l=e.getPost(i[2]);a=fs(l,e.getCommentTree(l),i[3],r,Number(n.get("offset")));break}case"share-menu":a=Ts(n.get("thing"));break;case"hovercard":a=Ms(e,i[2],i[3]);break}return this.#r(a),a}fetch(t){let e=this.#e.get(t);return e===void 0&&(e=this.#n(t),this.#e.set(t,e)),new Promise(o=>{this.#o.push({resolve:o,html:e}),this.#s.port2.postMessage(null)})}}const tt=globalThis,At=tt.ShadowRoot&&(tt.ShadyCSS===void 0||tt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Et=Symbol(),Dt=new WeakMap;let ve=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==Et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(At&&t===void 0){const o=e!==void 0&&e.length===1;o&&(t=Dt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Dt.set(e,t))}return t}toString(){return this.cssText}};const Ps=s=>new ve(typeof s=="string"?s:s+"",void 0,Et),h=(s,...t)=>{const e=s.length===1?s[0]:t.reduce((o,i,n)=>o+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[n+1],s[0]);return new ve(e,s,Et)},Is=(s,t)=>{if(At)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const o=document.createElement("style"),i=tt.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=e.cssText,s.appendChild(o)}},qt=At?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return Ps(e)})(s):s;const{is:Ns,defineProperty:Hs,getOwnPropertyDescriptor:Rs,getOwnPropertyNames:zs,getOwnPropertySymbols:Os,getPrototypeOf:js}=Object,rt=globalThis,Ft=rt.trustedTypes,Bs=Ft?Ft.emptyScript:"",Us=rt.reactiveElementPolyfillSupport,U=(s,t)=>s,vt={toAttribute(s,t){switch(t){case Boolean:s=s?Bs:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},xe=(s,t)=>!Ns(s,t),Wt={attribute:!0,type:String,converter:vt,reflect:!1,useDefault:!1,hasChanged:xe};Symbol.metadata??=Symbol("metadata"),rt.litPropertyMetadata??=new WeakMap;let R=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Wt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),i=this.getPropertyDescriptor(t,o,e);i!==void 0&&Hs(this.prototype,t,i)}}static getPropertyDescriptor(t,e,o){const{get:i,set:n}=Rs(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){const a=i?.call(this);n?.call(this,r),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Wt}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;const t=js(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){const e=this.properties,o=[...zs(e),...Os(e)];for(const i of o)this.createProperty(i,e[i])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[o,i]of e)this.elementProperties.set(o,i)}this._$Eh=new Map;for(const[e,o]of this.elementProperties){const i=this._$Eu(e,o);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const i of o)e.unshift(qt(i))}else t!==void 0&&e.push(qt(t));return e}static _$Eu(t,e){const o=e.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Is(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){const n=(o.converter?.toAttribute!==void 0?o.converter:vt).toAttribute(e,o.type);this._$Em=t,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const n=o.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:vt;this._$Em=i;const a=r.fromAttribute(e,n.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,o,i=!1,n){if(t!==void 0){const r=this.constructor;if(i===!1&&(n=this[t]),o??=r.getPropertyOptions(t),!((o.hasChanged??xe)(n,e)||o.useDefault&&o.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,o))))return;this.C(t,e,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:i,wrapped:n},r){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}const o=this.constructor.elementProperties;if(o.size>0)for(const[i,n]of o){const{wrapped:r}=n,a=this[i];r!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,n,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(e)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[U("elementProperties")]=new Map,R[U("finalized")]=new Map,Us?.({ReactiveElement:R}),(rt.reactiveElementVersions??=[]).push("2.1.2");const Tt=globalThis,Zt=s=>s,st=Tt.trustedTypes,Gt=st?st.createPolicy("lit-html",{createHTML:s=>s}):void 0,ye="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,$e="?"+S,Vs=`<${$e}>`,L=document,q=()=>L.createComment(""),F=s=>s===null||typeof s!="object"&&typeof s!="function",Mt=Array.isArray,Ds=s=>Mt(s)||typeof s?.[Symbol.iterator]=="function",ut=`[ 	
\f\r]`,B=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kt=/-->/g,Jt=/>/g,E=RegExp(`>|${ut}(?:([^\\s"'>=/]+)(${ut}*=${ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Yt=/'/g,Qt=/"/g,ke=/^(?:script|style|textarea|title)$/i,qs=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),c=qs(1),P=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Xt=new WeakMap,T=L.createTreeWalker(L,129);function we(s,t){if(!Mt(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Gt!==void 0?Gt.createHTML(t):t}const Fs=(s,t)=>{const e=s.length-1,o=[];let i,n=t===2?"<svg>":t===3?"<math>":"",r=B;for(let a=0;a<e;a++){const l=s[a];let m,g,f=-1,x=0;for(;x<l.length&&(r.lastIndex=x,g=r.exec(l),g!==null);)x=r.lastIndex,r===B?g[1]==="!--"?r=Kt:g[1]!==void 0?r=Jt:g[2]!==void 0?(ke.test(g[2])&&(i=RegExp("</"+g[2],"g")),r=E):g[3]!==void 0&&(r=E):r===E?g[0]===">"?(r=i??B,f=-1):g[1]===void 0?f=-2:(f=r.lastIndex-g[2].length,m=g[1],r=g[3]===void 0?E:g[3]==='"'?Qt:Yt):r===Qt||r===Yt?r=E:r===Kt||r===Jt?r=B:(r=E,i=void 0);const $=r===E&&s[a+1].startsWith("/>")?" ":"";n+=r===B?l+Vs:f>=0?(o.push(m),l.slice(0,f)+ye+l.slice(f)+S+$):l+S+(f===-2?a:$)}return[we(s,n+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};class W{constructor({strings:t,_$litType$:e},o){let i;this.parts=[];let n=0,r=0;const a=t.length-1,l=this.parts,[m,g]=Fs(t,e);if(this.el=W.createElement(m,o),T.currentNode=this.el.content,e===2||e===3){const f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(i=T.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(const f of i.getAttributeNames())if(f.endsWith(ye)){const x=g[r++],$=i.getAttribute(f).split(S),_=/([.?@])?(.*)/.exec(x);l.push({type:1,index:n,name:_[2],strings:$,ctor:_[1]==="."?Zs:_[1]==="?"?Gs:_[1]==="@"?Ks:at}),i.removeAttribute(f)}else f.startsWith(S)&&(l.push({type:6,index:n}),i.removeAttribute(f));if(ke.test(i.tagName)){const f=i.textContent.split(S),x=f.length-1;if(x>0){i.textContent=st?st.emptyScript:"";for(let $=0;$<x;$++)i.append(f[$],q()),T.nextNode(),l.push({type:2,index:++n});i.append(f[x],q())}}}else if(i.nodeType===8)if(i.data===$e)l.push({type:2,index:n});else{let f=-1;for(;(f=i.data.indexOf(S,f+1))!==-1;)l.push({type:7,index:n}),f+=S.length-1}n++}}static createElement(t,e){const o=L.createElement("template");return o.innerHTML=t,o}}function O(s,t,e=s,o){if(t===P)return t;let i=o!==void 0?e._$Co?.[o]:e._$Cl;const n=F(t)?void 0:t._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(s),i._$AT(s,e,o)),o!==void 0?(e._$Co??=[])[o]=i:e._$Cl=i),i!==void 0&&(t=O(s,i._$AS(s,t.values),i,o)),t}class Ws{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,i=(t?.creationScope??L).importNode(e,!0);T.currentNode=i;let n=T.nextNode(),r=0,a=0,l=o[0];for(;l!==void 0;){if(r===l.index){let m;l.type===2?m=new J(n,n.nextSibling,this,t):l.type===1?m=new l.ctor(n,l.name,l.strings,this,t):l.type===6&&(m=new Js(n,this,t)),this._$AV.push(m),l=o[++a]}r!==l?.index&&(n=T.nextNode(),r++)}return T.currentNode=L,i}p(t){let e=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=O(this,t,e),F(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==P&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ds(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&F(this._$AH)?this._$AA.nextSibling.data=t:this.T(L.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=W.createElement(we(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===i)this._$AH.p(e);else{const n=new Ws(i,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=Xt.get(t.strings);return e===void 0&&Xt.set(t.strings,e=new W(t)),e}k(t){Mt(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,i=0;for(const n of t)i===e.length?e.push(o=new J(this.O(q()),this.O(q()),this,this.options)):o=e[i],o._$AI(n),i++;i<e.length&&(this._$AR(o&&o._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const o=Zt(t).nextSibling;Zt(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class at{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,i,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=d}_$AI(t,e=this,o,i){const n=this.strings;let r=!1;if(n===void 0)t=O(this,t,e,0),r=!F(t)||t!==this._$AH&&t!==P,r&&(this._$AH=t);else{const a=t;let l,m;for(t=n[0],l=0;l<n.length-1;l++)m=O(this,a[o+l],e,l),m===P&&(m=this._$AH[l]),r||=!F(m)||m!==this._$AH[l],m===d?t=d:t!==d&&(t+=(m??"")+n[l+1]),this._$AH[l]=m}r&&!i&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Zs extends at{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}}class Gs extends at{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}}class Ks extends at{constructor(t,e,o,i,n){super(t,e,o,i,n),this.type=5}_$AI(t,e=this){if((t=O(this,t,e,0)??d)===P)return;const o=this._$AH,i=t===d&&o!==d||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,n=t!==d&&(o===d||i);i&&this.element.removeEventListener(this.name,this,o),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class Js{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){O(this,t)}}const Ys=Tt.litHtmlPolyfillSupport;Ys?.(W,J),(Tt.litHtmlVersions??=[]).push("3.3.3");const Qs=(s,t,e)=>{const o=e?.renderBefore??t;let i=o._$litPart$;if(i===void 0){const n=e?.renderBefore??null;o._$litPart$=i=new J(t.insertBefore(q(),n),n,void 0,e??{})}return i._$AI(s),i};const Lt=globalThis;let V=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Qs(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return P}};V._$litElement$=!0,V.finalized=!0,Lt.litElementHydrateSupport?.({LitElement:V});const Xs=Lt.litElementPolyfillSupport;Xs?.({LitElement:V});(Lt.litElementVersions??=[]).push("4.2.2");let Ce=class extends Event{constructor(t,e,o,i){super("context-request",{bubbles:!0,composed:!0}),this.context=t,this.contextTarget=e,this.callback=o,this.subscribe=i??!1}};let to=class{constructor(t,e,o,i){if(this.subscribe=!1,this.provided=!1,this.value=void 0,this.t=(n,r)=>{this.unsubscribe&&(this.unsubscribe!==r&&(this.provided=!1,this.unsubscribe()),this.subscribe||this.unsubscribe()),this.value=n,this.host.requestUpdate(),this.provided&&!this.subscribe||(this.provided=!0,this.callback&&this.callback(n,r)),this.unsubscribe=r},this.host=t,e.context!==void 0){const n=e;this.context=n.context,this.callback=n.callback,this.subscribe=n.subscribe??!1}else this.context=e,this.callback=o,this.subscribe=i??!1;this.host.addController(this)}hostConnected(){this.dispatchRequest()}hostDisconnected(){this.unsubscribe&&(this.unsubscribe(),this.unsubscribe=void 0)}dispatchRequest(){this.host.dispatchEvent(new Ce(this.context,this.host,this.t,this.subscribe))}};class eo{get value(){return this.o}set value(t){this.setValue(t)}setValue(t,e=!1){const o=e||!Object.is(t,this.o);this.o=t,o&&this.updateObservers()}constructor(t){this.subscriptions=new Map,this.updateObservers=()=>{for(const[e,{disposer:o}]of this.subscriptions)e(this.o,o)},t!==void 0&&(this.value=t)}addCallback(t,e,o){if(!o)return void t(this.value);this.subscriptions.has(t)||this.subscriptions.set(t,{disposer:()=>{this.subscriptions.delete(t)},consumerHost:e});const{disposer:i}=this.subscriptions.get(t);t(this.value,i)}clearCallbacks(){this.subscriptions.clear()}}let so=class extends Event{constructor(t,e){super("context-provider",{bubbles:!0,composed:!0}),this.context=t,this.contextTarget=e}},Q=class extends eo{constructor(t,e,o){super(e.context!==void 0?e.initialValue:o),this.onContextRequest=i=>{if(i.context!==this.context)return;const n=i.contextTarget??i.composedPath()[0];n!==this.host&&(i.stopPropagation(),this.addCallback(i.callback,n,i.subscribe))},this.onProviderRequest=i=>{if(i.context!==this.context||(i.contextTarget??i.composedPath()[0])===this.host)return;const n=new Set;for(const[r,{consumerHost:a}]of this.subscriptions)n.has(r)||(n.add(r),a.dispatchEvent(new Ce(this.context,a,r,!0)));i.stopPropagation()},this.host=t,e.context!==void 0?this.context=e.context:this.context=e,this.attachListeners(),this.host.addController?.(this)}attachListeners(){this.host.addEventListener("context-request",this.onContextRequest),this.host.addEventListener("context-provider",this.onProviderRequest)}hostConnected(){this.host.dispatchEvent(new so(this.context,this.host))}};const u=h`
    :host {
        box-sizing: border-box;
    }
    *,
    *::before,
    *::after {
        box-sizing: inherit;
    }
    :host([hidden]) {
        display: none !important;
    }
    button {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        margin: 0;
        padding: 0;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    button:focus-visible,
    a:focus-visible,
    input:focus-visible {
        outline: 2px solid var(--color-link);
        outline-offset: 2px;
    }
    .icon {
        display: block;
        width: var(--icon-size, 16px);
        height: var(--icon-size, 16px);
        flex: none;
    }
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`,C=h`
    .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        line-height: 16px;
        white-space: nowrap;
        color: var(--color-tone-1);
        background: var(--color-secondary-background);
        transition: background-color 0.1s;
    }
    .button:hover {
        background: var(--color-secondary-background-hover);
    }
    .button:active {
        background: var(--color-secondary-background-active);
    }
    .button.plain {
        background: transparent;
    }
    .button.plain:hover {
        background: var(--color-surface-hover);
    }
    .button.primary {
        color: #fff;
        background: var(--color-brand);
    }
    .button.primary:hover {
        background: var(--color-brand-hover);
    }
    .button.small {
        height: 24px;
        padding: 0 8px;
    }
    .button.icon-only {
        width: 32px;
        padding: 0;
    }
    .button[disabled] {
        opacity: 0.5;
        cursor: default;
    }
`,oo=h`
    .menu {
        position: absolute;
        z-index: 100;
        top: 0;
        left: 0;
        min-width: 180px;
        padding: 4px 0;
        border-radius: 12px;
        background: var(--color-surface);
        box-shadow: var(--shadow-popover);
        color: var(--color-tone-1);
    }
    .menu[hidden] {
        display: none;
    }
    .menu-item {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 8px 16px;
        font-size: 14px;
        line-height: 20px;
        text-align: start;
    }
    .menu-item:hover {
        background: var(--color-surface-hover);
    }
`,Pt=h`
    [role="menu"] {
        list-style: none;
        margin: 0;
        padding: 4px 0;
        min-width: 200px;
    }
    [role="menuitem"] {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 16px;
        font-size: 14px;
        line-height: 20px;
        color: var(--color-tone-1);
        cursor: pointer;
    }
    [role="menuitem"]:hover {
        background: var(--color-surface-hover);
    }
    [role="menuitem"] svg {
        width: 20px;
        height: 20px;
        flex: none;
    }
`;class p extends V{static styles=[u];consume(t){return new to(this,{context:t,subscribe:!1})}track(t,e,o){this.dispatchEvent(new CustomEvent("tl-track",{bubbles:!0,composed:!0,detail:{action:t,noun:e,...o}}))}}const It=Symbol("session"),w=Symbol("locale"),lt=Symbol("experiments"),j=Symbol("services");function b(s,t=!1){return c`<svg viewBox="0 0 20 20" class="icon" aria-hidden="true"><path d=${de[s]} fill=${t?"currentColor":"none"} stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}function Z(s){const t=document.createElement("template");return t.innerHTML=s,document.importNode(t.content,!0)}class io extends p{static properties={postId:{attribute:"post-id"},sort:{reflect:!0},totalComments:{type:Number,attribute:"total-comments"}};static styles=[u,h`
            :host {
                display: block;
            }
            :host([aria-busy="true"]) {
                opacity: 0.6;
            }
        `];#t=this.consume(j);render(){return c`<slot></slot>`}async changeSort(t){if(t===this.sort)return;this.sort=t,this.setAttribute("aria-busy","true");const e=await this.#t.value.server.fetch(`/svc/comments/${this.postId.slice(3)}?sort=${t}`);this.replaceChildren(Z(e)),this.removeAttribute("aria-busy"),this.dispatchEvent(new CustomEvent("tl-partial-loaded",{bubbles:!0,composed:!0,detail:{name:"comments",src:t}}))}}class no extends p{static properties={thingId:{attribute:"thing-id"},author:{},depth:{type:Number},score:{type:Number},created:{},isOp:{type:Boolean,attribute:"is-op"},collapsed:{type:Boolean,reflect:!0}};static styles=[u,h`
            :host {
                display: block;
                position: relative;
            }
            .comment {
                position: relative;
                padding-top: 4px;
            }
            .rail {
                position: absolute;
                top: 44px;
                bottom: 0;
                left: 0;
                width: 32px;
                display: flex;
                justify-content: center;
                cursor: pointer;
            }
            :host([depth]:not([depth="0"])) .rail {
                top: 36px;
                width: 24px;
            }
            .line {
                width: 1px;
                height: 100%;
                background: var(--color-divider-strong);
            }
            .rail:hover .line {
                width: 2px;
                background: var(--color-tone-2);
            }
            .collapsed-marker {
                position: absolute;
                top: 8px;
                left: -22px;
                display: flex;
                color: var(--color-tone-2);
                --icon-size: 16px;
            }
            :host([collapsed]) .rail {
                display: none;
            }
            :host([collapsed]) .comment {
                opacity: 0.75;
            }
        `];#t=null;constructor(){super(),this.addEventListener("click",this.#e)}connectedCallback(){super.connectedCallback(),this.#t=this.querySelector(":scope > details")}#e=t=>{if(t.defaultPrevented)return;const e=t.target.closest?.("summary");!e||e.parentElement!==this.#t||t.target.closest("a")||(t.preventDefault(),this.toggle())};toggle(){this.collapsed=!this.collapsed,this.#t.open=!this.collapsed,this.track("click",this.collapsed?"collapse":"expand")}render(){return c`<div class="comment">
            ${this.collapsed?c`<span class="collapsed-marker" aria-hidden="true">${b("plusCircle")}</span>`:d}
            <div class="rail" @click=${this.toggle} aria-hidden="true"><span class="line"></span></div>
            <slot></slot>
        </div>`}}const ro=.5;class ao extends p{static properties={thingId:{attribute:"thing-id"},score:{type:Number},author:{},permalink:{},awardCount:{type:Number,attribute:"award-count"},depth:{type:Number},hydrated:{type:Boolean,reflect:!0},replying:{state:!0}};static styles=[u,C,Pt,h`
            :host {
                display: block;
                min-height: 32px;
            }
            .row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 4px;
                margin-left: -8px;
            }
            .composer {
                display: grid;
                gap: 8px;
                margin: 8px 0;
            }
            textarea {
                min-height: 96px;
                padding: 8px 12px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 12px;
                font: inherit;
                font-size: 14px;
                resize: vertical;
            }
        `];#t=this.consume(j);#e=this.consume(lt);#s=this.consume(w);connectedCallback(){super.connectedCallback(),this.hydrated||this.#t.value.viewport.observe(this,()=>this.#o(),this.#e.value.hydrationMargin??ro)}disconnectedCallback(){super.disconnectedCallback(),this.#t.value?.viewport.unobserve(this)}#o(){this.hydrated=!0}render(){if(!this.hydrated)return d;const t=this.#s.value.t;return c`<div class="row">
                <tl-vote-buttons thing-id=${this.thingId} score=${this.score} kind="comment" size="small"></tl-vote-buttons>
                <button class="button plain small" aria-label=${t("comment.reply",{author:this.author})} @click=${this.#i}>${b("reply")}<span>${t("action.reply")}</span></button>
                <tl-award-button thing-id=${this.thingId} count=${this.awardCount} size="small"></tl-award-button>
                <tl-share-button thing-id=${this.thingId} kind="comment" size="small"></tl-share-button>
                <tl-overflow-menu kind="comment" thing-id=${this.thingId}></tl-overflow-menu>
            </div>
            ${this.replying?c`<div class="composer">
                      <textarea aria-label=${t("comment.reply",{author:this.author})} placeholder="Add a reply"></textarea>
                      <div><button class="button primary small" @click=${this.#i}>Cancel</button></div>
                  </div>`:d}`}#i(){this.replying=!this.replying,this.track("click","reply")}}class lo extends p{static properties={postId:{attribute:"post-id"},open:{state:!0}};static styles=[u,C,h`
            :host {
                display: block;
            }
            .trigger {
                display: block;
                width: 100%;
                height: 48px;
                padding: 0 20px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 24px;
                font-size: 14px;
                text-align: start;
                color: var(--color-tone-2);
            }
            .trigger:hover {
                border-color: var(--color-tone-2);
            }
            .editor {
                display: grid;
                gap: 8px;
                padding: 8px;
                border: 1px solid var(--color-tone-2);
                border-radius: 20px;
            }
            textarea {
                min-height: 120px;
                border: 0;
                font: inherit;
                font-size: 14px;
                resize: vertical;
                outline: none;
            }
            .actions {
                display: flex;
                justify-content: flex-end;
                gap: 8px;
            }
        `];render(){return this.open?c`<div class="editor">
            <textarea aria-label="Comment" placeholder="Join the conversation"></textarea>
            <div class="actions"><button class="button" @click=${this.#t}>Cancel</button><button class="button primary" disabled>Comment</button></div>
        </div>`:c`<button class="trigger" @click=${this.#t}>Join the conversation</button>`}#t(){this.open=!this.open,this.track("click","composer")}}class co extends p{static properties={postId:{attribute:"post-id"}};static styles=[u,h`
            :host {
                display: inline-flex;
            }
            label {
                display: flex;
                align-items: center;
                gap: 8px;
                height: 32px;
                padding: 0 12px;
                border: 1px solid var(--color-divider-strong);
                border-radius: 999px;
                color: var(--color-tone-2);
            }
            input {
                width: 140px;
                border: 0;
                background: transparent;
                font: inherit;
                font-size: 12px;
                outline: none;
            }
        `];render(){return c`<label>${b("search")}<input type="search" placeholder="Search comments" aria-label="Search comments" /></label>`}}const ho={ATTRIBUTE:1},uo=s=>(...t)=>({_$litDirective$:s,values:t});let po=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,o){this._$Ct=t,this._$AM=e,this._$Ci=o}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const _e="important",mo=" !"+_e,G=uo(class extends po{constructor(s){if(super(s),s.type!==ho.ATTRIBUTE||s.name!=="style"||s.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(s){return Object.keys(s).reduce((t,e)=>{const o=s[e];return o==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(s,[t]){const{style:e}=s.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?e.removeProperty(o):e[o]=null);for(const o in t){const i=t[o];if(i!=null){this.ft.add(o);const n=typeof i=="string"&&i.endsWith(mo);o.includes("-")||n?e.setProperty(o,n?i.slice(0,-11):i,n?_e:""):e[o]=i}}return P}}),Nt=h`
    .overlay-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 999px;
        color: #fff;
        background: rgb(0 0 0 / 0.55);
        --icon-size: 18px;
    }
    .overlay-button:hover {
        background: rgb(0 0 0 / 0.75);
    }
`;class fo extends p{static properties={width:{type:Number},height:{type:Number},expanded:{type:Boolean,reflect:!0},source:{state:!0}};static styles=[u,Nt,h`
            :host {
                display: block;
            }
            .frame {
                position: relative;
                display: flex;
                justify-content: center;
                overflow: hidden;
                max-height: 540px;
            }
            .backdrop {
                position: absolute;
                inset: -24px;
                background-size: cover;
                background-position: center;
                filter: blur(24px) brightness(0.8);
            }
            ::slotted(img) {
                position: relative;
            }
            .overlay-button {
                position: absolute;
                right: 8px;
                bottom: 8px;
            }
            :host([expanded]) .frame {
                max-height: none;
            }
        `];connectedCallback(){super.connectedCallback(),this.source=this.querySelector("img")?.getAttribute("src")}render(){const t=this.width&&this.height?`${this.width} / ${this.height}`:"auto";return c`<div class="frame" style=${G({aspectRatio:this.expanded?t:"auto"})}>
            ${this.source?c`<div class="backdrop" style=${G({backgroundImage:`url("${this.source}")`})}></div>`:d}
            <slot></slot>
            <button class="overlay-button" aria-label=${this.expanded?"Collapse image":"Expand image"} @click=${this.#t}>${b(this.expanded?"close":"fullscreen")}</button>
        </div>`}#t(t){t.stopPropagation(),this.expanded=!this.expanded,this.track("click",this.expanded?"expand_image":"collapse_image")}}class bo extends p{static properties={count:{type:Number},index:{state:!0}};static styles=[u,Nt,h`
            :host {
                display: block;
            }
            .viewport {
                position: relative;
                overflow: hidden;
            }
            .track {
                display: flex;
                transition: transform 0.25s ease-out;
            }
            ::slotted(figure) {
                flex: 0 0 100%;
            }
            .overlay-button {
                position: absolute;
                top: 50%;
                margin-top: -16px;
            }
            .prev {
                left: 8px;
            }
            .next {
                right: 8px;
            }
            .counter {
                position: absolute;
                top: 8px;
                right: 8px;
                padding: 2px 8px;
                border-radius: 999px;
                font-size: 12px;
                color: #fff;
                background: rgb(0 0 0 / 0.55);
            }
            .dots {
                position: absolute;
                bottom: 8px;
                left: 0;
                right: 0;
                display: flex;
                justify-content: center;
                gap: 4px;
            }
            .dot {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: rgb(255 255 255 / 0.5);
            }
            .dot.current {
                background: #fff;
            }
        `];constructor(){super(),this.index=0}render(){const t=[];for(let e=0;e<this.count;e++)t.push(c`<span class="dot ${e===this.index?"current":""}"></span>`);return c`<div class="viewport" role="region" aria-roledescription="carousel" aria-label=${`Gallery, ${this.count} images`}>
            <div class="track" style=${G({transform:`translateX(${-100*this.index}%)`})}><slot name="slide"></slot></div>
            ${this.index>0?c`<button class="overlay-button prev" aria-label="Previous image" @click=${()=>this.#t(-1)}>${b("chevronLeft")}</button>`:d}
            ${this.index<this.count-1?c`<button class="overlay-button next" aria-label="Next image" @click=${()=>this.#t(1)}>${b("chevronRight")}</button>`:d}
            <span class="counter">${this.index+1}/${this.count}</span>
            <div class="dots" aria-hidden="true">${t}</div>
        </div>`}#t(t){this.index=Math.max(0,Math.min(this.count-1,this.index+t)),this.track("click","gallery_navigate",{index:this.index})}}class go extends p{static properties={value:{type:Number},max:{type:Number},label:{}};static styles=[u,h`
            :host {
                display: block;
                flex: 1;
                min-width: 40px;
            }
            .track {
                position: relative;
                height: 4px;
                border-radius: 2px;
                background: rgb(255 255 255 / 0.35);
            }
            .fill {
                position: absolute;
                inset: 0 auto 0 0;
                border-radius: 2px;
                background: #fff;
            }
            .thumb {
                position: absolute;
                top: 50%;
                width: 12px;
                height: 12px;
                margin: -6px 0 0 -6px;
                border-radius: 50%;
                background: #fff;
            }
        `];render(){const t=this.max?100*this.value/this.max:0;return c`<div class="track" role="slider" aria-label=${this.label} aria-valuemin="0" aria-valuemax=${this.max} aria-valuenow=${this.value} tabindex="0">
            <div class="fill" style=${G({width:`${t}%`})}></div>
            <div class="thumb" style=${G({left:`${t}%`})}></div>
        </div>`}}class vo extends p{static properties={current:{type:Number},duration:{type:Number}};static styles=[u,h`
            :host {
                display: inline;
                font-size: 12px;
                font-variant-numeric: tabular-nums;
                white-space: nowrap;
            }
        `];#t=this.consume(w);render(){const t=this.#t.value;return c`${t.duration(this.current)} / ${t.duration(this.duration)}`}}class xo extends p{static properties={duration:{type:Number},width:{type:Number},height:{type:Number},playing:{state:!0},muted:{state:!0},captions:{state:!0},position:{state:!0}};static styles=[u,C,Nt,h`
            :host {
                display: block;
                color: #fff;
            }
            .frame {
                position: relative;
            }
            .play {
                position: absolute;
                top: 50%;
                left: 50%;
                width: 64px;
                height: 64px;
                margin: -32px 0 0 -32px;
                --icon-size: 28px;
            }
            .controls {
                position: absolute;
                inset: auto 0 0 0;
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 8px 12px;
                background: linear-gradient(transparent, rgb(0 0 0 / 0.7));
            }
            .controls button {
                display: flex;
                padding: 4px;
                border-radius: 4px;
                --icon-size: 20px;
            }
            .controls button:hover {
                background: rgb(255 255 255 / 0.15);
            }
            .volume {
                display: flex;
                align-items: center;
                gap: 4px;
                width: 96px;
            }
            .captions[aria-pressed="true"] {
                box-shadow: inset 0 -2px 0 var(--color-brand);
            }
            video {
                display: none;
            }
        `];constructor(){super(),this.playing=!1,this.muted=!0,this.captions=!1,this.position=0}render(){return c`<div class="frame">
            <slot name="poster"></slot>
            <video muted playsinline preload="none" aria-hidden="true"></video>
            ${this.playing?d:c`<button class="overlay-button play" aria-label="Play video" @click=${this.#t}>${b("play",!0)}</button>`}
            <div class="controls">
                <button aria-label=${this.playing?"Pause":"Play"} @click=${this.#t}>${b(this.playing?"pause":"play",!this.playing)}</button>
                <tl-progress-bar label="Seek" value=${this.position} max=${this.duration}></tl-progress-bar>
                <tl-current-time current=${this.position} duration=${this.duration}></tl-current-time>
                <button class="captions" aria-label="Captions" aria-pressed=${String(this.captions)} @click=${this.#s}>${b("captions")}</button>
                <div class="volume">
                    <button aria-label=${this.muted?"Unmute":"Mute"} @click=${this.#e}>${b("volume")}</button>
                    <tl-progress-bar label="Volume" value=${this.muted?0:80} max="100"></tl-progress-bar>
                </div>
                <button aria-label="Settings">${b("settings")}</button>
                <button aria-label="Full screen">${b("fullscreen")}</button>
            </div>
        </div>`}#t(t){t.stopPropagation(),this.playing=!this.playing,this.track("click",this.playing?"play":"pause")}#e(t){t.stopPropagation(),this.muted=!this.muted}#s(t){t.stopPropagation(),this.captions=!this.captions}}const Se=new MessageChannel,Ae=[];Se.port1.onmessage=()=>Ae.shift()();function xt(){return new Promise(s=>{Ae.push(s),Se.port2.postMessage(null)})}function yo(s,t){window.dispatchEvent(new CustomEvent(s,{detail:t}))}const $o=600;class Ht{#t;#e=0;constructor(t){this.#t=t,t.addController(this)}hostConnected(){const t=this.#t;t.addEventListener("pointerenter",this.#s),t.addEventListener("pointerleave",this.#o),t.addEventListener("focusin",this.#s),t.addEventListener("focusout",this.#o)}hostDisconnected(){const t=this.#t;clearTimeout(this.#e),t.removeEventListener("pointerenter",this.#s),t.removeEventListener("pointerleave",this.#o),t.removeEventListener("focusin",this.#s),t.removeEventListener("focusout",this.#o)}#s=()=>{clearTimeout(this.#e),this.#e=setTimeout(()=>{this.#t.tooltipVisible=!0,this.#t.requestUpdate()},$o)};#o=()=>{clearTimeout(this.#e),this.#t.tooltipVisible&&(this.#t.tooltipVisible=!1,this.#t.requestUpdate())}}let ot=[];function ko(s){ot.length||xt().then(wo),ot.push(s)}function wo(){const s=ot;ot=[];for(const t of s)t()}class K extends p{static properties={open:{type:Boolean,reflect:!0},align:{}};static styles=[u,C,oo,Pt,h`
            :host {
                position: relative;
                display: inline-flex;
            }
        `];locale=this.consume(w);tooltip=new Ht(this);tooltipVisible=!1;get menuNoun(){return"menu"}disconnectedCallback(){super.disconnectedCallback(),this.close()}toggle(){this.open?this.close():this.show()}show(){this.open||(this.open=!0,this.tooltipVisible=!1,document.addEventListener("pointerdown",this.#t,!0),document.addEventListener("keydown",this.#e),this.track("open",this.menuNoun))}close(){this.open&&(this.open=!1,document.removeEventListener("pointerdown",this.#t,!0),document.removeEventListener("keydown",this.#e))}#t=t=>{t.composedPath().includes(this)||this.close()};#e=t=>{t.key==="Escape"&&this.close()};onTriggerKeyDown(t){t.key==="ArrowDown"&&!this.open&&(t.preventDefault(),this.show())}renderTooltip(t){return this.tooltipVisible&&!this.open?c`<tl-tooltip>${t}</tl-tooltip>`:d}}const te={post:[["save","Save"],["hide","Hide"],["bell","Follow post"],["report","Report"]],comment:[["save","Save"],["bell","Follow comment"],["report","Report"]],header:[["user","Log In / Sign Up"],["sparkle","Advertise on Threadline"],["info","Help Center"],["settings","Settings"]]};class Co extends K{static properties={kind:{},thingId:{attribute:"thing-id"},label:{}};#t=!1;constructor(){super(),this.align="end"}render(){this.open&&(this.#t=!0);const t=this.label||this.locale.value.t("action.more"),e=te[this.kind]||te.post;return c`<button class="trigger button plain icon-only" aria-label=${t} aria-haspopup="menu" aria-expanded=${String(this.open)} data-thing=${this.thingId??""} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                ${b("ellipsis")}
            </button>
            <tl-popper ?open=${this.open} align="end" role="menu">
                ${this.#t?e.map(([o,i])=>c`<button class="menu-item" role="menuitem" @click=${()=>this.#e(i)}>${b(o)}<span>${i}</span></button>`):d}
            </tl-popper>
            ${this.renderTooltip(t)}`}#e(t){this.track("click","overflow_item",{label:t}),this.close()}}class _o extends K{static properties={value:{},label:{}};static styles=[...K.styles,h`
            .trigger {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                height: 32px;
                padding: 0 10px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 600;
                color: var(--color-tone-2);
            }
            .trigger:hover {
                background: var(--color-surface-hover);
                color: var(--color-tone-1);
            }
            :host([open]) .trigger .icon {
                transform: rotate(180deg);
            }
        `];get menuNoun(){return"sort"}constructor(){super(),this.addEventListener("click",this.#t)}#t=t=>{const e=t.target.closest?.("li[data-value]");!e||!this.contains(e)||this.select(e.dataset.value,e.textContent.trim())};select(t,e){if(this.close(),t!==this.value){this.value=t,this.querySelector('[slot="selected"]').textContent=e;for(const o of this.querySelectorAll("li[data-value]")){const i=o.firstElementChild;o.dataset.value===t?i.setAttribute("aria-checked","true"):i.removeAttribute("aria-checked")}this.track("click","sort",{value:t}),this.dispatchEvent(new CustomEvent("tl-sort-change",{bubbles:!0,composed:!0,detail:{value:t,source:this.id}}))}}render(){return c`<button class="trigger" aria-haspopup="menu" aria-expanded=${String(this.open)} aria-label=${this.label} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                <slot name="selected"></slot>
                ${b("chevronDown")}
            </button>
            <tl-popper ?open=${this.open}><slot name="items"></slot></tl-popper>`}}class So extends K{static properties={thingId:{attribute:"thing-id"},kind:{},size:{}};get menuNoun(){return"share"}show(){super.show(),this.renderRoot.querySelector("tl-partial")?.load()}render(){const t=this.locale.value.t;return c`<button
                class="trigger button ${this.size==="small"?"plain small":""}"
                aria-label=${t("share.label",{kind:this.kind||"post"})}
                aria-haspopup="menu"
                aria-expanded=${String(this.open)}
                @click=${this.toggle}
                @keydown=${this.onTriggerKeyDown}
            >
                ${b("share")}
                <span>${t("action.share")}</span>
            </button>
            <tl-popper ?open=${this.open}>
                <tl-partial name="share-menu" loading="manual" src=${`/svc/share-menu?thing=${this.thingId}`}><tl-loader slot="loading" size="small"></tl-loader></tl-partial>
            </tl-popper>
            ${this.renderTooltip(t("share.label",{kind:this.kind||"post"}))}`}}class Ao extends K{static properties={value:{}};constructor(){super(),this.align="end"}get menuNoun(){return"view_switcher"}render(){const t=[["image","card","Card"],["menu","compact","Compact"]];return c`<button class="trigger button plain" aria-label="Change post view" aria-haspopup="menu" aria-expanded=${String(this.open)} @click=${this.toggle} @keydown=${this.onTriggerKeyDown}>
                ${b(this.value==="compact"?"menu":"image")} ${b("chevronDown")}
            </button>
            <tl-popper ?open=${this.open} align="end" role="menu">
                ${t.map(([e,o,i])=>c`<button class="menu-item" role="menuitemradio" aria-checked=${String(this.value===o)} @click=${()=>this.#t(o)}>${b(e)}<span>${i}</span></button>`)}
            </tl-popper>`}#t(t){this.value=t,this.track("click","view_switcher",{value:t}),this.close()}}const Eo=1.5;class To extends p{static properties={src:{},name:{},loading:{},state:{reflect:!0}};static styles=[u,h`
            :host {
                display: block;
            }
            ::slotted([slot="loading"]) {
                display: none !important;
            }
            :host([state="loading"]) ::slotted(:not([slot="loading"])) {
                display: none !important;
            }
            :host([state="loading"]) ::slotted([slot="loading"]) {
                display: flex !important;
            }
        `];#t=this.consume(j);#e=!1;constructor(){super(),this.addEventListener("click",this.#s)}connectedCallback(){super.connectedCallback(),this.loading==="eager"?this.load():this.loading==="lazy"&&this.#t.value.viewport.observe(this,()=>this.load(),Eo),this.loading!=="action"&&!this.state&&(this.state="loading")}disconnectedCallback(){super.disconnectedCallback(),this.#t.value?.viewport.unobserve(this)}#s=t=>{this.loading!=="action"||!t.target.closest?.("button")||(t.preventDefault(),this.track("click",this.name||"partial"),this.load())};async load(){if(this.#e)return;this.#e=!0,this.state="loading";const t=await this.#t.value.server.fetch(this.src),e=this.parentNode;if(!e)return;const o=Z(t);if(this.slot)for(const i of o.children)i.slot=this.slot;this.replaceWith(o),e.dispatchEvent(new CustomEvent("tl-partial-loaded",{bubbles:!0,composed:!0,detail:{name:this.name,src:this.src}}))}render(){return c`<slot></slot><slot name="loading"></slot>`}}class Mo extends p{static styles=[u];render(){return c`<span class="sr-only"><slot></slot></span>`}}class Lo extends p{static properties={number:{type:Number}};static styles=[u,h`
            :host {
                display: inline;
                font-variant-numeric: tabular-nums;
            }
        `];#t=this.consume(w);render(){const t=this.#t.value;return c`<span title=${t.fullNumber(this.number)}>${t.compactNumber(this.number)}</span>`}}class Po extends p{static properties={ts:{}};static styles=[u,h`
            :host {
                display: inline;
            }
        `];#t=this.consume(w);render(){const t=this.#t.value,e=Date.parse(this.ts);return c`<time datetime=${this.ts} title=${t.fullDate(e)}>${t.timeAgo(e)}</time>`}}class Io extends p{static properties={size:{}};static styles=[u,h`
            :host {
                display: block;
            }
            :host([size="small"]) {
                display: inline-block;
                width: 16px;
            }
            .skeleton {
                display: grid;
                gap: 8px;
                padding: 12px 16px;
            }
            .bar {
                height: 12px;
                border-radius: 6px;
                background: linear-gradient(90deg, var(--color-surface-alt), var(--color-secondary-background), var(--color-surface-alt));
            }
            .bar:nth-child(2) {
                width: 80%;
            }
            .bar:nth-child(3) {
                width: 55%;
            }
            .dot {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: 2px solid var(--color-tone-3);
                border-top-color: var(--color-brand);
            }
        `];render(){return this.size==="small"?c`<div class="dot" role="progressbar" aria-label="Loading"></div>`:c`<div class="skeleton" role="progressbar" aria-label="Loading">
            <div class="bar"></div>
            <div class="bar"></div>
            <div class="bar"></div>
        </div>`}}class No extends p{static properties={appearance:{},size:{}};static styles=[u,C,h`
            :host {
                display: inline-flex;
            }
            .button {
                height: 40px;
                padding: 0 16px;
                font-size: 14px;
            }
            ::slotted(svg) {
                width: 16px;
                height: 16px;
            }
        `];render(){return c`<button class="button ${this.appearance||""} ${this.size||""}" part="button" @click=${this.#t}><slot></slot></button>`}#t(){this.track("click","button",{label:this.textContent.trim()})}}class Ho extends p{static properties={kind:{},name:{},open:{type:Boolean,reflect:!0}};static styles=[u,h`
            :host {
                display: inline-flex;
                position: relative;
                min-width: 0;
            }
            .card {
                position: absolute;
                z-index: 90;
                top: calc(100% + 6px);
                left: 0;
                border-radius: 12px;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
            }
        `];#t=this.consume(j);#e=0;#s=!1;constructor(){super(),this.addEventListener("mouseenter",this.#o),this.addEventListener("mouseleave",this.#i),this.addEventListener("focusin",this.#o),this.addEventListener("focusout",this.#i)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#e)}#o=()=>{clearTimeout(this.#e),this.#e=setTimeout(()=>this.#r(),450)};#i=()=>{clearTimeout(this.#e),this.open=!1};async#r(){if(this.open=!0,this.#s)return;this.#s=!0;const t=await this.#t.value.server.fetch(`/svc/hovercard/${this.kind}/${this.name}`),e=document.createElement("div");e.slot="card",e.innerHTML=t,this.append(e)}render(){return c`<slot></slot>${this.open?c`<div class="card" role="tooltip"><slot name="card"></slot></div>`:d}`}}class Ro extends p{static properties={text:{}};static styles=[u,h`
            :host {
                display: inline-flex;
                align-items: center;
                max-width: 100%;
            }
        `];render(){return c`<slot></slot>`}}class zo extends p{static properties={op:{type:Boolean},edited:{type:Boolean},awards:{type:Number}};static styles=[u,h`
            :host {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                font-size: 12px;
            }
            .op {
                padding: 0 4px;
                border-radius: 4px;
                font-weight: 700;
                color: #fff;
                background: var(--color-link);
            }
            .edited {
                color: var(--color-tone-2);
            }
            .awards {
                display: inline-flex;
                align-items: center;
                gap: 2px;
                color: var(--color-award);
                --icon-size: 14px;
            }
        `];render(){return c`${this.op?c`<span class="op" title="Original poster">OP</span>`:d}${this.edited?c`<span class="edited">• Edited</span>`:d}${this.awards?c`<span class="awards">${b("award",!0)}${this.awards}</span>`:d}`}}class Oo extends p{static properties={href:{},domain:{}};static styles=[u,h`
            :host {
                display: block;
                position: relative;
            }
            .badge {
                position: absolute;
                right: 8px;
                bottom: 8px;
                display: flex;
                padding: 4px;
                border-radius: 999px;
                color: #fff;
                background: rgb(0 0 0 / 0.6);
                pointer-events: none;
            }
        `];render(){return c`<slot></slot><span class="badge">${b("external")}</span>`}}class jo extends p{static properties={noun:{},source:{}};static styles=[u,h`
            :host {
                display: contents;
            }
        `];#t=null;constructor(){super(),this.addEventListener("click",this.#e)}connectedCallback(){super.connectedCallback();const t=this.closest("tl-post, tl-comment");this.#t=t?{thing:t.getAttribute("id")||t.getAttribute("thing-id"),community:t.getAttribute("community-name"),index:t.getAttribute("feed-index"),depth:t.getAttribute("depth")}:null}#e=()=>{this.track("click",this.noun,{source:this.source,context:this.#t})};render(){return c`<slot></slot>`}}class Bo extends p{static styles=[u,h`
            :host {
                position: absolute;
                z-index: 110;
                bottom: calc(100% + 6px);
                left: 50%;
                transform: translateX(-50%);
                padding: 4px 8px;
                border-radius: 6px;
                font-size: 12px;
                line-height: 16px;
                white-space: nowrap;
                color: #fff;
                background: var(--color-tone-1);
                pointer-events: none;
            }
        `];render(){return c`<span role="tooltip"><slot></slot></span>`}}class Uo extends p{static properties={open:{type:Boolean,reflect:!0},align:{}};static styles=[u,h`
            :host {
                position: absolute;
                z-index: 100;
                top: 0;
                left: 0;
                display: block;
                min-width: 180px;
                border-radius: 12px;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
                color: var(--color-tone-1);
            }
            :host(:not([open])) {
                display: none;
            }
            .surface {
                padding: 4px 0;
            }
        `];render(){return c`<div class="surface" role="presentation"><slot></slot></div>`}updated(t){t.has("open")&&this.open&&this.#t()}#t(){const t=this.previousElementSibling,e=this.parentNode.host??this.parentElement;if(!t||!e)return;const o=e.getBoundingClientRect(),i=t.getBoundingClientRect(),n=this.getBoundingClientRect(),r=document.documentElement.clientWidth,a=document.documentElement.clientHeight;let l=this.align==="end"?i.right-n.width:i.left;l=Math.max(8,Math.min(l,r-8-n.width));let m=i.bottom+4;m+n.height>a&&i.top-n.height-4>0&&(m=i.top-n.height-4),this.style.transform=`translate(${Math.round(l-o.left)}px, ${Math.round(m-o.top)}px)`}}class Vo extends p{static properties={spoiler:{type:Boolean},originalContent:{type:Boolean,attribute:"original-content"},locked:{type:Boolean}};static styles=[u,h`
            :host {
                display: contents;
            }
            .tag {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                padding: 0 6px;
                border-radius: 4px;
                font-size: 10px;
                font-weight: 700;
                line-height: 16px;
                text-transform: uppercase;
                letter-spacing: 0.02em;
                color: var(--color-tone-1);
                background: var(--color-secondary-background);
                --icon-size: 12px;
            }
            .tag.oc {
                color: #fff;
                background: var(--color-link);
            }
        `];render(){return c`${this.originalContent?c`<span class="tag oc" title="Original content">OC</span>`:d}${this.spoiler?c`<span class="tag">${b("hide")}Spoiler</span>`:d}${this.locked?c`<span class="tag">${b("lock")}Locked</span>`:d}`}}const Do=[0,60,120,180,240,300];let ee=[];function qo(s){for(const t of ee)t.cancel();ee=s}class Fo extends p{static properties={direction:{state:!0}};static styles=[u,h`
            :host {
                position: absolute;
                inset: 0;
                pointer-events: none;
            }
            .particle {
                position: absolute;
                top: 50%;
                left: 50%;
                width: 4px;
                height: 4px;
                margin: -2px;
                border-radius: 50%;
                opacity: 0;
                background: var(--color-upvote);
            }
            .particle.down {
                background: var(--color-downvote);
            }
        `];#t=0;async fire(t){const e=++this.#t;this.direction=t,await this.updateComplete;const o=[];for(const i of this.renderRoot.querySelectorAll(".particle")){const n=Number(i.dataset.angle)*Math.PI/180;o.push(i.animate([{transform:"translate(0, 0) scale(1)",opacity:1},{transform:`translate(${Math.round(Math.cos(n)*14)}px, ${Math.round(Math.sin(n)*14)}px) scale(0.4)`,opacity:0}],{duration:400,easing:"ease-out"}))}return Promise.allSettled(o.map(i=>i.finished)).then(()=>{e===this.#t&&(this.direction=0)}),o}render(){return this.direction?Do.map(t=>c`<span class="particle ${this.direction<0?"down":""}" data-angle=${t}></span>`):d}}class Wo extends p{static properties={postTitle:{attribute:"post-title"},author:{},communityName:{attribute:"community-name"},score:{type:Number},commentCount:{type:Number,attribute:"comment-count"},awardCount:{type:Number,attribute:"award-count"},postType:{attribute:"post-type"},permalink:{},viewContext:{attribute:"view-context"},createdTimestamp:{attribute:"created-timestamp"},feedIndex:{type:Number,attribute:"feed-index"},upvoteRatio:{type:Number,attribute:"upvote-ratio"},spoiler:{type:Boolean},originalContent:{type:Boolean,attribute:"original-content"},locked:{type:Boolean},spoilerRevealed:{state:!0}};static styles=[u,h`
            :host {
                display: block;
                contain: layout;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                min-height: 32px;
                position: relative;
            }
            .spacer {
                flex: 1;
            }
            .tags {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 6px;
                position: relative;
                z-index: 1;
            }
            .content {
                position: relative;
            }
            .spoiler-cover {
                position: absolute;
                inset: 0;
                z-index: 2;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 16px;
                backdrop-filter: blur(24px);
                -webkit-backdrop-filter: blur(24px);
                background: rgb(0 0 0 / 0.35);
            }
            .spoiler-cover button {
                padding: 8px 16px;
                border-radius: 999px;
                font-size: 14px;
                font-weight: 600;
                color: #fff;
                background: rgb(0 0 0 / 0.6);
            }
            :host([view-context="post-detail"]) .header {
                min-height: 40px;
            }
        `];#t=this.consume(j);#e=this.consume(lt);connectedCallback(){super.connectedCallback(),this.#t.value.viewport.observe(this,()=>this.track("view","post",{key:`${this.viewContext}:${this.id}`}))}disconnectedCallback(){super.disconnectedCallback(),this.#t.value?.viewport.unobserve(this)}render(){const t=this.#e.value,e=this.spoiler&&!this.spoilerRevealed;return c`
            <div class="header">
                <slot name="credit-bar"></slot>
                <span class="spacer"></span>
                <slot name="join"></slot>
                <slot name="overflow"></slot>
            </div>
            <slot name="title"></slot>
            <div class="tags"><slot name="tags"></slot><slot name="flair"></slot></div>
            <div class="content">
                <slot name="text-body"></slot>
                <slot name="media"></slot>
                ${e?c`<div class="spoiler-cover"><button @click=${this.#s}>View spoiler</button></div>`:d}
            </div>
            <tl-action-bar
                thing-id=${this.id}
                score=${this.score}
                comment-count=${this.commentCount}
                award-count=${this.awardCount}
                permalink=${this.permalink}
                view=${this.viewContext}
                ?locked=${this.locked}
                ?show-awards=${t.showAwards}
            ></tl-action-bar>
            <slot name="full-post-link"></slot>
        `}#s(t){t.stopPropagation(),this.spoilerRevealed=!0,this.track("click","spoiler")}}class Zo extends p{static properties={thingId:{attribute:"thing-id"},score:{type:Number},commentCount:{type:Number,attribute:"comment-count"},awardCount:{type:Number,attribute:"award-count"},permalink:{},view:{},locked:{type:Boolean},showAwards:{type:Boolean,attribute:"show-awards"}};static styles=[u,C,Pt,h`
            :host {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 12px;
                padding: 8px 0 4px;
                position: relative;
                z-index: 1;
            }
            a.button {
                text-decoration: none;
            }
        `];#t=this.consume(w);render(){const t=this.#t.value.t;return c`
            <tl-vote-buttons thing-id=${this.thingId} score=${this.score} kind="post"></tl-vote-buttons>
            <a class="button" href=${this.permalink} aria-label=${t("post.goToComments",{count:this.commentCount})} data-post-click-location="comments-button" @click=${this.#e}>
                ${b("comment")}
                <tl-number number=${this.commentCount}></tl-number>
                <tl-sr-text>${t("post.comments",{count:this.commentCount})}</tl-sr-text>
            </a>
            ${this.showAwards?c`<tl-award-button thing-id=${this.thingId} count=${this.awardCount}></tl-award-button>`:d}
            <tl-share-button thing-id=${this.thingId} kind="post"></tl-share-button>
        `}#e(){this.track("click","comments")}}const Go={1:"up",0:"","-1":"down"},Ko={1:"vote.state.up",0:"vote.state.none","-1":"vote.state.down"};class Jo extends p{static properties={thingId:{attribute:"thing-id"},score:{type:Number},size:{},kind:{},vote:{state:!0}};static styles=[u,h`
            :host {
                display: inline-flex;
            }
            .vote {
                position: relative;
                display: inline-flex;
                align-items: center;
                height: 32px;
                border-radius: 999px;
                background: var(--color-secondary-background);
                color: var(--color-tone-1);
                font-size: 12px;
                font-weight: 600;
            }
            :host([size="small"]) .vote {
                background: transparent;
            }
            .vote.up {
                color: #fff;
                background: var(--color-upvote);
            }
            .vote.down {
                color: #fff;
                background: var(--color-downvote);
            }
            button {
                display: flex;
                align-items: center;
                justify-content: center;
                width: 32px;
                height: 32px;
                border-radius: 999px;
            }
            button:hover {
                color: var(--color-upvote);
                background: var(--color-secondary-background-hover);
            }
            button.down:hover {
                color: var(--color-downvote);
            }
            .vote.up button,
            .vote.down button {
                color: inherit;
            }
            .score {
                min-width: 16px;
                text-align: center;
            }
        `];#t=this.consume(It);#e=this.consume(lt);#s=this.consume(w);tooltip=new Ht(this);tooltipVisible=!1;connectedCallback(){super.connectedCallback(),this.vote=this.#t.value.votes.get(this.thingId)||0}render(){const t=this.vote,e=this.#s.value.t,o=this.kind||"comment";return c`<div class="vote ${Go[t]}" role="group" aria-label=${e("post.score",{count:this.score+t,state:e(Ko[t])})}>
            <button class="up" aria-label=${e("action.upvote")} aria-pressed=${String(t===1)} data-vote="up" @click=${()=>this.#o(1)}>
                ${b("upvote",t===1)}
                <tl-sr-text>${e("action.upvote")}</tl-sr-text>
            </button>
            <span class="score"><tl-number number=${this.score+t}></tl-number></span>
            <button class="down" aria-label=${e("action.downvote")} aria-pressed=${String(t===-1)} data-vote="down" @click=${()=>this.#o(-1)}>
                ${b("downvote",t===-1)}
                <tl-sr-text>${e("action.downvote")}</tl-sr-text>
            </button>
            <tl-vote-burst></tl-vote-burst>
            ${this.tooltipVisible?c`<tl-tooltip>${e("tooltip.vote",{direction:e("action.upvote"),kind:o})}</tl-tooltip>`:d}
        </div>`}async#o(t){if(this.vote=this.vote===t?0:t,this.#t.value.votes.set(this.thingId,this.vote),this.track("click",t===1?"upvote":"downvote",{vote:this.vote}),!this.vote||!this.#e.value.voteAnimation)return;await this.updateComplete;const e=await this.renderRoot.querySelector("tl-vote-burst").fire(t),i=this.renderRoot.querySelector(t===1?".up .icon":".down .icon").animate([{transform:"translateY(0) scale(1)"},{transform:`translateY(${t===1?-3:3}px) scale(1.3)`},{transform:"translateY(0) scale(1)"}],{duration:300,easing:"ease-out"});qo([i,...e])}}class Yo extends p{static properties={thingId:{attribute:"thing-id"},count:{type:Number},size:{}};static styles=[u,C,h`
            :host {
                position: relative;
                display: inline-flex;
            }
        `];#t=this.consume(w);tooltip=new Ht(this);tooltipVisible=!1;render(){const t=this.#t.value.t;return c`<button class="button ${this.size==="small"?"plain small":""}" aria-label=${t("action.award")} @click=${this.#e}>
                ${b("award")} ${this.count?c`<tl-number number=${this.count}></tl-number>`:d}
                <tl-sr-text>${t("award.count",{count:this.count||0})}</tl-sr-text>
            </button>
            ${this.tooltipVisible?c`<tl-tooltip>${t("action.award")}</tl-tooltip>`:d}`}#e(){this.track("click","award")}}class Qo extends p{static properties={community:{},communityId:{attribute:"community-id"},size:{},joined:{state:!0}};static styles=[u,C,h`
            :host {
                display: inline-flex;
                position: relative;
                z-index: 1;
            }
            .button.joined {
                color: var(--color-tone-1);
                background: transparent;
                box-shadow: inset 0 0 0 1px var(--color-tone-3);
            }
        `];#t=this.consume(It);#e=this.consume(w);connectedCallback(){super.connectedCallback(),this.joined=this.#t.value.joined.has(this.community)}render(){const t=this.#e.value.t;return c`<button class="button primary small ${this.joined?"joined":""}" aria-pressed=${String(this.joined)} data-community=${this.community} @click=${this.#s}>${t(this.joined?"action.joined":"action.join")}</button>`}#s(){this.joined=!this.joined;const t=this.#t.value.joined;this.joined?t.add(this.community):t.delete(this.community),this.track("click",this.joined?"join":"leave",{community:this.community})}}class Xo extends p{static properties={view:{},expanded:{state:!0},overflowing:{state:!0}};#t=this.consume(w);static styles=[u,h`
            :host {
                display: block;
            }
            .clamp {
                position: relative;
                overflow: hidden;
            }
            :host([view="feed"]) .clamp:not(.expanded) {
                max-height: 120px;
            }
            .clamp.overflowing:not(.expanded)::after {
                content: "";
                position: absolute;
                inset: auto 0 0 0;
                height: 32px;
                background: linear-gradient(transparent, var(--color-surface));
            }
            .more {
                margin-top: 4px;
                font-size: 12px;
                font-weight: 600;
                color: var(--color-link);
            }
        `];render(){return c`<div class="clamp ${this.overflowing?"overflowing":""} ${this.expanded?"expanded":""}"><slot></slot></div>
            ${this.overflowing&&!this.expanded?c`<button class="more" @click=${this.#e}>${this.#t.value.t("action.readMore")}</button>`:d}`}firstUpdated(){this.view==="feed"&&ko(()=>{const t=this.renderRoot.firstElementChild;this.overflowing=t.scrollHeight>t.clientHeight+1})}#e(t){t.stopPropagation(),this.expanded=!0,this.track("click","read_more")}}class ti extends p{static properties={label:{}};static styles=[u,C,h`
            :host {
                display: inline-flex;
            }
            .button {
                --icon-size: 20px;
            }
        `];#t=this.consume(w);render(){return c`<button class="button icon-only" aria-label=${this.label||this.#t.value.t("action.back")} @click=${this.#e}>${b("back")}</button>`}#e(){this.track("click","back"),this.dispatchEvent(new CustomEvent("tl-navigate-back",{bubbles:!0,composed:!0}))}}const y={server:null,viewport:null,telemetry:null,locale:null,session:null,experiments:null},ei=20;class si{#t=[];#e=0;#s=new Set;checksum=0;batches=0;constructor(t){this.base=t}send(t){this.#t.push({...this.base,...t,sequence:++this.#e}),this.#t.length>=ei&&this.flush()}impression(t,e){this.#s.has(t)||(this.#s.add(t),this.send({...e,action:"view"}))}flush(){if(!this.#t.length)return;const t=JSON.stringify({client:"threadline-web",events:this.#t});let e=this.checksum;for(let o=0;o<t.length;o++)e=Math.imul(e,31)+t.charCodeAt(o)|0;this.checksum=e,this.batches++,this.#t=[]}}const oi=["id","community-name","community-id","post-type","feed-index","author","view-context","score","comment-count"],ii=["thing-id","post-id","parent-id","depth","author","score"];function se(s,t){const e={};for(const o of t){const i=s.getAttribute(o);i!==null&&(e[o]=i)}return e}function ni(s){const t={...s.detail};for(const e of s.composedPath())e.nodeType===Node.ELEMENT_NODE&&(!t.comment&&e.localName==="tl-comment"?t.comment=se(e,ii):!t.post&&e.localName==="tl-post"?t.post=se(e,oi):!t.source&&e.hasAttribute("telemetry-source")&&(t.source=e.getAttribute("telemetry-source")));return t}const ri=/^\/c\/[^/]+\/comments\/([a-z0-9]+)\//,ai={"feed-page":"forum-feed-page-loaded","more-comments":"forum-more-comments-loaded","more-replies":"forum-replies-loaded",comments:"forum-comments-loaded","share-menu":"forum-share-menu-loaded"};class li extends p{static properties={navOpen:{type:Boolean,reflect:!0,attribute:"nav-open"}};static styles=[u,h`
            :host {
                display: block;
                min-height: 100vh;
            }
            .layout {
                display: flex;
                justify-content: center;
            }
            .nav {
                display: none;
                flex: none;
            }
            .main {
                flex: 1;
                min-width: 0;
            }
            :host([nav-open]) .nav {
                display: block;
                position: fixed;
                z-index: 60;
                top: 56px;
                bottom: 0;
                left: 0;
                background: var(--color-surface);
                box-shadow: var(--shadow-popover);
            }
            .scrim {
                position: fixed;
                inset: 56px 0 0 0;
                z-index: 55;
                background: rgb(0 0 0 / 0.3);
            }
            @media (min-width: 1200px) {
                .nav {
                    display: block;
                }
                .scrim {
                    display: none;
                }
            }
        `];#t=null;#e=null;constructor(){super(),new Q(this,{context:j,initialValue:y}),new Q(this,{context:w,initialValue:y.locale}),new Q(this,{context:It,initialValue:y.session}),new Q(this,{context:lt,initialValue:y.experiments}),this.addEventListener("click",this.#s),this.addEventListener("submit",t=>t.preventDefault()),this.addEventListener("tl-track",this.#o),this.addEventListener("tl-partial-loaded",this.#i),this.addEventListener("tl-sort-change",this.#r),this.addEventListener("tl-navigate-back",()=>this.navigate("/"))}connectedCallback(){super.connectedCallback(),this.setAttribute("data-ready","")}get page(){return this.querySelector("#page")}#s=t=>{if(t.target.closest?.("#nav-toggle")){this.navOpen=!this.navOpen;return}let e=null;for(const i of t.composedPath()){if(i.localName==="a"&&i.hasAttribute("href")){e=i;break}if(i===this)break}if(!e)return;t.preventDefault();const o=e.getAttribute("href");o.startsWith("/")?(this.navOpen=!1,this.navigate(o)):y.telemetry.send({action:"click",noun:"outbound_link",url:o})};#o=t=>{const e=ni(t);e.action==="view"?y.telemetry.impression(e.key,e):y.telemetry.send(e)};#i=t=>{const e=ai[t.detail.name];e&&this.#n(e,t.detail)};#r=t=>{t.detail.source==="comment-sort"&&this.page.querySelector("tl-comment-tree")?.changeSort(t.detail.value)};async navigate(t){const e=this.page,o=ri.exec(t);if(o){if(this.#t?.kind==="post"&&this.#t.id===o[1])return;this.#t?.kind==="home"&&(this.#e={nodes:Array.from(e.childNodes),scroll:document.documentElement.scrollTop}),this.#t={kind:"post",id:o[1]},e.replaceChildren();const i=await y.server.fetch(`/svc/post/${o[1]}`);e.replaceChildren(Z(i)),document.documentElement.scrollTop=0,await this.#n("forum-route-ready",{route:"post",id:o[1]});return}if(t==="/"){if(this.#t?.kind==="home")return;this.#t={kind:"home"},e.replaceChildren();const i=this.#e;if(this.#e=null,i)e.replaceChildren(...i.nodes),document.documentElement.scrollTop=i.scroll;else{const n=await y.server.fetch("/svc/home");e.replaceChildren(Z(n)),document.documentElement.scrollTop=0}await this.#n("forum-route-ready",{route:"home"});return}y.telemetry.send({action:"click",noun:"unsupported_route",path:t})}async#n(t,e){await xt(),y.viewport.check(),await xt(),y.telemetry.flush(),yo(t,e)}#a(){this.navOpen=!1}render(){return c`<slot name="header"></slot>
            <div class="layout">
                <div class="nav"><slot name="nav"></slot></div>
                <div class="main"><slot name="main"></slot></div>
            </div>
            ${this.navOpen?c`<div class="scrim" @click=${this.#a}></div>`:d}`}}class ci extends p{static styles=[u,h`
            :host {
                display: block;
                position: sticky;
                top: 56px;
                width: 272px;
                height: calc(100vh - 56px);
                overflow-y: auto;
                border-right: 1px solid var(--color-divider);
                overscroll-behavior: contain;
            }
        `];render(){return c`<slot></slot>`}}class di extends p{static properties={placeholder:{},focused:{state:!0}};static styles=[u,h`
            :host {
                display: block;
            }
            label {
                display: flex;
                align-items: center;
                gap: 8px;
                height: 40px;
                padding: 0 16px;
                border-radius: 999px;
                color: var(--color-tone-2);
                background: var(--color-secondary-background);
                --icon-size: 20px;
            }
            :host([focused]) label {
                box-shadow: inset 0 0 0 1px var(--color-link);
                background: var(--color-surface);
            }
            input {
                flex: 1;
                min-width: 0;
                border: 0;
                background: transparent;
                font: inherit;
                font-size: 14px;
                color: var(--color-tone-1);
                outline: none;
            }
        `];render(){return c`<form role="search" @submit=${t=>t.preventDefault()}>
            <label>${b("search")}<input type="search" autocomplete="off" placeholder=${this.placeholder} aria-label=${this.placeholder} @focus=${()=>this.toggleAttribute("focused",!0)} @blur=${()=>this.removeAttribute("focused")} /></label>
        </form>`}}class hi extends p{static properties={feed:{},sort:{}};static styles=[u,h`
            :host {
                display: block;
            }
        `];render(){return c`<slot></slot>`}}const ui={"tl-app":li,"tl-left-nav":ci,"tl-search":di,"tl-feed":hi,"tl-partial":To,"tl-post":Wo,"tl-action-bar":Zo,"tl-vote-buttons":Jo,"tl-award-button":Yo,"tl-join-button":Qo,"tl-text-body":Xo,"tl-back-button":ti,"tl-zoomable-image":fo,"tl-gallery":bo,"tl-player":xo,"tl-progress-bar":go,"tl-current-time":vo,"tl-link-preview":Oo,"tl-overflow-menu":Co,"tl-sort-dropdown":_o,"tl-share-button":So,"tl-view-switcher":Ao,"tl-comment-tree":io,"tl-comment":no,"tl-comment-action-row":ao,"tl-comment-badges":zo,"tl-composer-trigger":lo,"tl-comment-search":co,"tl-button":No,"tl-hovercard":Ho,"tl-loader":Io,"tl-number":Lo,"tl-post-flair":Ro,"tl-sr-text":Mo,"tl-timeago":Po,"tl-tracker":jo,"tl-tooltip":Bo,"tl-popper":Uo,"tl-post-tags":Vo,"tl-vote-burst":Fo};function pi(){for(const[s,t]of Object.entries(ui))customElements.define(s,t)}const mi={"action.upvote":"Upvote","action.downvote":"Downvote","action.share":"Share","action.reply":"Reply","action.award":"Give award","action.join":"Join","action.joined":"Joined","action.readMore":"Read more","action.more":"More options","action.back":"Back","post.comments":"{count, plural, one {# comment} other {# comments}}","post.goToComments":"Go to comments, {count, plural, one {# comment} other {# comments}}","post.score":"{count, plural, one {# vote} other {# votes}}, {state}","vote.state.up":"upvoted","vote.state.down":"downvoted","vote.state.none":"not voted","award.count":"{count, plural, =0 {No awards} one {# award} other {# awards}}","share.label":"Share {kind}","comment.collapse":"Collapse thread by {author}","comment.expand":"Expand thread by {author}","comment.reply":"Reply to {author}","tooltip.vote":"{direction} this {kind}"},oe=new Map;function Ee(s){const t=[];let e=0;for(;e<s.length;){const o=s.indexOf("{",e);if(o===-1){t.push(s.slice(e));break}o>e&&t.push(s.slice(e,o));let i=1,n=o+1;for(;i&&n<s.length;)s[n]==="{"?i++:s[n]==="}"&&i--,n++;const r=s.slice(o+1,n-1),a=r.indexOf(",");if(a===-1)t.push({name:r.trim()});else{const l=r.slice(0,a).trim(),m=r.slice(r.indexOf(",",a+1)+1),g={},f=/\s*(=?\w+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;for(const x of m.matchAll(f))g[x[1]]=Ee(x[2]);t.push({name:l,options:g})}e=n}return t}function Te(s,t,e,o,i){let n="";for(const r of s)if(typeof r=="string")n+=i===void 0?r:r.replace(/#/g,o.format(i));else if(r.options){const a=t[r.name],l=r.options[`=${a}`]||r.options[e.select(a)]||r.options.other;n+=Te(l,t,e,o,a)}else n+=t[r.name];return n}function fi(s){const t=new Intl.PluralRules(s),e=new Intl.NumberFormat(s);return function(i,n={}){let r=oe.get(i);return r||(r=Ee(mi[i]??i),oe.set(i,r)),Te(r,n,t,e)}}const bi=1e3,yt=60*bi,$t=60*yt,H=24*$t;function gi(s="en-US"){const t=new Intl.NumberFormat(s,{notation:"compact",maximumFractionDigits:1}),e=new Intl.NumberFormat(s),o=new Intl.RelativeTimeFormat(s,{numeric:"always",style:"short"}),i=new Intl.DateTimeFormat(s,{dateStyle:"full",timeStyle:"medium",timeZone:"UTC"}),n=new Intl.PluralRules(s);return{locale:s,now:A,t:fi(s),compactNumber(r){return Math.abs(r)<1e3?e.format(r):t.format(r)},fullNumber(r){return e.format(r)},timeAgo(r){const a=r-A,l=Math.abs(a);return l<yt?"just now":l<$t?o.format(Math.round(a/yt),"minute"):l<H?o.format(Math.round(a/$t),"hour"):l<30*H?o.format(Math.round(a/H),"day"):l<365*H?o.format(Math.round(a/(30*H)),"month"):o.format(Math.round(a/(365*H)),"year")},fullDate(r){return i.format(r)},plural(r,a,l){return n.select(r)==="one"?a:l},duration(r){const a=Math.floor(r/60),l=Math.floor(r%60);return`${a}:${l<10?"0":""}${l}`}}}class vi{#t=new Map;constructor(){window.addEventListener("scroll",()=>this.check(),{passive:!0})}observe(t,e,o=0){this.#t.set(t,{callback:e,margin:o})}unobserve(t){this.#t.delete(t)}check(){if(!this.#t.size)return;const t=document.documentElement.clientHeight,e=[];for(const[o,i]of this.#t){const n=o.getBoundingClientRect(),r=i.margin*t;n.bottom>=-r&&n.top<=t+r&&e.push(o,i,n)}for(let o=0;o<e.length;o+=3)this.#t.delete(e[o]),e[o+1].callback(e[o+2])}}const xi=ds(),Rt=new Ls(xi);Rt.prerender();y.server=Rt;y.viewport=new vi;y.telemetry=new si({app:"threadline-web",release:"2026.01.15",viewer:"anonymous"});y.locale=gi("en-US");y.session={loggedIn:!1,votes:new Map,joined:new Set};y.experiments={showAwards:!0,voteAnimation:!0,hydrationMargin:.5};pi();document.body.prepend(Z(Rt.renderShell()));window.top===window&&document.querySelector("tl-app").navigate("/");
//# sourceMappingURL=index.js.map
