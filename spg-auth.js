(function () {
    const spgStyles = `
    <style id="spg-auth-styles">
        .spg-modal {
            display: none;
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.72);
            backdrop-filter: blur(4px);
            z-index: 99999;
            align-items: center;
            justify-content: center;
            padding: 16px;
        }
        .spg-modal-box {
            background: #ffffff;
            color: #0f172a;
            width: 100%;
            max-width: 440px;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.25);
            font-family: system-ui, -apple-system, sans-serif;
            text-align: left;
            max-height: 92vh;
            overflow-y: auto;
        }
        .spg-tabs {
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #f1f5f9;
            padding: 4px;
            border-radius: 10px;
            margin-bottom: 14px;
            gap: 4px;
        }
        .spg-tab-btn {
            padding: 8px 10px;
            border: none;
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 700;
            cursor: pointer;
            background: transparent;
            color: #475569;
            transition: 0.2s;
        }
        .spg-tab-btn.active {
            background: #ffffff;
            color: #1d4ed8;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
        }
        .spg-modal-box input {
            width: 100%;
            padding: 10px 12px;
            margin: 4px 0 11px;
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            font-size: 0.92rem;
            box-sizing: border-box;
            background: #fff;
            color: #0f172a;
        }
        .spg-modal-box input:focus {
            outline: none;
            border-color: #2563eb;
        }
        .spg-btn {
            width: 100%;
            padding: 12px;
            background: #1d4ed8;
            color: #ffffff;
            border: none;
            border-radius: 8px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 4px;
        }
        .spg-btn:hover {
            background: #1e40af;
        }
        .cap-row {
            display: flex;
            gap: 8px;
            align-items: center;
            margin: 4px 0 12px;
        }
        .cap-code {
            background: #0f172a;
            color: #ffffff;
            padding: 8px 16px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 1.05rem;
            font-weight: 700;
            letter-spacing: 3px;
            user-select: none;
        }
        .otp-box {
            background: #eff6ff;
            border: 1px solid #bfdbfe;
            color: #1e3a8a;
            padding: 12px;
            border-radius: 8px;
            font-size: 0.88rem;
            margin-bottom: 12px;
            line-height: 1.5;
        }
    </style>`;

    const spgModalHTML = `
    <div class="spg-modal" id="spgModal">
        <div class="spg-modal-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <h3 style="margin:0; font-size:1.12rem;" id="spgModalHeading">&#128274; Account Verification</h3>
                <span onclick="closeSpgModal()" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">X</span>
            </div>
            <p style="font-size:0.82rem; color:#4b5563; margin:0 0 12px;">Selected: <strong id="spgDestLabel"></strong></p>

            <!-- 2 PARTS TABS -->
            <div class="spg-tabs" id="spgModeTabs">
                <button type="button" class="spg-tab-btn active" id="tabNewAcc" onclick="switchSpgMode('signup')">&#10133; Create Account</button>
                <button type="button" class="spg-tab-btn" id="tabOldAcc" onclick="switchSpgMode('login')">&#128273; Already Account</button>
            </div>

            <!-- PART 1: CREATE NEW ACCOUNT STEP 1 -->
            <form id="spgSignupStep1" onsubmit="spgHandleSignupStep1(event)">
                <label style="font-size:0.82rem; font-weight:600;">Full Name *</label>
                <input type="text" id="spgName" placeholder="Enter your full name" required>
                <label style="font-size:0.82rem; font-weight:600;">Email ID or Mobile Number (Login ID) *</label>
                <input type="text" id="spgContact" placeholder="e.g., rahul@gmail.com or 9876543210" required>
                <div style="display:grid; grid-template-columns:1.3fr 1fr; gap:10px;">
                    <div>
                        <label style="font-size:0.82rem; font-weight:600;">City Name *</label>
                        <input type="text" id="spgCity" placeholder="e.g., Jalgaon" required>
                    </div>
                    <div>
                        <label style="font-size:0.82rem; font-weight:600;">Zip / PIN Code *</label>
                        <input type="text" id="spgZip" placeholder="e.g., 425001" maxlength="6" required>
                    </div>
                </div>
                <label style="font-size:0.82rem; font-weight:600;">Enter Number Captcha *</label>
                <div class="cap-row">
                    <div class="cap-code" id="spgCapDisplay1">74920</div>
                    <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer; background:#fff;">&#8635;</button>
                    <input type="text" id="spgCapInput1" placeholder="Type numbers" maxlength="5" style="margin:0;" required>
                </div>
                <p id="spgErrSignup1" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify Captcha &amp; Get OTP &rarr;</button>
            </form>

            <!-- PART 1 STEP 2: OTP + CREATE PASSWORD -->
            <form id="spgSignupStep2" onsubmit="spgHandleSignupStep2(event)" style="display:none;">
                <div class="otp-box">
                    OTP sent to <strong id="spgSignupShowContact"></strong><br>
                    Your Verification OTP: <strong id="spgSignupDemoOtp"></strong>
                </div>
                <label style="font-size:0.82rem; font-weight:600;">Enter 6-Digit OTP *</label>
                <input type="text" id="spgSignupOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>

                <label style="font-size:0.82rem; font-weight:600;">Create Account Password *</label>
                <input type="password" id="spgNewPass" placeholder="Create strong password (min 4 chars)" minlength="4" required>

                <label style="font-size:0.82rem; font-weight:600;">Confirm Password *</label>
                <input type="password" id="spgConfirmPass" placeholder="Re-enter your password" minlength="4" required>

                <p id="spgErrSignup2" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify OTP &amp; Create Account &check;</button>
            </form>

            <!-- PART 2: EXISTING ACCOUNT LOGIN STEP 1 (ID + PASSWORD + CAPTCHA) -->
            <form id="spgLoginStep1" onsubmit="spgHandleLoginStep1(event)" style="display:none;">
                <label style="font-size:0.82rem; font-weight:600;">Login ID (Email or Mobile Number) *</label>
                <input type="text" id="spgLoginId" placeholder="Enter registered Email or Mobile" required>

                <label style="font-size:0.82rem; font-weight:600;">Password *</label>
                <input type="password" id="spgLoginPass" placeholder="Enter your password" required>

                <label style="font-size:0.82rem; font-weight:600;">Enter Number Captcha *</label>
                <div class="cap-row">
                    <div class="cap-code" id="spgCapDisplay2">74920</div>
                    <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer; background:#fff;">&#8635;</button>
                    <input type="text" id="spgCapInput2" placeholder="Type numbers" maxlength="5" style="margin:0;" required>
                </div>
                <p id="spgErrLogin1" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify Password &amp; Send OTP &rarr;</button>
            </form>

            <!-- PART 2 STEP 2: EXISTING ACCOUNT OTP VERIFICATION -->
            <form id="spgLoginStep2" onsubmit="spgHandleLoginStep2(event)" style="display:none;">
                <div class="otp-box">
                    Welcome back <strong id="spgLoginShowName"></strong>!<br>
                    OTP sent to <strong id="spgLoginShowContact"></strong>: <strong id="spgLoginDemoOtp"></strong>
                </div>
                <label style="font-size:0.82rem; font-weight:600;">Enter 6-Digit OTP *</label>
                <input type="text" id="spgLoginOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>
                <p id="spgErrLogin2" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify OTP &amp; Restore My Account &check;</button>
            </form>

            <!-- STEP 3: COMMON RECEIPT & PROFILE ACCESS -->
            <div id="spgStep3" style="display:none;">
                <div style="border:1px solid #cbd5e1; border-radius:12px; overflow:hidden; margin-bottom:14px; font-size:0.84rem;">
                    <div style="background:#0f172a; color:#fff; padding:10px 14px; font-weight:700;">
                        &#128196; Account &amp; Session Verified (SkyPort Global)
                                            </div>
                    <div style="padding:12px 14px; background:#f8fafc; line-height:1.65;">
                        <div><strong>Account ID:</strong> <span id="recAccId" style="color:#2563eb; font-weight:700;"></span></div>
                        <div><strong>Full Name:</strong> <span id="recName"></span></div>
                        <div><strong>Login ID:</strong> <span id="recContact"></span></div>
                        <div><strong>City &amp; Zip Code:</strong> <span id="recLocation"></span></div>
                        <div style="margin-top:6px; color:#15803d; font-weight:600;">&check; Password &amp; OTP Verified &bull; History Synced</div>
                    </div>
                </div>
                <button type="button" class="spg-btn" onclick="spgGoProfile()">Open My Profile &amp; Dashboard &rarr;</button>
            </div>
        </div>
    </div>`;

    function initSpgAuth() {
        if (!document.getElementById("spgModal")) {
            document.head.insertAdjacentHTML("beforeend", spgStyles);
            document.body.insertAdjacentHTML("beforeend", spgModalHTML);
        }
        spgSyncHeader();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initSpgAuth);
    } else {
        initSpgAuth();
    }
})();

let _spgCaptcha = "";
let _spgOtp = "";
let _spgPendingUser = null;

window.spgGenCap = function () {
    _spgCaptcha = Math.floor(10000 + Math.random() * 90000).toString();
    const c1 = document.getElementById("spgCapDisplay1");
    const c2 = document.getElementById("spgCapDisplay2");
    if (c1) c1.textContent = _spgCaptcha;
    if (c2) c2.textContent = _spgCaptcha;
};

window.switchSpgMode = function (mode) {
    document.getElementById("spgSignupStep1").style.display = mode === "signup" ? "block" : "none";
    document.getElementById("spgSignupStep2").style.display = "none";
    document.getElementById("spgLoginStep1").style.display = mode === "login" ? "block" : "none";
    document.getElementById("spgLoginStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "none";

    document.getElementById("tabNewAcc").classList.toggle("active", mode === "signup");
    document.getElementById("tabOldAcc").classList.toggle("active", mode === "login");
    spgGenCap();
};

window.openSpgGate = function (destName) {
    const existing = localStorage.getItem("spgUser");
    if (existing) {
        window.location.href = "profile.html";
        return;
    }
    const modal = document.getElementById("spgModal");
    if (!modal) return;

    document.getElementById("spgDestLabel").textContent = destName || "SkyPort Global Account";
    document.getElementById("spgModeTabs").style.display = "grid";
    switchSpgMode("signup");
    modal.style.display = "flex";
};

window.closeSpgModal = function () {
    const modal = document.getElementById("spgModal");
    if (modal) modal.style.display = "none";
};

// PART 1: CREATE ACCOUNT - STEP 1
window.spgHandleSignupStep1 = function (e) {
    e.preventDefault();
    const cap = document.getElementById("spgCapInput1").value.trim();
    const err = document.getElementById("spgErrSignup1");

    if (cap !== _spgCaptcha) {
        err.textContent = "Incorrect Captcha. Please enter the 5-digit code.";
        err.style.display = "block";
        spgGenCap();
        return;
    }

    const contactRaw = document.getElementById("spgContact").value.trim();
    const contactKey = contactRaw.toLowerCase();
    const db = JSON.parse(localStorage.getItem("spgAccountsDB") || "{}");

     if (db[contactKey] && db[contactKey].password) {
        err.innerHTML = "Account already exists with this ID! Please switch to <strong>Already Account</strong> tab.";
        err.style.display = "block";
        return;
    }
    
    err.style.display = "none";
    _spgPendingUser = {
        accId: "SST-" + Math.floor(100000 + Math.random() * 900000),
        name: document.getElementById("spgName").value.trim(),
        contact: contactRaw,
        city: document.getElementById("spgCity").value.trim(),
        zip: document.getElementById("spgZip").value.trim(),
        dest: document.getElementById("spgDestLabel").textContent,
        bookings: [],
        transactions: [],
        savedItems: [],
        searches: [],
        tickets: []
    };

    _spgOtp = Math.floor(100000 + Math.random() * 900000).toString();
    document.getElementById("spgSignupShowContact").textContent = contactRaw;
    document.getElementById("spgSignupDemoOtp").textContent = _spgOtp;

    document.getElementById("spgModeTabs").style.display = "none";
    document.getElementById("spgSignupStep1").style.display = "none";
    document.getElementById("spgSignupStep2").style.display = "block";
};

// PART 1: CREATE ACCOUNT - STEP 2 (OTP + SET PASSWORD)
window.spgHandleSignupStep2 = function (e) {
    e.preventDefault();
    const otp = document.getElementById("spgSignupOtpInput").value.trim();
    const pass1 = document.getElementById("spgNewPass").value;
    const pass2 = document.getElementById("spgConfirmPass").value;
    const err = document.getElementById("spgErrSignup2");

    if (otp !== _spgOtp) {
        err.textContent = "Invalid OTP! Please enter the exact 6-digit OTP.";
        err.style.display = "block";
        return;
    }
    if (pass1 !== pass2) {
        err.textContent = "Passwords do not match! Enter same password in both fields.";
        err.style.display = "block";
        return;
    }

    err.style.display = "none";
    _spgPendingUser.password = pass1;

    const contactKey = _spgPendingUser.contact.toLowerCase();
    const db = JSON.parse(localStorage.getItem("spgAccountsDB") || "{}");
    db[contactKey] = _spgPendingUser;
    localStorage.setItem("spgAccountsDB", JSON.stringify(db));
    localStorage.setItem("spgUser", JSON.stringify(_spgPendingUser));

    spgShowReceipt(_spgPendingUser);
};

// PART 2: EXISTING ACCOUNT LOGIN - STEP 1 (ID + PASSWORD + CAPTCHA)
window.spgHandleLoginStep1 = function (e) {
    e.preventDefault();
    const loginId = document.getElementById("spgLoginId").value.trim().toLowerCase();
    const pass = document.getElementById("spgLoginPass").value;
    const cap = document.getElementById("spgCapInput2").value.trim();
    const err = document.getElementById("spgErrLogin1");

    if (cap !== _spgCaptcha) {
        err.textContent = "Incorrect Captcha. Please enter the 5-digit number.";
        err.style.display = "block";
        spgGenCap();
        return;
    }

    const db = JSON.parse(localStorage.getItem("spgAccountsDB") || "{}");
    const account = db[loginId];

    if (!account) {
        err.textContent = "No account found with this Email/Mobile. Please create an account first.";
        err.style.display = "block";
        return;
    }
    if (account.password !== pass) {
        err.textContent = "Incorrect Password! Please try again.";
        err.style.display = "block";
        return;
    }

    err.style.display = "none";
    _spgPendingUser = account;
    _spgOtp = Math.floor(100000 + Math.random() * 900000).toString();

    document.getElementById("spgLoginShowName").textContent = account.name;
    document.getElementById("spgLoginShowContact").textContent = account.contact;
    document.getElementById("spgLoginDemoOtp").textContent = _spgOtp;

    document.getElementById("spgModeTabs").style.display = "none";
    document.getElementById("spgLoginStep1").style.display = "none";
    document.getElementById("spgLoginStep2").style.display = "block";
};

// PART 2: EXISTING ACCOUNT LOGIN - STEP 2 (OTP VERIFY)
window.spgHandleLoginStep2 = function (e) {
    e.preventDefault();
    const otp = document.getElementById("spgLoginOtpInput").value.trim();
    const err = document.getElementById("spgErrLogin2");

    if (otp !== _spgOtp) {
        err.textContent = "Invalid OTP! Please enter the 6-digit OTP shown above.";
        err.style.display = "block";
        return;
    }

    err.style.display = "none";
    localStorage.setItem("spgUser", JSON.stringify(_spgPendingUser));
    spgShowReceipt(_spgPendingUser);
};

function spgShowReceipt(user) {
    document.getElementById("recAccId").textContent = user.accId;
    document.getElementById("recName").textContent = user.name;
    document.getElementById("recContact").textContent = user.contact;
    document.getElementById("recLocation").textContent = user.city + " - " + user.zip;

    document.getElementById("spgSignupStep2").style.display = "none";
    document.getElementById("spgLoginStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "block";
    spgSyncHeader();
}

window.spgGoProfile = function () {
    closeSpgModal();
    window.location.href = "profile.html";
};

window.spgSyncHeader = function () {
    const raw = localStorage.getItem("spgUser");
    const btn = document.getElementById("headerAccountBtn");
    if (!raw || !btn) return;
    const user = JSON.parse(raw);
    btn.textContent = "\uD83D\uDC64 " + user.name + " \u25BE";

    let menu = document.getElementById("spgUserMenu");
    if (!menu) {
        menu = document.createElement("div");
        menu.id = "spgUserMenu";
        menu.style.cssText = "display:none;position:fixed;z-index:100000;min-width:190px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;box-shadow:0 14px 34px rgba(15,23,42,.22);overflow:hidden;font-family:system-ui,sans-serif";
        const addItem = function (label, color, action) {
            const item = document.createElement("button");
            item.type = "button";
            item.textContent = label;
            item.style.cssText = "display:block;width:100%;padding:13px 18px;border:0;background:#fff;text-align:left;font-size:14px;font-weight:600;cursor:pointer;color:" + color;
            item.onclick = action;
            menu.appendChild(item);
        };
        addItem("My Profile", "#0f172a", function () { window.location.href = "profile.html"; });
        addItem("Logout", "#dc2626", function () {
            localStorage.removeItem("spgUser");
            localStorage.removeItem("sst_global_user");
            window.location.reload();
        });
        document.body.appendChild(menu);
        document.addEventListener("click", function () { menu.style.display = "none"; });
        window.addEventListener("scroll", function () { menu.style.display = "none"; });
    }

    btn.onclick = function (e) {
        e.stopPropagation();
        const open = menu.style.display === "block";
        const r = btn.getBoundingClientRect();
        menu.style.top = (r.bottom + 8) + "px";
        menu.style.right = Math.max(8, document.documentElement.clientWidth - r.right) + "px";
        menu.style.display = open ? "none" : "block";
    };
};
function applySavedTheme() {
  const savedTheme = localStorage.getItem("spg_theme") || "system"; // आपकी key का नाम चेक करें
  let isDark = false;

  if (savedTheme === "dark") {
    isDark = true;
  } else if (savedTheme === "system") {
    isDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  document.documentElement.classList.toggle("dark-theme", isDark);
  document.body.classList.toggle("dark-theme", isDark);
}

// पेज लोड होते ही और सिस्टम थीम बदलने पर तुरंत चलाएँ
applySavedTheme();
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applySavedTheme);
