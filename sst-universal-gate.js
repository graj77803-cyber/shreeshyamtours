
/* Shree Shyam Tours - Universal Login Popup */
(() => {
  if (window.__SST_GATE__) return;
  window.__SST_GATE__ = true;

  const css = `
  #sstGate{display:none;position:fixed;inset:0;z-index:999999;
  background:rgba(15,23,42,.78);backdrop-filter:blur(5px);
  align-items:center;justify-content:center;padding:15px;
  font-family:Arial;color:#111827}
  #sstGate.open{display:flex}
  #sstGate *{box-sizing:border-box}
  #sstGate .card{background:white;width:100%;max-width:456px;
  max-height:92vh;overflow:auto;border-radius:18px;padding:24px;
  box-shadow:0 20px 50px #0004;position:relative}
  #sstGate h2{font: bold 20px Georgia;margin:5px 30px 12px 0}
  #sstGate p{font-size:13px;color:#4b5563}
  #sstGate label{display:block;font-size:13px;font-weight:bold;margin:10px 0 5px}
  #sstGate input{width:100%;height:43px;padding:10px 12px;
  border:1px solid #d1d5db;border-radius:10px;font-size:14px}
  #sstGate .location{display:grid;grid-template-columns:1.3fr 1fr;gap:10px}
  #sstGate .captcha{display:grid;grid-template-columns:110px 40px 1fr;
  gap:8px;align-items:center;margin:8px 0}
  #sstGate .captcha b{background:#0f172a;color:#38bdf8;padding:13px 8px;
  border-radius:9px;text-align:center;letter-spacing:3px}
  #sstGate button{cursor:pointer}
  #sstGate .submit{width:100%;background:#2563eb;color:white;border:0;
  border-radius:10px;padding:13px;font-size:15px;font-weight:bold;margin-top:12px}
  #sstGate .close{position:absolute;right:15px;top:12px;
  background:none;border:0;font-size:27px}
  #sstGate .error{color:#dc2626;display:none}
  #sstGate .launch{position:fixed;right:22px;top:18px;background:#2563eb;
  color:white;border:0;border-radius:25px;padding:11px 17px;font-weight:bold}
  @media(max-width:480px){
    #sstGate .card{padding:20px 16px}
    #sstGate .captcha{grid-template-columns:90px 35px 1fr;gap:6px}
  }`;

  const style=document.createElement('style');
  style.textContent=css;
  document.head.appendChild(style);

  const host=document.createElement('div');
  host.id='sstGate';
  host.innerHTML=`
  <section class="card" role="dialog" aria-modal="true">
    <button class="close" id="sstClose">×</button>
    <h2>🔐 Login Required to View Info</h2>
    <p>Selected Destination: <strong id="sstDestination">General Enquiry</strong></p>

    <form id="sstDetails">
      <label>Full Name *</label>
      <input id="sstName" placeholder="Enter your full name" required>

      <label>Email ID or Mobile Number *</label>
      <input id="sstContact" placeholder="Email or 10-digit mobile" required>

      <div class="location">
        <div><label>City Name *</label>
        <input id="sstCity" placeholder="e.g. Jalgaon" required></div>
        <div><label>Zip / PIN Code *</label>
        <input id="sstPin" maxlength="6" placeholder="425001" required></div>
      </div>

      <label>Enter Number Captcha *</label>
      <div class="captcha">
        <b id="sstCaptcha"></b>
        <button type="button" id="sstRefresh">↻</button>
        <input id="sstCaptchaInput" maxlength="5" placeholder="Type numbers" required>
      </div>

      <p class="error" id="sstError"></p>
      <button class="submit">Verify Captcha &amp; Send OTP →</button>
      <p>Demo OTP only. Real SMS OTP needs backend integration.</p>
    </form>

    <form id="sstOtpForm" hidden>
      <p>Demo OTP: <strong id="sstDemoOtp"></strong></p>
      <label>Enter 6-Digit OTP *</label>
      <input id="sstOtpInput" maxlength="6" required>
      <p class="error" id="sstOtpError"></p>
      <button class="submit">Verify OTP &amp; Continue ✓</button>
    </form>
  </section>`;

  document.body.appendChild(host);

  const launch=document.createElement('button');
  launch.className='launch';
  launch.textContent='👤 Login';
  launch.onclick=()=>openSSTGate('General Enquiry');
  document.body.appendChild(launch);

  const $=id=>document.getElementById(id);
  let captcha='',otp='';

  function generateCaptcha(){
    captcha=String(Math.floor(10000+Math.random()*90000));
    $('sstCaptcha').textContent=captcha;
    $('sstCaptchaInput').value='';
  }

  function openSSTGate(destination='General Enquiry'){
    $('sstDestination').textContent=destination;
    $('sstDetails').hidden=false;
    $('sstOtpForm').hidden=true;
    $('sstError').style.display='none';
    host.classList.add('open');
    document.body.style.overflow='hidden';
    generateCaptcha();
  }

  function closeSSTGate(){
    host.classList.remove('open');
    document.body.style.overflow='';
  }

  $('sstClose').onclick=closeSSTGate;
  host.onclick=e=>{if(e.target===host)closeSSTGate()};
  $('sstRefresh').onclick=generateCaptcha;

  $('sstDetails').onsubmit=e=>{
    e.preventDefault();

    const contact=$('sstContact').value.trim();
    const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const validMobile=/^[6-9]\d{9}$/.test(contact.replace(/\D/g,''));

    if(!validEmail&&!validMobile){
      $('sstError').textContent='Enter valid email or mobile number.';
      $('sstError').style.display='block';
      return;
    }

    if(!/^\d{6}$/.test($('sstPin').value.trim())){
      $('sstError').textContent='Enter valid 6-digit PIN code.';
      $('sstError').style.display='block';
      return;
    }

    if($('sstCaptchaInput').value.trim()!==captcha){
      $('sstError').textContent='Captcha does not match.';
      $('sstError').style.display='block';
      generateCaptcha();
      return;
    }

    otp=String(Math.floor(100000+Math.random()*900000));
    $('sstDemoOtp').textContent=otp;
    $('sstDetails').hidden=true;
    $('sstOtpForm').hidden=false;
  };

  $('sstOtpForm').onsubmit=e=>{
    e.preventDefault();

    if($('sstOtpInput').value.trim()!==otp){
      $('sstOtpError').textContent='Incorrect OTP.';
      $('sstOtpError').style.display='block';
      return;
    }

    const customer={
      name:$('sstName').value.trim(),
      contact:$('sstContact').value.trim(),
      city:$('sstCity').value.trim(),
      pin:$('sstPin').value.trim(),
      destination:$('sstDestination').textContent
    };

    localStorage.setItem('sst_gate_customer',JSON.stringify(customer));
    localStorage.setItem('sst_logged_in','true');
    localStorage.setItem('sst_user_name',customer.name);

    closeSSTGate();
    alert('Demo verification successful!');
  };

  window.openSSTGate=openSSTGate;
  window.closeSSTGate=closeSSTGate;
  window.openSpgGate=openSSTGate;
  window.closeSpgModal=closeSSTGate;
})();
