/* ==========================================================================
   SHREE SHYAM TOURS - GLOBAL TOP-RIGHT PROFILE & SINGLE SIGN-ON (auth-header.js)
   ========================================================================== */

// 1. Top-Right Profile Pill और Global Login Popup का स्टाइल
const sstGlobalStyle = document.createElement("style");
sstGlobalStyle.innerHTML = `
  #sstGlobalProfileBar {
    position: fixed;
    top: 14px;
    right: 18px;
    z-index: 99999;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  }
  .sst-profile-pill {
    background: linear-gradient(135deg, #0f172a, #1e293b);
    color: #ffffff;
    border: 1.5px solid #e0a541;
    padding: 8px 16px;
    border-radius: 50px;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.28);
    text-decoration: none;
    transition: transform 0.2s ease;
  }
  .sst-profile-pill:hover {
    transform: translateY(-2px);
  }
  .sst-avatar-circle {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #e0a541;
    color: #0f172a;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.8rem;
  }

  /* अगर किसी पेज पर अपना modal नहीं है तो उसके लिए पॉपअप CSS */
  .sst-quick-modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.75);
    backdrop-filter: blur(5px);
    z-index: 100000;
    align-items: center;
    justify-content: center;
    padding: 15px;
    font-family: sans-serif;
  }
  .sst-quick-box {
    background: #fff;
    width: 100%;
    max-width: 400px;
    border-radius: 16px;
    padding: 22px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
    color: #0f172a;
  }
  .sst-quick-box label { display: block; margin-top: 10px; margin-bottom: 4px; font-size: 0.82rem; font-weight: 600; }
  .sst-quick-box input { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; box-sizing: border-box; }
  .sst-quick-btn { width: 100%; margin-top: 15px; padding: 11px; background: #0f172a; color: #fff; border: none; border-radius: 10px; font-weight: 700; cursor: pointer; }
`;
document.head.appendChild(sstGlobalStyle);

// 2. हर पेज पर Top-Right बटन और बैकअप लॉगिन बॉक्स बनाना
document.addEventListener("DOMContentLoaded", () => {
  // Top-Right Bar जोड़ें
  const bar = document.createElement("div");
  bar.id = "sstGlobalProfileBar";
  document.body.appendChild(bar);

  // जिन पेजों (जैसे Home, Booking, Services) पर spgModal नहीं है, उनके लिए लॉगिन पॉपअप जोड़ें
  if (!document.getElementById("spgModal")) {
    const quickModal = document.createElement("div");
    quickModal.innerHTML = `
      <div class="sst-quick-modal" id="sstQuickModal">
        <div class="sst-quick-box">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <h3 style="margin:0;">🔐 Member Sign In</h3>
            <span onclick="document.getElementById('sstQuickModal').style.display='none'" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">✕</span>
          </div>
          <form onsubmit="sstQuickLoginSave(event)">
            <label>Full Name *</label>
            <input type="text" id="qName" placeholder="Enter your full name" required>
            <label>Email ID or Mobile Number *</label>
            <input type="text" id="qContact" placeholder="e.g., rahul@gmail.com or 9876543210" required>
            <div style="display:grid; grid-template-columns:1.3fr 1fr; gap:10px;">
              <div>
                <label>City Name *</label>
                <input type="text" id="qCity" placeholder="e.g., Jalgaon" required>
              </div>
              <div>
                <label>Zip / PIN Code *</label>
                <input type="text" id="qZip" placeholder="e.g., 425001" maxlength="6" required>
              </div>
            </div>
            <button type="submit" class="sst-quick-btn">Sign In & Unlock Profile ✓</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(quickModal);
  }

  // अगर यूज़र international.html या domestic.html के पुराने spgStep2 फॉर्म से OTP वेरीफाई करता है,
  // तो उसकी जानकारी भी अपने आप Global Profile में सेव कर लें!
  const existingOtpForm = document.getElementById("spgStep2");
  if (existingOtpForm) {
    existingOtpForm.addEventListener("submit", () => {
      setTimeout(() => {
        const nameEl = document.getElementById("spgName");
        const contactEl = document.getElementById("spgContact");
        const cityEl = document.getElementById("spgCity");
        const zipEl = document.getElementById("spgZip");
        const accEl = document.getElementById("recAccId");

        // चेक करें कि Step 3 (Receipt) खुल गया है यानी OTP सही था
        const step3 = document.getElementById("spgStep3");
        if (step3 && step3.style.display !== "none" && nameEl && nameEl.value) {
          const userObj = {
            accId: (accEl && accEl.innerText) ? accEl.innerText : ("SST-" + Math.floor(100000 + Math.random() * 900000)),
            name: nameEl.value.trim(),
            contact: contactEl ? contactEl.value.trim() : "",
            city: cityEl ? cityEl.value.trim() : "",
            zip: zipEl ? zipEl.value.trim() : ""
          };
          localStorage.setItem("sst_global_user", JSON.stringify(userObj));
          updateTopRightProfile();
        }
      }, 200);
    });
  }

  updateTopRightProfile();
});

// 3. Quick Login सेव करने का फंक्शन
function sstQuickLoginSave(e) {
  e.preventDefault();
  const userObj = {
    accId: "SST-" + Math.floor(100000 + Math.random() * 900000),
    name: document.getElementById("qName").value.trim(),
    contact: document.getElementById("qContact").value.trim(),
    city: document.getElementById("qCity").value.trim(),
    zip: document.getElementById("qZip").value.trim()
  };
  localStorage.setItem("sst_global_user", JSON.stringify(userObj));
  document.getElementById("sstQuickModal").style.display = "none";
  updateTopRightProfile();
}

// 4. किसी भी पेज पर लॉगिन बटन क्लिक करने पर पॉपअप खोलना
function triggerGlobalLogin() {
  if (typeof openSpgModal === "function") {
    openSpgModal("All Tours");
  } else if (document.getElementById("spgModal")) {
    document.getElementById("spgModal").style.display = "flex";
  } else if (document.getElementById("sstQuickModal")) {
    document.getElementById("sstQuickModal").style.display = "flex";
  }
}

// 5. हर पेज के Top-Right में यूज़र का प्रोफाइल बटन अपडेट करना
function updateTopRightProfile() {
  const bar = document.getElementById("sstGlobalProfileBar");
  if (!bar) return;

  const rawData = localStorage.getItem("sst_global_user");
  if (rawData) {
    const user = JSON.parse(rawData);
    const initial = user.name ? user.name.charAt(0).toUpperCase() : "U";
    const firstName = user.name ? user.name.split(" ")[0] : "Profile";
    bar.innerHTML = `
      <a href="profile.html" class="sst-profile-pill" title="Open Profile (${user.accId})">
        <span class="sst-avatar-circle">${initial}</span>
        <span>${firstName} • My Profile</span>
      </a>
    `;
  } else {
    bar.innerHTML = `
      <button type="button" onclick="triggerGlobalLogin()" class="sst-profile-pill">
        🔐 Sign In
      </button>
    `;
  }
}
