/* ==========================================================================
   SHREE SHYAM TOURS - 100% WORKING GLOBAL AUTH & CUSTOMER CODE
   ========================================================================== */

(function() {
  // 1. CSS जोड़ना
  const style = document.createElement("style");
  style.textContent = `
    #sstGlobalProfileBar {
      position: fixed;
      top: 102px;
      right: 24px;
      z-index: 999999;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
    @media (max-width: 820px) {
      #sstGlobalProfileBar {
        top: auto;
        bottom: 20px;
        right: 20px;
      }
    }
    .sst-code-pill {
      background: #10233f;
      color: #ffffff;
      border: 2px solid #e0a541;
      padding: 9px 18px;
      border-radius: 50px;
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
      text-decoration: none;
      transition: transform 0.2s ease;
    }
    .sst-code-pill:hover {
      transform: translateY(-2px);
      background: #1a365d;
    }
    .sst-code-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #22c55e;
      display: inline-block;
    }
    .sst-quick-modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.78);
      backdrop-filter: blur(5px);
      z-index: 1000000;
      align-items: center;
      justify-content: center;
      padding: 15px;
      font-family: 'Segoe UI', Roboto, sans-serif;
    }
    .sst-quick-box {
      background: #ffffff;
      width: 100%;
      max-width: 420px;
      border-radius: 16px;
      padding: 22px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.35);
      color: #0f172a;
    }
    .sst-quick-box label { display: block; margin-top: 10px; margin-bottom: 4px; font-size: 0.82rem; font-weight: 600; color: #334155; }
    .sst-quick-box input { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.9rem; box-sizing: border-box; }
    .sst-cap-row { display: flex; gap: 8px; align-items: center; margin-top: 4px; }
    .sst-cap-code { background: #f1f5f9; padding: 8px 14px; border-radius: 8px; font-weight: 800; letter-spacing: 3px; border: 1px dashed #94a3b8; user-select: none; }
    .sst-quick-btn { width: 100%; margin-top: 16px; padding: 11px; background: #10233f; color: #fff; border: none; border-radius: 10px; font-weight: 700; cursor: pointer; font-size: 0.92rem; }
    .sst-otp-box { background: #eff6ff; border: 1px solid #bfdbfe; padding: 12px; border-radius: 10px; font-size: 0.85rem; margin-bottom: 12px; color: #1e3a8a; }
  `;
  document.head.appendChild(style);

  let sstCapNum = "";
  let sstOtpNum = "";

  window.genSstCap = function() {
    sstCapNum = Math.floor(10000 + Math.random() * 90000).toString();
    const el = document.getElementById("sstCapDisplay");
    if (el) el.textContent = sstCapNum;
  };

  window.sstCheckCap = function(e) {
    e.preventDefault();
    if (document.getElementById("sstCapInput").value.trim() !== sstCapNum) {
      const err = document.getElementById("sstErr1");
      err.textContent = "Invalid Captcha! Please try again.";
      err.style.display = "block";
      window.genSstCap();
      return;
    }
    document.getElementById("sstErr1").style.display = "none";
    sstOtpNum = Math.floor(100000 + Math.random() * 900000).toString();
    document.getElementById("sstShowContact").textContent = document.getElementById("qContact").value.trim();
    document.getElementById("sstDemoOtp").textContent = sstOtpNum;
    document.getElementById("sstStep1").style.display = "none";
    document.getElementById("sstStep2").style.display = "block";
  };

  window.sstCheckOtp = function(e) {
    e.preventDefault();
    if (document.getElementById("sstOtpInput").value.trim() !== sstOtpNum) {
      const err = document.getElementById("sstErr2");
      err.textContent = "Wrong OTP! Enter the 6-digit OTP shown above.";
      err.style.display = "block";
      return;
    }
    const newCustomerCode = "SST-" + Math.floor(100000 + Math.random() * 900000);
    const userObj = {
      code: newCustomerCode,
      name: document.getElementById("qName").value.trim(),
      contact: document.getElementById("qContact").value.trim(),
      city: document.getElementById("qCity").value.trim(),
      zip: document.getElementById("qZip").value.trim(),
      loginTime: new Date().toLocaleDateString("en-IN")
    };
    localStorage.setItem("sst_global_user", JSON.stringify(userObj));
    document.getElementById("sstQuickModal").style.display = "none";
    window.updateTopRightProfile();
  };

  window.triggerGlobalLogin = function() {
    if (typeof window.openSpgModal === "function") {
      window.openSpgModal("All Tours");
    } else if (document.getElementById("spgModal")) {
      document.getElementById("spgModal").style.display = "flex";
    } else if (document.getElementById("sstQuickModal")) {
      window.genSstCap();
      document.getElementById("sstStep1").style.display = "block";
      document.getElementById("sstStep2").style.display = "none";
      document.getElementById("sstQuickModal").style.display = "flex";
    }
  };

  window.sstGlobalLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.updateTopRightProfile();
    window.location.href = "index.html";
  };

  window.updateTopRightProfile = function() {
    const bar = document.getElementById("sstGlobalProfileBar");
    if (!bar) return;
    bar.textContent = "";

    const rawData = localStorage.getItem("sst_global_user");
    if (rawData) {
      const user = JSON.parse(rawData);
      const link = document.createElement("a");
      link.href = "profile.html";
      link.className = "sst-code-pill";
      link.title = "Open Customer Profile";

      const dot = document.createElement("span");
      dot.className = "sst-code-dot";

      const txt = document.createElement("span");
      txt.textContent = user.code;

      link.appendChild(dot);
      link.appendChild(txt);
      bar.appendChild(link);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sst-code-pill";
      btn.textContent = "🔐 Sign In";
      btn.onclick = window.triggerGlobalLogin;
      bar.appendChild(btn);
    }
  };

  function startAuthUI() {
    if (!document.body) return;
    if (!document.getElementById("sstGlobalProfileBar")) {
      const bar = document.createElement("div");
      bar.id = "sstGlobalProfileBar";
      document.body.appendChild(bar);
    }

    if (!document.getElementById("spgModal") && !document.getElementById("sstQuickModal")) {
      const modalContainer = document.createElement("div");
      modalContainer.innerHTML = [
        '<div class="sst-quick-modal" id="sstQuickModal">',
        '  <div class="sst-quick-box">',
        '    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">',
        '      <h3 style="margin:0;">🔐 Member Sign In</h3>',
        '      <span onclick="document.getElementById(\'sstQuickModal\').style.display=\'none\'" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">✕</span>',
        '    </div>',
        '    <form id="sstStep1" onsubmit="sstCheckCap(event)">',
        '      <label>Full Name *</label>',
        '      <input type="text" id="qName" placeholder="Enter your full name" required>',
        '      <label>Email ID or Mobile Number *</label>',
        '      <input type="text" id="qContact" placeholder="e.g., rahul@gmail.com or 9876543210" required>',
        '      <div style="display:grid; grid-template-columns:1.3fr 1fr; gap:10px;">',
        '        <div><label>City Name *</label><input type="text" id="qCity" placeholder="e.g., Jalgaon" required></div>',
        '        <div><label>Zip / PIN Code *</label><input type="text" id="qZip" placeholder="e.g., 425001" maxlength="6" required></div>',
        '      </div>',
        '      <label>Enter Number Captcha *</label>',
        '      <div class="sst-cap-row">',
        '        <div class="sst-cap-code" id="sstCapDisplay">74920</div>',
        '        <button type="button" onclick="genSstCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer; margin:0;">↻</button>',
        '        <input type="text" id="sstCapInput" placeholder="Type numbers" maxlength="5" style="margin:0;" required>',
        '      </div>',
        '      <p id="sstErr1" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>',
        '      <button type="submit" class="sst-quick-btn">Verify Captcha & Send OTP →</button>',
        '    </form>',
        '    <form id="sstStep2" onsubmit="sstCheckOtp(event)" style="display:none;">',
        '      <div class="sst-otp-box">OTP sent to <strong id="sstShowContact"></strong><br>Your Verification OTP: <strong id="sstDemoOtp"></strong></div>',
        '      <label>Enter 6-Digit OTP *</label>',
        '      <input type="text" id="sstOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>',
        '      <p id="sstErr2" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>',
        '      <button type="submit" class="sst-quick-btn">Verify OTP & Generate Code ✓</button>',
        '    </form>',
        '  </div>',
        '</div>'
      ].join("");
      document.body.appendChild(modalContainer);
    }

    const existingOtpForm = document.getElementById("spgStep2");
    if (existingOtpForm) {
      existingOtpForm.addEventListener("submit", function() {
        setTimeout(function() {
          const nameEl = document.getElementById("spgName");
          const contactEl = document.getElementById("spgContact");
          const cityEl = document.getElementById("spgCity");
