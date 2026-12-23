document.addEventListener("DOMContentLoaded", function () {
  // 1. Check karein ki user pehle se logged in hai ya nahi
  const user = JSON.parse(localStorage.getItem("sst_user"));
  const navContainer = document.getElementById("auth-nav-container");

  if (navContainer) {
    if (user && user.isLoggedIn) {
      // Agar account ban chuka hai / login hai to Profile button dikhao
      navContainer.innerHTML = `
        <a href="profile.html" style="background: #0d9488; color: white; padding: 8px 18px; border-radius: 50px; text-decoration: none; font-weight: bold;">
          👤 ${user.name.split(" ")[0]} (Profile)
        </a>
      `;
    } else {
      // Agar login nahi hai to Sign In button dikhao
      navContainer.innerHTML = `
        <button onclick="openAuthModal()" style="background: #f97316; color: white; border: none; padding: 8px 18px; border-radius: 50px; cursor: pointer; font-weight: bold;">
          Sign In / Sign Up
        </button>
      `;
    }
  }

  // 2. Login / Sign Up Modal HTML inject karein
  const modalHTML = `
    <div id="sstAuthModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.6); backdrop-filter:blur(5px); z-index:9999; justify-content:center; align-items:center;">
      <div style="background:white; padding:25px; border-radius:16px; width:90%; max-width:380px; position:relative; box-shadow:0 10px 25px rgba(0,0,0,0.2);">
        <span onclick="closeAuthModal()" style="position:absolute; top:12px; right:16px; font-size:22px; cursor:pointer;">&times;</span>
        <h2 id="authTitle" style="margin-top:0; color:#10233f;">Create Account</h2>
        
        <form id="sstAuthForm">
          <div id="nameField">
            <label>Full Name</label>
            <input type="text" id="userName" placeholder="Apna naam likhein" required style="width:100%; padding:10px; margin:6px 0 12px; border:1px solid #ccc; border-radius:8px; box-sizing:border-box;">
          </div>
          
          <label>Email ya Mobile Number</label>
          <input type="text" id="userContact" placeholder="Email ya 10-digit mobile" required style="width:100%; padding:10px; margin:6px 0 12px; border:1px solid #ccc; border-radius:8px; box-sizing:border-box;">
          
          <label>Password</label>
          <input type="password" id="userPass" placeholder="Password banayein" required style="width:100%; padding:10px; margin:6px 0 16px; border:1px solid #ccc; border-radius:8px; box-sizing:border-box;">
          
          <button type="submit" style="width:100%; background:#0d9488; color:white; padding:12px; border:none; border-radius:8px; font-size:16px; font-weight:bold; cursor:pointer;">
            Continue to Profile
          </button>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHTML);

  // 3. Form Submit hone par Page Reload rokna aur Account Save karna
  document.getElementById("sstAuthForm").addEventListener("submit", function (e) {
    e.preventDefault(); // YAHI SABSE ZAROORI HAI (Page refresh rokta hai)

    const name = document.getElementById("userName").value.trim();
    const contact = document.getElementById("userContact").value.trim();
    const pass = document.getElementById("userPass").value.trim();

    const userData = {
      name: name || "Traveler",
      contact: contact,
      password: pass,
      isLoggedIn: true,
      joinedDate: new Date().toLocaleDateString()
    };

    // Browser ki memory mein account save karein
    localStorage.setItem("sst_user", JSON.stringify(userData));

    // Seedha Profile page par bhejein
    window.location.href = "profile.html";
  });
});

function openAuthModal() {
  document.getElementById("sstAuthModal").style.display = "flex";
}

function closeAuthModal() {
  document.getElementById("sstAuthModal").style.display = "none";
}
// Line 83 se paste karein:
if (window.location.search.includes("auth=open")) {
  window.addEventListener("load", function () {
    openAuthModal();
  });
}
