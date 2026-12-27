(function(){
  'use strict';
  var KEY='sweetbill_v1';
  var USER_FALLBACK_KEY='sweetbill_users_v1';
  var SESSION_KEY='sweetbill_session_user';
  var DB_NAME='NewAggarwalSweetsDB';
  var DB_VER=1;
  var STORE='users';

  var BRAND={
    shop:'New Aggarwal Sweets',
    tagline:'PURITY | VARIETY | QUALITY',
    address:'New Aggarwal Sweet, Mahipalpur, Choti Red Light Ka Aga (Vasant Kunj Road)',
    phone:'8800475701, 9910973066',
    footer:'Thank you, visit again'
  };
  var UNIT={KG:'KG',GM:'GM',PCS:'PCS',LTR:'LTR',BOX:'BOX',PKT:'PKT',DZN:'DZN',PLT:'PLT'};
  var STEP={KG:0.5,LTR:0.5,GM:100};
  var CATS=[
    {id:'all',name:'All'},
    {id:'barfi',name:'Barfi & Katli'},
    {id:'ladoo',name:'Ladoos'},
    {id:'bengali',name:'Bengali Sweets'},
    {id:'namkeen',name:'Namkeen & Snacks'},
    {id:'milk',name:'Milk Sweets'}
  ];
  var $=function(id){return document.getElementById(id)};
  var uid=function(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)};

  /* ---------- RICH OFFLINE SVG ILLUSTRATIONS ---------- */
  function catIcon(id){
    switch(id){
      case 'all': return '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="10" height="10" rx="2.5" fill="none" stroke="#C58B1D" stroke-width="2"/><rect x="18" y="4" width="10" height="10" rx="2.5" fill="none" stroke="#C58B1D" stroke-width="2"/><rect x="4" y="18" width="10" height="10" rx="2.5" fill="none" stroke="#C58B1D" stroke-width="2"/><rect x="18" y="18" width="10" height="10" rx="2.5" fill="none" stroke="#C58B1D" stroke-width="2"/></svg>';
      case 'barfi': return '<svg viewBox="0 0 32 32"><polygon points="6,14 16,8 26,14 16,20" fill="#F2E2BF" stroke="#A67A39" stroke-width="1.4"/><polygon points="6,14 16,20 16,25 6,19" fill="#E3C892" stroke="#A67A39" stroke-width="1.4"/><polygon points="26,14 16,20 16,25 26,19" fill="#D5B272" stroke="#A67A39" stroke-width="1.4"/><circle cx="16" cy="13.5" r="1.4" fill="#6F8C42"/></svg>';
      case 'ladoo': return '<svg viewBox="0 0 32 32"><circle cx="11" cy="20" r="6" fill="#F5A623" stroke="#B36B0D" stroke-width="1.2"/><circle cx="21" cy="20" r="6" fill="#E99316" stroke="#B36B0D" stroke-width="1.2"/><circle cx="16" cy="12" r="6" fill="#FFB938" stroke="#B36B0D" stroke-width="1.2"/><circle cx="14.5" cy="10.5" r="1.2" fill="#FFE7A8"/></svg>';
      case 'bengali': return '<svg viewBox="0 0 32 32"><ellipse cx="12" cy="18" rx="6.5" ry="5.5" fill="#F9F1DF" stroke="#A98652" stroke-width="1.3"/><ellipse cx="20" cy="18" rx="6.5" ry="5.5" fill="#F2E4C8" stroke="#A98652" stroke-width="1.3"/><ellipse cx="16" cy="13" rx="6" ry="5" fill="#FFF9ED" stroke="#A98652" stroke-width="1.3"/><circle cx="16" cy="12" r="1.2" fill="#D68E28"/></svg>';
      case 'namkeen': return '<svg viewBox="0 0 32 32"><path d="M5 17h22l-3 9H8z" fill="#D28E3A" stroke="#8C5315" stroke-width="1.3"/><circle cx="11" cy="14" r="3.2" fill="#F2B138"/><circle cx="17" cy="13" r="3.4" fill="#E69A22"/><circle cx="22" cy="14.5" r="2.8" fill="#D47E1A"/><circle cx="14" cy="11" r="2.2" fill="#F5CA5C"/></svg>';
      default: return '<svg viewBox="0 0 32 32"><path d="M7 14h18l-2 11H9z" fill="#FFF6E5" stroke="#A67A39" stroke-width="1.3"/><ellipse cx="16" cy="14" rx="9" ry="3.5" fill="#F3E2BA" stroke="#A67A39" stroke-width="1.3"/><path d="M12 10c1-2 2-2 3 0M17 10c1-2 2-2 3 0" stroke="#C59241" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg>';
    }
  }
  /* ---------- EMBEDDED LOSSLESS ASSETS MAP (11 ORIGINAL IMAGES) ---------- */
  var ASSETS = {
    nas_logo: 'images/nas_logo.png',
    kaju_katli: 'images/kaju_katli.jpg',
    rasmalai: 'images/rasmalai.jpg',
    rasgulla: 'images/rasgulla.jpg',
    besan_ladoo: 'images/besan_ladoo.jpg',
    kesar_peda: 'images/kesar_peda.jpg',
    gulab_jamun: 'images/gulab_jamun.jpg',
    samosa: 'images/samosa.jpg',
    jalebi: 'images/jalebi.jpg',
    motichoor_ladoo: 'images/motichoor_ladoo.png',
    milk_barfi: 'images/milk_barfi.png'
  };

  window.__NAS_FALLBACK=ASSETS.milk_barfi;
  function applyBrandLogos(){
    var lc=$('loginCrestImg'),hc=$('headerCrestImg');
    if(lc)lc.src=ASSETS.nas_logo;
    if(hc)hc.src=ASSETS.nas_logo;
  }
  function sweetImgSrc(cat,name){
    var n=(name||'').toLowerCase();
    if(n.indexOf('kaju')>-1||n.indexOf('katli')>-1)return ASSETS.kaju_katli;
    if(n.indexOf('rasmalai')>-1)return ASSETS.rasmalai;
    if(n.indexOf('rasgulla')>-1)return ASSETS.rasgulla;
    if(n.indexOf('besan')>-1)return ASSETS.besan_ladoo;
    if(n.indexOf('peda')>-1||n.indexOf('kesar')>-1)return ASSETS.kesar_peda;
    if(n.indexOf('gulab')>-1||n.indexOf('jamun')>-1)return ASSETS.gulab_jamun;
    if(n.indexOf('samosa')>-1||n.indexOf('kachori')>-1||cat==='namkeen')return ASSETS.samosa;
    if(n.indexOf('jalebi')>-1)return ASSETS.jalebi;
    if(n.indexOf('ladoo')>-1||n.indexOf('laddu')>-1||n.indexOf('motichoor')>-1||cat==='ladoo')return ASSETS.motichoor_ladoo;
    return ASSETS.milk_barfi;
  }
  function sweetThumb(cat,name){
    var src=sweetImgSrc(cat,name);
    var alt=String(name||'Sweet').replace(/"/g,'&quot;');
    return '<img src="'+src+'" alt="'+alt+'" loading="lazy" onerror="this.onerror=null;this.src=window.__NAS_FALLBACK">';
  }
  function syncLayout(){
    var fh=$('fixedHeader'),sh=$('liveSheet');
    if(fh)document.documentElement.style.setProperty('--hdr-h',Math.ceil(fh.getBoundingClientRect().height)+'px');
    if(sh&&sh.classList.contains('show'))document.documentElement.style.setProperty('--sheet-h',Math.ceil(sh.getBoundingClientRect().height)+'px');
  }
  function guessCat(name){
    var n=(name||'').toLowerCase();
    if(/ladoo|laddu|boondi|besan/.test(n))return 'ladoo';
    if(/samosa|kachori|pakora|bhujia|namkeen|mixture|mathri/.test(n))return 'namkeen';
    if(/rasgulla|rasmalai|cham|sandesh|bengali/.test(n))return 'bengali';
    if(/jamun|jalebi|rabri|milk|kalakand|peda|doda/.test(n))return 'milk';
    return 'barfi';
  }

  /* ---------- STATE ---------- */
  var S=null;
  var cur={lines:[]};
  var editBill=null;
  var usersCache=[];
  var idb=null;
  var dbMode='IndexedDB';
  var sessionUser=null;
  var activeView='bill';
  var activeCat='all';
  var sheetState='normal'; // normal | expanded | collapsed

  /* ---------- PURE-JS SHA-256 ---------- */
  function sha256(str){
    function rotr(n,x){return (x>>>n)|(x<<(32-n))}
    var K=[
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var bytes=[];
    for(var i=0;i<str.length;i++){
      var c=str.charCodeAt(i);
      if(c<0x80)bytes.push(c);
      else if(c<0x800)bytes.push(0xc0|(c>>6),0x80|(c&0x3f));
      else bytes.push(0xe0|(c>>12),0x80|((c>>6)&0x3f),0x80|(c&0x3f));
    }
    var bitLen=bytes.length*8;
    bytes.push(0x80);
    while((bytes.length%64)!==56)bytes.push(0);
    bytes.push(0,0,0,0,(bitLen>>>24)&255,(bitLen>>>16)&255,(bitLen>>>8)&255,bitLen&255);
    var H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W=new Array(64);
    for(var j=0;j<bytes.length;j+=64){
      for(var t=0;t<16;t++)W[t]=(bytes[j+t*4]<<24)|(bytes[j+t*4+1]<<16)|(bytes[j+t*4+2]<<8)|bytes[j+t*4+3];
      for(var t=16;t<64;t++){
        var s0=rotr(7,W[t-15])^rotr(18,W[t-15])^(W[t-15]>>>3);
        var s1=rotr(17,W[t-2])^rotr(19,W[t-2])^(W[t-2]>>>10);
        W[t]=(W[t-16]+s0+W[t-7]+s1)|0;
      }
      var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for(var t=0;t<64;t++){
        var S1=rotr(6,e)^rotr(11,e)^rotr(25,e);
        var ch=(e&f)^((~e)&g);
        var temp1=(h+S1+ch+K[t]+W[t])|0;
        var S0=rotr(2,a)^rotr(13,a)^rotr(22,a);
        var maj=(a&b)^(a&c)^(b&c);
        var temp2=(S0+maj)|0;
        h=g;g=f;f=e;e=(d+temp1)|0;d=c;c=b;b=a;a=(temp1+temp2)|0;
      }
      H[0]=(H[0]+a)|0;H[1]=(H[1]+b)|0;H[2]=(H[2]+c)|0;H[3]=(H[3]+d)|0;
      H[4]=(H[4]+e)|0;H[5]=(H[5]+f)|0;H[6]=(H[6]+g)|0;H[7]=(H[7]+h)|0;
    }
    return H.map(function(v){return ('00000000'+(v>>>0).toString(16)).slice(-8)}).join('');
  }
  function makeSalt(){
    if(window.crypto&&window.crypto.getRandomValues){
      var a=new Uint8Array(12);window.crypto.getRandomValues(a);
      return Array.prototype.map.call(a,function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
    }
    return Date.now().toString(16)+Math.random().toString(16).slice(2,10);
  }
  function hashPassword(pw,salt){return sha256(salt+'::'+pw)}

  /* ---------- LOCAL USER DATABASE ---------- */
  function readFallbackUsers(){
    try{var r=localStorage.getItem(USER_FALLBACK_KEY);var a=r?JSON.parse(r):[];return Array.isArray(a)?a:[]}catch(e){return []}
  }
  function writeFallbackUsers(arr){
    try{localStorage.setItem(USER_FALLBACK_KEY,JSON.stringify(arr))}catch(e){}
  }
  function openUserDB(){
    return new Promise(function(resolve){
      if(!window.indexedDB){dbMode='localStorage (fallback)';resolve(null);return}
      try{
        var req=indexedDB.open(DB_NAME,DB_VER);
        req.onupgradeneeded=function(e){
          var db=e.target.result;
          if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:'id'});
        };
        req.onsuccess=function(e){dbMode='IndexedDB';resolve(e.target.result)};
        req.onerror=function(){dbMode='localStorage (fallback)';resolve(null)};
      }catch(e){dbMode='localStorage (fallback)';resolve(null)}
    });
  }
  function dbGetAllUsers(){
    return new Promise(function(resolve){
      if(!idb){resolve(readFallbackUsers());return}
      try{
        var tx=idb.transaction(STORE,'readonly'),req=tx.objectStore(STORE).getAll();
        req.onsuccess=function(){var res=req.result||[];resolve(res.length?res:readFallbackUsers())};
        req.onerror=function(){resolve(readFallbackUsers())};
      }catch(e){resolve(readFallbackUsers())}
    });
  }
  function dbPutUser(rec){
    return new Promise(function(resolve){
      var list=usersCache.filter(function(u){return u.id!==rec.id});
      list.push(rec);usersCache=list.sort(function(a,b){return a.id.localeCompare(b.id)});
      writeFallbackUsers(usersCache);
      if(!idb){resolve();return}
      try{
        var tx=idb.transaction(STORE,'readwrite');tx.objectStore(STORE).put(rec);
        tx.oncomplete=function(){resolve()};tx.onerror=function(){resolve()};
      }catch(e){resolve()}
    });
  }
  function dbDeleteUser(id){
    return new Promise(function(resolve){
      usersCache=usersCache.filter(function(u){return u.id!==id});writeFallbackUsers(usersCache);
      if(!idb){resolve();return}
      try{
        var tx=idb.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id);
        tx.oncomplete=function(){resolve()};tx.onerror=function(){resolve()};
      }catch(e){resolve()}
    });
  }
  function dbReplaceUsers(list){
    return new Promise(function(resolve){
      var seen={},clean=[];
      list.forEach(function(u){
        var id=String(u.id).trim().toLowerCase();
        if(!id||seen[id])return;
        seen[id]=true;
        clean.push({
          id:id,
          name:u.name?String(u.name):'',
          salt:String(u.salt),
          hash:String(u.hash),
          updatedAt:Number(u.updatedAt)||Date.now()
        });
      });
      clean.sort(function(a,b){return a.id.localeCompare(b.id)});
      usersCache=clean;
      writeFallbackUsers(usersCache);
      if(!idb){resolve();return}
      try{
        var tx=idb.transaction(STORE,'readwrite');
        var st=tx.objectStore(STORE);
        st.clear();
        clean.forEach(function(rec){st.put(rec)});
        tx.oncomplete=function(){resolve()};
        tx.onerror=function(){resolve()};
      }catch(e){resolve()}
    });
  }
  function initUsersDB(){
    return openUserDB().then(function(db){idb=db;return dbGetAllUsers()}).then(function(list){
      usersCache=list||[];
      if(!usersCache.length){
        var salt=makeSalt();
        return dbPutUser({id:'admin',name:'Admin',salt:salt,hash:hashPassword('1234',salt),updatedAt:Date.now()});
      }
      writeFallbackUsers(usersCache);
    }).then(function(){
      var el=$('dbEngine');if(el)el.textContent='(Storage: '+dbMode+')';
    });
  }

  /* ---------- LOGIN ---------- */
  function isPhone(){
    var ua=navigator.userAgent||'';
    return /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua)||
      (window.matchMedia&&window.matchMedia('(max-width: 900px)').matches);
  }
  function needsLogin(){return isPhone()||Boolean(S.settings.requireDesktopLogin)}
  function getSessionUser(){try{return sessionStorage.getItem(SESSION_KEY)||null}catch(e){return null}}
  function setSessionUser(id){
    sessionUser=id||null;
    try{if(id)sessionStorage.setItem(SESSION_KEY,id);else sessionStorage.removeItem(SESSION_KEY)}catch(e){}
  }
  function updateUserBadge(){
    var b=$('userBadge'),btn=$('logoutBtn');
    if(sessionUser){
      var u=usersCache.find(function(x){return x.id===sessionUser});
      $('activeUserLbl').textContent=(u&&u.name)?u.name:sessionUser;
      b.classList.add('show');btn.style.display='inline-flex';
    }else{
      b.classList.remove('show');btn.style.display='none';
    }
  }
  function syncLoginBrand(){
    $('loginBrand').textContent=S.settings.shop||BRAND.shop;
    $('loginTag').textContent=S.settings.tagline||BRAND.tagline;
    $('loginAddr').textContent=S.settings.address||BRAND.address;
    $('loginPhone').textContent='Ph: '+(S.settings.phone||BRAND.phone);
  }
  function showLoginGate(){
    syncLoginBrand();
    $('loginErr').textContent='';$('loginErr').classList.remove('show');
    $('loginPw').value='';$('loginGate').classList.add('show');
    setTimeout(function(){$('loginId').focus()},50);
  }
  $('pwToggle').addEventListener('click',function(){
    var inp=$('loginPw'),s=inp.type==='password';
    inp.type=s?'text':'password';this.textContent=s?'Hide':'Show';
  });
  $('loginForm').addEventListener('submit',function(e){
    e.preventDefault();
    var id=$('loginId').value.trim().toLowerCase(),pw=$('loginPw').value;
    var user=usersCache.find(function(u){return u.id.toLowerCase()===id});
    if(!user||hashPassword(pw,user.salt)!==user.hash){
      var err=$('loginErr');err.textContent='Invalid Unique ID or password.';err.classList.add('show');
      $('loginPw').value='';$('loginPw').focus();return;
    }
    setSessionUser(user.id);updateUserBadge();
    $('loginGate').classList.remove('show');
    toast('Welcome, '+(user.name||user.id));
  });
  $('logoutBtn').addEventListener('click',function(){
    setSessionUser(null);updateUserBadge();showLoginGate();
  });

  /* ---------- DEFAULTS & STORAGE ---------- */
  function defaults(){
    return {
      settings:{
        shop:BRAND.shop,tagline:BRAND.tagline,address:BRAND.address,phone:BRAND.phone,
        footer:BRAND.footer,paper:'80',nextNo:1,requireDesktopLogin:false
      },
      items:[
        {id:uid(),name:'Kaju Katli',uqc:'KG',rate:1000,cat:'barfi'},
        {id:uid(),name:'Special Milk Barfi',uqc:'KG',rate:550,cat:'barfi'},
        {id:uid(),name:'Samosa',uqc:'PCS',rate:20,cat:'namkeen'},
        {id:uid(),name:'Gulab Jamun',uqc:'KG',rate:360,cat:'milk'},
        {id:uid(),name:'Desi Ghee Jalebi',uqc:'KG',rate:400,cat:'milk'},
        {id:uid(),name:'Motichoor Ladoo',uqc:'KG',rate:420,cat:'ladoo'},
        {id:uid(),name:'Rasgulla',uqc:'KG',rate:320,cat:'bengali'},
        {id:uid(),name:'Rasmalai',uqc:'KG',rate:450,cat:'bengali'},
        {id:uid(),name:'Besan Ladoo',uqc:'KG',rate:380,cat:'ladoo'},
        {id:uid(),name:'Kesar Peda',uqc:'KG',rate:520,cat:'milk'}
      ],
      bills:[]
    };
  }
  var storageOk=true;
  function load(){
    var d=defaults();
    try{
      var raw=localStorage.getItem(KEY);
      if(raw){
        var p=JSON.parse(raw);
        if(p&&p.settings&&Array.isArray(p.items)&&Array.isArray(p.bills)){
          p.settings=Object.assign(d.settings,p.settings);
          if(!p.settings.phone||!p.settings.phone.trim())p.settings.phone=BRAND.phone;
          if(!p.settings.address||p.settings.address==='Mahipalpur, Delhi - 110037')p.settings.address=BRAND.address;
          if(!p.settings.shop||p.settings.shop==='Aggarwal Sweet House')p.settings.shop=BRAND.shop;
          if(!p.settings.tagline)p.settings.tagline=BRAND.tagline;
          p.items.forEach(function(it){if(!it.cat)it.cat=guessCat(it.name)});
          if(!p.settings.seededV2){
            var extra=[
              {name:'Rasgulla',uqc:'KG',rate:320,cat:'bengali'},
              {name:'Rasmalai',uqc:'KG',rate:450,cat:'bengali'},
              {name:'Besan Ladoo',uqc:'KG',rate:380,cat:'ladoo'},
              {name:'Kesar Peda',uqc:'KG',rate:520,cat:'milk'}
            ];
            extra.forEach(function(ex){
              if(!p.items.some(function(i){return i.name.toLowerCase()===ex.name.toLowerCase()})){
                p.items.push({id:uid(),name:ex.name,uqc:ex.uqc,rate:ex.rate,cat:ex.cat});
              }
            });
            p.settings.seededV2=true;
          }
          return p;
        }
      }
    }catch(e){storageOk=false}
    return d;
  }
  function save(){
    try{localStorage.setItem(KEY,JSON.stringify(S));storageOk=true}
    catch(e){if(storageOk)toast('Could not save in browser. Download backup.',true);storageOk=false}
  }

  /* ---------- HELPERS ---------- */
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function r2(n){return Math.round((n+Number.EPSILON)*100)/100}
  function amt(l){return r2((Number(l.qty)||0)*(Number(l.rate)||0))}
  function sum(lines){return r2(lines.reduce(function(a,l){return a+amt(l)},0))}
  function money(n){return Number(n).toLocaleString('en-IN',{maximumFractionDigits:2,minimumFractionDigits:Number.isInteger(n)?0:2})}
  function qtyTxt(n){return String(parseFloat(Number(n).toFixed(3)))}
  function unitTxt(u){return UNIT[u]||u}
  function pad(n){return String(n).padStart(2,'0')}
  function todayISO(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function prettyDate(iso){
    var p=String(iso).split('-');if(p.length!==3)return iso;
    return parseInt(p[2],10)+' '+MON[parseInt(p[1],10)-1]+' '+p[0];
  }
  function dmy(iso){var p=String(iso).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:iso}
  function dmy2(iso){var p=String(iso).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0].slice(2):iso}
  function fmtDate(ts){var d=new Date(ts);return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()}
  var tt;
  function toast(msg,err){
    var t=$('toast');t.textContent=msg;t.className='show'+(err?' err':'');
    clearTimeout(tt);tt=setTimeout(function(){t.className=''},2200);
  }
  function nextNo(){
    var mx=0;S.bills.forEach(function(b){if(b.no>mx)mx=b.no});
    return Math.max(Number(S.settings.nextNo)||1,mx+1);
  }

  /* ---------- TABS ---------- */
  function show(v){
    activeView=v;
    document.querySelectorAll('.view').forEach(function(s){s.classList.toggle('on',s.id==='v-'+v)});
    document.querySelectorAll('.tab').forEach(function(t){t.setAttribute('aria-selected',t.dataset.view===v?'true':'false')});
    $('liveSheet').classList.toggle('show',v==='bill');
    if(v==='items')renderItems();
    if(v==='history')renderHistory();
    if(v==='settings')renderSettings();
    if(v==='bill')renderBill();
    window.scrollTo(0,0);
  }
  document.querySelector('.tabs').addEventListener('click',function(e){
    var b=e.target.closest('.tab');if(b)show(b.dataset.view);
  });

  /* ---------- HEADER & META ---------- */
  function renderHead(){
    var shop=S.settings.shop||BRAND.shop;
    var parts=shop.split(/\s+/);
    if(parts.length>=2){
      $('brandName').innerHTML='<span>'+esc(parts.slice(0,-1).join(' '))+'</span><span>'+esc(parts[parts.length-1])+'</span>';
    }else{
      $('brandName').innerHTML='<span>'+esc(shop)+'</span>';
    }
    $('brandTag').textContent=S.settings.tagline||BRAND.tagline;
    document.title=shop+' - Billing';
    syncLoginBrand();
  }
  function renderMeta(){
    if(!cur.no)cur.no=nextNo();
    if(!cur.date)cur.date=todayISO();
    $('mNo').textContent='#'+cur.no;
    $('mDate').textContent=prettyDate(cur.date);
    if($('quickCust'))$('quickCust').value=cur.cust||'';
  }
  $('editMetaBtn').addEventListener('click',function(){
    $('billNo').value=cur.no;
    $('billDate').value=cur.date;
    $('cust').value=cur.cust||'';
    $('metaModal').classList.add('show');
  });
  function closeMeta(){
    cur.no=parseInt($('billNo').value,10)||nextNo();
    cur.date=$('billDate').value||todayISO();
    cur.cust=$('cust').value.trim();
    renderMeta();
    $('metaModal').classList.remove('show');
  }
  $('metaClose').addEventListener('click',closeMeta);
  $('metaDone').addEventListener('click',closeMeta);
  $('metaModal').addEventListener('click',function(e){if(e.target===$('metaModal'))closeMeta()});
  $('quickCust').addEventListener('input',function(){cur.cust=this.value});

  /* ---------- CATEGORY STRIP ---------- */
  function renderCats(){
    $('cats').innerHTML=CATS.map(function(c){
      return '<button type="button" class="cat'+(activeCat===c.id?' on':'')+'" data-cat="'+c.id+'" role="tab" aria-selected="'+(activeCat===c.id?'true':'false')+'">'+
        catIcon(c.id)+'<span>'+esc(c.name)+'</span></button>';
    }).join('');
  }
  $('cats').addEventListener('click',function(e){
    var b=e.target.closest('.cat');if(!b)return;
    activeCat=b.dataset.cat;renderCats();renderTiles();
  });

  /* ---------- ITEM TILES & LIVE SHEET ---------- */
  function renderTiles(){
    var q=$('search').value.trim().toLowerCase();
    var list=S.items.filter(function(i){
      var okCat=activeCat==='all'||(i.cat||guessCat(i.name))===activeCat;
      var okQ=!q||i.name.toLowerCase().indexOf(q)>-1;
      return okCat&&okQ;
    });
    var box=$('tiles');
    if(!S.items.length){box.innerHTML='<div class="empty">No items yet. Open <b>Items</b> tab to add your menu.</div>';return}
    if(!list.length){box.innerHTML='<div class="empty">No matching items found.</div>';return}
    var qtyMap={};
    cur.lines.forEach(function(l){qtyMap[l.itemId]=r2((qtyMap[l.itemId]||0)+(Number(l.qty)||0))});
    box.innerHTML=list.map(function(i){
      var qv=qtyMap[i.id]||0;
      var cat=i.cat||guessCat(i.name);
      return '<div class="tile'+(qv>0?' has-qty':'')+'" data-id="'+i.id+'">'+
        '<div class="tile-img">'+sweetThumb(cat,i.name)+'</div>'+
        '<div class="tile-info">'+
          '<div class="tile-name">'+esc(i.name)+'</div>'+
          '<div class="tile-price">&#8377;'+money(i.rate)+'/'+unitTxt(i.uqc)+'</div>'+
          '<div class="tile-ctrl">'+
            (qv>0
              ?'<span class="qty-pill">'+qtyTxt(qv)+' '+unitTxt(i.uqc)+'</span>'+
               '<button type="button" class="t-step" data-act="dec" aria-label="Decrease '+esc(i.name)+'">&minus;</button>'+
               '<button type="button" class="t-step" data-act="inc" aria-label="Increase '+esc(i.name)+'">+</button>'
              :'<button type="button" class="t-add" data-act="add">+ Add</button>'
            )+
          '</div>'+
        '</div>'+
      '</div>';
    }).join('');
  }
  function renderSheet(){
    var count=cur.lines.filter(function(l){return (Number(l.qty)||0)>0}).length;
    var qSum=r2(cur.lines.reduce(function(a,l){return a+(Number(l.qty)||0)},0));
    $('sheetTitle').textContent='Live Bill Summary ('+count+(count===1?' Item':' Items')+', '+qtyTxt(qSum)+' Total Qty)';
    $('grand').innerHTML='&#8377;'+money(sum(cur.lines));
    var box=$('sheetLines');
    if(!cur.lines.length){
      box.innerHTML='<div class="s-empty">Tap <b>+ Add</b> on sweets above. Tap an added item here to enter exact qty or amount.</div>';
      return;
    }
    box.innerHTML=cur.lines.map(function(l,i){
      return '<div class="s-line" data-i="'+i+'">'+
        '<div class="s-thumb">'+sweetThumb(l.cat||guessCat(l.name),l.name)+'</div>'+
        '<div class="s-name">'+esc(l.name)+'</div>'+
        '<div class="s-calc">'+qtyTxt(l.qty)+' '+unitTxt(l.uqc)+' &times; &#8377;'+money(l.rate)+'</div>'+
        '<div class="s-amt">&#8377;'+money(amt(l))+'</div>'+
      '</div>';
    }).join('');
  }
  function renderBill(){
    renderHead();renderMeta();renderCats();renderTiles();renderSheet();
  }
  function changeItemQty(id,delta){
    var it=S.items.find(function(x){return x.id===id});if(!it)return;
    var idx=cur.lines.findIndex(function(l){return l.itemId===id});
    if(idx===-1){
      if(delta>0)cur.lines.push({itemId:it.id,name:it.name,uqc:it.uqc,cat:it.cat||guessCat(it.name),qty:1,rate:it.rate});
    }else{
      var st=STEP[it.uqc]||1;
      var nq=r2((Number(cur.lines[idx].qty)||0)+(delta>0?st:-st));
      if(nq<=0)cur.lines.splice(idx,1);
      else cur.lines[idx].qty=nq;
    }
    renderTiles();renderSheet();
    var sl=$('sheetLines');sl.scrollTop=sl.scrollHeight;
  }
  var qmItemId=null;
  function presetsFor(uqc){
    if(uqc==='GM')return [100,250,500,750,1000,1500];
    if(uqc==='KG'||uqc==='LTR')return [0.25,0.5,1,1.5,2,5];
    return [1,2,5,10,20,50];
  }
  function updateQmSub(){
    var q=parseFloat($('qmQty').value),r=parseFloat($('qmRate').value);
    q=isNaN(q)||q<0?0:q;r=isNaN(r)||r<0?0:r;
    var u=$('qmUnit').textContent;
    $('qmSub').innerHTML=qtyTxt(q)+' '+u+' &times; &#8377;'+money(r)+' = &#8377;'+money(r2(q*r));
  }
  function openQtyModal(id){
    var it=S.items.find(function(x){return x.id===id});if(!it)return;
    qmItemId=id;
    var ex=cur.lines.find(function(l){return l.itemId===id});
    $('qmTitle').textContent=ex?'Edit Quantity':'Enter Quantity';
    $('qmThumb').innerHTML=sweetThumb(it.cat||guessCat(it.name),it.name);
    $('qmName').textContent=it.name;
    $('qmRateLbl').innerHTML='Default: &#8377;'+money(it.rate)+' / '+unitTxt(it.uqc);
    $('qmUnit').textContent=unitTxt(it.uqc);
    $('qmQty').value=ex?qtyTxt(ex.qty):(it.uqc==='GM'?'250':'1');
    $('qmRate').value=ex?qtyTxt(ex.rate):qtyTxt(it.rate);
    $('qmRemove').hidden=!ex;
    $('qmPresets').innerHTML=presetsFor(it.uqc).map(function(v){
      return '<button type="button" class="qty-preset" data-q="'+v+'">'+v+' '+unitTxt(it.uqc)+'</button>';
    }).join('');
    updateQmSub();
    $('qtyModal').classList.add('show');
    setTimeout(function(){$('qmQty').focus();try{$('qmQty').select()}catch(e){}},60);
  }
  function closeQtyModal(){qmItemId=null;$('qtyModal').classList.remove('show')}
  $('qmClose').addEventListener('click',closeQtyModal);
  $('qmCancel').addEventListener('click',closeQtyModal);
  $('qtyModal').addEventListener('click',function(e){if(e.target===$('qtyModal'))closeQtyModal()});
  $('qmQty').addEventListener('input',updateQmSub);
  $('qmRate').addEventListener('input',updateQmSub);
  $('qmPresets').addEventListener('click',function(e){
    var b=e.target.closest('[data-q]');if(!b)return;
    $('qmQty').value=b.dataset.q;updateQmSub();
  });
  $('qmRemove').addEventListener('click',function(){
    if(!qmItemId)return;
    cur.lines=cur.lines.filter(function(l){return l.itemId!==qmItemId});
    closeQtyModal();renderTiles();renderSheet();
  });
  $('qtyForm').addEventListener('submit',function(e){
    e.preventDefault();
    if(!qmItemId)return;
    var it=S.items.find(function(x){return x.id===qmItemId});if(!it)return;
    var q=parseFloat($('qmQty').value),r=parseFloat($('qmRate').value);
    if(isNaN(q)||q<0){toast('Enter a valid quantity',true);return}
    if(isNaN(r)||r<0){toast('Enter a valid rate',true);return}
    var idx=cur.lines.findIndex(function(l){return l.itemId===qmItemId});
    if(q===0){
      if(idx>-1)cur.lines.splice(idx,1);
    }else if(idx>-1){
      cur.lines[idx].qty=r2(q);cur.lines[idx].rate=r2(r);
    }else{
      cur.lines.push({itemId:it.id,name:it.name,uqc:it.uqc,cat:it.cat||guessCat(it.name),qty:r2(q),rate:r2(r)});
    }
    closeQtyModal();renderTiles();renderSheet();
    var sl=$('sheetLines');sl.scrollTop=sl.scrollHeight;
  });

  $('tiles').addEventListener('click',function(e){
    var tile=e.target.closest('.tile');if(!tile)return;
    var pill=e.target.closest('.qty-pill');
    if(pill){openQtyModal(tile.dataset.id);return}
    var actBtn=e.target.closest('[data-act]');
    if(actBtn){
      var act=actBtn.dataset.act;
      if(act==='dec')changeItemQty(tile.dataset.id,-1);
      else changeItemQty(tile.dataset.id,1);
      return;
    }
    changeItemQty(tile.dataset.id,1);
  });
  $('sheetLines').addEventListener('click',function(e){
    var row=e.target.closest('.s-line');if(!row)return;
    var l=cur.lines[+row.dataset.i];if(!l)return;
    if(l.itemId)openQtyModal(l.itemId);
    else if(window.confirm('Remove '+l.name+' from bill?')){
      cur.lines.splice(+row.dataset.i,1);renderTiles();renderSheet();
    }
  });
  $('sheetToggle').addEventListener('click',function(){
    var sh=$('liveSheet');
    if(sheetState==='normal'){sheetState='expanded';sh.classList.add('expanded');sh.classList.remove('collapsed');this.setAttribute('aria-expanded','true')}
    else if(sheetState==='expanded'){sheetState='collapsed';sh.classList.remove('expanded');sh.classList.add('collapsed');this.setAttribute('aria-expanded','false')}
    else{sheetState='normal';sh.classList.remove('expanded','collapsed');this.setAttribute('aria-expanded','true')}
    syncLayout();
    setTimeout(syncLayout,240);
  });
  $('search').addEventListener('input',renderTiles);
  $('search').addEventListener('keydown',function(e){
    if(e.key==='Enter'){
      var q=this.value.trim().toLowerCase();if(!q)return;
      var m=S.items.filter(function(i){return i.name.toLowerCase().indexOf(q)>-1});
      if(m.length===1){changeItemQty(m[0].id,1);this.value='';renderTiles()}
      else if(!m.length)toast('No item matches',true);
    }
  });
  $('voiceBtn').addEventListener('click',function(){
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){toast('Voice search not supported on this browser');return}
    var rec=new SR();rec.lang='en-IN';
    rec.onresult=function(ev){
      var txt=(ev.results&&ev.results[0]&&ev.results[0][0])?ev.results[0][0].transcript:'';
      $('search').value=txt;renderTiles();
    };
    rec.onerror=function(){toast('Could not hear voice input',true)};
    rec.start();toast('Listening...');
  });
  $('clearBill').addEventListener('click',function(){
    if(!cur.lines.length&&!cur.cust)return;
    if(window.confirm('Clear this bill?')){cur.lines=[];cur.cust='';renderMeta();renderTiles();renderSheet()}
  });

  /* ---------- PRINT ---------- */
  function setPage(){
    var p=S.settings.paper;
    $('pageStyle').textContent=p==='A4'?'@page{size:A4;margin:12mm}':'@page{size:'+(p==='58'?'58mm':'80mm')+' auto;margin:2mm}';
  }
  function renderPrint(b){
    var cls=S.settings.paper==='A4'?'pA4':(S.settings.paper==='58'?'p58':'p80');
    var shop=S.settings.shop||BRAND.shop;
    var tag=S.settings.tagline||'';
    var addr=S.settings.address||BRAND.address;
    var phone=S.settings.phone||BRAND.phone;
    var rows=b.lines.map(function(l,i){
      return '<tr><td>'+(i+1)+'. '+esc(l.name)+'</td><td>'+qtyTxt(l.qty)+' '+unitTxt(l.uqc)+'</td><td class="r">'+money(l.rate)+'</td><td class="r">'+money(amt(l))+'</td></tr>';
    }).join('');
    $('printArea').innerHTML=
      '<div class="rcpt '+cls+'">'+
      '<h1>'+esc(shop)+'</h1>'+
      (tag?'<div class="tag">'+esc(tag)+'</div>':'')+
      '<div class="addr">Add:- '+esc(addr)+'</div>'+
      (phone?'<div class="phone">Ph: '+esc(phone)+'</div>':'')+
      '<div class="meta2"><span>Bill No- '+b.no+'</span><span>Date- '+dmy2(b.date)+'</span></div>'+
      '<div class="cus"><strong>Customer:</strong> '+esc((b.cust&&b.cust.trim())?b.cust.trim():'Walk-in / Cash')+'</div>'+
      '<hr><table><thead><tr><th>Item</th><th>Qty</th><th class="r">Rate</th><th class="r">Total</th></tr></thead><tbody>'+rows+'</tbody></table><hr>'+
      '<div class="grand"><span>Total</span><span>&#8377;'+money(b.total)+'</span></div><hr>'+
      '<div class="ty">'+esc(S.settings.footer)+'</div></div>';
  }
  var activeReceiptBill=null;
  function receiptText(b){
    var W=S.settings.paper==='80'?42:32;
    var line=new Array(W+1).join('-');
    var shop=S.settings.shop||BRAND.shop;
    var tag=S.settings.tagline||'';
    var addr=S.settings.address||BRAND.address;
    var phone=S.settings.phone||BRAND.phone;
    function center(s){s=String(s||'');if(s.length>=W)return s;var pad=Math.floor((W-s.length)/2);return new Array(pad+1).join(' ')+s}
    function lr(l,r){l=String(l||'');r=String(r||'');var sp=W-l.length-r.length;return sp>0?l+new Array(sp+1).join(' ')+r:l+' '+r}
    var out=[center(shop.toUpperCase())];
    if(tag)out.push(center(tag));
    out.push(center('Add:- '+addr));
    if(phone)out.push(center('Ph: '+phone));
    out.push(line);
    out.push(lr('Bill #'+b.no,'Dt: '+dmy2(b.date)));
    out.push('Customer: '+((b.cust&&b.cust.trim())?b.cust.trim():'Walk-in / Cash'));
    out.push(line);
    b.lines.forEach(function(l,i){
      var nm=(i+1)+'. '+l.name;
      var calc=qtyTxt(l.qty)+' '+unitTxt(l.uqc)+' x '+money(l.rate);
      var tot='Rs.'+money(amt(l));
      out.push(nm);
      out.push(lr('  '+calc,tot));
    });
    out.push(line);
    out.push(lr('GRAND TOTAL','Rs.'+money(b.total)));
    out.push(line);
    if(S.settings.footer)out.push(center(S.settings.footer));
    return out.join('\n');
  }
  function triggerSystemPrint(){
    setTimeout(function(){
      try{
        window.print();
      }catch(e){
        toast('Print blocked here. Use Mini Printer (BT) or Share Bill.',true);
      }
    },60);
  }
  function openReceiptModal(b){
    activeReceiptBill=b;
    setPage();
    renderPrint(b);
    $('rcptTitle').textContent='Bill #'+b.no+' Receipt';
    $('rcptPreviewBox').innerHTML=$('printArea').innerHTML;
    syncInAppUI();
    $('receiptModal').classList.add('show');
  }
  $('rcptChromeBtn').addEventListener('click',openInChrome);
  function closeReceiptModal(){
    $('receiptModal').classList.remove('show');
  }
  function buildPrintableHtml(b){
    var p=S.settings.paper;
    var pg=p==='A4'?'@page{size:A4;margin:12mm}':'@page{size:'+(p==='58'?'58mm':'80mm')+' auto;margin:2mm}';
    var body=$('printArea').innerHTML;
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bill #'+b.no+'</title>'+
      '<style>'+pg+'body{font-family:"Courier New",monospace;color:#000;margin:0;padding:12px;background:#fff}'+
      '.rcpt{margin:0 auto;font-size:12px;line-height:1.35}.rcpt.p58{width:54mm;font-size:10.5px}.rcpt.p80{width:74mm}.rcpt.pA4{width:170mm;font-size:15px}'+
      '.rcpt h1{margin:0;text-align:center;font-size:1.4em;text-transform:uppercase}.rcpt .tag,.rcpt .addr,.rcpt .phone,.rcpt .ty{text-align:center;margin:2px 0}.rcpt .phone,.rcpt .ty{font-weight:700}'+
      '.rcpt .meta2,.rcpt .grand{display:flex;justify-content:space-between;font-weight:700;margin:6px 0}.rcpt hr{border:0;border-top:1px dashed #000;margin:5px 0}'+
      '.rcpt table{width:100%;border-collapse:collapse}.rcpt th,.rcpt td{padding:2px 0;text-align:left;vertical-align:top}.rcpt .r{text-align:right}'+
      '.noprint{display:block;margin:14px auto 0;padding:10px 20px;font-size:15px;font-weight:700;background:#7E0C12;color:#F6D98B;border:1px solid #D4A138;border-radius:8px;cursor:pointer}'+
      '@media print{.noprint{display:none!important}body{padding:0}}</style></head><body>'+
      body+'<button class="noprint" onclick="window.print()">Print Bill</button></body></html>';
  }
  function isInAppWebView(){
    var ua=navigator.userAgent||'';
    return /WhatsApp|\bwv\b|FBAN|FBAV|Instagram|Line\/|MicroMessenger/i.test(ua);
  }
  function isHttpHosted(){
    var p=window.location&&window.location.protocol||'';
    return p==='http:'||p==='https:';
  }
  function syncInAppUI(){
    var inApp=isInAppWebView();
    var banner=$('inAppBanner'),chromeBtn=$('rcptChromeBtn');
    if(banner)banner.classList.toggle('show',inApp);
    if(chromeBtn)chromeBtn.style.display=(inApp&&isHttpHosted())?'inline-flex':'none';
  }
  function openInChrome(){
    if(!isHttpHosted())return;
    var scheme=window.location.protocol==='https:'?'https':'http';
    var urlNoScheme=window.location.href.replace(/^https?:\/\//i,'');
    window.location.href='intent://'+urlNoScheme+'#Intent;scheme='+scheme+';package=com.android.chrome;end';
  }
  function doPrint(b){
    setPage();
    renderPrint(b);
    activeReceiptBill=b;
    if(isPhone()&&isInAppWebView()){
      openReceiptModal(b);
      syncInAppUI();
      toast("WhatsApp viewer blocks printing. Tap 'Open in Chrome' or use 'Save Printable Receipt' / 'Mini Printer (RawBT)'.",true);
      return;
    }
    setTimeout(function(){window.print()},60);
  }
  $('rcptBtBtn').addEventListener('click',function(){
    if(!activeReceiptBill)return;
    var txt=receiptText(activeReceiptBill);
    try{
      var b64=btoa(unescape(encodeURIComponent(txt+'\n\n\n')));
      window.location.href='rawbt:base64,'+b64;
      toast('Opening Mini Thermal Printer (RawBT)...');
    }catch(e){
      fallbackCopy(txt);
    }
  });
  $('rcptClose').addEventListener('click',closeReceiptModal);
  $('receiptModal').addEventListener('click',function(e){if(e.target===$('receiptModal'))closeReceiptModal()});
  $('rcptPrintBtn').addEventListener('click',function(){
    if(!activeReceiptBill)return;
    setPage();renderPrint(activeReceiptBill);
    triggerSystemPrint();
  });
  $('rcptCopyBtn').addEventListener('click',function(){
    if(!activeReceiptBill)return;
    var txt=receiptText(activeReceiptBill);
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){toast('Receipt copied! Paste into printer app')}).catch(function(){fallbackCopy(txt)});
    }else{fallbackCopy(txt)}
  });
  function fallbackCopy(txt){
    try{
      var ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';
      document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
      toast('Receipt copied! Paste into printer app');
    }catch(e){toast('Could not copy text',true)}
  }
  $('rcptShareBtn').addEventListener('click',function(){
    if(!activeReceiptBill)return;
    var txt=receiptText(activeReceiptBill);
    if(navigator.share){
      navigator.share({title:'Bill #'+activeReceiptBill.no+' - '+(S.settings.shop||BRAND.shop),text:txt}).catch(function(){});
    }else{
      fallbackCopy(txt);
    }
  });
  $('rcptSaveBtn').addEventListener('click',function(){
    if(!activeReceiptBill)return;
    var fileHtml=buildPrintableHtml(activeReceiptBill);
    download('bill_'+activeReceiptBill.no+'.html',fileHtml,'text/html;charset=utf-8');
    toast('Saved bill_'+activeReceiptBill.no+'.html (open in Chrome to print)');
  });
  $('saveBill').addEventListener('click',function(){
    var lines=cur.lines.filter(function(l){return (Number(l.qty)||0)>0});
    if(!lines.length){toast('Add at least one item',true);return}
    var no=cur.no||nextNo();
    if(S.bills.some(function(b){return b.no===no})){toast('Bill #'+no+' already exists. Edit bill number.',true);return}
    var bill={no:no,date:cur.date||todayISO(),cust:(cur.cust||'').trim(),lines:lines.map(function(l){return {name:l.name,uqc:l.uqc,qty:Number(l.qty),rate:Number(l.rate)||0}}),total:sum(lines),at:Date.now(),by:sessionUser||''};
    S.bills.push(bill);S.settings.nextNo=no+1;save();
    var keepDate=cur.date;cur={lines:[],date:keepDate};
    renderBill();doPrint(bill);toast('Bill #'+bill.no+' saved');
  });

  /* ---------- ITEMS ---------- */
  function catName(id){var c=CATS.find(function(x){return x.id===id});return c?c.name:'Barfi & Katli'}
  function renderItems(){
    var tb=document.querySelector('#itemTbl tbody');
    if(!S.items.length){tb.innerHTML='<tr><td colspan="5" style="color:var(--muted)">No items yet.</td></tr>';return}
    tb.innerHTML=S.items.map(function(i){
      return '<tr><td><b>'+esc(i.name)+'</b></td><td>'+esc(catName(i.cat||guessCat(i.name)))+'</td><td>'+i.uqc+'</td><td class="num">&#8377;'+money(i.rate)+'</td>'+
        '<td class="act"><button class="btn sm" data-edit="'+i.id+'" type="button">Edit</button><button class="btn sm warn" data-del="'+i.id+'" type="button">Del</button></td></tr>';
    }).join('');
  }
  function resetItemForm(){
    $('itemId').value='';$('itemName').value='';$('itemRate').value='';$('itemUqc').value='KG';$('itemCat').value='barfi';
    $('itemSave').textContent='Add Item';$('itemCancel').hidden=true;
  }
  $('itemForm').addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('itemName').value.trim(),rate=parseFloat($('itemRate').value),uqc=$('itemUqc').value,cat=$('itemCat').value,id=$('itemId').value;
    if(!name||isNaN(rate)||rate<0){toast('Enter valid name & rate',true);return}
    if(id){var it=S.items.find(function(x){return x.id===id});if(it){it.name=name;it.uqc=uqc;it.rate=rate;it.cat=cat}toast('Item updated')}
    else{S.items.push({id:uid(),name:name,uqc:uqc,rate:rate,cat:cat});toast('Item added')}
    save();resetItemForm();renderItems();$('itemName').focus();
  });
  $('itemCancel').addEventListener('click',resetItemForm);
  document.querySelector('#itemTbl').addEventListener('click',function(e){
    var ed=e.target.closest('[data-edit]'),dl=e.target.closest('[data-del]');
    if(ed){
      var it=S.items.find(function(x){return x.id===ed.dataset.edit});if(!it)return;
      $('itemId').value=it.id;$('itemName').value=it.name;$('itemUqc').value=it.uqc;$('itemRate').value=it.rate;$('itemCat').value=it.cat||guessCat(it.name);
      $('itemSave').textContent='Save';$('itemCancel').hidden=false;$('itemName').focus();
    }
    if(dl){
      var x=S.items.find(function(i){return i.id===dl.dataset.del});if(!x)return;
      if(window.confirm('Delete "'+x.name+'"?')){S.items=S.items.filter(function(i){return i.id!==x.id});save();renderItems();toast('Item deleted')}
    }
  });

  /* ---------- BILLS & SAVED BILL MODAL ---------- */
  function inRange(b){var f=$('hFrom').value,t=$('hTo').value;return (!f||b.date>=f)&&(!t||b.date<=t)}
  function renderHistory(){
    if(!$('hFrom').value)$('hFrom').value=todayISO();
    if(!$('hTo').value)$('hTo').value=todayISO();
    var bills=S.bills.filter(inRange).sort(function(a,b){return b.no-a.no});
    var tot=r2(bills.reduce(function(a,b){return a+b.total},0));
    $('sCount').textContent=bills.length;
    $('sTotal').innerHTML='&#8377;'+money(tot);
    $('sAvg').innerHTML='&#8377;'+money(bills.length?r2(tot/bills.length):0);
    var map={};
    bills.forEach(function(b){b.lines.forEach(function(l){
      var k=l.name+'|'+l.uqc;if(!map[k])map[k]={name:l.name,uqc:l.uqc,qty:0,amt:0};
      map[k].qty=r2(map[k].qty+l.qty);map[k].amt=r2(map[k].amt+amt(l));
    })});
    var arr=Object.keys(map).map(function(k){return map[k]}).sort(function(a,b){return b.amt-a.amt});
    $('sTop').textContent=arr.length?arr[0].name:'-';
    document.querySelector('#sumTbl tbody').innerHTML=arr.length?arr.map(function(r){
      return '<tr><td><b>'+esc(r.name)+'</b></td><td class="num">'+qtyTxt(r.qty)+' '+unitTxt(r.uqc)+'</td><td class="num">&#8377;'+money(r.amt)+'</td></tr>';
    }).join(''):'<tr><td colspan="3" style="color:var(--muted)">No sales.</td></tr>';
    document.querySelector('#billTbl tbody').innerHTML=bills.length?bills.map(function(b){
      return '<tr><td><b>#'+b.no+'</b></td><td>'+dmy(b.date)+'</td><td>'+(b.cust?esc(b.cust):'-')+'</td><td class="num">&#8377;'+money(b.total)+'</td>'+
        '<td class="act"><button class="btn sm" data-viewb="'+b.no+'" type="button">Edit</button><button class="btn sm" data-re="'+b.no+'" type="button">Print</button><button class="btn sm" data-opt="'+b.no+'" type="button">BT</button><button class="btn sm warn" data-rm="'+b.no+'" type="button">Del</button></td></tr>';
    }).join(''):'<tr><td colspan="5" style="color:var(--muted)">No bills.</td></tr>';
  }
  function renderModalBill(){
    if(!editBill)return;
    var box=$('bmLines');
    if(!editBill.lines.length){box.innerHTML='<div style="padding:12px;text-align:center;color:var(--muted)">No items in bill.</div>'}
    else box.innerHTML=editBill.lines.map(function(l,i){
      return '<div class="m-line" data-i="'+i+'"><b>'+esc(l.name)+'</b><b style="color:var(--crimson-dark)">&#8377;'+money(amt(l))+'</b>'+
        '<div class="m-ctl">'+
          '<button type="button" class="t-step" data-act="dec">&minus;</button>'+
          '<input class="qty" type="number" min="0" step="any" value="'+qtyTxt(l.qty)+'"><span>'+unitTxt(l.uqc)+'</span>'+
          '<button type="button" class="t-step" data-act="inc">+</button>'+
          '<span>&times; &#8377;</span><input class="rate" type="number" min="0" step="any" value="'+qtyTxt(l.rate)+'">'+
          '<button type="button" class="m-del" data-act="del">&times;</button>'+
        '</div></div>';
    }).join('');
    $('bmTotal').innerHTML='&#8377;'+money(sum(editBill.lines));
  }
  function openBillModal(no){
    var b=S.bills.find(function(x){return x.no===no});if(!b)return;
    editBill={no:b.no,date:b.date,cust:b.cust||'',lines:b.lines.map(function(l){return Object.assign({},l)})};
    $('bmTitle').textContent='Bill #'+b.no;$('bmDate').value=b.date;$('bmCust').value=b.cust||'';
    $('bmQuickItem').innerHTML='<option value="">+ Choose item to add...</option>'+S.items.map(function(i){
      return '<option value="'+i.id+'">'+esc(i.name)+' (&#8377;'+money(i.rate)+'/'+unitTxt(i.uqc)+')</option>';
    }).join('');
    renderModalBill();$('billModal').classList.add('show');
  }
  function closeBillModal(){editBill=null;$('billModal').classList.remove('show')}
  $('bmClose').addEventListener('click',closeBillModal);
  $('bmCancel').addEventListener('click',closeBillModal);
  $('billModal').addEventListener('click',function(e){if(e.target===$('billModal'))closeBillModal()});
  $('bmQuickAdd').addEventListener('click',function(){
    if(!editBill)return;var id=$('bmQuickItem').value;var it=S.items.find(function(x){return x.id===id});if(!it)return;
    var ex=editBill.lines.find(function(l){return l.name===it.name&&l.uqc===it.uqc});
    if(ex)ex.qty=r2((Number(ex.qty)||0)+1);else editBill.lines.push({name:it.name,uqc:it.uqc,qty:1,rate:it.rate});
    renderModalBill();$('bmQuickItem').value='';
  });
  $('bmLines').addEventListener('click',function(e){
    if(!editBill)return;var b=e.target.closest('button[data-act]');if(!b)return;
    var i=+b.closest('.m-line').dataset.i,l=editBill.lines[i];if(!l)return;var st=STEP[l.uqc]||1;
    if(b.dataset.act==='del')editBill.lines.splice(i,1);
    if(b.dataset.act==='inc')l.qty=r2((Number(l.qty)||0)+st);
    if(b.dataset.act==='dec'){var nq=r2((Number(l.qty)||0)-st);if(nq<=0)editBill.lines.splice(i,1);else l.qty=nq}
    renderModalBill();
  });
  $('bmLines').addEventListener('input',function(e){
    if(!editBill)return;var r=e.target.closest('.m-line');if(!r)return;var l=editBill.lines[+r.dataset.i];if(!l)return;
    var v=parseFloat(e.target.value);v=isNaN(v)||v<0?0:v;
    if(e.target.classList.contains('qty'))l.qty=v;if(e.target.classList.contains('rate'))l.rate=v;
    r.querySelector('b:nth-child(2)').innerHTML='&#8377;'+money(amt(l));
    $('bmTotal').innerHTML='&#8377;'+money(sum(editBill.lines));
  });
  function saveModal(andPrint){
    if(!editBill)return;
    var lines=editBill.lines.filter(function(l){return (Number(l.qty)||0)>0});
    if(!lines.length){toast('Add at least one item',true);return}
    var orig=S.bills.find(function(x){return x.no===editBill.no});if(!orig)return;
    orig.date=$('bmDate').value||orig.date;orig.cust=$('bmCust').value.trim();
    orig.lines=lines.map(function(l){return {name:l.name,uqc:l.uqc,qty:Number(l.qty),rate:Number(l.rate)||0}});
    orig.total=sum(orig.lines);save();renderHistory();toast('Bill #'+orig.no+' updated');
    if(andPrint)doPrint(orig);closeBillModal();
  }
  $('bmSave').addEventListener('click',function(){saveModal(false)});
  $('bmPrint').addEventListener('click',function(){saveModal(true)});
  $('hFrom').addEventListener('input',renderHistory);
  $('hTo').addEventListener('input',renderHistory);
  $('hToday').addEventListener('click',function(){$('hFrom').value=todayISO();$('hTo').value=todayISO();renderHistory()});
  $('billTbl').addEventListener('click',function(e){
    var vw=e.target.closest('[data-viewb]'),re=e.target.closest('[data-re]'),rm=e.target.closest('[data-rm]');
    if(vw)openBillModal(+vw.dataset.viewb);
    var opt=e.target.closest('[data-opt]');
    if(opt){var ob=S.bills.find(function(x){return x.no===+opt.dataset.opt});if(ob)openReceiptModal(ob)}
    if(re){var b=S.bills.find(function(x){return x.no===+re.dataset.re});if(b)doPrint(b)}
    if(rm){var n=+rm.dataset.rm;if(window.confirm('Delete bill #'+n+'?')){S.bills=S.bills.filter(function(x){return x.no!==n});save();renderHistory();toast('Bill deleted')}}
  });
  $('hCsv').addEventListener('click',function(){
    var bills=S.bills.filter(inRange).sort(function(a,b){return a.no-b.no});
    if(!bills.length){toast('No bills to download',true);return}
    var q=function(s){return '"'+String(s).replace(/"/g,'""')+'"'};
    var out=[['Bill No','Date','Customer','Item','Qty','Unit','Rate','Amount'].join(',')];
    bills.forEach(function(b){b.lines.forEach(function(l){out.push([b.no,dmy(b.date),q(b.cust||''),q(l.name),l.qty,l.uqc,l.rate,amt(l)].join(','))})});
    download('bills_'+$('hFrom').value+'_to_'+$('hTo').value+'.csv','\ufeff'+out.join('\n'),'text/csv;charset=utf-8');
  });
  function download(name,text,type){
    var blob=new Blob([text],{type:type}),a=document.createElement('a');
    a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
  }

  /* ---------- SETTINGS & USERS ---------- */
  function renderUsers(){
    var tb=document.querySelector('#userTbl tbody');
    if(!usersCache.length){tb.innerHTML='<tr><td colspan="4">No users.</td></tr>';return}
    tb.innerHTML=usersCache.map(function(u){
      return '<tr><td><b>'+esc(u.id)+'</b>'+(sessionUser===u.id?' <span class="badge">Active</span>':'')+'</td>'+
        '<td>'+(u.name?esc(u.name):'-')+'</td><td>'+(u.updatedAt?fmtDate(u.updatedAt):'-')+'</td>'+
        '<td class="act"><button class="btn sm" data-uedit="'+esc(u.id)+'" type="button">Reset</button><button class="btn sm warn" data-udel="'+esc(u.id)+'" type="button">Del</button></td></tr>';
    }).join('');
  }
  function renderSettings(){
    var s=S.settings;
    $('sShop').value=s.shop;$('sTag').value=s.tagline||'';$('sAddr').value=s.address;$('sPhone').value=s.phone;
    $('sFoot').value=s.footer;$('sNext').value=nextNo();$('sPaper').value=s.paper;
    $('sRequireDesktop').checked=Boolean(s.requireDesktopLogin);renderUsers();
  }
  [['sShop','shop'],['sTag','tagline'],['sAddr','address'],['sPhone','phone'],['sFoot','footer']].forEach(function(p){
    $(p[0]).addEventListener('input',function(){S.settings[p[1]]=this.value;save();renderHead()});
  });
  $('sPaper').addEventListener('change',function(){S.settings.paper=this.value;save();setPage()});
  $('sRequireDesktop').addEventListener('change',function(){S.settings.requireDesktopLogin=this.checked;save();toast('Setting saved')});
  $('sNext').addEventListener('change',function(){
    var v=parseInt(this.value,10);if(!v||v<1){toast('Invalid number',true);renderSettings();return}
    S.settings.nextNo=v;save();cur.no=nextNo();renderMeta();renderSettings();toast('Next bill #'+cur.no);
  });
  $('userForm').addEventListener('submit',function(e){
    e.preventDefault();
    var id=$('uId').value.trim().toLowerCase(),name=$('uName').value.trim(),pw=$('uPw').value;
    if(!/^[a-z0-9._-]{2,32}$/.test(id)){toast('Invalid Unique ID format',true);return}
    if(pw.length<4){toast('Min 4 chars for password',true);return}
    var ex=usersCache.find(function(u){return u.id===id}),salt=makeSalt();
    dbPutUser({id:id,name:name||(ex?ex.name:''),salt:salt,hash:hashPassword(pw,salt),updatedAt:Date.now()}).then(function(){
      $('uId').value='';$('uName').value='';$('uPw').value='';renderUsers();updateUserBadge();
      toast(ex?'Password updated for '+id:'User '+id+' added');
    });
  });
  document.querySelector('#userTbl').addEventListener('click',function(e){
    var ed=e.target.closest('[data-uedit]'),dl=e.target.closest('[data-udel]');
    if(ed){
      var u=usersCache.find(function(x){return x.id===ed.dataset.uedit});if(!u)return;
      $('uId').value=u.id;$('uName').value=u.name||'';$('uPw').value='';$('uPw').focus();toast('Enter new password for '+u.id);
    }
    if(dl){
      var id=dl.dataset.udel;if(usersCache.length<=1){toast('Keep at least one user',true);return}
      if(window.confirm('Delete user "'+id+'"?')){
        dbDeleteUser(id).then(function(){
          if(sessionUser===id){setSessionUser(null);updateUserBadge();if(needsLogin())showLoginGate()}
          renderUsers();toast('User deleted');
        });
      }
    }
  });
  $('bkSave').addEventListener('click',function(){
    download('new_aggarwal_sweets_backup_'+todayISO()+'.json',JSON.stringify(Object.assign({},S,{users:usersCache}),null,1),'application/json');
    toast('Backup downloaded');
  });
  $('bkLoad').addEventListener('change',function(){
    var f=this.files[0];if(!f)return;var rd=new FileReader();
    rd.onload=function(){
      try{
        var p=JSON.parse(rd.result);
        if(!(p&&typeof p==='object'&&!Array.isArray(p)))throw new Error('bad');
        if(!(p.settings&&typeof p.settings==='object'&&!Array.isArray(p.settings)))throw new Error('bad');
        if(!Array.isArray(p.items)||!Array.isArray(p.bills))throw new Error('bad');
        var badItem=p.items.some(function(it){return !(it&&typeof it==='object'&&typeof it.name==='string'&&it.name.trim()&&isFinite(Number(it.rate)))});
        if(badItem)throw new Error('bad');
        var badBill=p.bills.some(function(b){return !(b&&typeof b==='object'&&isFinite(Number(b.no))&&typeof b.date==='string'&&Array.isArray(b.lines))});
        if(badBill)throw new Error('bad');
        var validUsers=null;
        if(Array.isArray(p.users)){
          validUsers=p.users.filter(function(x){return x&&typeof x.id==='string'&&x.id.trim()&&typeof x.salt==='string'&&x.salt&&typeof x.hash==='string'&&x.hash});
        }
        if(!window.confirm('Restore backup? Current data will be replaced.'))return;
        delete p.users;
        p.items.forEach(function(it){if(!it.id)it.id=uid();if(!it.cat)it.cat=guessCat(it.name);if(!it.uqc)it.uqc='KG';it.rate=Number(it.rate)||0});
        S={settings:Object.assign(defaults().settings,p.settings),items:p.items,bills:p.bills};
        save();
        var done=function(){
          cur={lines:[]};
          if(sessionUser&&!usersCache.some(function(u){return u.id===sessionUser})){setSessionUser(null)}
          updateUserBadge();
          renderBill();renderItems();renderHistory();renderSettings();renderHead();setPage();
          if(needsLogin()&&!sessionUser)showLoginGate();
          toast('Backup restored ('+S.items.length+' items, '+S.bills.length+' bills)');
        };
        if(validUsers&&validUsers.length){dbReplaceUsers(validUsers).then(done)}else{done()}
      }catch(e){toast('Invalid backup file',true)}
    };
    rd.onerror=function(){toast('Could not read backup file',true)};
    rd.readAsText(f);this.value='';
  });

  /* ---------- START ---------- */
  applyBrandLogos();
  S=load();
  sessionUser=getSessionUser();
  setPage();
  renderBill();
  updateUserBadge();
  syncLayout();
  window.addEventListener('resize',syncLayout);
  if(window.ResizeObserver){
    var ro=new ResizeObserver(syncLayout);
    ro.observe($('fixedHeader'));
    ro.observe($('liveSheet'));
  }

  initUsersDB().then(function(){
    renderUsers();
    updateUserBadge();
    if(needsLogin()&&!sessionUser)showLoginGate();
  });

  window.__app={get S(){return S},get cur(){return cur},get users(){return usersCache}};
})();
