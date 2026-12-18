(function () {
  // Apna Cloudflare Worker URL yahan paste karein:
  const WORKER_URL = '';

  const path = window.location.pathname.toLowerCase();
  const isIntl = path.includes('international');
  const isDom = path.includes('domestic');

  const botName = isIntl
    ? '✦ SkyPort Global AI'
    : isDom
    ? '✦ Shree Shyam Yatra AI'
    : '✦ Shyam QuickTrip AI';

  const welcomeMsg = isIntl
    ? 'Welcome to SkyPort Global! Ask me about 50+ international destinations, visa requirements, or tour packages.'
    : isDom
    ? 'Namaste! Ask me about Kedarnath, Kashmir, Kerala, Rajasthan, or custom family & group yatras.'
    : 'Namaste! Welcome to Shyam QuickTrip (A Shree Shyam Tours Venture). Ask me about Flights, Trains, Cabs, Passport, or Tours!';

  const css = document.createElement('style');
  css.innerHTML = `
    .sst-ai-fab {
      position: fixed; bottom: 22px; right: 22px; z-index: 9999;
      background: linear-gradient(135deg, #0a192f 0%, #0284c7 100%);
      color: #fff; border: 1.5px solid #38bdf8; padding: 12px 20px;
      border-radius: 999px; font-weight: 700; font-size: 13.5px;
      cursor: pointer; box-shadow: 0 10px 25px rgba(2, 132, 199, 0.35);
      font-family: 'Plus Jakarta Sans', Arial, sans-serif; transition: 0.2s;
    }
    .sst-ai-fab:hover { transform: translateY(-2px); }

    .sst-ai-window {
      display: none; position: fixed; bottom: 78px; right: 22px; z-index: 9999;
      width: 345px; max-width: calc(100vw - 32px); background: #ffffff;
      border-radius: 16px; border: 1px solid #cbd5e1; overflow: hidden;
      box-shadow: 0 22px 48px rgba(10, 25, 47, 0.28);
      font-family: 'Plus Jakarta Sans', Arial, sans-serif;
    }
    .sst-ai-window.open { display: flex; flex-direction: column; }

    .sst-ai-header {
      background: linear-gradient(135deg, #0a192f, #0369a1);
      color: #fff; padding: 14px 16px; display: flex;
      justify-content: space-between; align-items: center;
    }
    .sst-ai-header strong { font-size: 14.5px; display: block; }
    .sst-ai-header small { font-size: 11px; color: #bae6fd; }

    .sst-ai-body {
      height: 270px; overflow-y: auto; padding: 14px; background: #f8fafc;
      display: flex; flex-direction: column; gap: 10px; font-size: 13.5px;
    }
    .sst-b-msg {
      background: #e0f2fe; color: #0f172a; padding: 10px 13px;
      border-radius: 14px 14px 14px 3px; align-self: flex-start; max-width: 86%; line-height: 1.45;
    }
    .sst-u-msg {
      background: #0a192f; color: #fff; padding: 10px 13px;
      border-radius: 14px 14px 3px 14px; align-self: flex-end; max-width: 86%; line-height: 1.45;
    }

    .sst-ai-footer { display: flex; border-top: 1px solid #e2e8f0; background: #fff; }
    .sst-ai-footer input {
      flex: 1; border: none; padding: 12px 14px; font-size: 13.5px; outline: none;
    }
    .sst-ai-footer button {
      background: #0284c7; color: #fff; border: none; padding: 0 18px;
      font-weight: 700; font-size: 13.5px; cursor: pointer;
    }
    .sst-ai-footer button:hover { background: #0369a1; }
  `;
  document.head.appendChild(css);

  const box = document.createElement('div');
  box.innerHTML = `
    <button class="sst-ai-fab" id="sstAiFab">${botName}</button>
    <div class="sst-ai-window" id="sstAiWin">
      <div class="sst-ai-header">
        <div>
          <strong>${botName}</strong>
          <small>Online • Shree Shyam Tours Desk</small>
        </div>
        <button id="sstAiClose" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer;">✕</button>
      </div>
      <div class="sst-ai-body" id="sstAiBody">
        <div class="sst-b-msg">${welcomeMsg}</div>
      </div>
      <form class="sst-ai-footer" id="sstAiForm">
        <input type="text" id="sstAiInp" placeholder="Type your question..." required />
        <button type="submit">Send</button>
      </form>
    </div>
  `;
  document.body.appendChild(box);

  const win = document.getElementById('sstAiWin');
  const body = document.getElementById('sstAiBody');
  document.getElementById('sstAiFab').onclick = () => win.classList.toggle('open');
  document.getElementById('sstAiClose').onclick = () => win.classList.remove('open');

  document.getElementById('sstAiForm').onsubmit = async (e) => {
    e.preventDefault();
    const inp = document.getElementById('sstAiInp');
    const q = inp.value.trim();
    if (!q) return;

    body.innerHTML += `<div class="sst-u-msg">${q}</div>`;
    inp.value = '';
    body.scrollTop = body.scrollHeight;

    const typingId = 'typing_' + Date.now();
    body.innerHTML += `<div class="sst-b-msg" id="${typingId}" style="opacity:0.7;">Typing...</div>`;
    body.scrollTop = body.scrollHeight;

    let reply = '';
    if (WORKER_URL) {
      try {
        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: q, page: botName })
        });
        const data = await res.json();
        reply = data.reply;
      } catch (err) {
        reply = '';
      }
    }

    if (!reply) {
      const t = q.toLowerCase();
      if (t.includes('flight')) reply = 'We book Domestic & International flights at best agent fares! Share your From, To & Date on our Enquiry page or WhatsApp +91 98340 08850.';
      else if (t.includes('train') || t.includes('rail')) reply = 'For IRCTC railway ticket bookings & route help, message our Jalgaon desk at +91 98340 08850 or click Railway Booking.';
      else if (t.includes('passport') || t.includes('visa')) reply = 'We provide complete Passport (New/Renewal) & International Visa assistance for 50+ countries. Call/WhatsApp +91 98340 08850.';
      else if (t.includes('cab') || t.includes('group') || t.includes('bus')) reply = 'Sedans, SUVs, Tempo Travellers & group tour packages are available at best rates. Click Enquiry to get a quote!';
      else reply = 'Thank you for reaching Shree Shyam Tours! For instant quotes & bookings, call/WhatsApp +91 98340 08850 / +91 98501 58460 or email explore.shreeshyamtours@gmail.com.';
    }

    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    body.innerHTML += `<div class="sst-b-msg">${reply}</div>`;
    body.scrollTop = body.scrollHeight;
  };
})();
