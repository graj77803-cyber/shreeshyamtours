document.addEventListener("DOMContentLoaded", function () {
  // 1. Check karein user logged in hai ya nahi
  const user = JSON.parse(localStorage.getItem("sst_user"));
  const navContainer = document.getElementById("auth-nav-container");

  if (navContainer) {
    if (user && user.isLoggedIn) {
      navContainer.innerHTML = `
        <a href="profile.html" style="background: linear-gradient(135deg, #0d9488, #0f766e); color: white; padding: 9px 18px; border-radius: 50px; text-decoration: none; font-weight: 600; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 4px 12px rgba(13,148,136,0.3);">
          👤 ${user.name.split(" ")[0]}
        </a>
      `;
    } else {
      navContainer.innerHTML = `
        <button onclick="openAuthModal('signup')" style="background: linear-gradient(135deg, #f97316, #ea580c); color: white; border: none; padding: 9px 20px; border-radius: 50px; cursor: pointer; font-weight: 600; font-size: 14px; box-shadow: 0 4px 12px rgba(249,115,22,0.3);">
          Sign In
        </button>
      `;
    }
  }

  // 2. Blurred Login & Sign Up Popup Modal
  const modalHTML = `
    <div id="sstAuthModal" style="display:none; position:fixed; inset:0; background:rgba(16,35,63,0.65); backdrop-filter:blur(6px); z-index:99999; justify-content:center; align-items:center; padding:16px;">
      <div style="background:#ffffff; padding:28px 24px; border-radius:20px; width:100%; max-width:390px; position:relative; box-shadow:0 20px 40px rgba(0,0,0,0.25); font-family:sans-serif;">
        <span onclick="closeAuthModal()" style="position:absolute; top:14px; right:18px; font-size:24px; color:#64748b; cursor:pointer;">&times;</span>
        
        <div style="display:flex; gap:8px; margin-bottom:20px; background:#f1f5f9; padding:4px; border-radius:12px;">
          <button type="button" id="tabSignup" onclick="switchAuthTab('signup')" style="flex:1; padding:8px; border:none; border-radius:9px; font-weight:600; cursor:pointer; background:#0d9488; color:white;">Create Account</button>
          <button type="button" id="tabLogin" onclick="switchAuthTab('login')" style="flex:1; padding:8px; border:none; border-radius:9px; font-weight:600; cursor:pointer; background:transparent; color:#475569;">Sign In</button>
        </div>

        <form id="sstAuthForm">
          <div id="nameGroup">
            <label style="font-size:13px; font-weight:600; color:#334155;">Full Name</label>
            <input type="text" id="authName" placeholder="Enter your full name" style="width:100%; padding:11px; margin:5px 0 14px; border:1px solid #cbd5e1; border-radius:10px; box-sizing:border-box;">
          </div>

          <label style="font-size:13px; font-weight:600; color:#334155;">Email or Mobile Number</label>
          <input type="text" id="authContact" placeholder="e.g. rahul@gmail.com or 9876543210" required style="width:100%; padding:11px; margin:5px 0 14px; border:1px solid #cbd5e1; border-radius:10px; box-sizing:border-box;">

          <label style="font-size:13px; font-weight:600; color:#334155;">Password</label>
          <input type="password" id="authPass" placeholder="Enter password" required style="width:100%; padding:11px; margin:5px 0 18px; border:1px solid #cbd5e1; border-radius:10px; box-sizing:border-box;">

          <p id="authError" style="color:#dc2626; font-size:13px; margin:-8px 0 12px; display:none;"></p>

          <button type="submit" id="authSubmitBtn" style="width:100%; background:linear-gradient(135deg, #0d9488, #0f766e); color:white; padding:12px; border:none; border-radius:10px; font-size:15px; font-weight:600; cursor:pointer;">
            Create Account & Open Profile
          </button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  let currentMode = "signup";

  window.switchAuthTab = function (mode) {
    currentMode = mode;
    const nameGroup = document.getElementById("nameGroup");
    const tabSignup = document.getElementById("tabSignup");
    const tabLogin = document.getElementById("tabLogin");
    const submitBtn = document.getElementById("authSubmitBtn");
    document.getElementById("authError").style.display = "none";

    if (mode === "signup") {
      nameGroup.style.display = "block";
      tabSignup.style.background = "#0d9488";
      tabSignup.style.color = "white";
      tabLogin.style.background = "transparent";
      tabLogin.style.color = "#475569";
      submitBtn.textContent = "Create Account & Open Profile";
    } else {
      nameGroup.style.display = "none";
      tabLogin.style.background = "#0d9488";
      tabLogin.style.color = "white";
      tabSignup.style.background = "transparent";
      tabSignup.style.color = "#475569";
      submitBtn.textContent = "Sign In to Profile";
    }
  };

  // 3. Form Submit Handler
  document.getElementById("sstAuthForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("authName").value.trim();
    const contact = document.getElementById("authContact").value.trim();
    const pass = document.getElementById("authPass").value.trim();
    const errBox = document.getElementById("authError");

    if (currentMode === "signup") {
      if (!name) {
        errBox.textContent = "Please enter your full name.";
        errBox.style.display = "block";
        return;
      }
      const newUser = {
        name: name,
        contact: contact,
        password: pass,
        isLoggedIn: true,
        joinedDate: new Date().toLocaleDateString("en-IN")
      };
      localStorage.setItem("sst_user", JSON.stringify(newUser));
      window.location.href = "profile.html";
    } else {
      const saved = JSON.parse(localStorage.getItem("sst_user"));
      if (saved && saved.contact === contact && saved.password === pass) {
        saved.isLoggedIn = true;
        localStorage.setItem("sst_user", JSON.stringify(saved));
        window.location.href = "profile.html";
      } else {
        errBox.textContent = "Account not found or wrong password. Please Create Account first.";
        errBox.style.display = "block";
      }
    }
  });
});

function openAuthModal(mode = "signup") {
  document.getElementById("sstAuthModal").style.display = "flex";
  if (window.switchAuthTab) window.switchAuthTab(mode);
}

function closeAuthModal() {
  document.getElementById("sstAuthModal").style.display = "none";
}

