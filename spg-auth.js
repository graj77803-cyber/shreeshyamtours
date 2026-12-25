/* ==========================================================================
   SKYPORT GLOBAL - SINGLE POPUP LOGIN + OTP (NO DOUBLE LOGIN)
   ========================================================================== */

(function() {
  window.syncAllHeaders = function() {
    var raw = localStorage.getItem("sst_global_user");
    var user = raw ? JSON.parse(raw) : null;
    var slots = document.querySelectorAll("#headerAuthSlot, #domProfileBtn, .auth-btn-slot");

    slots.forEach(function(slot) {
      if (user && user.code) {
        slot.innerHTML = '<a href="profile.html" style="background:#0f172a;color:#fff;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:13.5px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:7px;"><span style="width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;"></span>' + user.code + '</a>';
      } else {
        slot.innerHTML = '<button type="button" onclick="openAuthPopup()" style="background:#0f172a;color:#fff;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:13.5px;font-weight:700;cursor:pointer;">🔐 Sign In</button>';
      }
    });
  };

  window.openAuthPopup = function() {
    var raw = localStorage.getItem("sst_global_user");
    if (raw) {
      window.location.href = "profile.html";
      return;
    }
    var m = document.querySelector(".spg-modal, #authModal, #loginModal, [id*='Modal']");
    if (m) m.style.display = "flex";
  };

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.location.href = "index.html";
  };

  function wireSingleStepLogin() {
    window.syncAllHeaders();

    var btns = document.querySelectorAll("button");
    btns.forEach(function(btn) {
      var txt = (btn.textContent || "").trim();

      // 'Welcome Back' पॉपअप का 'Sign In' बटन
      if (txt === "Sign In" && !btn.dataset.singleWired) {
        var modal = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='Modal']");
        if (!modal) return;
        btn.dataset.singleWired = "1";

        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopImmediatePropagation();

          var inputs = modal.querySelectorAll("input");
          var contactVal = inputs[0] ? inputs[0].value.trim() : "";
          var passVal = inputs[1] ? inputs[1].value.trim() : "";

          if (!contactVal || !passVal) {
            alert("⚠️ कृपया Mobile Number / Email ID और Password डालें!");
            return;
          }

          var genOtp = Math.floor(100000 + Math.random() * 900000).toString();
          var userOtp = prompt("📩 OTP sent to " + contactVal + "\n\nYour Verification OTP: " + genOtp + "\n\nकृपया नीचे 6-अंकों का OTP डालें:");

          if (!userOtp || userOtp.trim() !== genOtp) {
            alert("❌ गलत OTP! कृपया दोबारा प्रयास करें।");
            return;
          }

          var saved = null;
          try { saved = JSON.parse(localStorage.getItem("sst_saved_account")); } catch(err) {}
          var userObj = (saved && saved.contact === contactVal) ? saved : {
            code: "SST-" + Math.floor(100000 + Math.random() * 900000),
            name: "Raj Gupta",
            contact: contactVal,
            city: "Jalgaon",
            zip: "425001",
            loginTime: new Date().toLocaleDateString("en-IN")
          };

          localStorage.setItem("sst_global_user", JSON.stringify(userObj));
          modal.style.display = "none";
          window.syncAllHeaders();
          window.location.href = "profile.html"; // अब सीधा Profile Dashboard खुलेगा, दोबारा लॉगिन नहीं माँगेगा!
        }, true);
      }

      // 'Create Your Account' का 'Verify & Send OTP' बटन
      if (txt.indexOf("Verify & Send OTP") !== -1 && !btn.dataset.singleWired) {
        var modal2 = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='Modal']");
        if (!modal2) return;
        btn.dataset.singleWired = "1";

        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopImmediatePropagation();

          var inputs = modal2.querySelectorAll("input");
          var fullName = inputs[0] ? inputs[0].value.trim() : "";
          var mobile = inputs[1] ? inputs[1].value.trim() : "";
          var pass = inputs[3] ? inputs[3].value.trim() : "";

          if (!fullName || !mobile || !pass) {
            alert("⚠️ कृपया नाम, मोबाइल/ईमेल और पासवर्ड भरें!");
            return;
          }

          var genOtp = Math.floor(100000 + Math.random() * 900000).toString();
          var userOtp = prompt("📩 OTP sent to " + mobile + "\n\nYour Verification OTP: " + genOtp + "\n\nकृपया नीचे 6-अंकों का OTP डालें:");

          if (userOtp && userOtp.trim() === genOtp) {
            var newAcc = {
              code: "SST-" + Math.floor(100000 + Math.random() * 900000),
              name: fullName,
              contact: mobile,
              city: "Jalgaon",
              zip: "425001",
              loginTime: new Date().toLocaleDateString("en-IN")
            };
            localStorage.setItem("sst_saved_account", JSON.stringify(newAcc));
            localStorage.setItem("sst_global_user", JSON.stringify(newAcc));
            modal2.style.display = "none";
            window.syncAllHeaders();
            window.location.href = "profile.html";
          } else if (userOtp !== null) {
            alert("❌ गलत OTP!");
          }
        }, true);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireSingleStepLogin);
  } else {
    wireSingleStepLogin();
  }
  setInterval(wireSingleStepLogin, 600);
})();
