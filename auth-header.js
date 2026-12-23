// Shree Shyam Avenue - Modern Glassmorphic Auth Modal & Header Profile System
(function () {
  // 1. Inject Professional Styles
  const style = document.createElement('style');
  style.innerHTML = `
    :root {
      --sst-primary: #0f4c5c;
      --sst-primary-dark: #09323d;
      --sst-accent: #e36414;
      --sst-accent-hover: #c8520a;
      --sst-sand: #fbf9f5;
      --sst-text: #1e293b;
      --sst-muted: #64748b;
    }

    /* Top-Right Floating Profile / Auth Pill */
    .sst-nav-auth-wrap {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    .sst-profile-pill {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 6px 14px 6px 6px;
      border-radius: 50px;
      background: #ffffff;
      border: 1.5px solid rgba(15, 76, 92, 0.15);
      box-shadow: 0 4px 14px rgba(9, 50, 61, 0.08);
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
      text-decoration: none;
      color: var(--sst-primary-dark);
      font-size: 13px;
      font-weight: 700;
    }

    .sst-profile-pill:hover {
      transform: translateY(-1.5px);
      border-color: var(--sst-primary);
      box-shadow: 0 8px 20px rgba(15, 76, 92, 0.14);
    }

    .sst-avatar-circle {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--sst-primary), #1b6b80);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 800;
      flex-shrink: 0;
    }

    .sst-avatar-circle.logged-in {
      background: linear-gradient(135deg, var(--sst-accent), #f07b2d);
    }

    /* Full-Screen Frosted Blur Overlay */
    .sst-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 99999;
      background: rgba(9, 50, 61, 0.42);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.32s ease, visibility 0.32s ease;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    }

    .sst-modal-backdrop.active {
      opacity: 1;
      visibility: visible;
    }

    /* Smooth Floating Auth Card */
    .sst-modal-card {
      background: rgba(255, 255, 255, 0.98);
      width: 100%;
      max-width: 410px;
      max-height: 92vh;
      overflow-y: auto;
      border-radius: 26px;
      padding: 28px 24px 24px;
      box-shadow: 0 28px 70px rgba(9, 50, 61, 0.32);
      border: 1px solid rgba(255, 255, 255, 0.9);
      position: relative;
      transform: translateY(24px) scale(0.96);
      transition: transform 0.38s cubic-bezier(0.16, 1, 0.3, 1);
      color: var(--sst-text);
    }

    .sst-modal-backdrop.active .sst-modal-card {
      transform: translateY(0) scale(1);
    }

    .sst-modal-close {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: var(--sst-muted);
      font-size: 18px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: 0.2s;
    }

    .sst-modal-close:hover {
      background: #fee2e2;
      color: #dc2626;
    }

    .sst-brand-badge {
      width: 44px;
      height: 44px;
      margin: 0 auto 10px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--sst-primary), #1b6b80);
      color: #fff;
      font-weight: 800;
      font-size: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 16px rgba(15, 76, 92, 0.22);
    }

    .sst-modal-title {
      text-align: center;
      margin: 0 0 4px;
      font-size: 20px;
      font-weight: 800;
      color: var(--sst-primary-dark);
    }

    .sst-modal-sub {
      text-align: center;
      margin: 0 0 18px;
      font-size: 12.5px;
      color: var(--sst-muted);
    }

    /* Segmented Pill Switcher */
    .sst-auth-tabs {
      display: flex;
      background: #f1f5f9;
      padding: 4px;
      border-radius: 50px;
      margin-bottom: 18px;
    }

    .sst-auth-tab {
      flex: 1;
      padding: 9px 12px;
      border: none;
      border-radius: 50px;
      background: transparent;
      font-size: 13px;
      font-weight: 700;
      color: var(--sst-muted);
      cursor: pointer;
      transition: all 0.25s ease;
    }

    .sst-auth-tab.active {
      background: #ffffff;
      color: var(--sst-primary);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
    }

    /* Form Controls */
    .sst-field {
      margin-bottom: 11px;
      text-align: left;
    }

    .sst-field label {
      display: block;
      font-size: 11.5px;
      font-weight: 700;
      color: var(--sst-primary-dark);
      margin-bottom: 4px;
      padding-left: 4px;
    }

    .sst-input {
      width: 100%;
      padding: 11px 14px;
      border: 1.5px solid #e2e8f0;
      border-radius: 14px;
      font-size: 13.5px;
      background: #f8fafc;
      color: var(--sst-text);
      outline: none;
      transition: all 0.2s ease;
    }

    .sst-input:focus {
      background: #ffffff;
      border-color: var(--sst-primary);
      box-shadow: 0 0 0 3px rgba(15, 76, 92, 0.1);
    }

    .sst-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    /* Captcha Box */
    .sst-captcha-box {
      display: flex;
      align-items: center;
      gap: 8px;
      background: #f1f5f9;
      padding: 8px 10px;
      border-radius: 14px;
      margin-bottom: 11px;
    }

    .sst-captcha-code {
      font-family: 'Courier New', monospace;
      font-size: 17px;
      font-weight: 900;
      letter-spacing: 3px;
      background: linear-gradient(135deg, #09323d, #0f4c5c);
      color: #ffd166;
      padding: 6px 12px;
      border-radius: 10px;
      user-select: none;
      text-decoration: line-through;
    }

    .sst-refresh-btn {
      border: none;
      background: #ffffff;
      color: var(--sst-primary);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: bold;
      box-shadow: 0 2px 6px rgba(0,0,0,0.08);
    }

    .sst-primary-btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 50px;
      background: linear-gradient(135deg, var(--sst-accent), #f07b2d);
      color: #ffffff;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 6px;
      box-shadow: 0 8px 20px rgba(227, 100, 20, 0.26);
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .sst-primary-btn:hover {
      background: var(--sst-accent-hover);
      transform: translateY(-1px);
    }

    .sst-msg {
      font-size: 12px;
      margin-top: 8px;
      text-align: center;
      font-weight: 600;
    }
    .sst-msg.err { color: #dc2626; }
    .sst-msg.ok { color: #16a34a; }

    .sst-otp-badge {
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      color: #065f46;
      padding: 10px;
      border-radius: 12px;
      font-size: 12.5px;
      margin-bottom: 12px;
      text-align: center;
    }
  `;
  document.head.appendChild(style);

  // State variables
  let currentCaptcha = '';
  let generatedOtp = '';
  let pendingSignupData = null;
  let pendingRedirect = null;

  // 2. Build Frosted Blur Modal HTML
  function ensureModal() {
    if (document.getElementById('sstAuthBackdrop')) return;

    const modalHTML = `
      <div class="sst-modal-backdrop" id="sstAuthBackdrop">
        <div class="sst-modal-card">
          <button class="sst-modal-close" onclick="closeSstAuth()" title="Close">&times;</button>
          <div class="sst-brand-badge">SS</div>
          <h3 class="sst-modal-title" id="sstModalHeading">Welcome Back</h3>
          <p class="sst-modal-sub" id="sstModalSub">Sign in to access full destination guides & bookings</p>

          <div class="sst-auth-tabs" id="sstTabSwitch">
            <button type="button" class="sst-auth-tab active" id="btnTabSignIn" onclick="switchSstTab('signin')">Sign In</button>
            <button type="button" class="sst-auth-tab" id="btnTabSignUp" onclick="switchSstTab('signup')">Create Account</button>
          </div>

          <!-- SIGN IN FORM -->
          <form id="sstSignInForm" onsubmit="handleSstSignIn(event)">
            <div class="sst-field">
              <label>Mobile Number or Email ID</label>
              <input type="text" id="siContact" class="sst-input" placeholder="Enter mobile or email" required>
            </div>
            <div class="sst-field">
              <label>Password</label>
              <input type="password" id="siPassword" class="sst-input" placeholder="Enter your password" required>
            </div>
            <button type="submit" class="sst-primary-btn">Sign In</button>
            <div id="siMsg" class="sst-msg"></div>
          </form>

          <!-- SIGN UP STEP 1: DETAILS + CAPTCHA -->
          <form id="sstSignUpForm" style="display:none;" onsubmit="handleSstSignUpStep1(event)">
            <div class="sst-field">
              <label>Full Name *</label>
              <input type="text" id="suName" class="sst-input" placeholder="Enter your full name" required>
            </div>

            <div class="sst-field">
              <label>Mobile Number or Email ID *</label>
              <input type="text" id="suContact" class="sst-input" placeholder="e.g. 9850158460 or email@domain.com" required>
            </div>

            <div class="sst-field">
              <label>Date of Birth (Birthday) *</label>
              <input type="date" id="suDob" class="sst-input" required>
            </div>

            <div class="sst-row-2">
              <div class="sst-field">
              window.addEventListener('DOMContentLoaded', function () {
  ensureModal();
  renderTopRightProfile();

  // अगर कोई login.html से रीडायरेक्ट होकर आया है, तो पॉपअप अपने आप खोलें
  if (window.location.search.includes('auth=open')) {
    openSstAuth('signin');
    // URL को साफ कर दें ताकि रिफ्रेश करने पर बार-बार पॉपअप न खुले
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  document.querySelectorAll('a[href*="login.html"]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openSstAuth('signin');
    });
  });
});

