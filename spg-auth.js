/* ==========================================================================
   SKYPORT GLOBAL - SIGN IN WITH OTP & AUTO-REDIRECT TO PROFILE.HTML
   ========================================================================== */

(function() {
  // 1. सभी पेजों के हेडर में कस्टमर कोड (SST-XXXXXX) अपडेट करना
  window.syncAllHeaders = function() {
    var raw = localStorage.getItem("sst_global_user");
    var user = raw ? JSON.parse(raw) : null;
    var slots = document.querySelectorAll("#headerAuthSlot, #domProfileBtn, .auth-btn-slot");

    slots.forEach(function(slot) {
      if (user && user.code) {
        slot.innerHTML = '<a href="profile.html" style="background:#0f172a;color:#fff;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:13.5px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:7px;"><span style="width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;"></span>' + user.code + '</a>';
      }
    });
  };

  window.sstLogout = function() {
    localStorage.removeItem("sst_global_user");
    window.location.href = "index.html";
  };

  // 2. 'Welcome Back (Sign In)' और 'Create Your Account' दोनों में OTP + Direct Profile Redirect
  function attachPopupLogic() {
    window.syncAllHeaders();

    var allButtons = document.querySelectorAll("button, a");
    allButtons.forEach(function(btn) {
      var txt = (btn.textContent || "").trim();

      // CASE A: 'Welcome Back' पॉपअप के अंदर वाला 'Sign In' बटन
      if (txt === "Sign In" && !btn.dataset.wired) {
        var modal = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='modal' i], [id*='auth' i]");
        if (!modal) return; // बाहर के हेडर बटन को नहीं छेड़ना है

        btn.dataset.wired = "1";
        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();

          var inputs = modal.querySelectorAll("input");
          var contactVal = inputs[0] ? inputs[0].value.trim() : "";
          var passVal = inputs[1] ? inputs[1].value.trim() : "";

          if (!contactVal || !passVal) {
            alert("⚠️ कृपया अपना Mobile Number / Email ID और Password डालें!");
            return;
          }

          // OTP जनरेट और वेरीफाई करें
          var genOtp = Math.floor(100000 + Math.random() * 900000).toString();
          var enteredOtp = prompt("📩 OTP sent to " + contactVal + "\n\nYour Verification OTP: " + genOtp + "\n\nकृपया नीचे 6-अंकों का OTP डालें:");

          if (!enteredOtp || enteredOtp.trim() !== genOtp) {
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
          window.location.href = "profile.html"; // OTP सही होते ही सीधा Profile खुलेगा
        });
      }

      // CASE B: 'Create Your Account' पॉपअप का 'Verify & Send OTP' बटन
      if (txt.indexOf("Verify & Send OTP") !== -1 && !btn.dataset.wired) {
        var modal2 = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='modal' i], [id*='auth' i]");
        if (!modal2) return;

        btn.dataset.wired = "1";
        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();

          var inputs = modal2.querySelectorAll("input");
          var fullName = inputs[0] ? inputs[0].value.trim() : "";
          var mobile = inputs[1] ? inputs[1].value.trim() : "";
          var dob = inputs[2] ? inputs[2].value.trim() : "";
          var pass = inputs[3] ? inputs[3].value.trim() : "";
          var confPass = inputs[4] ? inputs[4].value.trim() : pass;

          if (!fullName || !mobile || !pass) {
            alert("⚠️ कृपया अपना नाम, मोबाइल/ईमेल और पासवर्ड भरें!");
            return;
          }
          if (inputs[4] && pass !== confPass) {
            alert("⚠️ दोनों पासवर्ड एक जैसे नहीं हैं!");
            return;
          }

          var genOtp = Math.floor(100000 + Math.random() * 900000).toString();
          var userOtp = prompt("📩 OTP sent to " + mobile + "\n\nYour Verification OTP: " + genOtp + "\n\nकृपया नीचे 6-अंकों का OTP डालें:");

          if (userOtp && userOtp.trim() === genOtp) {
            var newAccount = {
              code: "SST-" + Math.floor(100000 + Math.random() * 900000),
              name: fullName,
              contact: mobile,
              dob: dob,
              city: "Jalgaon",
              zip: "425001",
              loginTime: new Date().toLocaleDateString("en-IN")
            };
            localStorage.setItem("sst_saved_account", JSON.stringify(newAccount));
            localStorage.setItem("sst_global_user", JSON.stringify(newAccount));
            window.location.href = "profile.html"; // सीधा Profile पेज खुलेगा
          } else if (userOtp !== null) {
            alert("❌ गलत OTP! कृपया दोबारा Verify & Send OTP पर क्लिक करें।");
          }
        });
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", attachPopupLogic);
  } else {
    attachPopupLogic();
  }
  setInterval(attachPopupLogic, 700);
})();
