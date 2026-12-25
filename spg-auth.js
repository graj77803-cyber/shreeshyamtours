   <div> <button type="button" class="user-chip" id="headerAccountBtn" onclick="openSpgGate('Login/Create Account')">👤 Login</button></div>
<main class="atlys-grid" id="countriesGrid"></main>

  <div class="spg-modal" id="spgModal">
    <div class="spg-modal-box">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <h3 style="margin:0;" id="spgModalHeading">🔐 Login Required to View Info</h3>
        <span onclick="closeSpgModal()" style="cursor:pointer; font-weight:bold; font-size:1.2rem;">✕</span>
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
          <button type="button" onclick="spgGenCap()" style="padding:8px 12px; border-radius:8px; border:1px solid #ccc; cursor:pointer;">↻</button>

                    <input type="text" id="spgCapInput" placeholder="Type numbers" maxlength="5" style="margin:0;" required>
        </div>

        <p id="spgErr1" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
        <button type="submit" class="spg-btn">Verify Captcha & Send OTP →</button>
      </form>

      <form id="spgStep2" onsubmit="spgVerifyOtp(event)" style="display:none;">
        <div class="otp-box">
          OTP sent to <strong id="spgShowContact"></strong><br>
          Your Verification OTP: <strong id="spgDemoOtp"></strong>
        </div>
        <label style="font-size:0.82rem; font-weight:600;">Enter 6-Digit OTP *</label>
        <input type="text" id="spgOtpInput" placeholder="Enter 6-digit OTP" maxlength="6" required>
        <p id="spgErr2" style="color:#dc2626; font-size:0.82rem; display:none; margin:0 0 8px;"></p>
        <button type="submit" class="spg-btn">Verify OTP & Unlock Details ✓</button>
      </form>

      <div id="spgStep3" style="display:none;">
        <div style="border:1px solid #cbd5e1; border-radius:12px; overflow:hidden; margin-bottom:14px; font-size:0.84rem;">
          <div style="background:#0f172a; color:#fff; padding:10px 14px; font-weight:700;">
            📩 Account & Inquiry Receipt (SkyPort Global)
          </div>
          <div style="padding:12px 14px; background:#f8fafc; line-height:1.65;">
            <div><strong>Account ID:</strong> <span id="recAccId" style="color:#2563eb; font-weight:700;"></span></div>
            <div><strong>Full Name:</strong> <span id="recName"></span></div>
            <div><strong>Email / Mobile:</strong> <span id="recContact"></span></div>
            <div><strong>City & Zip Code:</strong> <span id="recLocation"></span></div>
            <div><strong>Destination:</strong> <span id="recDest"></span></div>
            <div style="margin-top:6px; color:#15803d; font-weight:600;">✔ Verified via OTP • Full Package & Visa Info Unlocked</div>
          </div>
        </div>
 
