(function(){
  var file=(location.pathname.split('/').pop()||'index.html');
  var items=[
    ['index.html#/session/1','1','교시',''],['index.html#/session/2','2','교시',''],['index.html#/session/3','3','교시',''],
    ['xray.html','🔬',' 시뮬','xray.html'],['lab.html','🧪',' 실험','lab.html'],['study.html','📅',' 기록','study.html'],
    ['exam.html','📝',' 모의','exam.html'],['ai.html','🤖',' AI','ai.html'],['today.html','🏠',' 오늘','today.html'],
    ['index.html#/new','+',' 새 글','']
  ];
  var css=`
  body{background:#050507!important;font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif!important;-webkit-font-smoothing:antialiased;padding-top:88px!important}
  h1{font-size:clamp(1.9rem,6vw,2.6rem)!important;font-weight:800;letter-spacing:-.04em;line-height:1.15;background:linear-gradient(100deg,#4da3ff 10%,#bf5af2 55%,#ff375f 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
  h2{letter-spacing:-.03em}
  .box:not(.warn){border-radius:24px!important;background:#111116!important;border:1px solid rgba(255,255,255,.1)!important}
  input,select,textarea{border-radius:14px!important}
  button:hover,.btn:hover{border-color:#4da3ff!important}
  body>nav:not(.tabbar){top:84px!important;background:#050507!important;z-index:900!important}
  #rn{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1000;width:min(1040px,calc(100% - 32px));display:flex;align-items:center;gap:12px;padding:10px 12px 10px 22px;border-radius:999px;background:#111116;border:1px solid rgba(255,255,255,.1)}
  #rn .lg{font-weight:800;letter-spacing:-.03em;color:#f5f5f7;text-decoration:none;white-space:nowrap}
  #rn .lg span{color:#4da3ff}
  #rn .ls{display:flex;gap:8px;margin-left:auto;overflow-x:auto;scrollbar-width:none}
  #rn .ls::-webkit-scrollbar{display:none}
  #rn .ls a{background:#4da3ff;color:#fff;padding:8px 14px;border-radius:999px;font-weight:700;font-size:.84rem;white-space:nowrap;text-decoration:none}
  #rn .ls a.on{background:linear-gradient(100deg,#4da3ff,#bf5af2)}
  #rn+#gl{position:fixed;top:0;left:0;width:420px;height:420px;margin:-210px 0 0 -210px;border-radius:50%;background:radial-gradient(circle,rgba(10,132,255,.18),transparent 65%);pointer-events:none;z-index:-1;filter:blur(10px);transition:transform .25s ease-out}
  @media(max-width:640px){#rn{padding:8px 10px 8px 16px;gap:8px}#rn .ls a{padding:8px 11px}#rn .lb{display:none}#rn .ls a.s .lb{display:none}}
  `;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css';document.head.appendChild(fl);
  var h=document.createElement('header');h.id='rn';
  h.innerHTML='<a class="lg" href="index.html">강동림<span>.</span></a><div class="ls">'+items.map(function(x){
    var s=/^\d$/.test(x[1]);
    return '<a class="'+(s?'s ':'')+(x[3]&&x[3]===file?'on':'')+'" href="'+x[0]+'">'+x[1]+'<span class="lb">'+x[2]+'</span></a>';
  }).join('')+'</div>';
  document.body.insertBefore(h,document.body.firstChild);
  var g=document.createElement('div');g.id='gl';h.after(g);
  document.addEventListener('pointermove',function(e){g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
  var back=document.querySelector('body>a[href="index.html"]');
  if(back&&back.textContent.indexOf('←')===0)back.style.display='none';
})();