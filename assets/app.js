(function(){
  // header border on scroll
  var hd=document.querySelector('.hd');
  function onScroll(){ if(hd) hd.classList.toggle('scrolled', scrollY>8); }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // lightbox
  var lb=document.createElement('div'); lb.className='lb'; lb.innerHTML='<img alt="">';
  document.body.appendChild(lb);
  lb.addEventListener('click',function(){lb.classList.remove('on')});
  addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('on'); });
  document.addEventListener('click',function(e){
    var im=e.target.closest('figure.f img, .tli .media img'); if(!im) return;
    lb.querySelector('img').src=im.src; lb.classList.add('on');
  });

  var P=window.PROJECTS||[];
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  // ---------- index: project cards ----------
  var list=document.getElementById('plist');
  if(list){
    list.innerHTML=P.map(function(p){
      return '<a class="pc" href="#'+p.id+'">'+
        '<div class="shot"><div class="win"><div class="bar"><i></i><i></i><i></i><span>'+esc(p.url)+'</span></div>'+
        '<img src="'+p.cover+'" alt="'+esc(p.title)+'" loading="lazy"></div></div>'+
        '<div class="pbody"><div class="pmeta"><b>'+p.num+'</b>'+esc(p.org)+' · '+esc(p.period)+'</div>'+
        '<h3>'+esc(p.title)+'</h3><p>'+esc(p.one)+'</p>'+
        '<div class="kpis">'+p.kpis.map(function(k){return '<div class="kpi"><b>'+esc(k[0])+'</b><span>'+esc(k[1])+'</span></div>'}).join('')+'</div>'+
        '<div class="tags">'+p.tech.slice(0,5).map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div>'+
        '<span class="more" style="margin-top:22px">자세히 보기 →</span></div></a>';
    }).join('');
  }

  // ---------- project detail ----------
  var root=document.getElementById('project'), home=document.getElementById('home');
  if(!root) return;
  var TITLE=document.title;
  function fig(src,cap,n,dark){
    return '<figure class="f'+(dark?' dark':'')+'"><div class="fr"><img src="'+src+'" alt="'+esc(cap)+'" loading="lazy"></div>'+
      '<figcaption><b>Figure '+n+'.</b> '+cap+'</figcaption></figure>';
  }
  function render(){
    var id=location.hash.slice(1), i=P.findIndex(function(p){return p.id===id});
    if(i<0){ root.hidden=true; root.innerHTML=''; home.hidden=false; document.title=TITLE;
      var el=id&&id!=='home'&&document.getElementById(id); requestAnimationFrame(function(){ window.scrollTo({top: el? el.getBoundingClientRect().top+scrollY-68 : 0, behavior:'instant'}); }); return; }
    home.hidden=true; root.hidden=false;
    var p=P[i], n=0;
    document.title=p.title+' · 강한솔 포트폴리오';
    var sec=p.sections.map(function(s,k){
      var html=s.b.map(function(b){
        if(b.lead) return '<p class="lead">'+b.lead+'</p>';
        if(b.p) return '<p>'+b.p+'</p>';
        if(b.cards) return '<div class="kc">'+b.cards.map(function(c){return '<div><h4>'+c[0]+'</h4><p>'+c[1]+'</p></div>'}).join('')+'</div>';
        if(b.list) return '<ul class="bl">'+b.list.map(function(l){return '<li>'+l+'</li>'}).join('')+'</ul>';
        if(b.fig) return fig(b.fig,b.cap,++n,b.dark);
        if(b.figs) return '<div class="fg'+(b.figs.length===3?' three':'')+'">'+b.figs.map(function(f){return fig(f[0],f[1],++n)}).join('')+'</div>';
        if(b.steps) return '<div class="steps">'+b.steps.map(function(st,j){
            return '<div class="step"><i>'+(j+1)+'</i><div><h4>'+st[0]+'</h4><p>'+st[1]+'</p>'+(st[2]?fig(st[2],st[0],++n,st[3]):'')+'</div></div>';
          }).join('')+'</div>';
        if(b.metrics) return '<div class="mtx">'+b.metrics.map(function(m){return '<div><b>'+m[0]+'</b><span>'+m[1]+'</span></div>'}).join('')+'</div>';
        if(b.table) return '<table class="t"><tr>'+b.table[0].map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>'+
            b.table.slice(1).map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
        if(b.quote) return '<p class="quote">'+b.quote+'</p>';
        return '';
      }).join('');
      var no=('0'+(k+1)).slice(-2);
      return '<section class="ps" id="s'+(k+1)+'"><div class="ps-h"><div class="no">'+no+'</div><div><h2>'+s.t+'</h2><small>'+s.s+'</small></div></div>'+html+'</section>';
    }).join('');
    var prev=P[(i-1+P.length)%P.length], next=P[(i+1)%P.length];
    root.innerHTML=
      '<div class="ph"><div class="wrap">'+
        '<div class="crumb"><a href="#projects">← 프로젝트</a><span class="pill">'+esc(p.org)+'</span></div>'+
        '<div class="num">'+p.num+'</div><h1>'+esc(p.title)+'</h1><p class="one">'+esc(p.one)+'</p>'+
        '<div class="facts"><div><small>PERIOD</small>'+esc(p.period)+'</div><div><small>TEAM</small>'+esc(p.team)+'</div><div><small>ROLE</small>'+esc(p.role)+'</div></div>'+
        '<div class="tags">'+p.tech.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div>'+
      '</div></div>'+
      '<div class="wrap layout"><aside class="toc"><small>CONTENTS</small>'+
        p.sections.map(function(s,k){return '<a href="#s'+(k+1)+'" data-s="s'+(k+1)+'"><b>'+('0'+(k+1)).slice(-2)+'</b>'+s.t+'</a>'}).join('')+
        '<hr><small>TECH</small><div class="tags">'+p.tech.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('')+'</div></aside>'+
        '<div>'+sec+
          '<div class="pn"><a href="#'+prev.id+'"><small>← 이전 프로젝트</small><b>'+esc(prev.title)+'</b></a>'+
          '<a class="r" href="#'+next.id+'"><small>다음 프로젝트 →</small><b>'+esc(next.title)+'</b></a></div>'+
        '</div></div>';
    scrollTo(0,0);
    // toc highlight
    var links=[].slice.call(root.querySelectorAll('.toc a'));
    links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();document.getElementById(a.dataset.s).scrollIntoView({behavior:'smooth'})})});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){ if(en.isIntersecting){ links.forEach(function(a){a.classList.toggle('on',a.dataset.s===en.target.id)}) } })},{rootMargin:'-30% 0px -60% 0px'});
    root.querySelectorAll('.ps').forEach(function(s){io.observe(s)});
  }
  var lastProject=false;
  function route(){
    var isP=P.some(function(p){return '#'+p.id===location.hash});
    if(isP||lastProject||!location.hash) render();
    lastProject=isP;
  }
  addEventListener('hashchange',route); route();
})();
