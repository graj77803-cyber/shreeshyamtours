/* ==========================================================================
   SKYPORT GLOBAL - REAL MULTI-USER DATABASE, SEARCH & CART TRACKER (spg-auth.js)
   ========================================================================== */

(function() {
  // 1. सभी रजिस्टर्ड कस्टमर्स का डेटाबेस पढ़ना और सेव करना
  window.getAllUsersDB = function() {
    try { return JSON.parse(localStorage.getItem("sst_all_users_db")) || {}; } catch(e) { return {}; }
  };

  window.saveUserToDB = function(userObj) {
    if (!userObj || !userObj.contact) return;
    var db = window.getAllUsersDB();
    db[userObj.contact.toLowerCase()] = userObj;
    localStorage.setItem("sst_all_users_db", JSON.stringify(db));
    localStorage.setItem("sst_global_user", JSON.stringify(userObj));
  };

  window.getCurrentUser = function() {
    try { return JSON.parse(localStorage.getItem("sst_global_user")); } catch(e) { return null; }
  };

  // 2. कस्टमर की सर्च हिस्ट्री और पसंदीदा आइटम्स (Cart/Wishlist) ऑटो-ट्रैक करना
  window.trackUserSearch = function(queryText) {
    var u = window.getCurrentUser();
    if (!u || !queryText) return;
    u.searches = u.searches || [];
    var clean = queryText.trim();
    if (clean && u.searches.indexOf(clean) === -1) {
      u.searches.unshift(clean);
      if (u.searches.length > 10) u.searches.pop();
      window.saveUserToDB(u);
    }
  };

  window.toggleSavedPackage = function(pkgTitle, pkgPrice, pkgType) {
    var u = window.getCurrentUser();
    if (!u) {
      alert("🔐 किसी भी पैकेज को अपनी Wishlist / Cart में सेव करने के लिए पहले Sign In करें!");
      return;
    }
    u.savedItems = u.savedItems || [];
    var exists = u.savedItems.some(function(item) { return item.title === pkgTitle; });
    if (!exists) {
      u.savedItems.push({ title: pkgTitle, price: pkgPrice || "Best Price", type: pkgType || "Tour Package", date: new Date().toLocaleDateString("en-IN") });
      window.saveUserToDB(u);
      alert("❤️ '" + pkgTitle + "' आपके Saved Items / Cart में जुड़ गया है!");
    } else {
      alert("ℹ️ यह पैकेज पहले से आपके Saved Items में मौजूद है।");
    }
  };

  // 3. हेडर में कस्टमर कोड दिखाना
  window.syncAllHeaders = function() {
    var u = window.getCurrentUser();
    var slots = document.querySelectorAll("#headerAuthSlot, #domProfileBtn, .auth-btn-slot");
    slots.forEach(function(slot) {
      if (u && u.code) {
        slot.innerHTML = '<a href="profile.html" style="background:#0f172a;color:#fff;border:1.5px solid #e0a541;padding:8px 16px;border-radius:50px;font-size:13.5px;font-weight:700;text-decoration:none;display:inline-flex;align-items:center;gap:7px;"><span style="width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;"></span>' + u.code + '</a>';
      }
    });
  };

  // 4. Sign In (पुराना कस्टमर) और Create Account (नया कस्टमर) लॉजिक
  function wireAuthForms() {
    window.syncAllHeaders();

    // सर्च बॉक्स ऑटो-ट्रैकिंग
    document.querySelectorAll("input[type='search'], input[placeholder*='Search' i], input[placeholder*='Destination' i]").forEach(function(inp) {
      if (!inp.dataset.searchTracked) {
        inp.dataset.searchTracked = "1";
        inp.addEventListener("change", function() {
          if (inp.value.trim().length > 2) window.trackUserSearch(inp.value.trim());
        });
      }
    });

    document.querySelectorAll("button").forEach(function(btn) {
      var txt = (btn.textContent || "").trim();

      // CASE A: मौजूदा कस्टमर का Sign In
      if (txt === "Sign In" && !btn.dataset.dbWired) {
        var modal = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='Modal']");
        if (!modal) return;
        btn.dataset.dbWired = "1";

        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopImmediatePropagation();

          var inputs = modal.querySelectorAll("input");
          var contactKey = inputs[0] ? inputs[0].value.trim().toLowerCase() : "";
          var passVal = inputs[1] ? inputs[1].value.trim() : "";

          if (!contactKey || !passVal) {
            alert("⚠️ कृपया अपना Mobile Number / Email ID और Password डालें!");
            return;
          }

          var db = window.getAllUsersDB();
          var existingUser = db[contactKey];

          if (!existingUser) {
            alert("❌ इस नंबर/ईमेल से कोई अकाउंट नहीं मिला! कृपया पहले 'Create Account' पर क्लिक करके नया अकाउंट बनाएं।");
            return;
          }

          if (existingUser.password && existingUser.password !== passVal) {
            alert("❌ गलत पासवर्ड! कृपया सही पासवर्ड डालें।");
            return;
          }

          // OTP वेरीफिकेशन
          var otp = Math.floor(100000 + Math.random() * 900000).toString();
          var entered = prompt("📩 OTP sent to " + existingUser.contact + "\n\nVerification OTP: " + otp + "\n\nकृपया 6-अंकों का OTP डालें:");
          if (!entered || entered.trim() !== otp) {
            alert("❌ गलत OTP!");
            return;
          }

          // कस्टमर का पुराना सारा डेटा (Profile, Searches, Saved Items, Bookings) लोड करें
          localStorage.setItem("sst_global_user", JSON.stringify(existingUser));
          window.location.href = "profile.html";
        }, true);
      }

      // CASE B: नए कस्टमर का Create Account
      if (txt.indexOf("Verify & Send OTP") !== -1 && !btn.dataset.dbWired) {
        var modal2 = btn.closest("div[style*='fixed'], .modal, .spg-modal, [id*='Modal']");
        if (!modal2) return;
        btn.dataset.dbWired = "1";

        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopImmediatePropagation();

          var inputs = modal2.querySelectorAll("input");
          var selects = modal2.querySelectorAll("select");
          var fullName = inputs[0] ? inputs[0].value.trim() : "";
          var contactVal = inputs[1] ? inputs[1].value.trim() : "";
          var dobVal = inputs[2] ? inputs[2].value.trim() : "";
          var passVal = inputs[3] ? inputs[3].value.trim() : "";
          var confPass = inputs[4] ? inputs[4].value.trim() : passVal;
          var genderVal = selects[0] ? selects[0].value : "Male";

          if (!fullName || !contactVal || !passVal) {
            alert("⚠️ कृपया Full Name, Mobile/Email और Password भरें!");
            return;
          }
          if (inputs[4] && passVal !== confPass) {
            alert("⚠️ Password और Confirm Password मैच नहीं हो रहे!");
            return;
          }

          var otp = Math.floor(100000 + Math.random() * 900000).toString();
          var entered = prompt("📩 OTP sent to " + contactVal + "\n\nVerification OTP: " + otp + "\n\nअकाउंट बनाने के लिए 6-अंकों का OTP डालें:");
          if (!entered || entered.trim() !== otp) {
            alert("❌ गलत OTP!");
            return;
          }

          // नए कस्टमर की एकदम फ्रेश प्रोफाइल बनाएं
          var freshUser = {
            code: "SST-" + Math.floor(100000 + Math.random() * 900000),
            name: fullName,
            contact: contactVal,
            mobile: contactVal.indexOf("@") === -1 ? contactVal : "",
            email: contactVal.indexOf("@") !== -1 ? contactVal : "",
            dob: dobVal,
            gender: genderVal,
            city: "",
            zip: "",
            address: "",
            password: passVal,
            searches: [],
            savedItems: [],
            bookings: [],
            joinedDate: new Date().toLocaleDateString("en-IN")
          };

          window.saveUserToDB(freshUser);
          window.location.href = "profile.html";
        }, true);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireAuthForms);
  } else {
    wireAuthForms();
  }
  setInterval(wireAuthForms, 700);
})();
