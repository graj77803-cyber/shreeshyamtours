/* ==========================================================================
   SKYPORT GLOBAL - EXACT INTERNATIONAL LOGIN POPUP & GLOBAL CUSTOMER CODE
   ========================================================================== */

(function() {
  var css = [
    ".spg-pill{background:#0f172a;color:#ffffff !important;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:13.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:7px;text-decoration:none;box-shadow:0 4px 12px rgba(15,23,42,0.2);transition:0.2s}",
    ".spg-pill:hover{background:#1e293b;transform:translateY(-1px)}",
    ".spg-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}",
    "#spgGlobalModal{display:none;position:fixed;inset:0;background:rgba(15,23,42,0.75);backdrop-filter:blur(5px);z-index:999999;align-items:center;justify-content:center;padding:15px;font-family:'Segoe UI',Roboto,Arial,sans-serif}",
    ".spg-card{background:#ffffff;width:100%;max-width:440px;border-radius:18px;padding:24px;box-shadow:0 24px 50px rgba(0,0,0,0.35);color:#0f172a;position:relative}",
    ".spg-card label{display:block;margin-top:12px;margin-bottom:5px;font-size:12.5px;font-weight:700;color:#1e293b}",
    ".spg-card input{width:100%;padding:10px 12px;border:1px solid #cbd5e1;border-radius:9px;font-size:14px;box-sizing:border-box;outline:none}",
    ".spg-card input:focus{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,0.12)}",
    ".spg-cap-row{display:flex;gap:8px;align-items:center;margin-top:4px}",
    ".spg-cap-dark{background:#0f172a;color:#ffffff;padding:9px 16px;border-radius:9px;font-weight:800;font-size:16px;letter-spacing:4px;user-select:none;min-width:95px;text-align:center}",
    ".spg-cap-ref{width:38px;height:38px;border-radius:50%;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-size:16px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}",
    ".spg-blue-btn{width:100%;margin-top:18px;padding:12px;background:#1d4ed8;color:#ffffff;border:none;border-radius:10px;font-weight:700;font-size:14.5px;cursor:pointer;transition:0.2s}",
    ".spg-blue-btn:hover{background:#1e40af}",
    ".spg-otp-banner{background:#eff6ff;border:1px solid #bfdbfe;padding:12px;border-radius:10px;font-size:13.5px;margin-bottom:12px;color:#1e3a8a;line-height:1.5}"
  ].join("");

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var cap = "", otp = "", cbFn = null;

  window.getSpgUser = function() {
    try { return JSON.parse(localStorage.getItem("sst_global_user")); } catch(e) { return null; }
  };

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.location.href = "index.html";
  };

  window.genSpgCap = function() {
    cap = Math.floor(10000 + Math.random() * 90000).toString();
    var el = document.getElementById("spgCapBox");
    if (el) el.textContent = cap;
  };

  window.updateHeaderAuthUI = function() {
    var u = window.getSpgUser();
    var slot = document.getElementById("headerAuthSlot") || document.getElementById("domProfileBtn");
    if (!slot) {
      var nav = document.querySelector("header nav div:last-child") || document.querySelector("header nav") || document.querySelector("nav");
      if (nav) {
        slot = document.createElement("span");
        slot.id = "headerAuthSlot";
        slot.style.marginLeft = "10px";
        nav.appendChild(slot);
      }
    }
    if (!slot) return;
    slot.textContent = "";
    if (u) {
      if (!u.code) { u.code = "SST-" + Math.floor(100000 + Math.random() * 900000); localStorage.setItem("sst_global_user", JSON.stringify(u)); }
      var a = document.createElement("a");
      a.href = "profile.html?v=2";
      a.className = "spg-pill";
      a.title = "Open Customer Profile";
      var d = document.createElement("span"); d.className = "spg-dot";
      var t = document.createElement("span"); t.textContent = u.code;
      a.appendChild(d); a.appendChild(t);
      slot.appendChild(a);
    } else {
      var b = document.createElement("button");
      b.type = "button"; b.className = "spg-pill"; b.textContent = "🔐 Login";
      b.onclick = function() { window.openSpgModal("All Packages & Services"); };
      slot.appendChild(b);
    }
  };

  window.openSpgModal = function(dest, cb) {
    var u = window.getSpgUser();
    if (u && typeof cb === "function") { cb(u); return; }
    cbFn = cb || null;

    var m = document.getElementById("spgGlobalModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "spgGlobalModal";

      var card = document.createElement("div");
      card.className = "spg-card";

      // Header
      var top = document.createElement("div");
      top.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:4px";
      var h = document.createElement("h3");
      h.style.cssText = "margin:0;font-size:17px;font-weight:800";
      h.textContent = "🔒 Login Required to View Info";
      var x = document.createElement("span");
      x.textContent = "✕";
      x.style.cssText = "cursor:pointer;font-weight:bold;font-size:18px;color:#475569";
      x.onclick = function() { m.style.display = "none"; };
      top.appendChild(h); top.appendChild(x);
      card.appendChild(top);

      var sub = document.createElement("p");
      sub.style.cssText = "font-size:13px;color:#475569;margin:0 0 10px";
      sub.textContent = "Selected Destination: ";
      var destB = document.createElement("strong");
      destB.id = "spgDestTxt";
      destB.style.color = "#0f172a";
      sub.appendChild(destB);
      card.appendChild(sub);

      // Step 1 Form
      var f1 = document.createElement("form");
      f1.id = "spgStepOne";

      function makeInp(parent, lbl, ph, maxL) {
        var l = document.createElement("label"); l.textContent = lbl;
        var inp = document.createElement("input"); inp.placeholder = ph; inp.required = true;
        if (maxL) inp.maxLength = maxL;
        parent.appendChild(l); parent.appendChild(inp);
        return inp;
      }

      var iName = makeInp(f1, "Full Name *", "Enter your full name");
      var iCont = makeInp(f1, "Email ID or Mobile Number *", "e.g., rahul@gmail.com or 9876543210");

      var row2 = document.createElement("div");
      row2.style.cssText = "display:grid;grid-template-columns:1.3fr 1fr;gap:10px";
      var c1 = document.createElement("div");
      var iCity = makeInp(c1, "City Name *", "e.g., Jalgaon");
      var c2 = document.createElement("div");
      var iZip = makeInp(c2, "Zip / PIN Code *", "e.g., 425001", 6);
      row2.appendChild(c1); row2.appendChild(c2);
      f1.appendChild(row2);

      var capL = document.createElement("label"); capL.textContent = "Enter Number Captcha *";
      f1.appendChild(capL);

      var capRow = document.createElement("div"); capRow.className = "spg-cap-row";
      var capBox = document.createElement("div"); capBox.className = "spg-cap-dark"; capBox.id = "spgCapBox";
      var capBtn = document.createElement("button"); capBtn.type = "button"; capBtn.className = "spg-cap-ref"; capBtn.textContent = "↻";
      capBtn.onclick = window.genSpgCap;
      var iCap = document.createElement("input"); iCap.placeholder = "Type numbers"; iCap.maxLength = 5; iCap.required = true; iCap.style.margin = "0";
      capRow.appendChild(capBox); capRow.appendChild(capBtn); capRow.appendChild(iCap);
      f1.appendChild(capRow);

      var b1 = document.createElement("button"); b1.type = "submit"; b1.className = "spg-blue-btn"; b1.textContent = "Verify Captcha & Send OTP →";
      f1.appendChild(b1);

      // Step 2 Form
      var f2 = document.createElement("form"); f2.id = "spgStepTwo"; f2.style.display = "none";
      var otpBanner = document.createElement("div"); otpBanner.className = "spg-otp-banner"; otpBanner.id = "spgOtpBanner";
      f2.appendChild(otpBanner);
      var iOtp = makeInp(f2, "Enter 6-Digit OTP *", "Enter 6-digit OTP", 6);
      var b2 = document.createElement("button"); b2.type = "submit"; b2.className = "spg-blue-btn"; b2.textContent = "Verify OTP & Unlock Details ✓";
      f2.appendChild(b2);

      // Step 3 Receipt
      var f3 = document.createElement("div"); f3.id = "spgStepThree"; f3.style.display = "none";
      var recBox = document.createElement("div"); recBox.id = "spgRecBox";
      recBox.style.cssText = "border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;margin-top:10px;font-size:13.5px";
      var b3 = document.createElement("button"); b3.type = "button"; b3.className = "spg-blue-btn"; b3.textContent = "Continue to Website ✓";
      b3.onclick = function() {
        m.style.display = "none";
        if (typeof cbFn === "function") cbFn(window.getSpgUser());
      };
      f3.appendChild(recBox); f3.appendChild(b3);

      f1.onsubmit = function(e) {
        e.preventDefault();
        if (iCap.value.trim() !== cap) { alert("Invalid Captcha! Please enter exact numbers."); window.genSpgCap(); return; }
        otp = Math.floor(100000 + Math.random() * 900000).toString();
        otpBanner.innerHTML = "OTP sent to <strong>" + iCont.value.trim() + "</strong><br>Your Verification OTP: <strong style='font-size:15px'>" + otp + "</strong>";
        f1.style.display = "none"; f2.style.display = "block";
      };

      f2.onsubmit = function(e) {
        e.preventDefault();
        if (iOtp.value.trim() !== otp) { alert("Wrong OTP! Enter the 6-digit OTP shown above."); return; }
        var userObj = {
          code: "SST-" + Math.floor(100000 + Math.random() * 900000),
          name: iName.value.trim(),
          contact: iCont.value.trim(),
          city: iCity.value.trim(),
          zip: iZip.value.trim(),
          dest: document.getElementById("spgDestTxt").textContent,
          loginTime: new Date().toLocaleDateString("en-IN")
        };
