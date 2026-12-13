(function(){
  var file=location.pathname.split('/').pop()||'index.html';
  var items=[
    ['index.html#/session/1','1','교시',''],['index.html#/session/2','2','교시',''],['index.html#/session/3','3','교시',''],
    ['xray.html','🔬','시뮬','xray.html'],['lab.html','🧪','실험','lab.html'],['study.html','📅','기록','study.html'],
    ['exam.html','📝','모의','exam.html'],['noted.html','✍️','노트','noted.html'],['ai.html','🤖','AI','ai.html'],['today.html','🏠','오늘','today.html']
  ];
  var css="#rn{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:1000;width:min(1040px,calc(100% - 32px));display:flex;align-items:center;gap:12px;padding:10px 12px 10px 20px;border-radius:999px;background:#111116;border:1px solid rgba(255,255,255,.1)}"+
    "#rn .lg{font-weight:800;color:#f5f5f7;text-decoration:none;white-space:nowrap}#rn .lg span{color:#4da3ff}"+
    "#rn .ls{display:flex;gap:8px;margin-left:auto;overflow-x:auto;scrollbar-width:none}"+
    "#rn .ls a{background:#4da3ff;color:#fff;padding:8px 12px;border-radius:999px;font-weight:700;font-size:.84rem;white-space:nowrap;text-decoration:none}"+
    "#rn .ls a.on{background:linear-gradient(100deg,#4da3ff,#bf5af2)}"+
    "body{padding-top:88px!important}"+
    "@media(max-width:640px){#rn{padding:8px 10px 8px 14px;gap:6px}#rn .lb{display:none}}";
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var h=document.createElement('header');h.id='rn';
  h.innerHTML='<a class="lg" href="index.html">강동림<span>.</span></a><div class="ls">'+items.map(function(x){
    return '<a class="'+(x[3]&&x[3]===file?'on':'')+'" href="'+x[0]+'">'+x[1]+'<span class="lb"> '+x[2]+'</span></a>';
  }).join('')+'</div>';
  document.body.insertBefore(h,document.body.firstChild);
})();