(function(){
'use strict';
const T={
en:{menu:"Menu",navHome:"Home",navGames:"Games",navAbout:"About the studio",navContact:"Contact",studio:"ORAKGARAK Games",preview:"Gameplay preview",
 tagline:"We make games that are chaotically fun.",ctaGames:"See our games",hint:"Press anywhere. Grandma shoots.",gamesTitle:"Our Games",nextGame:"Next game",gameInfo:"About the game",language:"Language",
 baekTitle:"GREAT KOREAN GRANMA: FLY, BAEK SUK-HEE!",baekName:"GREAT KOREAN GRANMA:\nFLY, BAEK SUK-HEE!",baekDesc:"Things left behind on the subway have turned into angry dokkaebi, the goblins of Korean folklore. Grandma Baek Suk-hee heads out in her wheelchair to teach them a lesson.",
 baekSay:"This|wheelchair|has|no|engine.\nIt|has|a|gun.",baekNote:"Shoot, and the recoil shoves you back. To go forward, shoot behind you.",freeDemo:"Free demo",playDemo:"Play the free demo",feedback:"Share your feedback",
 runTitle:"GREAT KOREAN GRANMA: RUN, BAEK SUK-HEE!",runName:"GREAT KOREAN GRANMA:\nRUN, BAEK SUK-HEE!",runDesc:"Wheelchair racing powered by gun recoil.",
 runSay:"Take the lead,\nand dentures come flying.",
 fruitenDesc:"A puzzle game where you group fruits that add up to 10 and sell them.",tenSay:"Make exactly 10,\nmake a sale.",tenNote:"Not every 10 scores the same. It depends on which fruits you group.",tenTry:"Pick some fruit and make 10.",
 aboutTitle:"About ORAKGARAK Games",aboutLead:"ORAKGARAK Games is a one-person studio. I make games that have your hands moving the second they start, and have you laughing before you finish the instructions.",
 joySay:"“Rak” is 樂.\nThat means joy.",joyNote:"Orakgarak is Korean for “back and forth,” and “rak” shows up twice: once for the joy of making games, once for the joy of playing them.",
 joyMake:"The joy of making",joyPlay:"The joy of playing",joyHit:"Hit the ball harder",joyBefore:"Joy passed back and forth: ",joyAfter:"",
 startSay:"I'll explain later.\nJust press it.",start:"Start",startDone:"Hey, this is fun!",startTime:"It took {n} seconds to get fun. That's the kind of game I want to make.",
 shootRace:"Shooter racing",action:"Action",puzzle:"Puzzle",inDev:"In development",privacy:"Privacy Policy",contactTitle:"Get in touch",contactDesc:"Questions, bug reports or business inquiries? Send us an email."},
ko:{menu:"메뉴",navHome:"홈",navGames:"게임",navAbout:"스튜디오 소개",navContact:"문의",studio:"오락가락 게임즈",preview:"게임 플레이 미리보기",
 tagline:"정신없이 재밌는 게임을 만듭니다.",ctaGames:"게임 보러 가기",hint:"아무 데나 누르세요. 할머니가 쏩니다.",gamesTitle:"우리가 만드는 게임",nextGame:"다음 게임",gameInfo:"게임 소개",language:"언어",
 baekTitle:"날아라 백숙희",baekName:"날아라 백숙희",baekDesc:"지하철에 버려진 물건들이 성난 도깨비가 됐습니다. 백숙희 할머니가 휠체어를 타고 혼내러 갑니다.",
 baekSay:"휠체어엔|엔진이|없습니다.\n총이|있습니다.",baekNote:"쏘면 밀립니다. 앞으로 가려면 뒤를 쏘세요.",freeDemo:"무료 데모",playDemo:"무료 데모 플레이",feedback:"피드백을 남겨 주세요",
 runTitle:"달려라 백숙희",runName:"달려라 백숙희",runDesc:"총 반동으로 달리는 휠체어 레이싱.",
 runSay:"1등으로 달리면,\n뒤에서 틀니가 날아옵니다.",
 fruitenDesc:"합이 10이 되도록 과일을 묶어 파는 퍼즐 게임입니다.",tenSay:"딱 10이면 팔립니다.",tenNote:"같은 10이라도 어떤 과일을 묶느냐에 따라 점수가 다릅니다.",tenTry:"과일을 골라 10을 만들어 보세요.",
 aboutTitle:"오락가락 게임즈 소개",aboutLead:"오락가락 게임즈는 혼자서 게임을 만드는 1인\u00a0스튜디오입니다. 켜자마자 손이 먼저 움직이고, 설명을 다\u00a0읽기도 전에 웃음이 나는 게임을 만듭니다.",
 joySay:"락은 즐거울 락\u2060(樂)입니다.",joyNote:"오락가락에는 락이 두 번 나옵니다. 하나는 제가 만드는 즐거움, 하나는 여러분이 하는 즐거움입니다.",
 joyMake:"만드는 즐거움",joyPlay:"하는 즐거움",joyHit:"공 세게 치기",joyBefore:"즐거움이 ",joyAfter:"번 오갔습니다.",
 startSay:"설명은 나중에 하겠습니다.\n일단 눌러 보세요.",start:"시작",startDone:"어, 재밌다!",startTime:"재밌어지기까지 {n}초 걸렸습니다. 이런 게임을 만들고 싶습니다.",
 shootRace:"슈팅 레이싱",action:"액션",puzzle:"퍼즐",inDev:"개발 중",privacy:"개인정보처리방침",contactTitle:"문의하기",contactDesc:"게임 문의, 버그 제보, 사업 제안은 메일로 보내 주세요."},
ja:{menu:"メニュー",navHome:"ホーム",navGames:"ゲーム",navAbout:"スタジオ紹介",navContact:"お問い合わせ",studio:"オラクガラクゲームズ",preview:"プレイ映像のプレビュー",
 tagline:"目が回るほど面白いゲームを作っています。",ctaGames:"ゲームを見る",hint:"どこでも押してください。おばあちゃんが撃ちます。",gamesTitle:"ゲーム紹介",nextGame:"次のゲーム",gameInfo:"ゲーム紹介",language:"言語",
 baekTitle:"それいけ！ペク・スッキ",baekName:"それいけ！ペク・スッキ",baekDesc:"地下鉄に捨てられた物たちが、怒れる韓国の妖怪トッケビになりました。ペク・スッキおばあちゃんが車いすに乗って、こらしめに行きます。",
 baekSay:"車いすに|エンジンは|ありません。\n銃が|あります。",baekNote:"撃つと反動で押されます。前に進みたければ、後ろを撃ちましょう。",freeDemo:"無料デモ",playDemo:"無料デモをプレイ",feedback:"ご意見お待ちしています",
 runTitle:"走れ！ペク・スッキ",runName:"走れ！ペク・スッキ",runDesc:"銃の反動で走る車いすレース。",
 runSay:"1位で走ると、\n後ろから入れ歯が飛んできます。",
 fruitenDesc:"合計が10になるように果物をまとめて売るパズルゲームです。",tenSay:"ぴったり10で売れます。",tenNote:"同じ10でも、どの果物を組み合わせるかで得点が変わります。",tenTry:"果物を選んで、10を作ってみてください。",
 aboutTitle:"ORAKGARAK Gamesについて",aboutLead:"ORAKGARAK Gamesは、ひとりでゲームを作っている個人スタジオです。起動した瞬間に手が動き出し、説明を読み終える前に笑ってしまう、そんなゲームを作っています。",
 joySay:"「ラク」は、\n楽しいの「樂」です。",joyNote:"韓国語で「行ったり来たり」を意味するオラクガラクには、「ラク」が二度出てきます。ひとつは私が作る楽しさ、もうひとつは皆さんが遊ぶ楽しさです。",
 joyMake:"作る楽しさ",joyPlay:"遊ぶ楽しさ",joyHit:"ボールを強く打つ",joyBefore:"楽しさが",joyAfter:"回、行き来しました。",
 startSay:"説明はあとにします。\nまずは押してみてください。",start:"スタート",startDone:"あれ、楽しい！",startTime:"楽しくなるまで{n}秒かかりました。こういうゲームを作りたいと思っています。",
 shootRace:"シューティングレース",action:"アクション",puzzle:"パズル",inDev:"開発中",privacy:"プライバシーポリシー",contactTitle:"お問い合わせ",contactDesc:"ゲームに関するご質問、不具合のご報告、お仕事のご相談はメールでどうぞ。"},
es:{menu:"Menú",navHome:"Inicio",navGames:"Juegos",navAbout:"El estudio",navContact:"Contacto",studio:"ORAKGARAK Games",preview:"Vista previa del juego",
 tagline:"Hacemos juegos locamente divertidos.",ctaGames:"Ver juegos",hint:"Pulsa donde quieras. La abuela dispara.",gamesTitle:"Nuestros juegos",nextGame:"Siguiente juego",gameInfo:"Sobre el juego",language:"Idioma",
 baekTitle:"LA GRAN ABUELA COREANA: ¡VUELA, BAEK SUK-HEE!",baekName:"LA GRAN ABUELA COREANA:\n¡VUELA, BAEK SUK-HEE!",baekDesc:"Las cosas abandonadas en el metro se han convertido en dokkaebi furiosos, los duendes de Corea. La abuela Baek Suk-hee sale en su silla de ruedas a darles una lección.",
 baekSay:"Esta|silla|no|tiene|motor.\nTiene|un|arma.",baekNote:"Cada disparo te empuja en sentido contrario. Para avanzar, dispara hacia atrás.",freeDemo:"Demo gratis",playDemo:"Jugar la demo gratis",feedback:"Danos tu opinión",
 runTitle:"LA GRAN ABUELA COREANA: ¡CORRE, BAEK SUK-HEE!",runName:"LA GRAN ABUELA COREANA:\n¡CORRE, BAEK SUK-HEE!",runDesc:"Carreras en silla de ruedas impulsadas por el retroceso de las armas.",
 runSay:"Ponte en cabeza\ny te lloverán dentaduras.",
 fruitenDesc:"Un juego de puzles en el que agrupas frutas que suman 10 y las vendes.",tenSay:"Suma 10 justos\ny se vende.",tenNote:"No todos los 10 valen lo mismo. Depende de las frutas que agrupes.",tenTry:"Elige frutas y suma 10.",
 aboutTitle:"Sobre ORAKGARAK Games",aboutLead:"ORAKGARAK Games es un estudio de una sola persona. Hago juegos que te ponen las manos en marcha nada más empezar y te hacen reír antes de que acabes de leer las instrucciones.",
 joySay:"«Rak» es 樂.\nSignifica alegría.",joyNote:"Orakgarak significa «de aquí para allá» en coreano, y «rak» aparece dos veces: una por la alegría de crear juegos y otra por la de jugarlos.",
 joyMake:"La alegría de crear",joyPlay:"La alegría de jugar",joyHit:"Golpear la pelota con más fuerza",joyBefore:"Idas y venidas de la alegría: ",joyAfter:"",
 startSay:"Ya lo explicaré luego.\nTú pulsa.",start:"Empezar",startDone:"¡Oye, qué divertido!",startTime:"Ha tardado {n} segundos en ser divertido. Así son los juegos que quiero hacer.",
 shootRace:"Carreras y disparos",action:"Acción",puzzle:"Puzle",inDev:"En desarrollo",privacy:"Política de privacidad",contactTitle:"Contacto",contactDesc:"¿Preguntas, errores o propuestas comerciales? Escríbenos por correo."},
zh:{menu:"菜单",navHome:"首页",navGames:"游戏",navAbout:"关于工作室",navContact:"联系我们",studio:"ORAKGARAK Games",preview:"实机演示",
 tagline:"我们制作疯狂好玩的游戏。",ctaGames:"查看游戏",hint:"随便点哪里，奶奶都会开枪。",gamesTitle:"我们的游戏",nextGame:"下一款游戏",gameInfo:"游戏介绍",language:"语言",
 baekTitle:"飞吧！白淑姬",baekName:"飞吧！白淑姬",baekDesc:"被丢弃在地铁里的东西，变成了愤怒的鬼怪。白淑姬奶奶坐上轮椅，去教训它们。",
 baekSay:"轮椅上|没有|引擎，\n只有|枪。",baekNote:"一开枪就会被推开。想前进，就往后开枪。",freeDemo:"免费试玩",playDemo:"开始免费试玩",feedback:"请留下你的意见",
 runTitle:"跑吧！白淑姬",runName:"跑吧！白淑姬",runDesc:"靠枪的后坐力飞驰的轮椅竞速。",
 runSay:"跑在第一，\n假牙就会从背后飞来。",
 fruitenDesc:"把加起来等于10的水果组合在一起卖掉的益智游戏。",tenSay:"正好10，就能卖掉。",tenNote:"同样是10，组合的水果不同，得分也不同。",tenTry:"挑几个水果，凑出10吧。",
 aboutTitle:"关于ORAKGARAK Games",aboutLead:"ORAKGARAK Games是一个人做游戏的工作室。我做的是一打开手就先动起来、说明还没看完就笑出来的游戏。",
 joySay:"“rak”就是“樂”，\n快乐的意思。",joyNote:"Orakgarak在韩语里是“来来回回”的意思，里面有两个“rak”：一个是我做游戏的快乐，一个是大家玩游戏的快乐。",
 joyMake:"做游戏的快乐",joyPlay:"玩游戏的快乐",joyHit:"用力击球",joyBefore:"快乐来回了",joyAfter:"次。",
 startSay:"说明以后再说。\n先按一下试试。",start:"开始",startDone:"咦，真好玩！",startTime:"只用了{n}秒就变得好玩。我想做的就是这样的游戏。",
 shootRace:"射击竞速",action:"动作",puzzle:"益智",inDev:"开发中",privacy:"隐私政策",contactTitle:"联系我们",contactDesc:"游戏咨询、错误反馈或商务合作，请发送邮件给我们。"}
};

const SOCIAL=`<span class="icons">
  <a class="sns" href="https://www.youtube.com/@OrakGarakGames" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-yt"/></svg></a>
  <a class="sns" href="https://www.instagram.com/orakgarakgames/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-ig"/></svg></a>
  <a class="sns" href="https://www.tiktok.com/@orakgarak.games" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-tt"/></svg></a>
  <a class="sns" href="https://x.com/ORAKGARAKGames" target="_blank" rel="noopener" aria-label="X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-x"/></svg></a>
</span>`;

const TOP=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <path id="ttNote" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </defs>
  <symbol id="i-yt" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></symbol>
  <symbol id="i-ig" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.2" y="2.2" width="19.6" height="19.6" rx="5.6"/><circle cx="12" cy="12" r="4.4"/></g><circle cx="17.5" cy="6.5" r="1.4" fill="currentColor"/></symbol>
  <symbol id="i-tt" viewBox="0 0 24 24"><use href="#ttNote" fill="currentColor"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path fill="currentColor" transform="translate(1.56 1.56) scale(.87)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></symbol>
</svg>
<header>
  <div class="bar wrap">
    <a class="brand" href="index.html" data-label="navHome"><img src="img/studio-logo.png" width="1200" height="381" alt="ORAKGARAK Games"></a>
    <div class="tools">
      ${SOCIAL}
      <label class="language">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7">
          <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>
        </svg>
        <select id="lang" data-label="language">
          <option value="en">English</option><option value="ko">한국어</option><option value="ja">日本語</option><option value="es">Español</option><option value="zh">简体中文</option>
        </select>
      </label>
    </div>
    <button type="button" class="menu-toggle" data-label="menu" aria-expanded="false" aria-controls="site-menu">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
        <path class="bars" d="M3 8h18M3 16h18"/>
        <path class="cross" d="M5 5L19 19M19 5L5 19"/>
      </svg>
    </button>
    <nav id="site-menu" data-label="menu">
      <a href="about.html" data-i="navAbout"></a>
      <a href="games.html" data-i="navGames"></a>
      <a href="#contact" data-i="navContact"></a>
    </nav>
  </div>
</header>`;

const BOTTOM=`<footer id="contact" class="wrap" tabindex="-1">
    <small>&copy; 2026 ORAKGARAK Games</small>
    ${SOCIAL}
    <a class="email" href="mailto:contact@orakgarakgames.com" aria-describedby="contact-note">contact@orakgarakgames.com</a>
    <p id="contact-note" data-i="contactDesc"></p>
</footer>`;

const main=document.querySelector('main');
main.insertAdjacentHTML('beforebegin',TOP);
main.insertAdjacentHTML('afterend',BOTTOM);

const menu=document.getElementById('site-menu');
const toggle=document.querySelector('.menu-toggle');
const expanded=()=>toggle.getAttribute('aria-expanded')==='true';
const closeMenu=()=>toggle.setAttribute('aria-expanded','false');
toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(!expanded()));
document.addEventListener('click',e=>{
  if(expanded()&&!toggle.contains(e.target))closeMenu();
});
document.addEventListener('focusin',e=>{
  if(expanded()&&!menu.contains(e.target)&&e.target!==toggle)closeMenu();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&expanded()){closeMenu();toggle.focus()}
});
function watch(query,change){
  if(query.addEventListener)query.addEventListener('change',change);
  else query.addListener(change);
}
watch(matchMedia('(max-width:760px)'),closeMenu);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const syncMotion=()=>document.dispatchEvent(new CustomEvent('site-motion',{detail:!reduced.matches}));
watch(reduced,syncMotion);

let preview;
function stopPreview(){
  if(!preview)return;
  const {scene,button,image}=preview;
  preview=null;
  image.onload=image.onerror=null;
  image.remove();
  image.removeAttribute('src');
  button.setAttribute('aria-pressed','false');
  scene.classList.remove('on');
}
const inView=new IntersectionObserver(entries=>{
  for(const entry of entries)if(!entry.isIntersecting&&preview?.scene===entry.target)stopPreview();
});
document.querySelectorAll('[data-scene]').forEach(scene=>{
  const media=scene.querySelector('.media')||scene;
  const button=document.createElement('button');
  button.type='button';
  button.className='clip';
  button.dataset.label='preview';
  button.setAttribute('aria-pressed','false');
  media.append(button);
  inView.observe(scene);
  function play(){
    if(reduced.matches||preview?.scene===scene)return;
    stopPreview();
    const image=new Image();
    preview={scene,button,image};
    button.setAttribute('aria-pressed','true');
    image.alt='';
    image.className='preview';
    image.onload=()=>{
      media.append(image);
      scene.classList.add('on');
    };
    image.onerror=stopPreview;
    const version=scene.dataset.scene==='race'?'404f8fb09d':'20261231';
    image.src=`img/${scene.dataset.scene}-play.gif?v=${version}`;
  }
  function stop(){if(preview?.scene===scene)stopPreview()}
  button.onclick=()=>preview?.scene===scene?stop():play();
  const area=scene.matches('.cover,.panel')?media:scene;
  let hovered=false;
  area.addEventListener('pointerenter',e=>{
    if(e.pointerType==='touch')return;
    hovered=true;
    play();
  });
  area.addEventListener('pointerleave',e=>{
    if(e.pointerType==='touch')return;
    hovered=false;
    stop();
  });
  scene.addEventListener('focusin',e=>{if(e.target.matches('a:focus-visible'))play()});
  scene.addEventListener('focusout',e=>{if(!scene.contains(e.relatedTarget))stop()});
  watch(reduced,()=>{
    if(hovered||scene.querySelector('a:focus-visible'))play();
  });
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')stopPreview()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPreview()});
document.addEventListener('site-motion',e=>{if(!e.detail)stopPreview()});

const page=location.pathname.split('/').pop()||'index.html';
const demo=document.querySelector('[data-run-demo]');
const runDemoUrl=location.protocol==='file:'?'http://127.0.0.1:8081/':'https://tigers-induced-reduced-carey.trycloudflare.com/';
if(demo&&runDemoUrl){
  const splash=new Image();
  splash.referrerPolicy='no-referrer';
  splash.onload=()=>{
    demo.href=runDemoUrl;
    demo.style.removeProperty('display');
  };
  addEventListener('pageshow',()=>{
    demo.style.display='none';
    demo.removeAttribute('href');
    splash.src=runDemoUrl+'index.png?check='+Date.now();
  });
}
menu.querySelectorAll('a[href$=".html"]').forEach(a=>{
  if(a.getAttribute('href')===page)a.setAttribute('aria-current','page');
});

const titleKey={'games.html':'navGames','about.html':'navAbout','fly-baek-suk-hee.html':'baekTitle','run-baek-suk-hee.html':'runTitle'}[page];
const sel=document.getElementById('lang');
let pref;

function pick(){
  const ok=k=>Object.prototype.hasOwnProperty.call(T,k);
  const q=new URLSearchParams(location.search).get('lang');if(ok(q))return q;
  try{const s=localStorage.getItem('lang');if(ok(s))return s}catch(e){}
  for(const n of navigator.languages||[navigator.language]){const k=(n||'').slice(0,2).toLowerCase();if(ok(k))return k}
  return 'en';
}
function carry(a){
  const raw=a.getAttribute('href');
  if(!raw||/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(raw))return;
  const m=/^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(raw);
  if(!/\.html$/i.test(m[1]))return;
  const p=new URLSearchParams(m[2]||'');p.set('lang',pref);
  a.setAttribute('href',m[1]+'?'+p+(m[3]||''));
}
function apply(l){
  const t=T[l],gap=l==='ja'||l==='zh'?'':' ';document.documentElement.lang=l;
  // the word joiner keeps names such as Suk-hee and ペク・スッキ on one line
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t[e.dataset.i].replace(/\|/g,gap).replace(/\w-(?=\w)|・/g,'$&\u2060'));
  document.querySelectorAll('[data-label]').forEach(e=>e.setAttribute('aria-label',t[e.dataset.label]));
  document.querySelectorAll('[data-words]').forEach(e=>e.innerHTML=t[e.dataset.words].split('\n').map(line=>line.split('|').map(w=>`<span class="letter">${w}</span>`).join(gap)).join('<br>'));
  document.querySelectorAll('img[data-baek-logo]').forEach(g=>{g.src='img/baek-logo-'+l+'.png';g.alt=t.baekTitle});
  document.querySelectorAll('img[data-run-logo]').forEach(g=>{g.src='img/runbaek-'+l+'.webp';g.alt=t.runTitle});
  document.querySelectorAll('img[data-fruiten-title]').forEach(g=>g.src='img/fruiten-title-'+l+'.webp');
  if(titleKey)document.title=t[titleKey]+' | ORAKGARAK Games';
  sel.value=l;
  try{localStorage.setItem('lang',l)}catch(e){}
  try{const u=new URL(location);u.searchParams.set('lang',l);history.replaceState(null,'',u)}catch(e){}
  document.querySelectorAll('a[href]').forEach(carry);
  document.dispatchEvent(new CustomEvent('site-language',{detail:t}));
}

pref=pick();
sel.onchange=()=>{pref=sel.value;apply(pref)};
apply(pref);
syncMotion();
})();
