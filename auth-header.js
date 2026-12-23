(function () {
  var css = ':root{--sst-p:#0f4c5c;--sst-pd:#09323d;--sst-a:#e36414;--sst-ah:#c8520a;--sst-t:#1e293b;--sst-m:#64748b;}' +
    '.sst-pill{display:inline-flex;align-items:center;gap:9px;padding:6px 15px 6px 6px;border-radius:50px;background:#fff;border:1.5px solid rgba(15,76,92,.18);box-shadow:0 4px 14px rgba(9,50,61,.08);cursor:pointer;transition:.25s;text-decoration:none;color:var(--sst-pd);font-family:sans-serif;font-size:13px;font-weight:700;}' +
    '.sst-pill:hover{transform:translateY(-1px);border-color:var(--sst-p);}' +
    '.sst-av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--sst-p),#1b6b80);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0;}' +
    '.sst-av.on{background:linear-gradient(135deg,var(--sst-a),#f07b2d);}' +
    '.sst-bg{position:fixed;inset:0;z-index:999999;background:rgba(9,50,61,.52);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px;font-family:sans-serif;}' +
    '.sst-bg.open{display:flex;}' +
    '.sst-box{background:#fff;width:100%;max-width:400px;max-height:92vh;overflow-y:auto;border-radius:26px;padding:26px 22px 22px;box-shadow:0 28px 70px rgba(9,50,61,.35);position:relative;color:var(--sst-t);box-sizing:border-box;}' +
    '.sst-box *{box-sizing:border-box;}' +
    '.sst-x{position:absolute;top:15px;right:15px;width:32px;height:32px;border-radius:50%;border:none;background:#f1f5f9;color:var(--sst-m);font-size:16px;font-weight:bold;cursor:pointer;}' +
    '.sst-x:hover{background:#fee2e2;color:#dc2626;}' +
    '.sst-logo{width:44px;height:44px;margin:0 auto 8px;border-radius:50%;background:linear-gradient(135deg,var(--sst-p),#1b6b80);color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;}' +
    '.sst-h{text-align:center;margin:0 0 4px;font-size:20px;font-weight:800;color:var(--sst-pd);}' +
    '.sst-s{text-align:center;margin:0 0 16px;font-size:12.5px;color:var(--sst-m);}' +
    '.sst-tabs{display:flex;background:#f1f5f9;padding:4px;border-radius:50px;margin-bottom:16px;}' +
    '.sst-tab{flex:1;padding:9px;border:none;border-radius:50px;background:transparent;font-size:13px;font-weight:700;color:var(--sst-m);cursor:pointer;}' +
    '.sst-tab.act{background:#fff;color:var(--sst-p);box-shadow:0 3px 10px rgba(0,0,0,.08);}' +
    '.sst-f{margin-bottom:10px;text-align:left;}' +
    '.sst-f label{display:block;font-size:11.5px;font-weight:700;color:var(--sst-pd);margin-bottom:4px;padding-left:4px;}' +
    '.sst-in{width:100%;padding:10px 13px;border:1.5px solid #e2e8f0;border-radius:13px;font-size:13.5px;background:#f8fafc;color:var(--sst-t);outline:none;}' +
    '.sst-in:focus{background:#fff;border-color:var(--sst-p);}' +
    '.sst-r2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}' +
    '.sst-cap{display:flex;align-items:center;gap:8px;background:#f1f5f9;padding:7px 10px;border-radius:13px;}' +
    '.sst-cap-c{font-family:monospace;font-size:16px;font-weight:900;letter-spacing:3px;background:#09323d;color:#ffd166;padding:6px 11px;border-radius:9px;user-select:none;text-decoration:line-through;}' +
    '.sst-rf{border:none;background:#fff;color:var(--sst-p);width:30px;height:30px;border-radius:50%;cursor:pointer;font-weight:bold;}' +
    '.sst-btn{width:100%;padding:12px;border:none;border-radius:50px;background:linear-gradient(135deg,var(--sst-a),#f07b2d);color:#fff;font-size:14px;font-weight:700;cursor:pointer;margin-top:6px;}' +
    '.sst-btn:hover{background:var(--sst-ah);}' +
    '.sst-msg{font-size:12px;margin-top:8px;text-align:center;font-weight:600;color:#dc2626;}' +
    '.sst-otp{background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:10px;border-radius:12px;font-size:12.5px;margin-bottom:12px;text-align:center;}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var cap = '', otp = '', tmpUser = null;

  function mk(t, p, ch) {
    var n = document.createElement(t);
    if (p) {
      for (var k in p) {
        if (k === 'cls') n.className = p[k];
        else if (k === 'txt') n.textContent = p[k];
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2).toLowerCase(), p[k]);
        else n.setAttribute(k, p[k]);
      }
    }
    if (ch) {
      for (var i = 0; i < ch.length; i++) {
        n.appendChild(typeof ch[i] === 'string' ? document.createTextNode(ch[i]) : ch[i]);
      }
    }
    return n;
  }

  function fw(lbl, inp) {
    return mk('div', { cls: 'sst-f' }, [mk('label', { txt: lbl }), inp]);
  }

  function build() {
    if (document.getElementById('sstBg')) return;
    var bg = mk('div', { id: 'sstBg', cls: 'sst-bg', onClick: function (e) { if (e.target === bg) closeM(); } });
    var box = mk('div', { cls: 'sst-box' });

    var t1 = mk('button', { type: 'button', id: 'sstT1', cls: 'sst-tab act', txt: 'Sign In', onClick: function () { tab('in'); } });
    var t2 = mk('button', { type: 'button', id: 'sstT2', cls: 'sst-tab', txt: 'Create Account', onClick: function () { tab('up'); } });
    var tabs = mk('div', { id: 'sstTabs', cls: 'sst-tabs' }, [t1, t2]);

    var inC = mk('input', { type: 'text', id: 'inC', cls: 'sst-in', placeholder: 'Mobile number or Email', required: 'true' });
    var inP = mk('input', { type: 'password', id: 'inP', cls: 'sst-in', placeholder: 'Password', required: 'true' });
    var fIn = mk('form', { id: 'sstFIn', onSubmit: doSignIn }, [
      fw('Mobile Number or Email ID', inC),
      fw('Password', inP),
      mk('button', { type: 'submit', cls: 'sst-btn', txt: 'Sign In' }),
      mk('div', { id: 'mIn', cls: 'sst-msg' })
    ]);

    var upN = mk('input', { type: 'text', id: 'upN', cls: 'sst-in', placeholder: 'Full Name', required: 'true' });
    var upC = mk('input', { type: 'text', id: 'upC', cls: 'sst-in', placeholder: 'Mobile or Email ID', required: 'true' });
    var upD = mk('input', { type: 'date', id: 'upD', cls: 'sst-in', required: 'true' });
    var upP = mk('input', { type: 'password', id: 'upP', cls: 'sst-in', placeholder: 'Min 6 chars', minlength: '6', required: 'true' });
    var upP2 = mk('input', { type: 'password', id: 'upP2', cls: 'sst-in', placeholder: 'Confirm password', minlength: '6', required: 'true' });
    var capIn = mk('input', { type: 'text', id: 'capIn', cls: 'sst-in', placeholder: 'Enter code', required: 'true' });
    var capRow = mk('div', { cls: 'sst-cap' }, [
      mk('span', { id: 'capTxt', cls: 'sst-cap-c', txt: 'A7X9K' }),
      mk('button', { type: 'button', cls: 'sst-rf', txt: 'R', onClick: newCap }),
      capIn
    ]);
    var fUp = mk('form', { id: 'sstFUp', style: 'display:none;', onSubmit: doSignUp1 }, [
      fw('Full Name *', upN),
      fw('Mobile Number or Email ID *', upC),
      fw('Date of Birth (Birthday) *', upD),
      mk('div', { cls: 'sst-r2' }, [fw('Create Password *', upP), fw('Confirm Password *', upP2)]),
      fw('Captcha Verification *', capRow),
      mk('button', { type: 'submit', cls: 'sst-btn', txt: 'Verify & Send OTP' }),
      mk('div', { id: 'mUp', cls: 'sst-msg' })
    ]);

    var otpIn = mk('input', { type: 'text', id: 'otpIn', cls: 'sst-in', placeholder: 'Enter 6-digit OTP', maxlength: '6', required: 'true' });
    var fOtp = mk('form', { id: 'sstFOtp', style: 'display:none;', onSubmit: doOtp }, [
      mk('div', { cls: 'sst-otp' }, ['OTP Sent! Code: ', mk('strong', { id: 'otpShow', txt: '000000' })]),
      fw('Enter 6-Digit OTP *', otpIn),
      mk('button', { type: 'submit', cls: 'sst-btn', txt: 'Verify OTP & Complete Profile' }),
      mk('div', { id: 'mOtp', cls: 'sst-msg' })
    ]);

    box.appendChild(mk('button', { type: 'button', cls: 'sst-x', txt: 'X', onClick: closeM }));
    box.appendChild(mk('div', { cls: 'sst-logo', txt: 'SS' }));
    box.appendChild(mk('h3', { id: 'sstH', cls: 'sst-h', txt: 'Welcome Back' }));
    box.appendChild(mk('p', { id: 'sstS', cls: 'sst-s', txt: 'Sign in to access full destination guides & bookings' }));
    box.appendChild(tabs);
    box.appendChild(fIn);
    box.appendChild(fUp);
    box.appendChild(fOtp);
    bg.appendChild(box);
    document.body.appendChild(bg);
  }

  function newCap() {
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
    for (var i = 0; i < 5; i++) c += s.charAt(Math.floor(Math.random() * s.length));
    cap = c;
    var el = document.getElementById('capTxt');
    if (el) el.textContent = c;
  }

  function tab(t) {
    document.getElementById('sstFOtp').style.display = 'none';
    document.getElementById('sstTabs').style.display = 'flex';
    document.getElementById('mIn').textContent = '';
    document.getElementById('mUp').textContent = '';
    if (t === 'up') {
      document.getElementById('sstT2').className = 'sst-tab act';
      document.getElementById('sstT1').className = 'sst-tab';
      document.getElementById('sstFIn').style.display = 'none';
      document.getElementById('sstFUp').style.display = 'block';
      document.getElementById('sstH').textContent = 'Create Your Account';
      document.getElementById('sstS').textContent = 'Join Shree Shyam Avenue for personalized trips';
      newCap();
    } else {
      document.getElementById('sstT1').className = 'sst-tab act';
      document.getElementById('sstT2').className = 'sst-tab';
      document.getElementById('sstFUp').style.display = 'none';
      document.getElementById('sstFIn').style.display = 'block';
      document.getElementById('sstH').textContent = 'Welcome Back';
      document.getElementById('sstS').textContent = 'Sign in to access full destination guides & bookings';
    }
  }

  window.openSstAuth = function (t) {
    build();
    tab(t === 'signup' || t === 'up' ? 'up' : 'in');
    document.getElementById('sstBg').classList.add('open');
  };

  function closeM() {
    var b = document.getElementById('sstBg');
    if (b) b.classList.remove('open');
  }

  function doSignUp1(e) {
