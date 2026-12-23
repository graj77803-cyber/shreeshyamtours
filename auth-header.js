(function () {
  if (window.__sstGlobalInit) return;
  window.__sstGlobalInit = true;

  var css = [
    '.sst-blur-bg{position:fixed;inset:0;z-index:9999999;background:rgba(9,50,61,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px;font-family:"Segoe UI",system-ui,sans-serif;}',
    '.sst-blur-bg.open{display:flex;}',
    '.sst-card{background:#fff;width:100%;max-width:400px;max-height:92vh;overflow-y:auto;border-radius:24px;padding:26px 22px 22px;position:relative;box-shadow:0 24px 60px rgba(9,50,61,.38);color:#1e293b;box-sizing:border-box;}',
    '.sst-card *{box-sizing:border-box;}',
    '.sst-close{position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;border:none;background:#f1f5f9;color:#64748b;font-size:16px;font-weight:700;cursor:pointer;}',
    '.sst-close:hover{background:#fee2e2;color:#dc2626;}',
    '.sst-badge{width:42px;height:42px;margin:0 auto 8px;border-radius:50%;background:linear-gradient(135deg,#0f4c5c,#1b6b80);color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;}',
    '.sst-tabs{display:flex;background:#f1f5f9;padding:4px;border-radius:50px;margin:14px 0;}',
    '.sst-tab{flex:1;padding:8px;border:none;border-radius:50px;background:transparent;font-size:13px;font-weight:700;cursor:pointer;color:#64748b;transition:.2s;}',
    '.sst-tab.act{background:#fff;color:#0f4c5c;box-shadow:0 2px 8px rgba(0,0,0,.1);}',
    '.sst-lbl{display:block;font-size:11.5px;font-weight:700;color:#09323d;margin:6px 0 3px 4px;text-align:left;}',
    '.sst-in{width:100%;padding:10px 13px;margin-bottom:8px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13.5px;background:#f8fafc;outline:none;}',
    '.sst-in:focus{background:#fff;border-color:#0f4c5c;}',
    '.sst-row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
    '.sst-cap-row{display:flex;align-items:center;gap:8px;margin-bottom:10px;}',
    '.sst-cap-box{background:#09323d;color:#ffd166;font-family:monospace;font-size:16px;font-weight:900;letter-spacing:3px;padding:7px 12px;border-radius:10px;text-decoration:line-through;user-select:none;}',
    '.sst-btn{width:100%;padding:12px;border:none;border-radius:50px;background:linear-gradient(135deg,#e36414,#f07b2d);color:#fff;font-weight:700;font-size:14px;cursor:pointer;margin-top:6px;box-shadow:0 8px 20px rgba(227,100,20,.25);}',
    '.sst-btn:hover{background:#c8520a;}',
    '.sst-err{color:#dc2626;font-size:12px;margin-top:6px;text-align:center;font-weight:600;}',
    '.sst-pill-btn{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;border-radius:50px;background:#fff;border:1.5px solid #0f4c5c;cursor:pointer;font-size:13px;font-weight:700;color:#09323d;text-decoration:none;}',
    '.sst-av-dot{width:26px;height:26px;border-radius:50%;background:#0f4c5c;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;}',
    '.sst-av-dot.on{background:#e36414;}'
  ].join('');

  var s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);

  var _cap = '', _otp = '', _tmp = null, _afterCallback = null;

  function buildModal() {
    if (document.getElementById('sstGlobalBg')) return;

    // Hide any old duplicate spgModal if present
    var oldModal = document.getElementById('spgModal');
    if (oldModal) oldModal.style.display = 'none';

    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div id="sstGlobalBg" class="sst-blur-bg">' +
        '<div class="sst-card">' +
          '<button type="button" class="sst-close" id="sstCloseX">X</button>' +
          '<div class="sst-badge">SS</div>' +
          '<h3 id="sstTitle" style="text-align:center;margin:0;color:#09323d;font-size:19px;">Welcome Back</h3>' +
          '<p id="sstSub" style="text-align:center;margin:4px 0 0;color:#64748b;font-size:12px;">Sign in once to unlock all Domestic &amp; International packages</p>' +
          '<div class="sst-tabs" id="sstTabBar">' +
            '<button type="button" class="sst-tab act" id="sstTabIn">Sign In</button>' +
            '<button type="button" class="sst-tab" id="sstTabUp">Create Account</button>' +
          '</div>' +
          '<form id="sstFormIn">' +
            '<label class="sst-lbl">Mobile Number or Email ID *</label>' +
            '<input id="sstInContact" class="sst-in" placeholder="Enter mobile or email" required>' +
            '<label class="sst-lbl">Password *</label>' +
            '<input id="sstInPass" type="password" class="sst-in" placeholder="Enter password" required>' +
            '<button class="sst-btn" type="submit">Sign In</button>' +
            '<div id="sstErrIn" class="sst-err"></div>' +
          '</form>' +
          '<form id="sstFormUp" style="display:none;">' +
            '<label class="sst-lbl">Full Name *</label>' +
            '<input id="sstUpName" class="sst-in" placeholder="Enter your full name" required>' +
            '<label class="sst-lbl">Mobile Number or Email ID *</label>' +
            '<input id="sstUpContact" class="sst-in" placeholder="e.g. 9850158460 or email@domain.com" required>' +
            '<label class="sst-lbl">Date of Birth (Birthday) *</label>' +
            '<input id="sstUpDob" type="date" class="sst-in" required>' +
            '<div class="sst-row2">' +
              '<div><label class="sst-lbl">Create Password *</label><input id="sstUpPass1" type="password" class="sst-in" placeholder="Min 6 chars" minlength="6" required></div>' +
              '<div><label class="sst-lbl">Confirm Password *</label><input id="sstUpPass2" type="password" class="sst-in" placeholder="Re-enter" minlength="6" required></div>' +
            '</div>' +
            '<label class="sst-lbl">Security Captcha *</label>' +
            '<div class="sst-cap-row">' +
              '<span class="sst-cap-box" id="sstCapCode">74920</span>' +
              '<button type="button" id="sstCapRefresh" style="padding:7px 10px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;font-weight:700;">↻</button>' +
              '<input id="sstCapInput" class="sst-in" style="margin:0;" placeholder="Enter code" required>' +
            '</div>' +
            '<button class="sst-btn" type="submit">Verify Captcha &amp; Send OTP</button>' +
            '<div id="sstErrUp" class="sst-err"></div>' +
          '</form>' +
          '<form id="sstFormOtp" style="display:none;">' +
            '<div style="background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:10px;border-radius:12px;text-align:center;font-size:13px;margin-bottom:10px;">' +
              'OTP Sent! Your Verification Code: <strong id="sstOtpCode"></strong>' +
            '</div>' +
            '<label class="sst-lbl">Enter 6-Digit OTP *</label>' +
            '<input id="sstOtpInput" class="sst-in" placeholder="Enter 6-digit OTP" maxlength="6" required>' +
            '<button class="sst-btn" type="submit">Verify OTP &amp; Complete Profile</button>' +
            '<div id="sstErrOtp" class="sst-err"></div>' +
          '</form>' +
        '</div>' +
      '</div>';

    document.body.appendChild(wrap.firstElementChild);

    var bg = document.getElementById('sstGlobalBg');
    bg.addEventListener('click', function (e) { if (e.target === bg) bg.classList.remove('open'); });
    document.getElementById('sstCloseX').addEventListener('click', function () { bg.classList.remove('open'); });
    document.getElementById('sstTabIn').addEventListener('click', function () { switchTab('in'); });
    document.getElementById('sstTabUp').addEventListener('click', function () { switchTab('up'); });
    document.getElementById('sstCapRefresh').addEventListener('click', genCap);

    document.getElementById('sstFormUp').addEventListener('submit', function (e) {
      e.preventDefault();
      var p1 = document.getElementById('sstUpPass1').value;
      var p2 = document.getElementById('sstUpPass2').value;
      var cv = document.getElementById('sstCapInput').value.trim().toUpperCase();
      var err = document.getElementById('sstErrUp');
      if (p1 !== p2) { err.textContent = 'Passwords do not match!'; return; }
      if (cv !== _cap) { err.textContent = 'Incorrect Captcha! Try again.'; genCap(); return; }
      err.textContent = '';
      _tmp = {
        name: document.getElementById('sstUpName').value.trim(),
        contact: document.getElementById('sstUpContact').value.trim(),
        dob: document.getElementById('sstUpDob').value,
        password: p1
      };
      _otp = String(Math.floor(100000 + Math.random() * 900000));
      document.getElementById('sstFormUp').style.display = 'none';
      document.getElementById('sstTabBar').style.display = 'none';
      document.getElementById('sstFormOtp').style.display = 'block';
      document.getElementById('sstTitle').textContent = 'Verify OTP';
      document.getElementById('sstOtpCode').textContent = _otp;
    });

    document.getElementById('sstFormOtp').addEventListener('submit', function (e) {
      e.preventDefault();
      if (document.getElementById('sstOtpInput').value.trim() !== _otp) {
        document.getElementById('sstErrOtp').textContent = 'Invalid OTP! Please enter the 6-digit code shown above.';
        return;
      }
      completeLogin(_tmp);
    });

    document.getElementById('sstFormIn').addEventListener('submit', function (e) {
      e.preventDefault();
      var c = document.getElementById('sstInContact').value.trim();
      var reg = JSON.parse(localStorage.getItem('sst_reg') || 'null');
      var u = (reg && reg.contact === c) ? reg : { name: c.split('@')[0], contact: c };
      completeLogin(u);
    });
  }

  function completeLogin(userObj) {
    localStorage.setItem('sst_user', JSON.stringify(userObj));
    localStorage.setItem('sst_reg', JSON.stringify(userObj));
    // Also sync with old spg keys so existing destination cards unlock automatically
