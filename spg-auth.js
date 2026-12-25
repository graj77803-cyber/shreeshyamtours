/* ==========================================================================
   SKYPORT GLOBAL (A Shree Shyam Tours Venture) - EXACT INTERNATIONAL LOGIN
   ========================================================================== */

(function() {
  // 1. Exact SkyPort Global Modal & Header Pill CSS
  const css = `
    .spg-auth-pill {
      background: #0f172a;
      color: #ffffff !important;
      border: 1.5px solid #e0a541;
      padding: 8px 16px;
      border-radius: 50px;
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.2);
      transition: transform 0.2s ease;
    }
    .spg-auth-pill:hover { transform: translateY(-2px); background: #1e293b; }
    .spg-online-dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; display: inline-block; }

    .spg-modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(5px);
      z-index: 999999;
      align-items: center;
      justify-content: center;
      padding: 15px;
      font-family: 'Segoe UI', Roboto, Arial, sans-serif;
    }
    .spg-modal-box {
      background: #ffffff;
      width: 100%;
      max-width: 430px;
      border-radius: 16px;
      padding: 22px;
      box-shadow: 0 22px 45px rgba(0, 0, 0, 0.32);
      color: #0f172a;
    }
    .spg-modal-box label { display: block; margin-top: 10px; margin-bottom: 4px; font-size: 0.82rem; font-weight: 600; color: #1e293b; }
    .spg-modal-box input { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.9rem; box-sizing: border-box; }
    .cap-row { display: flex; gap: 8px; align-items: center; margin-top: 4px; }
    .cap-code { background: #f1f5f9; padding: 8px 14px; border-radius: 8px; font-weight: 800; letter-spacing: 3px; border: 1px dashed #94a3b8; user-select: none; }
    .spg-btn { width: 100%; margin-top: 16px; padding: 11px; background: #0f172a; color: #ffffff; border: none; border-radius: 10px; font-weight: 700; font-size: 0.92rem; cursor: pointer; }
    .spg-btn:hover { background: #1e293b; }
    .otp-box { background: #eff6ff; border: 1px solid #bfdbfe; padding: 12px; border-radius: 10px; font-size: 0.85rem; margin-bottom: 12px; color: #1e3a8a; line-height: 1.5; }
  `;
  const styleEl = document.createElement("style");
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  let currentCap = "";
  let currentOtp = "";
  let afterLoginCallback = null;

  window.spgGenCap = function() {
    currentCap = Math.floor(10000 + Math.random() * 90000).toString();
    const el = document.getElementById("spgCapDisplay");
    if (el) el.textContent = currentCap;
  };

  window.closeSpgModal = function() {
    const m = document.getElementById("spgModal");
    if (m) m.style.display = "none";
    const user = window.getSpgUser();
    if (user && typeof afterLoginCallback === "function") {
      const cb = afterLoginCallback;
      afterLoginCallback = null;
      cb(user);
    }
  };

  window.getSpgUser = function() {
    try {
      const raw = localStorage.getItem("sst_global_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  };

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.updateHeaderAuthUI();
    window.location.href = "index.html";
  };

  // किसी भी पेज या कार्ड से इस फंक्शन को कॉल करें
  window.openSpgModal = function(destName, callback) {
    const existingUser = window.getSpgUser();
    if (existingUser && typeof callback === "function") {
      callback(existingUser);
      return;
    }

    afterLoginCallback = callback || null;
    window.spgGenCap();

    const destLabel = document.getElementById("spgDestLabel");
    if (destLabel) destLabel.textContent = destName || "All Packages & Services";

    document.getElementById("spgStep1").style.display = "block";
    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "none";
    document.getElementById("spgErr1").style.display = "none";
    document.getElementById("spgCapInput").value = "";
    document.getElementById("spgModal").style.display = "flex";
  };

  window.spgVerifyCaptcha = function(e) {
    e.preventDefault();
    const val = document.getElementById("spgCapInput").value.trim();
    const err1 = document.getElementById("spgErr1");
    if (val !== currentCap) {
      err1.textContent = "⚠️ Invalid Captcha! Please enter exact numbers.";
      err1.style.display = "block";
      window.spgGenCap();
      return;
    }
    err1.style.display = "none";
    currentOtp = Math.floor(100000 + Math.random() * 900000).toString();
    document.getElementById("spgShowContact").textContent = document.getElementById("spgContact").value.trim();
    document.getElementById("spgDemoOtp").textContent = currentOtp;

    document.getElementById("spgStep1").style.display = "none";
    document.getElementById("spgStep2").style.display = "block";
  };

  window.spgVerifyOtp = function(e) {
    e.preventDefault();
    const otpIn = document.getElementById("spgOtpInput").value.trim();
    const err2 = document.getElementById("spgErr2");
    if (otpIn !== currentOtp) {
      err2.textContent = "⚠️ Wrong OTP! Enter the 6-digit OTP shown above.";
      err2.style.display = "block";
      return;
    }
    err2.style.display = "none";

    const userObj = {
      code: "SST-" + Math.floor(100000 + Math.random() * 900000),
      name: document.getElementById("spgName").value.trim(),
      contact: document.getElementById("spgContact").value.trim(),
      city: document.getElementById("spgCity").value.trim(),
      zip: document.getElementById("spgZip").value.trim(),
      dest: document.getElementById("spgDestLabel").textContent,
      loginTime: new Date().toLocaleDateString("en-IN")
    };

    localStorage.setItem("sst_global_user", JSON.stringify(userObj));

    // Step 3 Receipt भरना
    document.getElementById("recAccId").textContent = userObj.code;
    document.getElementById("recName").textContent = userObj.name;
    document.getElementById("recContact").textContent = userObj.contact;
    document.getElementById("recLocation").textContent = userObj.city + " (" + userObj.zip + ")";
    document.getElementById("recDest").textContent = userObj.dest;

    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "block";

    window.updateHeaderAuthUI();
  };

  window.updateHeaderAuthUI = function() {
    const user = window.getSpgUser();
    // हेडर में मौजूद किसी भी Auth बटन या Slot को अपडेट करें
    const targets = document.querySelectorAll("#headerAuthSlot, #domProfileBtn, .spg-auth-trigger");
    targets.forEach(function(el) {
      if (user) {
        el.innerHTML = '<a href="profile.html" class="spg-auth-pill"><span class="spg-online-dot"></span><span>' + user.code + '</span></a>';
      } else {
        el.innerHTML = '<button type="button" onclick="openSpgModal(\'Member Access\')" class="spg-auth-pill">🔐 Sign In</button>';
      }
    });
  };

  function setupGlobalModal() {
    // अगर पेज पर पहले से पुराना spgModal है तो हटा दें ताकि डुप्लीकेट न हो
    const old = document.getElementById("spgModal");
    if (old) old.remove();

    const wrap = document.createElement("div");
    wrap.innerHTML = [
      '<div class="spg-modal" id="spgModal">',
      '  <div class="spg-modal-box">',
      '    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">',
      '      <h3 style="margin:0;">🔐 Login Required to View Info</h3>',
      '      <span onclick="closeSpgModal()" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">✕</span>',
      '    </div>',
      '    <p style="font-size:0.84rem; color:#4b5563; margin:0 0 12px;">Selected Destination: <strong id="spgDestLabel">All Tours</strong></p>',
      '    <form id="spgStep1" onsubmit="spgVerifyCaptcha(event)">',
      '      <label>Full Name *</label><input type="text" id="spgName" placeholder="Enter your full name" required>',
      '      <label>Email ID or Mobile Number *</label><input type="text" id="spgContact" placeholder="e.g., rahul@gmail.com or 9876543210" required>',
      '      <div style="display:grid; grid-template-columns:1.3fr 1fr; gap:10px;">',
      '        <div><label>City Name *</label><input type="text" id="spgCity" placeholder="e.g., Jalgaon" required></div>',
      '        <div><label>Zip / PIN Code *</label><input type="text" id="spgZip" placeholder="e.g., 425001" maxlength="6" required></div>',
      '      </div>',
      '      <label>Enter Number Captcha *</label>',
      '      <div class="cap-row">',
      '        <div class="cap-code" id="spgCapDisplay">74920</div>',
      '        <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer;">↻</button>',
      '        <input type="text" id="spgCapInput" placeholder="Type numbers" maxlength="5" required>',
      '      </div>',
      '      <p id="spgErr1" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>',
      '      <button type="submit" class="spg-btn">Verify Captcha & Send OTP →</button>',
      '    </form>',
      '    <form id="spgStep2" onsubmit="spgVerifyOtp(event)" style="display:none;">',
      '      <div class="otp-box">OTP sent to <strong id="spgShowContact"></strong><br>Your Verification OTP: <strong id="spgDemoOtp"></strong></div>',
      '      <label>Enter 6-Digit OTP *</label><input type="text" id="spgOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>',
      '      <p id="spgErr2" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>',
