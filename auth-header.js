(function () {
  if (window.__sstAuthLoaded) return;
  window.__sstAuthLoaded = true;

  var css = '.sst-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;border-radius:50px;background:#fff;border:1.5px solid #0f4c5c;cursor:pointer;font-family:sans-serif;font-size:13px;font-weight:700;color:#09323d;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.08)}' +
    '.sst-av{width:28px;height:28px;border-radius:50%;background:#0f4c5c;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}' +
    '.sst-av.on{background:#e36414}' +
    '.sst-bg{position:fixed;inset:0;z-index:9999999;background:rgba(9,50,61,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px;font-family:sans-serif}' +
    '.sst-bg.open{display:flex}' +
    '.sst-box{background:#fff;width:100%;max-width:390px;max-height:92vh;overflow-y:auto;border-radius:24px;padding:24px;position:relative;box-shadow:0 20px 50px rgba(0,0,0,.35);color:#1e293b}' +
    '.sst-box *{box-sizing:border-box}' +
    '.sst-x{position:absolute;top:14px;right:14px;width:30px;height:30px;border-radius:50%;border:none;background:#f1f5f9;cursor:pointer;font-weight:700}' +
    '.sst-tabs{display:flex;background:#f1f5f9;padding:4px;border-radius:50px;margin:14px 0}' +
    '.sst-tab{flex:1;padding:8px;border:none;border-radius:50px;background:transparent;font-weight:700;cursor:pointer;color:#64748b}' +
    '.sst-tab.act{background:#fff;color:#0f4c5c;box-shadow:0 2px 8px rgba(0,0,0,.1)}' +
    '.sst-in{width:100%;padding:10px 12px;margin:5px 0 10px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13.5px}' +
    '.sst-btn{width:100%;padding:12px;border:none;border-radius:50px;background:#e36414;color:#fff;font-weight:700;font-size:14px;cursor:pointer;margin-top:6px}' +
    '.sst-cap{display:flex;align-items:center;gap:8px;margin:6px 0 10px}' +
    '.sst-cap-c{background:#09323d;color:#ffd166;font-family:monospace;font-size:16px;font-weight:900;letter-spacing:3px;padding:7px 12px;border-radius:10px;text-decoration:line-through}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var _cap = '', _otp = '', _tmp = null;

  function ensureUI() {
    if (document.getElementById('sstBg')) return;
    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div id="sstBg" class="sst-bg">' +
        '<div class="sst-box">' +
          '<button type="button" class="sst-x" id="sstCloseBtn">X</button>' +
          '<h3 id="sstH" style="text-align:center;margin:0;color:#09323d">Welcome Back</h3>' +
          '<div class="sst-tabs" id="sstTabs">' +
            '<button type="button" class="sst-tab act" id="tIn">Sign In</button>' +
            '<button type="button" class="sst-tab" id="tUp">Create Account</button>' +
          '</div>' +
          '<form id="fIn">' +
            '<input id="inC" class="sst-in" placeholder="Mobile Number or Email" required>' +
            '<input id="inP" type="password" class="sst-in" placeholder="Password" required>' +
            '<button class="sst-btn" type="submit">Sign In</button>' +
          '</form>' +
          '<form id="fUp" style="display:none">' +
            '<input id="upN" class="sst-in" placeholder="Full Name *" required>' +
            '<input id="upC" class="sst-in" placeholder="Mobile Number or Email *" required>' +
            '<input id="upD" type="date" class="sst-in" required>' +
            '<input id="upP" type="password" class="sst-in" placeholder="Create Password (min 6 chars) *" minlength="6" required>' +
            '<input id="upP2" type="password" class="sst-in" placeholder="Confirm Password *" minlength="6" required>' +
            '<div class="sst-cap">' +
              '<span class="sst-cap-c" id="capTxt">A7X9K</span>' +
              '<button type="button" id="sstCapBtn" style="padding:6px 10px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer">Refresh</button>' +
              '<input id="capIn" class="sst-in" style="margin:0" placeholder="Enter Captcha *" required>' +
            '</div>' +
            '<button class="sst-btn" type="submit">Verify &amp; Send OTP</button>' +
            '<div id="mUp" style="color:#dc2626;font-size:12px;margin-top:6px;text-align:center"></div>' +
          '</form>' +
          '<form id="fOtp" style="display:none">' +
            '<div style="background:#ecfdf5;padding:10px;border-radius:10px;text-align:center;font-size:13px;margin-bottom:10px">Your OTP Code: <strong id="otpShow"></strong></div>' +
            '<input id="otpIn" class="sst-in" placeholder="Enter 6-digit OTP *" maxlength="6" required>' +
            '<button class="sst-btn" type="submit">Verify OTP &amp; Complete Profile</button>' +
            '<div id="mOtp" style="color:#dc2626;font-size:12px;margin-top:6px;text-align:center"></div>' +
          '</form>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap.firstElementChild);

    var bg = document.getElementById('sstBg');
    bg.addEventListener('click', function (e) { if (e.target === bg) bg.classList.remove('open'); });
    document.getElementById('sstCloseBtn').addEventListener('click', function () { bg.classList.remove('open'); });
    document.getElementById('tIn').addEventListener('click', function () { sstTab('in'); });
    document.getElementById('tUp').addEventListener('click', function () { sstTab('up'); });
    document.getElementById('sstCapBtn').addEventListener('click', sstCap);

    document.getElementById('fUp').addEventListener('submit', function (e) {
      e.preventDefault();
      var p1 = document.getElementById('upP').value, p2 = document.getElementById('upP2').value;
      var cv = document.getElementById('capIn').value.trim().toUpperCase();
      if (p1 !== p2) { document.getElementById('mUp').textContent = 'Passwords do not match!'; return; }
      if (cv !== _cap) { document.getElementById('mUp').textContent = 'Wrong Captcha!'; sstCap(); return; }
      _tmp = { name: document.getElementById('upN').value.trim(), contact: document.getElementById('upC').value.trim(), dob: document.getElementById('upD').value, password: p1 };
      _otp = String(Math.floor(100000 + Math.random() * 900000));
      document.getElementById('fUp').style.display = 'none';
      document.getElementById('sstTabs').style.display = 'none';
      document.getElementById('fOtp').style.display = 'block';
      document.getElementById('sstH').textContent = 'Verify OTP';
      document.getElementById('otpShow').textContent = _otp;
    });

    document.getElementById('fOtp').addEventListener('submit', function (e) {
      e.preventDefault();
      if (document.getElementById('otpIn').value.trim() !== _otp) { document.getElementById('mOtp').textContent = 'Invalid OTP!'; return; }
      localStorage.setItem('sst_user', JSON.stringify(_tmp));
      localStorage.setItem('sst_reg', JSON.stringify(_tmp));
      sstNav(); bg.classList.remove('open');
    });

    document.getElementById('fIn').addEventListener('submit', function (e) {
      e.preventDefault();
      var c = document.getElementById('inC').value.trim();
      var reg = JSON.parse(localStorage.getItem('sst_reg') || 'null');
      var u = (reg && reg.contact === c) ? reg : { name: c.split('@')[0], contact: c };
      localStorage.setItem('sst_user', JSON.stringify(u));
      sstNav(); bg.classList.remove('open');
    });
  }

  function sstCap() {
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
    for (var i = 0; i < 5; i++) c += s.charAt(Math.floor(Math.random() * s.length));
    _cap = c; document.getElementById('capTxt').textContent = c;
  }

  function sstTab(t) {
    document.getElementById('fOtp').style.display = 'none';
    document.getElementById('sstTabs').style.display = 'flex';
    document.getElementById('tIn').className = t === 'in' ? 'sst-tab act' : 'sst-tab';
    document.getElementById('tUp').className = t === 'up' ? 'sst-tab act' : 'sst-tab';
    document.getElementById('fIn').style.display = t === 'in' ? 'block' : 'none';
    document.getElementById('fUp').style.display = t === 'up' ? 'block' : 'none';
    document.getElementById('sstH').textContent = t === 'up' ? 'Create Your Account' : 'Welcome Back';
    if (t === 'up') sstCap();
  }

  window.openSstAuth = function (t) {
    ensureUI();
    sstTab(t === 'up' || t === 'signup' ? 'up' : 'in');
    document.getElementById('sstBg').classList.add('open');
  };

  window.sstNav = function () {
    var slot = document.getElementById('sst-auth-slot');
    if (!slot) return;
    var u = JSON.parse(localStorage.getItem('sst_user') || 'null');
    if (u && u.name) {
      var fn = u.name.trim().split(' ')[0];
      slot.innerHTML = '<a href="profile.html" class="sst-pill"><span class="sst-av on">' + fn[0].toUpperCase() + '</span><span>' + fn + '</span></a>';
    } else {
      slot.innerHTML = '<button type="button" class="sst-pill" onclick="openSstAuth(\'in\')"><span class="sst-av">U</span><span>Sign In / Sign Up</span></button>';
    }
  };

  function boot() {
    ensureUI();
    window.sstNav();
    if (location.search.indexOf('auth=open') !== -1) {
      window.openSstAuth('in');
      history.replaceState({}, '', location.pathname);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  document.addEventListener('click', function (e) {
    var t = e.target.closest('a, button');
    if (!t || t.closest('#sstBg') || t.closest('#sst-auth-slot')) return;
    var h = (t.getAttribute('href') || '').toLowerCase(), tx = (t.textContent || '').toLowerCase().trim();
    if (h.indexOf('login') !== -1 || tx.indexOf('sign in') !== -1 || tx.indexOf('sign up') !== -1 || tx === 'login') {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.openSstAuth(tx.indexOf('up') !== -1 ? 'up' : 'in');
    }
  }, true);

