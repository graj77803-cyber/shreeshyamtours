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
        }
        .spg-modal-box input {
            width: 100%;
            padding: 10px 12px;
            margin: 4px 0 12px;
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
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <h3 style="margin:0; font-size:1.15rem;" id="spgModalHeading">&#128274; Login Required to View Info</h3>
                <span onclick="closeSpgModal()" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">X</span>
            </div>
            <p style="font-size:0.84rem; color:#4b5563; margin:0 0 12px;">Selected Destination: <strong id="spgDestLabel"></strong></p>

            <form id="spgStep1" onsubmit="spgVerifyCaptcha(event)">
                <label style="font-size:0.82rem; font-weight:600;">Full Name *</label>
                <input type="text" id="spgName" placeholder="Enter your full name" required>
                <label style="font-size:0.82rem; font-weight:600;">Email ID or Mobile Number *</label>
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
                    <div class="cap-code" id="spgCapDisplay">74920</div>
                    <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer; background:#fff;">&#8635;</button>
                    <input type="text" id="spgCapInput" placeholder="Type numbers" maxlength="5" style="margin:0;" required>
                </div>
                <p id="spgErr1" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify Captcha &amp; Send OTP &rarr;</button>
            </form>

            <form id="spgStep2" onsubmit="spgVerifyOtp(event)" style="display:none;">
                <div class="otp-box">
                    OTP sent to <strong id="spgShowContact"></strong><br>
                    Your Verification OTP: <strong id="spgDemoOtp"></strong>
                </div>
                <label style="font-size:0.82rem; font-weight:600;">Enter 6-Digit OTP *</label>
                <input type="text" id="spgOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>
                <p id="spgErr2" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
                <button type="submit" class="spg-btn">Verify OTP &amp; Unlock Details &check;</button>
            </form>

            <div id="spgStep3" style="display:none;">
                <div style="border:1px solid #cbd5e1; border-radius:12px; overflow:hidden; margin-bottom:14px; font-size:0.84rem;">
                    <div style="background:#0f172a; color:#fff; padding:10px 14px; font-weight:700;">
                        &#128196; Account &amp; Inquiry Receipt (SkyPort Global)
                    </div>
                    <div style="padding:12px 14px; background:#f8fafc; line-height:1.65;">
                        <div><strong>Account ID:</strong> <span id="recAccId" style="color:#2563eb; font-weight:700;"></span></div>
                        <div><strong>Full Name:</strong> <span id="recName"></span></div>
                        <div><strong>Email / Mobile:</strong> <span id="recContact"></span></div>
                        <div><strong>City &amp; Zip Code:</strong> <span id="recLocation"></span></div>
                        <div><strong>Destination:</strong> <span id="recDest"></span></div>
                        <div style="margin-top:6px; color:#15803d; font-weight:600;">&check; Verified via OTP &bull; Full Package &amp; Visa Info Unlocked</div>
                    </div>
                </div>
                <button type="button" class="spg-btn" onclick="spgGoBooking()">Continue to Complete Booking Details &rarr;</button>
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
    const el = document.getElementById("spgCapDisplay");
    if (el) el.textContent = _spgCaptcha;
};

window.openSpgGate = function (destName) {
    const existing = localStorage.getItem("spgUser");
    if (existing) {
        window.location.href = "profile.html";
        return;
    }
    const modal = document.getElementById("spgModal");
    if (!modal) return;

    document.getElementById("spgDestLabel").textContent = destName || "Login/Create Account";
    document.getElementById("spgStep1").style.display = "block";
    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "none";
    document.getElementById("spgErr1").style.display = "none";
    document.getElementById("spgCapInput").value = "";
    spgGenCap();
    modal.style.display = "flex";
};

window.closeSpgModal = function () {
    const modal = document.getElementById("spgModal");
    if (modal) modal.style.display = "none";
};

window.spgVerifyCaptcha = function (e) {
    e.preventDefault();
    const input = document.getElementById("spgCapInput").value.trim();
    const err = document.getElementById("spgErr1");

    if (input !== _spgCaptcha) {
        err.textContent = "Incorrect Captcha. Please enter the exact 5-digit number.";
        err.style.display = "block";
        spgGenCap();
        return;
    }

    err.style.display = "none";
    const contactVal = document.getElementById("spgContact").value.trim().toLowerCase();
    const allAccounts = JSON.parse(localStorage.getItem("spgAccountsDB") || "{}");
    const existingAccount = allAccounts[contactVal];

    if (existingAccount) {
        // अगर अकाउंट पहले से बना है, तो वही पुराना Account ID और सारी पुरानी हिस्ट्री रखें
        _spgPendingUser = {
            ...existingAccount,
            name: document.getElementById("spgName").value.trim() || existingAccount.name,
            city: document.getElementById("spgCity").value.trim() || existingAccount.city,
            zip: document.getElementById("spgZip").value.trim() || existingAccount.zip,
            dest: document.getElementById("spgDestLabel").textContent
        };
    } else {
        // पहली बार नया अकाउंट बनने पर नया SST-XXXXXX कोड दें
        _spgPendingUser = {
            accId: "SST-" + Math.floor(100000 + Math.random() * 900000),
            name: document.getElementById("spgName").value.trim(),
            contact: document.getElementById("spgContact").value.trim(),
            city: document.getElementById("spgCity").value.trim(),
            zip: document.getElementById("spgZip").value.trim(),
            dest: document.getElementById("spgDestLabel").textContent,
            bookings: [],
            transactions: [],
            savedItems: [],
            searches: [],
            tickets: []
        };
    }

    _spgOtp = Math.floor(100000 + Math.random() * 900000).toString();
    document.getElementById("spgShowContact").textContent = _spgPendingUser.contact;
    document.getElementById("spgDemoOtp").textContent = _spgOtp;

    document.getElementById("spgStep1").style.display = "none";
    document.getElementById("spgStep2").style.display = "block";
};

window.spgVerifyOtp = function (e) {
    e.preventDefault();
    const otpInput = document.getElementById("spgOtpInput").value.trim();
    const err = document.getElementById("spgErr2");

    if (otpInput !== _spgOtp) {
        err.textContent = "Invalid OTP. Please check and enter the 6-digit OTP.";
        err.style.display = "block";
        return;
    }

    err.style.display = "none";

    // परमानेंट अकाउंट डेटाबेस में सेव करें ताकि Logout के बाद भी हिस्ट्री सुरक्षित रहे
    const contactKey = _spgPendingUser.contact.trim().toLowerCase();
    const allAccounts = JSON.parse(localStorage.getItem("spgAccountsDB") || "{}");
    allAccounts[contactKey] = _spgPendingUser;
    localStorage.setItem("spgAccountsDB", JSON.stringify(allAccounts));

    // करंट लॉगिन सेशन सेट करें
    localStorage.setItem("spgUser", JSON.stringify(_spgPendingUser));

    document.getElementById("recAccId").textContent = _spgPendingUser.accId;
    document.getElementById("recName").textContent = _spgPendingUser.name;
    document.getElementById("recContact").textContent = _spgPendingUser.contact;
    document.getElementById("recLocation").textContent = _spgPendingUser.city + " - " + _spgPendingUser.zip;
    document.getElementById("recDest").textContent = _spgPendingUser.dest;

    document.getElementById("spgStep2").style.display = "none";
    document.getElementById("spgStep3").style.display = "block";
    spgSyncHeader();
};

window.spgGoBooking = function () {
    closeSpgModal();
    window.location.href = "booking.html";
};

window.spgSyncHeader = function () {
    const raw = localStorage.getItem("spgUser");
    const btn = document.getElementById("headerAccountBtn");
    if (raw && btn) {
        const user = JSON.parse(raw);
        btn.innerHTML = "&#128100; " + user.name;
        btn.onclick = function () {
            window.location.href = "profile.html";
        };
    }
};
