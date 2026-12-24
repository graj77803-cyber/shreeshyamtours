
(function () {
  "use strict";

  const KEY = "spg_global_user";
  const PAGES = ["index.html", "domestic.html", "international.html"];

  let captchaCode = "";
  let otpCode = "";
  let pendingUser = null;

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(KEY));
    } catch {
      return null;
    }
  }

  function saveUser(user) {
    localStorage.setItem(KEY, JSON.stringify(user));
    renderAccount();
  }

  function accountId() {
    return "SPG-" + Math.floor(100000 + Math.random() * 900000);
  }

  function currentPage() {
    return location.pathname.split("/").pop() || "index.html";
  }

  // UNIVERSAL HEADER ACCOUNT
  function renderAccount() {
    const user = getUser();
    const btn = document.getElementById("headerAccountBtn");

    if (btn) {
      btn.textContent = user ? "👤 " + user.code : "👤 Login";

      btn.onclick = function () {
        if (getUser()) {
          location.href = "profile.html";
        } else {
          openSpgGate("All Tours");
        }
      };
    }

    // Optional account chip for pages without headerAccountBtn
    const chip = document.getElementById("spgAccountChip");

    if (chip) {
      chip.textContent = user ? user.code : "Login";
      chip.onclick = function () {
        user ? location.href = "profile.html" : openSpgGate("All Tours");
      };
    }
  }

  // OPEN EXISTING SPG MODAL
  window.openSpgGate = function (destination) {
    const modal = document.getElementById("spgModal");

    if (!modal) {
      alert("SPG Login Modal HTML is missing on this page.");
      return;
    }

    document.getElementById("spgDestLabel").textContent =
      destination || "All Tours";

    document.getElementById("spgStep1").reset();
    document.getElementById("spgStep2").reset();

    document.getElementById("spgStep1").style.display = "block";
    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "none";

    document.getElementById("spgErr1").style.display = "none";
    document.getElementById("spgErr2").style.display = "none";

    pendingUser = null;
    otpCode = "";

    spgGenCap();
    modal.style.display = "flex";
  };

  window.closeSpgModal = function () {
    const modal = document.getElementById("spgModal");
    if (modal) modal.style.display = "none";
  };

  // CAPTCHA
  window.spgGenCap = function () {
    captchaCode = String(
      Math.floor(10000 + Math.random() * 90000)
    );

    const display = document.getElementById("spgCapDisplay");
    if (display) display.textContent = captchaCode;

    const input = document.getElementById("spgCapInput");
    if (input) input.value = "";
  };

  // VERIFY CAPTCHA
  window.spgVerifyCaptcha = function (event) {
    event.preventDefault();

    const name = document.getElementById("spgName").value.trim();
    const contact = document.getElementById("spgContact").value.trim();
    const city = document.getElementById("spgCity").value.trim();
    const zip = document.getElementById("spgZip").value.trim();
    const captcha = document.getElementById("spgCapInput").value.trim();

    const error = document.getElementById("spgErr1");

    function fail(message) {
      error.textContent = message;
      error.style.display = "block";
    }

    if (!name || !contact || !city || !zip) {
      fail("Please fill all required details.");
      return;
    }

    const validContact =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ||
      /^\+?[0-9]{10,15}$/.test(contact);

    if (!validContact) {
      fail("Enter a valid email address or mobile number.");
      return;
    }

    if (!/^[0-9]{6}$/.test(zip)) {
      fail("Enter a valid 6-digit PIN code.");
      return;
    }

    if (captcha !== captchaCode) {
      fail("Incorrect Captcha. Please try again.");
      spgGenCap();
      return;
    }

    pendingUser = {
      code: accountId(),
      name,
      contact,
      city,
      zip,
      destination: document.getElementById("spgDestLabel").textContent,
      loginTime: new Date().toLocaleString("en-IN")
    };

    otpCode = String(
      Math.floor(100000 + Math.random() * 900000)
    );

    document.getElementById("spgShowContact").textContent = contact;
    document.getElementById("spgDemoOtp").textContent = otpCode;

    error.style.display = "none";
    document.getElementById("spgStep1").style.display = "none";
    document.getElementById("spgStep2").style.display = "block";
  };

  // VERIFY OTP AND SAVE GLOBAL PROFILE
  window.spgVerifyOtp = function (event) {
    event.preventDefault();

    const entered = document.getElementById("spgOtpInput").value.trim();
    const error = document.getElementById("spgErr2");

    if (!pendingUser || entered !== otpCode) {
      error.textContent = "Incorrect OTP. Please try again.";
      error.style.display = "block";
      return;
    }

    saveUser(pendingUser);

    document.getElementById("recAccId").textContent = pendingUser.code;
    document.getElementById("recName").textContent = pendingUser.name;
    document.getElementById("recContact").textContent = pendingUser.contact;
    document.getElementById("recLocation").textContent =
      pendingUser.city + " - " + pendingUser.zip;
    document.getElementById("recDest").textContent =
      pendingUser.destination;

    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "block";

    otpCode = "";
    pendingUser = null;
  };

  window.spgGoBooking = function () {
    location.href = "booking.html";
  };

  // EDIT PROFILE
  window.spgUpdateProfile = function (event) {
    if (event) event.preventDefault();

    const user = getUser();

    if (!user) {
      location.href = "index.html";
      return;
    }

    const name = document.getElementById("editName");
    const contact = document.getElementById("editContact");
    const city = document.getElementById("editCity");
    const zip = document.getElementById("editZip");

    if (!name.value.trim() || !contact.value.trim() ||
        !city.value.trim() || !/^[0-9]{6}$/.test(zip.value.trim())) {
      alert("Please check all profile details.");
      return;
    }

    user.name = name.value.trim();
    user.contact = contact.value.trim();
    user.city = city.value.trim();
    user.zip = zip.value.trim();

    saveUser(user);
    alert("Your SkyPort profile has been updated successfully.");
    renderProfile();
  };

  window.renderProfile = function () {
    const user = getUser();

    if (!user) {
      location.href = "index.html";
      return;
    }

    const fields = {
      accountId: user.code,
      editName: user.name,
      editContact: user.contact,
      editCity: user.city,
      editZip: user.zip
    };

    Object.keys(fields).forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.value = fields[id];
    });

    const display = document.getElementById("profileAccountId");
    if (display) display.textContent = user.code;
  };

  // LOGOUT
  window.spgLogout = function () {
    if (!confirm("Are you sure you want to logout?")) return;

    localStorage.removeItem(KEY);
    location.href = "index.html";
  };

  // GLOBAL PAGE INITIALIZATION
  function boot() {
    renderAccount();

    if (currentPage() === "profile.html") {
      renderProfile();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.addEventListener("storage", function (event) {
    if (event.key === KEY) renderAccount();
  });

})();
