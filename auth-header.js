(function() {
  var css = "#sstBar{position:fixed;top:98px;right:22px;z-index:999999;font-family:'Segoe UI',sans-serif}" +
    ".sstPill{background:#10233f;color:#ffffff !important;border:2px solid #e0a541;padding:8px 16px;border-radius:50px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.3);text-decoration:none;display:inline-flex;align-items:center;gap:8px;letter-spacing:0.5px}" +
    ".sstDot{width:9px;height:9px;border-radius:50%;background:#22c55e;display:inline-block;flex-shrink:0}" +
    "#sstModal{display:none;position:fixed;inset:0;background:rgba(15,23,42,0.78);z-index:1000000;align-items:center;justify-content:center;padding:15px;font-family:'Segoe UI',sans-serif}" +
    ".sstBox{background:#fff;width:100%;max-width:400px;border-radius:16px;padding:22px;color:#0f172a;box-shadow:0 20px 40px rgba(0,0,0,0.35)}" +
    ".sstBox input{width:100%;padding:10px;margin:6px 0 12px;border:1px solid #cbd5e1;border-radius:8px;box-sizing:border-box}" +
    ".sstSubmit{width:100%;padding:12px;background:#10233f;color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer}";

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var capCode = "";
  var otpCode = "";

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.location.href = "index.html";
  };

  window.renderSstBar = function() {
    var bar = document.getElementById("sstBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "sstBar";
      document.body.appendChild(bar);
    }
    bar.textContent = "";
    var raw = localStorage.getItem("sst_global_user");
    if (raw) {
      var u = JSON.parse(raw);
      // अगर पुराना डेटा है जिसमें code नहीं था, तो तुरंत नया SST कोड बनाकर सेव करें
      if (!u.code) {
        u.code = u.accId || ("SST-" + Math.floor(100000 + Math.random() * 900000));
        localStorage.setItem("sst_global_user", JSON.stringify(u));
      }
      var a = document.createElement("a");
      a.href = "profile.html";
      a.className = "sstPill";
      a.title = "Open Customer Profile";
      var d = document.createElement("span");
      d.className = "sstDot";
      var t = document.createElement("span");
      t.style.color = "#ffffff";
      t.textContent = u.code;
      a.appendChild(d);
      a.appendChild(t);
      bar.appendChild(a);
    } else {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sstPill";
      b.textContent = "🔐 Sign In";
      b.onclick = window.openSstLogin;
      bar.appendChild(b);
    }
  };

  window.openSstLogin = function() {
    if (typeof window.openSpgModal === "function") {
      window.openSpgModal("All Tours");
      return;
    }
    var m = document.getElementById("sstModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "sstModal";
      var box = document.createElement("div");
      box.className = "sstBox";

      var top = document.createElement("div");
      top.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px";
      var h = document.createElement("h3");
      h.style.margin = "0";
      h.textContent = "🔐 Member Sign In";
      var x = document.createElement("span");
      x.textContent = "✕";
      x.style.cssText = "cursor:pointer;font-weight:bold;font-size:18px";
      x.onclick = function() { m.style.display = "none"; };
      top.appendChild(h);
      top.appendChild(x);
      box.appendChild(top);

      var f1 = document.createElement("form");
      f1.id = "sstF1";
      var iName = document.createElement("input"); iName.placeholder = "Full Name *"; iName.required = true;
      var iCont = document.createElement("input"); iCont.placeholder = "Email or Mobile Number *"; iCont.required = true;
      var iCity = document.createElement("input"); iCity.placeholder = "City Name *"; iCity.required = true;
      var iZip = document.createElement("input"); iZip.placeholder = "Zip / PIN Code *"; iZip.maxLength = 6; iZip.required = true;
      var capLbl = document.createElement("div"); capLbl.id = "sstCapTxt"; capLbl.style.cssText = "font-weight:800;letter-spacing:3px;background:#f1f5f9;padding:8px;border-radius:8px;text-align:center";
      var iCap = document.createElement("input"); iCap.placeholder = "Enter Captcha Numbers *"; iCap.required = true;
      var btn1 = document.createElement("button"); btn1.type = "submit"; btn1.className = "sstSubmit"; btn1.textContent = "Send OTP →";

      f1.appendChild(iName); f1.appendChild(iCont); f1.appendChild(iCity); f1.appendChild(iZip); f1.appendChild(capLbl); f1.appendChild(iCap); f1.appendChild(btn1);

      var f2 = document.createElement("form");
      f2.id = "sstF2";
      f2.style.display = "none";
      var otpInfo = document.createElement("div"); otpInfo.id = "sstOtpTxt"; otpInfo.style.cssText = "background:#eff6ff;padding:10px;border-radius:8px;margin-bottom:10px;font-weight:700;color:#1e3a8a";
      var iOtp = document.createElement("input"); iOtp.placeholder = "Enter 6-Digit OTP *"; iOtp.maxLength = 6; iOtp.required = true;
      var btn2 = document.createElement("button"); btn2.type = "submit"; btn2.className = "sstSubmit"; btn2.textContent = "Verify & Generate Code ✓";
      f2.appendChild(otpInfo); f2.appendChild(iOtp); f2.appendChild(btn2);

      f1.onsubmit = function(e) {
        e.preventDefault();
        if (iCap.value.trim() !== capCode) { alert("Wrong Captcha!"); return; }
        otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        otpInfo.textContent = "Your Verification OTP: " + otpCode;
        f1.style.display = "none";
        f2.style.display = "block";
      };

      f2.onsubmit = function(e) {
        e.preventDefault();
        if (iOtp.value.trim() !== otpCode) { alert("Wrong OTP!"); return; }
        var uData = {
          code: "SST-" + Math.floor(100000 + Math.random() * 900000),
          name: iName.value.trim(),
          contact: iCont.value.trim(),
          city: iCity.value.trim(),
          zip: iZip.value.trim(),
          loginTime: new Date().toLocaleDateString("en-IN")
        };
        localStorage.setItem("sst_global_user", JSON.stringify(uData));
        m.style.display = "none";
        window.renderSstBar();
      };

      box.appendChild(f1);
      box.appendChild(f2);
      m.appendChild(box);
      document.body.appendChild(m);
    }
    capCode = Math.floor(10000 + Math.random() * 90000).toString();
    document.getElementById("sstCapTxt").textContent = "Captcha: " + capCode;
    document.getElementById("sstF1").style.display = "block";
    document.getElementById("sstF2").style.display = "none";
    m.style.display = "flex";
  };

  function boot() {
    window.renderSstBar();
    var oldOtp = document.getElementById("spgStep2");
    if (oldOtp) {
      oldOtp.addEventListener("submit", function() {
        setTimeout(function() {
          var n = document.getElementById("spgName");
          var c = document.getElementById("spgContact");
          var ct = document.getElementById("spgCity");
          var z = document.getElementById("spgZip");
          var id = document.getElementById("recAccId");
          var s3 = document.getElementById("spgStep3");
          if (s3 && s3.style.display !== "none" && n && n.value) {
            localStorage.setItem("sst_global_user", JSON.stringify({
              code: (id && id.textContent) ? id.textContent.trim() : ("SST-" + Math.floor(100000 + Math.random() * 900000)),
              name: n.value.trim(),
              contact: c ? c.value.trim() : "",
              city: ct ? ct.value.trim() : "",
              zip: z ? z.value.trim() : "",
              loginTime: new Date().toLocaleDateString("en-IN")
            }));
            window.renderSstBar();
          }
        }, 300);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
