/* SkyPort Global Shared Login
   International-style: Details -> Captcha -> Demo OTP -> Verified
*/
(function () {
  "use strict";

  var captcha = "";
  var otp = "";
  var $ = function (id) {
    return document.getElementById(id);
  };

  function readUser() {
    try {
      return JSON.parse(localStorage.getItem("sst_global_user") || "null");
    } catch (e) {
      return null;
    }
  }

  function loggedIn() {
    return !!readUser() ||
      localStorage.getItem("sst_logged_in") === "true";
  }

  function makeCode() {
    return "SST-" + Math.floor(100000 + Math.random() * 900000);
  }

  function addStyles() {
    if ($("spgAuthStyles")) return;

    var style = document.createElement("style");
    style.id = "spgAuthStyles";
    style.textContent = `
      .spg-auth-modal {
        display:none; position:fixed; inset:0; z-index:999999;
        background:rgba(15,23,42,.78); backdrop-filter:blur(5px);
        align-items:center; justify-content:center; padding:16px;
        font-family:Arial,sans-serif;
      }
      .spg-auth-box {
        background:#fff; color:#111827; width:100%; max-width:420px;
        max-height:92vh; overflow:auto; border-radius:18px;
        padding:24px; box-shadow:0 20px 45px #0004;
      }
      .spg-auth-box input {
        box-sizing:border-box; width:100%; padding:11px 12px;
        margin:5px 0 12px; border:1px solid #cbd5e1;
        border-radius:9px; font-size:15px;
      }
      .spg-auth-box label { font-size:13px; font-weight:700; }
      .spg-auth-btn {
        width:100%; border:0; border-radius:10px;
        background:#2563eb; color:white; padding:12px;
        font-weight:700; font-size:15px; cursor:pointer;
      }
      .spg-auth-error {
        display:none; color:#dc2626; font-size:13px;
        margin:0 0 10px;
      }
      .spg-auth-captcha {
        display:flex; align-items:center; gap:9px; margin:5px 0 12px;
      }
      .spg-auth-code {
        background:#0f172a; color:#38bdf8; border-radius:8px;
        padding:9px 13px; font:bold 21px monospace; letter-spacing:3px;
      }
      .spg-auth-otp {
        background:#eff6ff; border:1px solid #bfdbfe;
        padding:11px; border-radius:9px; margin-bottom:12px;
        color:#1e3a8a; font-size:13px;
      }
      .spg-auth-close {
        border:0; background:none; font-size:22px; cursor:pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function createModal() {
    if ($("spgModal")) return;

    var wrap = document.createElement("div");
    wrap.id = "spgModal";
    wrap.className = "spg-auth-modal";

    wrap.innerHTML = `
      <div class="spg-auth-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h3 id="spgModalHeading">🔐 Login to SkyPort</h3>
          <button type="button" class="spg-auth-close"
            onclick="closeSpgModal()">×</button>
        </div>

        <p style="font-size:13px;color:#64748b">
          Continue securely with your SkyPort account.
        </p>

        <form id="spgStep1" onsubmit="spgVerifyCaptcha(event)">
          <label>Full Name *</label>
          <input id="spgName" required placeholder="Enter full name">

          <label>Email ID or Mobile Number *</label>
          <input id="spgContact" required
            placeholder="Email or 10-digit mobile">

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div>
              <label>City *</label>
              <input id="spgCity" required placeholder="City">
            </div>
            <div>
              <label>PIN Code *</label>
              <input id="spgZip" required maxlength="6"
                inputmode="numeric" placeholder="PIN code">
            </div>
          </div>

          <label>Number Captcha *</label>
          <div class="spg-auth-captcha">
            <span class="spg-auth-code" id="spgCapDisplay"></span>
            <button type="button" onclick="spgGenCap()">↻</button>
          </div>

          <input id="spgCapInput" required maxlength="5"
            inputmode="numeric" placeholder="Enter captcha">

          <p class="spg-auth-error" id="spgErr1"></p>
          <button class="spg-auth-btn" type="submit">
            Verify Captcha & Send OTP →
          </button>
        </form>

        <form id="spgStep2" onsubmit="spgVerifyOtp(event)"
          style="display:none">
          <div class="spg-auth-otp">
            Demo OTP (not SMS): <b id="spgDemoOtp"></b>
          </div>

          <label>Enter 6-digit OTP *</label>
          <input id="spgOtpInput" required maxlength="6"
            inputmode="numeric" placeholder="Enter OTP">

          <p class="spg-auth-error" id="spgErr2"></p>
          <button class="spg-auth-btn" type="submit">
            Verify OTP ✓
          </button>
        </form>

        <div id="spgStep3" style="display:none">
          <p style="color:#15803d;font-weight:700">
            ✓ Account verified successfully
          </p>
          <p>Customer Code: <b id="recAccId"></b></p>
          <p>Name: <b id="recName"></b></p>
          <p>Contact: <b id="recContact"></b></p>
          <p>Location: <b id="recLocation"></b></p>

          <button type="button" class="spg-auth-btn"
            onclick="spgGoProfile()">
            Continue to My Profile →
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(wrap);
  }

  window.spgGenCap = function () {
    captcha = String(Math.floor(10000 + Math.random() * 90000));

    if ($("spgCapDisplay")) {
      $("spgCapDisplay").textContent = captcha;
    }
    if ($("spgCapInput")) {
      $("spgCapInput").value = "";
    }
  };

  window.openSpgGate = function (destination) {
    if (loggedIn()) {
      window.location.href = "profile.html";
      return;
    }

    addStyles();
    createModal();

    $("spgModal").style.display = "flex";
    $("spgModalHeading").textContent = "🔐 Login Required";
    $("spgStep1").style.display = "block";
    $("spgStep2").style.display = "none";
    $("spgStep3").style.display = "none";
    $("spgErr1").style.display = "none";
    $("spgErr2").style.display = "none";

    window.spgGenCap();
  };

  window.closeSpgModal = function () {
    if ($("spgModal")) {
      $("spgModal").style.display = "none";
    }
  };

  window.spgVerifyCaptcha = function (event) {
    event.preventDefault();

    if ($("spgCapInput").value.trim() !== captcha) {
      $("spgErr1").textContent = "Incorrect captcha. Please try again.";
      $("spgErr1").style.display = "block";
      window.spgGenCap();
      return;
    }

    var contact = $("spgContact").value.trim();

    if (/^\d+$/.test(contact) && !/^\d{10}$/.test(contact)) {
      $("spgErr1").textContent =
        "Enter a valid 10-digit mobile number or email.";
      $("spgErr1").style.display = "block";
      return;
    }

    otp = String(Math.floor(100000 + Math.random() * 900000));
    $("spgDemoOtp").textContent = otp;

    $("spgStep1").style.display = "none";
    $("spgStep2").style.display = "block";
    $("spgModalHeading").textContent = "📲 Verify OTP";
  };

  window.spgVerifyOtp = function (event) {
    event.preventDefault();

    if ($("spgOtpInput").value.trim() !== otp) {
      $("spgErr2").textContent =
        "Invalid OTP. Check the 6-digit demo code.";
      $("spgErr2").style.display = "block";
      return;
    }

    var contact = $("spgContact").value.trim();
    var old = readUser();
    var code = old && old.code
      ? old.code
      : (localStorage.getItem("sst_account_id") || makeCode());

    var isEmail = contact.indexOf("@") !== -1;

    var user = {
      code: code,
      name: $("spgName").value.trim(),
      mobile: isEmail ? "" : contact,
      email: isEmail ? contact : "",
      contact: contact,
      city: $("spgCity").value.trim() + " - " + $("spgZip").value.trim(),
      address: old && old.address || "",
      dob: old && old.dob || "",
      gender: old && old.gender || "Male",
      photo: old && old.photo || "",
      password: old && old.password || "",
      searches: old && Array.isArray(old.searches) ? old.searches : [],
      savedItems: old && Array.isArray(old.savedItems) ? old.savedItems : [],
      bookings: old && Array.isArray(old.bookings) ? old.bookings : [],
      transactions: old && Array.isArray(old.transactions) ? old.transactions : [],
      tickets: old && Array.isArray(old.tickets) ? old.tickets : []
    };

    localStorage.setItem("sst_global_user", JSON.stringify(user));
    localStorage.setItem("sst_logged_in", "true");
    localStorage.setItem("sst_user_name", user.name);
    localStorage.setItem("sst_user_contact", contact);
    localStorage.setItem("sst_user_city", user.city);
    localStorage.setItem("sst_account_id", code);

    var db = {};
    try {
      db = JSON.parse(localStorage.getItem("sst_all_users_db") || "{}");
    } catch (e) {}

    db[contact.toLowerCase()] = user;
    localStorage.setItem("sst_all_users_db", JSON.stringify(db));

    $("recAccId").textContent = code;
    $("recName").textContent = user.name;
    $("recContact").textContent = contact;
    $("recLocation").textContent = user.city;

    $("spgStep2").style.display = "none";
    $("spgStep3").style.display = "block";
    $("spgModalHeading").textContent = "✅ Account Verified";
  };

  window.spgGoProfile = function () {
    window.location.href = "profile.html";
  };

  window.spgGoBooking = window.spgGoProfile;

  window.openDirectLogin = function () {
    window.openSpgGate("SkyPort Global");
  };

  window.handleHeaderAuthClick = function () {
    window.openSpgGate("SkyPort Global");
  };

  function init() {
    addStyles();
    createModal();

    var user = readUser();
    var name = user && user.name ||
      localStorage.getItem("sst_user_name");

    var buttons = document.querySelectorAll(
      '#headerAccountBtn, #btnSignInDirect, #headerAuthSlot button, ' +
      '.user-chip, [data-spg-login], ' +
      '[onclick*="openSpgGate"], [onclick*="openDirectLogin"], ' +
      '[onclick*="handleHeaderAuthClick"]'
    );

    if (!buttons.length &&
        !document.querySelector("[data-spg-floating-login]")) {
      var floating = document.createElement("button");
      floating.type = "button";
      floating.textContent = name ? "👤 " + name : "👤 Login";
      floating.setAttribute("data-spg-floating-login", "true");
      floating.style.cssText =
        "position:fixed;right:18px;top:18px;z-index:99990;" +
        "border:0;border-radius:24px;padding:10px 17px;" +
        "background:#2563eb;color:#fff;font-weight:700;" +
        "box-shadow:0 4px 14px #0002;cursor:pointer";

      floating.addEventListener("click", function () {
        if (loggedIn()) {
          location.href = "profile.html";
        } else {
          window.openSpgGate("SkyPort Global");
        }
      });

      document.body.appendChild(floating);
    }

    buttons.forEach(function (button) {
      if (button.getAttribute("data-spg-bound") === "1") return;

      button.setAttribute("data-spg-bound", "1");
      button.addEventListener("click", function (event) {
        event.preventDefault();

        if (loggedIn()) {
          location.href = "profile.html";
        } else {
          window.openSpgGate("SkyPort Global");
        }
      });
    });

    if (name) {
      buttons.forEach(function (button) {
        button.textContent = "👤 " + name;
      });
    }

    var modal = $("spgModal");
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          window.closeSpgModal();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
