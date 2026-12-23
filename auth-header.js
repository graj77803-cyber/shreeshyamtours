(function () {
  var css = [
    ':root{--sst-primary:#0f4c5c;--sst-primary-dark:#09323d;--sst-accent:#e36414;--sst-accent-hover:#c8520a;--sst-text:#1e293b;--sst-muted:#64748b;}',
    '.sst-profile-pill{display:inline-flex;align-items:center;gap:9px;padding:6px 15px 6px 6px;border-radius:50px;background:#fff;border:1.5px solid rgba(15,76,92,.18);box-shadow:0 4px 14px rgba(9,50,61,.08);cursor:pointer;transition:.25s;text-decoration:none;color:var(--sst-primary-dark);font-family:"Segoe UI",system-ui,sans-serif;font-size:13px;font-weight:700;}',
    '.sst-profile-pill:hover{transform:translateY(-1px);border-color:var(--sst-primary);box-shadow:0 8px 20px rgba(15,76,92,.15);}',
    '.sst-avatar-circle{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--sst-primary),#1b6b80);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0;}',
    '.sst-avatar-circle.logged-in{background:linear-gradient(135deg,var(--sst-accent),#f07b2d);}',
    '.sst-modal-backdrop{position:fixed;inset:0;z-index:999999;background:rgba(9,50,61,.48);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease;font-family:"Segoe UI",system-ui,sans-serif;}',
    '.sst-modal-backdrop.active{opacity:1;visibility:visible;}',
    '.sst-modal-card{background:#fff;width:100%;max-width:410px;max-height:92vh;overflow-y:auto;border-radius:26px;padding:28px 24px 24px;box-shadow:0 28px 70px rgba(9,50,61,.35);position:relative;transform:translateY(20px) scale(.96);transition:transform .35s cubic-bezier(.16,1,.3,1);color:var(--sst-text);box-sizing:border-box;}',
    '.sst-modal-backdrop.active .sst-modal-card{transform:translateY(0) scale(1);}',
    '.sst-modal-card *{box-sizing:border-box;}',
    '.sst-modal-close{position:absolute;top:16px;right:16px;width:32px;height:32px;border-radius:50%;border:none;background:#f1f5f9;color:var(--sst-muted);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;}',
    '.sst-modal-close:hover{background:#fee2e2;color:#dc2626;}',
    '.sst-brand-badge{width:44px;height:44px;margin:0 auto 10px;border-radius:50%;background:linear-gradient(135deg,var(--sst-primary),#1b6b80);color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;justify-content:center;}',
    '.sst-modal-title{text-align:center;margin:0 0 4px;font-size:20px;font-weight:800;color:var(--sst-primary-dark);}',
    '.sst-modal-sub{text-align:center;margin:0 0 18px;font-size:12.5px;color:var(--sst-muted);}',
    '.sst-auth-tabs{display:flex;background:#f1f5f9;padding:4px;border-radius:50px;margin-bottom:18px;}',
    '.sst-auth-tab{flex:1;padding:9px 12px;border:none;border-radius:50px;background:transparent;font-size:13px;font-weight:700;color:var(--sst-muted);cursor:pointer;transition:.25s;}',
    '.sst-auth-tab.active{background:#fff;color:var(--sst-primary);box-shadow:0 3px 10px rgba(0,0,0,.08);}',
    '.sst-field{margin-bottom:11px;text-align:left;}',
    '.sst-field label{display:block;font-size:11.5px;font-weight:700;color:var(--sst-primary-dark);margin-bottom:4px;padding-left:4px;}',
    '.sst-input{width:100%;padding:11px 14px;border:1.5px solid #e2e8f0;border-radius:14px;font-size:13.5px;background:#f8fafc;color:var(--sst-text);outline:none;transition:.2s;}',
    '.sst-input:focus{background:#fff;border-color:var(--sst-primary);box-shadow:0 0 0 3px rgba(15,76,92,.1);}',
    '.sst-row-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;}',
    '.sst-captcha-box{display:flex;align-items:center;gap:8px;background:#f1f5f9;padding:8px 10px;border-radius:14px;}',
    '.sst-captcha-code{font-family:monospace;font-size:17px;font-weight:900;letter-spacing:3px;background:linear-gradient(135deg,#09323d,#0f4c5c);color:#ffd166;padding:6px 12px;border-radius:10px;user-select:none;text-decoration:line-through;}',
    '.sst-refresh-btn{border:none;background:#fff;color:var(--sst-primary);width:32px;height:32px;border-radius:50%;cursor:pointer;font-weight:bold;box-shadow:0 2px 6px rgba(0,0,0,.08);flex-shrink:0;}',
    '.sst-primary-btn{width:100%;padding:12px;border:none;border-radius:50px;background:linear-gradient(135deg,var(--sst-accent),#f07b2d);color:#fff;font-size:14px;font-weight:700;cursor:pointer;margin-top:6px;box-shadow:0 8px 20px rgba(227,100,20,.26);}',
    '.sst-primary-btn:hover{background:var(--sst-accent-hover);}',
    '.sst-msg{font-size:12px;margin-top:8px;text-align:center;font-weight:600;}',
    '.sst-msg.err{color:#dc2626;}',
    '.sst-otp-badge{background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:10px;border-radius:12px;font-size:12.5px;margin-bottom:12px;text-align:center;}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var currentCaptcha = '';
  var generatedOtp = '';
  var pendingSignupData = null;
  var pendingRedirect = null;

  function createEl(tag, props, kids) {
    var node = document.createElement(tag);
    if (props) {
      for (var k in props) {
        if (k === 'className') node.className = props[k];
        else if (k === 'text') node.textContent = props[k];
        else if (k.indexOf('on') === 0) node.addEventListener(k.slice(2).toLowerCase(), props[k]);
        else node.setAttribute(k, props[k]);
      }
    }
    if (kids) {
      for (var i = 0; i < kids.length; i++) {
        var c = kids.slice(i, i + 1).pop();
        if (typeof c === 'string') node.appendChild(document.createTextNode(c));
        else if (c) node.appendChild(c);
      }
    }
    return node;
  }

  function fieldWrap(labelTxt, inputNode) {
    return createEl('div', { className: 'sst-field' }, [
      createEl('label', { text: labelTxt }),
      inputNode
    ]);
  }

  function buildModal() {
    if (document.getElementById('sstAuthBackdrop')) return;

    var backdrop = createEl('div', { id: 'sstAuthBackdrop', className: 'sst-modal-backdrop' });
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) window.closeSstAuth();
    });

    var card = createEl('div', { className: 'sst-modal-card' });
    var closeBtn = createEl('button', { type: 'button', className: 'sst-modal-close', text: 'X', onClick: function () { window.closeSstAuth(); } });
    var badge = createEl('div', { className: 'sst-brand-badge', text: 'SS' });
    var title = createEl('h3', { id: 'sstModalHeading', className: 'sst-modal-title', text: 'Welcome Back' });
    var sub = createEl('p', { id: 'sstModalSub', className: 'sst-modal-sub', text: 'Sign in to access full destination guides & bookings' });

    var tabSignIn = createEl('button', { type: 'button', id: 'btnTabSignIn', className: 'sst-auth-tab active', text: 'Sign In', onClick: function () { window.switchSstTab('signin'); } });
    var tabSignUp = createEl('button', { type: 'button', id: 'btnTabSignUp', className: 'sst-auth-tab', text: 'Create Account', onClick: function () { window.switchSstTab('signup'); } });
    var tabs = createEl('div', { id: 'sstTabSwitch', className: 'sst-auth-tabs' }, [tabSignIn, tabSignUp]);

    var siContact = createEl('input', { type: 'text', id: 'siContact', className: 'sst-input', placeholder: 'Enter mobile or email', required: 'true' });
    var siPass = createEl('input', { type: 'password', id: 'siPassword', className: 'sst-input', placeholder: 'Enter your password', required: 'true' });
    var siMsg = createEl('div', { id: 'siMsg', className: 'sst-msg' });
    var signInForm = createEl('form', { id: 'sstSignInForm', onSubmit: handleSignIn }, [
      fieldWrap('Mobile Number or Email ID', siContact),
      fieldWrap('Password', siPass),
      createEl('button', { type: 'submit', className: 'sst-primary-btn', text: 'Sign In' }),
      siMsg
    ]);

    var suName = createEl('input', { type: 'text', id: 'suName', className: 'sst-input', placeholder: 'Enter your full name', required: 'true' });
    var suContact = createEl('input', { type: 'text', id: 'suContact', className: 'sst-input', placeholder: 'Mobile number or Email ID', required: 'true' });
    var suDob = createEl('input', { type: 'date', id: 'suDob', className: 'sst-input', required: 'true' });
    var suPass = createEl('input', { type: 'password', id: 'suPass', className: 'sst-input', placeholder: 'Min 6 chars', minlength: '6', required: 'true' });
    var suConfirm = createEl('input', { type: 'password', id: 'suConfirmPass', className: 'sst-input', placeholder: 'Re-enter password', minlength: '6', required: 'true' });

    var captchaText = createEl('span', { id: 'sstCaptchaText', className: 'sst-captcha-code', text: 'A7X9K' });
    var refreshBtn = createEl('button', { type: 'button', className: 'sst-refresh-btn', text: 'R', onClick: function () { window.refreshSstCaptcha(); } });
    var captchaInput = createEl('input', { type: 'text', id: 'suCaptchaInput', className: 'sst-input', placeholder: 'Enter code', required: 'true' });
    var captchaBox = createEl('div', { className: 'sst-captcha-box' }, [captchaText, refreshBtn, captchaInput]);
    var suMsg = createEl('div', { id: 'suMsg', className: 'sst-msg' });

    var signUpForm = createEl('form', { id: 'sstSignUpForm', style: 'display:none;', onSubmit: handleSignUpStep1 }, [
      fieldWrap('Full Name *', suName),
      fieldWrap('Mobile Number or Email ID *', suContact),
      fieldWrap('Date of Birth (Birthday) *', suDob),
      createEl('div', { className: 'sst-row-2' }, [
        fieldWrap('Create Password *', suPass),
        fieldWrap('Confirm Password *', suConfirm)
      ]),
      createEl('div', { className: 'sst-field' }, [
        createEl('label', { text: 'Security Captcha Verification *' }),
        captchaBox
      ]),
      createEl('button', { type: 'submit', className: 'sst-primary-btn', text: 'Verify & Send OTP' }),
      suMsg
    ]);

