/**
 * Behaviour layer, ported one-to-one from the v17 static build:
 * theme switch, butterflies canvas, section reveals, Selected work scroller
 * (wheel + drag + dots), the contact form, the footer butterflies and the
 * back-to-top button. It runs once, after mount, from components/SiteEffects.
 */
export function initSite() {
  // Contact form: one value to set, in .env.local at the project root.
  //   NEXT_PUBLIC_WEB3FORMS_KEY=<your Web3Forms access key>
  // Web3Forms forwards each submission to the inbox that key belongs to.
  var WEB3FORMS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '').trim();
  var WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

/* ---------------- theme ---------------- */
(function(){
  var root=document.documentElement, btn=document.getElementById('themeBtn');
  function paint(){
    var dark=root.getAttribute('data-theme')!=='light';
    btn.setAttribute('aria-checked',dark?'true':'false');
    btn.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
    window.__themeChanged&&window.__themeChanged();
  }
  btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('walaa-theme',next);}catch(e){}
    paint();
  });
  paint();
})();

/* ---------------- hero butterflies: two, flying ---------------- */
(function(){
  var els=[].slice.call(document.querySelectorAll('.hbf'));
  if(!els.length) return;
  var DPR=Math.min(window.devicePixelRatio||1,2);
  els.forEach(function(cv,i){
    var ctx=cv.getContext('2d');
    function size(){
      var r=cv.getBoundingClientRect();
      cv.__w=r.width; cv.__h=r.height;
      cv.width=Math.round(r.width*DPR); cv.height=Math.round(r.height*DPR);
      ctx.setTransform(DPR,0,0,DPR,0,0);
    }
    size();
    window.addEventListener('resize',size,{passive:true});

    var phase=i*2.1;                       // the two never flap in step
    var ax=0.5, ay=0.5;                    // anchor inside the box
    function draw(t){
      var w=cv.__w, h=cv.__h;
      if(!w){ requestAnimationFrame(draw); return; }
      var s=Math.min(w/1.55,h/1.45);       // wing span in px, fits the box
      var flap=0.30+0.70*Math.abs(Math.sin(t*1.15+phase));       // wings open and close
      var rot=Math.sin(t*0.42+phase)*0.16 + Math.sin(t*0.17+phase)*0.10;
      var dx=Math.sin(t*0.33+phase)*w*0.05;
      var dy=Math.cos(t*0.27+phase*1.3)*h*0.06;
      var cx=w*ax+dx, cy=h*ay+dy;
      var cs=getComputedStyle(cv);
      var stroke=(cs.getPropertyValue('--outline')||'#5D1928').trim();
      ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(cx,cy);
      ctx.rotate(rot);
      ctx.strokeStyle=stroke;
      ctx.lineWidth=1.35;
      var dark=document.documentElement.getAttribute('data-theme')!=='light';
      ctx.shadowColor=dark?'rgba(20,4,9,.42)':'rgba(255,252,246,.65)';
      ctx.shadowBlur=4;
      ctx.lineJoin='round'; ctx.lineCap='round';
      var SP=0.70,UP=0.55,LO=0.40,BH=0.17;
      for(var d=-1;d<=1;d+=2){
        var f=flap;
        ctx.beginPath();
        ctx.moveTo(0,-BH*0.8*s);
        ctx.bezierCurveTo(d*SP*0.26*s*f,-UP*1.08*s, d*SP*0.76*s*f,-UP*1.10*s, d*SP*s*f,-UP*0.74*s);
        ctx.bezierCurveTo(d*SP*0.99*s*f,-UP*0.42*s, d*SP*0.70*s*f,-UP*0.18*s, d*SP*0.44*s*f,-UP*0.02*s);
        ctx.bezierCurveTo(d*SP*0.80*s*f, LO*0.22*s, d*SP*0.72*s*f, LO*0.74*s, d*SP*0.46*s*f, LO*0.82*s);
        ctx.bezierCurveTo(d*SP*0.24*s*f, LO*0.88*s, d*SP*0.10*s*f, LO*0.34*s, 0, BH*0.55*s);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0,-BH*s);
      ctx.bezierCurveTo(0.022*s,-BH*0.4*s, 0.022*s,BH*0.6*s, 0,BH*1.15*s);
      ctx.bezierCurveTo(-0.022*s,BH*0.6*s, -0.022*s,-BH*0.4*s, 0,-BH*s);
      ctx.stroke();
      for(var q=-1;q<=1;q+=2){
        ctx.beginPath();
        ctx.moveTo(0,-BH*s);
        ctx.bezierCurveTo(q*0.045*s,-BH*1.75*s, q*0.095*s,-BH*1.95*s, q*0.135*s,-BH*1.60*s);
        ctx.stroke();
      }
      ctx.restore();
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  });
})();

/* ---------------- small butterflies on canvas ---------------- */
(function(){
  var canvases=[].slice.call(document.querySelectorAll('[data-butterflies] canvas, .foot canvas'));
  var list=[];
  var DPR=Math.min(window.devicePixelRatio||1,2);
  function colourFor(el){
    var cs=getComputedStyle(el);
    var c=(cs.getPropertyValue('--bfly')||'#5D1928').trim();
    var a=parseFloat(cs.getPropertyValue('--bfly-a'))||.32;
    return {c:c,a:a};
  }
  function B(el,far){
    this.el=el; this.far=far; this.mode=el.__mode||'plain';
    this.reset(true);
  }
  B.prototype.reset=function(init){
    var w=this.el.__w||1, h=this.el.__h||1;
    this.x=Math.random()*w;
    this.y=init?Math.random()*h:-30-Math.random()*120;
    this.s=this.far?rnd(7,12):rnd(13,22);
    this.vy=this.far?rnd(7,13):rnd(11,20);       // px per second, slow
    this.sw=rnd(.14,.34);                         // sway amplitude (rad/s)
    this.ph=Math.random()*6.283;
    this.rot=rnd(-.25,.25);
    this.vr=rnd(-.12,.12);
    this.flap=rnd(1.1,1.9);
    this.fph=Math.random()*6.283;
    this.turn=rnd(-.5,.5);
    if(this.mode==='foot'){
      var r=Math.random();
      this.x = r<0.36 ? Math.random()*w*0.26 : (r<0.72 ? w*(0.74+Math.random()*0.26) : Math.random()*w);
      this.s *= 0.60;
      this.vy *= 0.78;
    }
  };
  B.prototype.step=function(dt,w,h){
    this.y+=this.vy*dt*(this.far?.72:1);
    this.x+=Math.sin(this.ph+=this.sw*dt)*.9+this.turn*dt*8;
    this.rot+=this.vr*dt;
    this.fph+=this.flap*dt*3.2;
    if(this.y>h+40||this.x<-60||this.x>w+60) this.reset(false);
  };
  B.prototype.draw=function(ctx,col){
    var fl=Math.abs(Math.sin(this.fph));
    var w=this.s*(.52+fl*.48), h=this.s*.86;
    ctx.save();
    ctx.translate(this.x,this.y);
    ctx.rotate(this.rot+Math.sin(this.fph*.5)*.1);
    ctx.globalAlpha=col.a*(this.far?.5:1);
    if(this.far) ctx.filter='blur(2.8px)';
    ctx.fillStyle=col.c;
    for(var d=-1;d<=1;d+=2){
      // forewing
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.bezierCurveTo(d*w*.28,-h*.78, d*w*1.0,-h*.88, d*w*1.02,-h*.30);
      ctx.bezierCurveTo(d*w*1.02,-h*.02, d*w*.56,h*.02, d*1.2,0);
      ctx.closePath(); ctx.fill();
      // hindwing
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.bezierCurveTo(d*w*.44,h*.06, d*w*.60,h*.34, d*w*.46,h*.52);
      ctx.bezierCurveTo(d*w*.32,h*.68, d*w*.05,h*.26, d*1.2,0);
      ctx.closePath(); ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(0,0,Math.max(.6,this.s*.04),this.s*.28,0,0,6.283);
    ctx.fill();
    ctx.restore();
  };
  function rnd(a,b){return a+Math.random()*(b-a);}

  canvases.forEach(function(cv){
    var el=cv.parentElement;
    var isFoot=el.classList.contains('foot');
    el.__mode=isFoot?'foot':(el.classList.contains('contact')?'contact':'plain');
    var ctx=cv.getContext('2d');
    var near=[],far=[];
    function size(){
      var r=cv.getBoundingClientRect();
      el.__w=r.width; el.__h=r.height;
      cv.width=Math.round(r.width*DPR); cv.height=Math.round(r.height*DPR);
      ctx.setTransform(DPR,0,0,DPR,0,0);
    }
    size();
    window.addEventListener('load',size);
    setTimeout(size,700);
    if('ResizeObserver' in window){ new ResizeObserver(function(){ size(); }).observe(el); }
    var narrow=window.innerWidth<760;
    var nNear=isFoot?(narrow?5:7):(narrow?5:7);
    var nFar=isFoot?(narrow?5:7):(narrow?4:6);
    for(var i=0;i<nNear;i++) near.push(new B(el,false));
    for(var j=0;j<nFar;j++) far.push(new B(el,true));
    var last=0;
    function frame(t){
      if(!last) last=t;
      var dt=Math.min(.05,(t-last)/1000); last=t;
      var w=el.__w,h=el.__h;
      ctx.clearRect(0,0,w,h);
      var col=colourFor(el);
      if(el.classList.contains('contact')) col={c:col.c,a:col.a*.5};
      if(isFoot){ col={c:col.c,a:col.a*.5};
        ctx.save();
        ctx.shadowColor='rgba(216,154,168,.55)'; ctx.shadowBlur=9;
        far.forEach(function(b){b.step(dt,w,h);b.draw(ctx,col);});
        ctx.restore();
        near.forEach(function(b){b.step(dt,w,h);b.draw(ctx,col);});
      }else{
        far.forEach(function(b){b.step(dt,w,h);b.draw(ctx,col);});
        near.forEach(function(b){b.step(dt,w,h);b.draw(ctx,col);});
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    window.addEventListener('resize',function(){size();near.concat(far).forEach(function(b){b.reset(true);});},{passive:true});
    list.push({cv:cv,el:el});
  });

  // repaint colours when the theme flips (no reload, no flash)
  window.__themeChanged=function(){
    list.forEach(function(o){ /* colours are read every frame */ });
  };
})();

/* ---------------- contact form ---------------- */
(function(){
  var form=document.getElementById('contactForm');
  if(!form) return;
  var statusEl=document.getElementById('cf-status');
  var sendBtn=document.getElementById('cf-send');
  var sentPanel=document.getElementById('cf-sent');
  var fields={
    name:{el:document.getElementById('cf-name'),err:document.getElementById('cf-name-err')},
    email:{el:document.getElementById('cf-email'),err:document.getElementById('cf-email-err')},
    message:{el:document.getElementById('cf-message'),err:document.getElementById('cf-message-err')}
  };
  var EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var WA='https://wa.me/201033679960?text=Hi%20Walaa%2C%20I%20tried%20your%20portfolio%20form%20and%20wanted%20to%20reach%20you.';

  function setError(key,msg){
    var f=fields[key];
    if(msg){f.err.textContent=msg;f.err.classList.add('on');f.el.setAttribute('aria-invalid','true');}
    else{f.err.textContent='';f.err.classList.remove('on');f.el.removeAttribute('aria-invalid');}
    return !msg;
  }
  function validate(key){
    var v=fields[key].el.value.trim();
    if(key==='name') return setError('name', v.length<2 ? (v?'Please give at least two characters for your name.':'Please add your name.') : '');
    if(key==='email'){
      if(!v) return setError('email','Please add your email so I can reply.');
      return setError('email', EMAIL_RE.test(v)?'':'That email address looks incomplete. Check it for a typo.');
    }
    if(key==='message') return setError('message', v.length<10 ? (v?'A few more words, please. At least ten characters.':'Please write a message.') : '');
    return true;
  }
  Object.keys(fields).forEach(function(k){
    fields[k].el.addEventListener('blur',function(){validate(k);});
    fields[k].el.addEventListener('input',function(){ if(fields[k].err.classList.contains('on')) validate(k); });
  });
  function say(kind,html){
    statusEl.className='status on'+(kind==='err'?' err':' ok');
    statusEl.innerHTML=html;
  }
  function clearStatus(){ statusEl.className='status'; statusEl.innerHTML=''; }
  function fallbackHTML(prefix){
    return '<span>'+prefix+'</span><br><a class="wa-fallback" href="'+WA+'" target="_blank" rel="noopener">Message me on WhatsApp</a>';
  }
  function busy(on){
    sendBtn.setAttribute('aria-busy',on?'true':'false');
    sendBtn.disabled=on;
    sendBtn.textContent=on?'Sending…':'Send message';
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    clearStatus();
    var ok=true, firstBad=null;
    ['name','email','message'].forEach(function(k){
      if(!validate(k)){ ok=false; if(!firstBad) firstBad=fields[k].el; }
    });
    if(!ok){ firstBad.focus(); return; }

    if(document.getElementById('cf-company').value){    // honeypot: silently stop
      form.hidden=true; sentPanel.classList.add('on'); sentPanel.focus(); return;
    }

    var key=(typeof WEB3FORMS_KEY==='string')?WEB3FORMS_KEY:'';

    busy(true);
    if(key.length<10){
      setTimeout(function(){
        busy(false);
        say('err', fallbackHTML('The form is not connected to an inbox yet, so nothing was sent. Message me on WhatsApp and I will answer there.'));
      },500);
      return;
    }
    var senderEmail=fields.email.el.value.trim();
    var payload={
      access_key:key,
      subject:'New message from your portfolio',
      from_name:'Walaa Mahmoud portfolio',
      replyto:senderEmail,
      name:fields.name.el.value.trim(),
      email:senderEmail,
      message:fields.message.el.value.trim(),
      page:location.href
    };
    fetch(WEB3FORMS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)})
      .then(function(r){
        if(!r.ok) throw new Error('HTTP '+r.status);
        return r;
      })
      .then(function(){
        busy(false);
        form.hidden=true;
        sentPanel.classList.add('on');
        sentPanel.focus();
      })
      .catch(function(){
        busy(false);
        say('err', fallbackHTML('That did not go through. The connection failed on the way. Copy your message into WhatsApp and it reaches me.'));
      });
  });
})();

/* ---------------- card dots ---------------- */
(function(){
  var cards=document.getElementById('cards'), dots=[].slice.call(document.querySelectorAll('#dots i'));
  if(!cards) return;
  function upd(){
    var w=cards.firstElementChild?cards.firstElementChild.getBoundingClientRect().width:1;
    var i=Math.round(cards.scrollLeft/(w+14));
    dots.forEach(function(d,k){d.classList.toggle('on',k===Math.min(i,dots.length-1));});
  }
  cards.addEventListener('scroll',upd,{passive:true}); upd();
})();

/* ---------------- work row: wheel + drag ---------------- */
(function(){
  var row=document.getElementById('cards');
  if(!row) return;
  var mq=window.matchMedia('(min-width:760px)');
  function wide(){ return mq.matches; }
  function room(){ return row.scrollWidth-row.clientWidth; }
  row.addEventListener('wheel',function(e){
    if(!wide()||e.ctrlKey||e.shiftKey) return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;
    var m=room(); if(m<=1) return;
    if(e.deltaY<0?row.scrollLeft<=0:row.scrollLeft>=m-1) return;
    e.preventDefault();
    row.classList.add('scrolling');
    clearTimeout(wheelTimer);
    wheelTimer=setTimeout(function(){ row.classList.remove('scrolling'); },180);
    row.scrollLeft=Math.max(0,Math.min(m,row.scrollLeft+e.deltaY));
  },{passive:false});
  var down=false,sx=0,sl=0,moved=false,pid=null,wheelTimer=null;
  row.addEventListener('pointerdown',function(e){
    if(!wide()||e.button!==0) return;
    down=true; moved=false; sx=e.clientX; sl=row.scrollLeft; pid=e.pointerId;
  });
  row.addEventListener('pointermove',function(e){
    if(!down) return;
    var dx=e.clientX-sx;
    if(!moved && Math.abs(dx)<6) return;
    if(!moved){ moved=true; row.classList.add('dragging'); try{row.setPointerCapture(pid);}catch(err){} }
    e.preventDefault();
    row.scrollLeft=sl-dx;
  });
  function end(){
    if(!down) return;
    down=false;
    if(moved){ row.classList.remove('dragging'); try{row.releasePointerCapture(pid);}catch(err){} }
  }
  row.addEventListener('pointerup',end);
  row.addEventListener('pointercancel',end);
  row.addEventListener('click',function(e){
    if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; }
  },true);
})();

/* ---------------- back to top ---------------- */
(function(){
  var btn=document.getElementById('toTop'), hero=document.getElementById('heroName');
  if(!btn) return;
  var shown=false;
  function limit(){ return Math.max(420, Math.round(window.innerHeight*0.55)); }
  function upd(){
    var y=window.pageYOffset||document.documentElement.scrollTop||0, t=limit();
    if(!shown && y>t){ shown=true; btn.classList.add('on'); }
    else if(shown && y<t-90){ shown=false; btn.classList.remove('on'); }
  }
  window.addEventListener('scroll',upd,{passive:true});
  window.addEventListener('resize',upd);
  btn.addEventListener('click',function(){
    try{ window.scrollTo({top:0,behavior:'smooth'}); }catch(e){ window.scrollTo(0,0); }
    if(hero){ try{ hero.focus({preventScroll:true}); }catch(e){} }
  });
  upd();
})();
}
