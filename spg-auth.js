/* ==========================================================================
   SKYPORT GLOBAL - 100% WORKING GLOBAL LOGIN, OTP, RECEIPT & CUSTOMER CODE
   ========================================================================== */

(function() {
  var css = [
    ".spg-auth-pill{background:#0f172a;color:#ffffff !important;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:0.86rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;box-shadow:0 4px 12px rgba(15,23,42,0.22);transition:transform 0.2s ease;margin-left:10px}",
    ".spg-auth-pill:hover{transform:translateY(-2px);background:#1e293b}",
    ".spg-online-dot{width:9px;height:9px;border-radius:50%;background:#22c55e;display:inline-block}",
    ".spg-modal{display:none;position:fixed;inset:0;background:rgba(15,23,42,0.75);backdrop-filter:blur(5px);z-index:999999;align-items:center;justify-content:center;padding:15px;font-family:'Segoe UI',Roboto,Arial,sans-serif}",
    ".spg-modal-box{background:#ffffff;width:100%;max-width:430px;border-radius:16px;padding:22px;box-shadow:0 22px 45px rgba(0,0,0,0.32);color:#0f172a}",
    ".spg-modal-box label{display:block;margin-top:10px;margin-bottom:4px;font-size:0.82rem;font-weight:600;color:#1e293b}",
    ".spg-modal-box input{width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.9rem;box-sizing:border-box}",
    ".cap-row{display:flex;gap:8px;align-items:center;margin-top:4px}",
    ".cap-code{background:#f1f5f9;padding:8px 14px;border-radius:8px;font-weight:800;letter-spacing:3px;border:1px dashed #94a3b8;user-select:none}",
    ".spg-btn{width:100%;margin-top:16px;padding:11px;background:#0f172a;color:#ffffff;border:none;border-radius:10px;font-weight:700;font-size:0.92rem;cursor:pointer}",
    ".otp-box{background:#eff6ff;border:1px solid #bfdbfe;padding:12px;border-radius:10px;font-size:0.85rem;margin-bottom:12px;color:#1e3a8a;line-height:1.5}"
  ].join("");

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var currentCap = "";
  var currentOtp = "";
  var afterLoginCallback = null;

  window.spgGenCap = function() {
    currentCap = Math.floor(10000 + Math.random() * 90000).toString();
    var el = document.getElementById("spgCapDisplay");
    if (el) el.textContent = currentCap;
  };

  window.getSpgUser = function() {
    try {
      var raw = localStorage.getItem("sst_global_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  };

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.updateHeaderAuthUI();
    window.location.href = "index.html";
  };

  window.closeSpgModal = function() {
    var m = document.getElementById("spgModal");
    if (m) m.style.display = "none";
    var user = window.getSpgUser();
    if (user && typeof afterLoginCallback === "function") {
      var cb = afterLoginCallback;
      afterLoginCallback = null;
      cb(user);
    }
  };

  window.openSpgModal = function(destName, callback) {
    var existing = window.getSpgUser();
    if (existing && typeof callback === "function") {
      callback(existing);
      return;
    }
    afterLoginCallback = callback || null;
    window.spgGenCap();

    var destEl = document.getElementById("spgDestLabel");
    if (destEl) destEl.textContent = destName || "All Packages & Services";

    document.getElementById("spgStep1").style.display = "block";
    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "none";
    document.getElementById("spgErr1").style.display = "none";
    document.getElementById("spgCapInput").value = "";
    document.getElementById("spgModal").style.display = "flex";
  };

  window.updateHeaderAuthUI = function() {
    var user = window.getSpgUser();
    // अगर हेडर में slot नहीं है, तो अपने आप nav के अंदर दाईं तरफ slot बनाएं
    var slot = document.getElementById("headerAuthSlot") || document.getElementById("domProfileBtn");
    if (!slot) {
      var navContainer = document.querySelector("header nav > div:last-child") || document.querySelector("header nav") || document.querySelector("nav");
      if (navContainer) {
        slot = document.createElement("span");
        slot.id = "headerAuthSlot";
        navContainer.appendChild(slot);
      }
    }
    if (!slot) return;

    slot.textContent = "";
    if (user) {
      if (!user.code) {
        user.code = "SST-" + Math.floor(100000 + Math.random() * 900000);
        localStorage.setItem("sst_global_user", JSON.stringify(user));
      }
      var a = document.createElement("a");
      a.href = "profile.html?v=2";
      a.className = "spg-auth-pill";
      a.title = "Open Customer Profile";
      var dot = document.createElement("span");
      dot.className = "spg-online-dot";
      var txt = document.createElement("span");
      txt.textContent = user.code;
      a.appendChild(dot);
      a.appendChild(txt);
      slot.appendChild(a);
    } else {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spg-auth-pill";
      btn.textContent = "🔐 Sign In";
      btn.onclick = function() { window.openSpgModal("Member Access"); };
      slot.appendChild(btn);
    }
  };

  function buildModal() {
    var old = document.getElementById("spgModal");
    if (old) old.remove();

    var modal = document.createElement("div");
    modal.className = "spg-modal";
    modal.id = "spgModal";

    var box = document.createElement("div");
    box.className = "spg-modal-box";

    // Header
    var head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px";
    var h3 = document.createElement("h3");
    h3.style.margin = "0";
    h3.textContent = "🔐 Login Required to View Info";
    var closeBtn = document.createElement("span");
    closeBtn.textContent = "✕";
    closeBtn.style.cssText = "cursor:pointer;font-weight:bold;font-size:1.2rem";
    closeBtn.onclick = window.closeSpgModal;
    head.appendChild(h3);
    head.appendChild(closeBtn);
    box.appendChild(head);

    var destP = document.createElement("p");
    destP.style.cssText = "font-size:0.84rem;color:#4b5563;margin:0 0 12px";
    destP.textContent = "Selected Destination: ";
    var destStrong = document.createElement("strong");
    destStrong.id = "spgDestLabel";
    destStrong.textContent = "All Tours";
    destP.appendChild(destStrong);
    box.appendChild(destP);

    // STEP 1 FORM
    var f1 = document.createElement("form");
    f1.id = "spgStep1";

    function addField(parent, lblText, id, ph, maxL) {
      var l = document.createElement("label");
      l.textContent = lblText;
      var inp = document.createElement("input");
      inp.type = "text";
      inp.id = id;
      inp.placeholder = ph;
      inp.required = true;
      if (maxL) inp.maxLength = maxL;
      parent.appendChild(l);
      parent.appendChild(inp);
      return inp;
    }

    var inpName = addField(f1, "Full Name *", "spgName", "Enter your full name");
    var inpContact = addField(f1, "Email ID or Mobile Number *", "spgContact", "e.g., rahul@gmail.com or 9876543210");

    var grid = document.createElement("div");
    grid.style.cssText = "display:grid;grid-template-columns:1.3fr 1fr;gap:10px";
    var d1 = document.createElement("div");
    var inpCity = addField(d1, "City Name *", "spgCity", "e.g., Jalgaon");
    var d2 = document.createElement("div");
    var inpZip = addField(d2, "Zip / PIN Code *", "spgZip", "e.g., 425001", 6);
    grid.appendChild(d1);
    grid.appendChild(d2);
    f1.appendChild(grid);

    var capLbl = document.createElement("label");
    capLbl.textContent = "Enter Number Captcha *";
    f1.appendChild(capLbl);

    var capRow = document.createElement("div");
    capRow.className = "cap-row";
    var capDisp = document.createElement("div");
    capDisp.className = "cap-code";
    capDisp.id = "spgCapDisplay";
    capDisp.textContent = "74920";
    var capRef = document.createElement("button");
    capRef.type = "button";
    capRef.textContent = "↻";
    capRef.style.cssText = "padding:8px 12px;border-radius:8px;border:1px solid #ccc;cursor:pointer";
    capRef.onclick = window.spgGenCap;
    var inpCap = document.createElement("input");
    inpCap.type = "text";
    inpCap.id = "spgCapInput";
    inpCap.placeholder = "Type numbers";
    inpCap.maxLength = 5;
    inpCap.required = true;
    capRow.appendChild(capDisp);
    capRow.appendChild(capRef);
    capRow.appendChild(inpCap);
    f1.appendChild(capRow);

    var err1 = document.createElement("p");
    err1.id = "spgErr1";
    err1.style.cssText = "color:#dc2626;font-size:0.82rem;display:none;margin:8px 0 0";
    f1.appendChild(err1);

    var btn1 = document.createElement("button");
    btn1.type = "submit";
    btn1.className = "spg-btn";
    btn1.textContent = "Verify Captcha & Send OTP →";
    f1.appendChild(btn1);

    // STEP 2 FORM
    var f2 = document.createElement("form");
    f2.id = "spgStep2";
    f2.style.display = "none";

    var otpBox = document.createElement("div");
    otpBox.className = "otp-box";
    var sContact = document.createElement("strong");
    sContact.id = "spgShowContact";
    var sOtp = document.createElement("strong");
    sOtp.id = "spgDemoOtp";
    otpBox.appendChild(document.createTextNode("OTP sent to "));
    otpBox.appendChild(sContact);
    otpBox.appendChild(document.createElement("br"));
    otpBox.appendChild(document.createTextNode("Your Verification OTP: "));
    otpBox.appendChild(sOtp);
    f2.appendChild(otpBox);

    var inpOtp = addField(f2, "Enter 6-Digit OTP *", "spgOtpInput", "Enter 6-digit OTP", 6);
    var err2 = document.createElement("p");
    err2.id = "spgErr2";
    err2.style.cssText = "color:#dc2626;font-size:0.82rem;display:none;margin:8px 0 0";
