/* ==========================================================================
   SHREE SHYAM TOURS - GLOBAL ATLYS STYLE AUTH & PROFILE SYSTEM (auth-header.js)
   ========================================================================== */

// 1. Atlys & SkyPort Global स्टाइल CSS इंजेक्ट करना
const globalAtlysStyles = document.createElement("style");
globalAtlysStyles.innerHTML = `
  /* Global Top Bar / Floating Profile Pill */
  #sstGlobalHeaderBar {
    position: fixed;
    top: 14px;
    right: 18px;
    z-index: 9990;
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  }
  .sst-pill-btn {
    background: #0f172a;
    color: #ffffff;
    border: 1px solid rgba(255,255,255,0.15);
    padding: 9px 18px;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
    transition: all 0.2s ease;
    text-decoration: none;
  }
  .sst-pill-btn:hover { transform: translateY(-2px); background: #1e293b; }
  .sst-pill-avatar {
    width: 24px; height: 24px; border-radius: 50%;
    background: #e0a541; color: #0f172a;
    display: inline-flex; align-items: center; justify-content: center;
    font-weight: 800; font-size: 0.78rem;
  }

  /* Atlys Style Cards Grid (सभी पेजों पर इस्तेमाल के लिए) */
  .atlys-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 22px;
    padding: 20px 0;
  }
  .atlys-card {
    background: #ffffff;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid #e2e8f0;
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    cursor: pointer;
    position: relative;
  }
  .atlys-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 32px rgba(15, 23, 42, 0.12);
  }
  .atlys-card-img-wrap {
    position: relative;
    height: 175px;
    width: 100%;
    overflow: hidden;
  }
  .atlys-card-img-wrap img {
    width: 100%; height: 100%; object-fit: cover;
  }
  .atlys-round-flag {
    position: absolute;
    bottom: -18px;
    left: 16px;
    width: 40px; height: 40px;
    border-radius: 50%;
    border: 3px solid #ffffff;
    box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    object-fit: cover;
    background: #fff;
  }
  .atlys-badge {
    position: absolute;
    top: 12px; right: 12px;
    background: rgba(15, 23, 42, 0.85);
    color: #fff;
    font-size: 0.72rem;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 999px;
    backdrop-filter: blur(4px);
  }
  .atlys-card-body {
    padding: 24px 16px 16px;
  }
  .atlys-card-title {
    margin: 0 0 6px;
    font-size: 1.12rem;
    font-weight: 800;
    color: #0f172a;
  }
  .atlys-card-sub {
    margin: 0 0 12px;
    font-size: 0.83rem;
    color: #64748b;
  }
  .atlys-card-btn {
    width: 100%;
    padding: 10px;
    border-radius: 10px;
    border: none;
    background: #f1f5f9;
    color: #0f172a;
    font-weight: 700;
    font-size: 0.85rem;
    cursor: pointer;
    transition: 0.2s;
  }
  .atlys-card:hover .atlys-card-btn {
    background: #0f172a;
    color: #ffffff;
  }

  /* Exact SkyPort / International Login Modal Format */
  .spg-modal {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.72);
    backdrop-filter: blur(6px);
    z-index: 10000;
    align-items: center;
    justify-content: center;
    padding: 16px;
    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  }
  .spg-modal-box {
    background: #ffffff;
    width: 100%;
    max-width: 430px;
    border-radius: 16px;
    padding: 22px;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.28);
    color: #0f172a;
    animation: spgPopIn 0.22s ease-out;
  }
  @keyframes spgPopIn {
    from { transform: scale(0.94); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }
  .spg-modal-box label {
    display: block;
    margin-top: 10px;
    margin-bottom: 4px;
    color: #1e293b;
  }
  .spg-modal-box input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.9rem;
    box-sizing: border-box;
    outline: none;
  }
  .spg-modal-box input:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
  .cap-row {
    display: flex;
    gap: 8px;
    align-items: center;
    margin-top: 4px;
  }
  .cap-code {
    background: #f1f5f9;
    padding: 8px 14px;
    border-radius: 8px;
    font-weight: 800;
    letter-spacing: 3px;
    border: 1px dashed #94a3b8;
    color: #0f172a;
    user-select: none;
  }
  .spg-btn {
    width: 100%;
    margin-top: 16px;
    padding: 11px;
    background: #0f172a;
    color: #ffffff;
    border: none;
    border-radius: 10px;
    font-weight: 700;
    font-size: 0.92rem;
    cursor: pointer;
    transition: background 0.2s;
  }
  .spg-btn:hover { background: #1e293b; }
  .otp-box {
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    padding: 12px;
    border-radius: 10px;
    font-size: 0.85rem;
    margin-bottom: 12px;
    color: #1e3a8a;
    line-height: 1.5;
  }
`;
document.head.appendChild(globalAtlysStyles);

// 2. हर पेज लोड होने पर पॉपअप और टॉप प्रोफाइल बार जोड़ना
document.addEventListener("DOMContentLoaded", () => {
  // अगर किसी पेज पर पुराना spgModal पहले से है तो हटा दें ताकि डुप्लीकेट न हो
  const oldModal = document.getElementById("spgModal");
  if (oldModal) oldModal.remove();

  // Top-Right Profile Pill Bar
  const headerBar = document.createElement("div");
  headerBar.id = "sstGlobalHeaderBar";
  document.body.appendChild(headerBar);

  // Exact Modal HTML (आपकी इमेज वाले IDs और स्ट्रक्चर के साथ)
  const modalWrapper = document.createElement("div");
  modalWrapper.innerHTML = `
    <div class="spg-modal" id="spgModal">
      <div class="spg-modal-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <h3 style="margin:0;" id="spgModalHeading">🔐 Login Required to View Info</h3>
          <span onclick="closeSpgModal()" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">✕</span>
        </div>
        <p style="font-size:0.84rem; color:#4b5563; margin:0 0 12px;">Selected Destination: <strong id="spgDestLabel">All Tours & Packages</strong></p>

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
            <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer; margin:0;">↻</button>
            <input type="text" id="spgCapInput" placeholder="Type numbers" maxlength="5" style="margin:0;" required>
          </div>
          <p id="spgErr1" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>
          <button type="submit" class="spg-btn">Verify Captcha & Send OTP →</button>
        </form>

        <form id="spgStep2" onsubmit="spgVerifyOtp(event)" style="display:none;">
          <div class="otp-box">
            OTP sent to <strong id="spgShowContact"></strong><br>
            Your Verification OTP: <strong id="spgDemoOtp"></strong>
          </div>
          <label style="font-size:0.82rem; font-weight:600;">Enter 6-Digit OTP *</label>
          <input type="text" id="spgOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>
          <p id="spgErr2" style="color:#dc2626; font-size:0.82rem; display:none; margin:8px 0 0;"></p>
          <button type="submit" class="spg-btn">Verify OTP & Unlock Details ✓</button>
        </form>

        <div id="spgStep3" style="display:none;">
          <div style="border:1px solid #cbd5e1; border-radius:12px; overflow:hidden; margin-bottom:14px; font-size:0.84rem;">
            <div style="background:#0f172a; color:#fff; padding:10px 14px; font-weight:700;">
              🧾 Account & Inquiry Receipt (Shree Shyam Tours)
            </div>
            <div style="padding:12px 14px; background:#f8fafc; line-height:1.65;">
              <div><strong>Account ID:</strong> <span id="recAccId" style="color:#2563eb; font-weight:700;"></span></div>
              <div><strong>Full Name:</strong> <span id="recName"></span></div>
              <div><strong>Email / Mobile:</strong> <span id="recContact"></span></div>
              <div><strong>City & Zip Code:</strong> <span id="recLocation"></span></div>
              <div><strong>Destination:</strong> <span id="recDest"></span></div>
            </div>
          </div>
          <button type="button" onclick="closeSpgModal()" class="spg-btn">Continue & Unlock All Pages ✓</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modalWrapper);
  renderGlobalProfileBar();
});

// 3. लॉगिन, OTP और Single Sign-On (LocalStorage) लॉजिक
let spgCurrentCap = "74920";
