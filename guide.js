document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("spgGlobalAiBtn")) return;

  const aiStyle = document.createElement("style");
  aiStyle.textContent = [
    "#spgGlobalAiBtn { position: fixed; bottom: 22px; right: 22px; z-index: 999999; background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; border: 1px solid rgba(255,255,255,0.25); border-radius: 50px; padding: 12px 22px; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 10px 25px rgba(15,23,42,0.4); display: flex; align-items: center; gap: 8px; font-family: sans-serif; }",
    "#spgGlobalAiBox { position: fixed; bottom: 78px; right: 22px; width: 350px; max-width: calc(100vw - 36px); background: #ffffff; border-radius: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.3); border: 1px solid #cbd5e1; z-index: 999999; display: none; flex-direction: column; overflow: hidden; font-family: sans-serif; }",
    ".spg-ai-head { background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 700; }",
    ".spg-ai-msgs { height: 310px; overflow-y: auto; padding: 14px; background: #f8fafc; display: flex; flex-direction: column; gap: 10px; font-size: 13.5px; line-height: 1.45; }",
    ".spg-msg-bot { background: #e2e8f0; color: #0f172a; padding: 10px 13px; border-radius: 14px 14px 14px 2px; align-self: flex-start; max-width: 88%; }",
    ".spg-msg-user { background: #1e3a8a; color: #fff; padding: 10px 13px; border-radius: 14px 14px 2px 14px; align-self: flex-end; max-width: 85%; }",
    ".spg-chip-wrap { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }",
    ".spg-chip { background: #ffffff; color: #1e3a8a; border: 1px solid #1e3a8a; border-radius: 20px; padding: 6px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; }",
    ".spg-chip:hover { background: #1e3a8a; color: #fff; }",
    ".spg-chip.other-chip { border-color: #d97706; color: #b45309; width: 100%; text-align: center; }",
    ".spg-chip.other-chip:hover { background: #d97706; color: #fff; }",
    ".spg-ai-input { display: flex; border-top: 1px solid #e2e8f0; background: #fff; padding: 8px; gap: 6px; }",
    ".spg-ai-input input { flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; outline: none; font-size: 13.5px; }",
    ".spg-ai-input button { background: #1e3a8a; color: #fff; border: none; border-radius: 8px; padding: 0 14px; font-weight: 600; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(aiStyle);
    const proStyle = document.createElement("style");
  proStyle.textContent = `
    #spgGlobalAiBtn, #spgGlobalAiBox { font-family: "Segoe UI", system-ui, sans-serif !important; }
    #spgGlobalAiBtn { transition: transform .2s, box-shadow .2s; }
    #spgGlobalAiBtn:hover { transform: translateY(-3px); box-shadow: 0 14px 30px rgba(30,58,138,.5); }
    #spgGlobalAiBox { border-radius: 20px; animation: spgOpen .25s ease-out; }
    .spg-ai-head { padding: 18px; border-bottom: 3px solid #d4a72c; }
    .spg-ai-msgs { height: min(340px, 50vh); scroll-behavior: smooth; }
    .spg-msg-bot { background: #fff; border: 1px solid #e2e8f0; box-shadow: 0 2px 6px rgba(15,23,42,.06); }
    .spg-msg-bot, .spg-msg-user { animation: spgOpen .25s ease-out; }
    .spg-chip { transition: background .2s, color .2s, transform .2s; }
    .spg-chip:hover { transform: translateY(-2px); }
    .spg-ai-input input:focus { border-color: #1e3a8a; box-shadow: 0 0 0 3px rgba(30,58,138,.15); }
    .spg-typing { display: flex; gap: 4px; align-self: flex-start; flex-shrink: 0; }
    .spg-typing span { width: 7px; height: 7px; border-radius: 50%; background: #64748b; animation: spgDot 1s infinite; }
    .spg-typing span:nth-child(2) { animation-delay: .15s; }
    .spg-typing span:nth-child(3) { animation-delay: .3s; }
    @keyframes spgOpen { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes spgDot { 0%, 60%, 100% { transform: translateY(0); opacity: .4; } 30% { transform: translateY(-5px); opacity: 1; } }
  `;
  document.head.appendChild(proStyle);

  const aiBtn = document.createElement("button");
  aiBtn.id = "spgGlobalAiBtn";
  aiBtn.innerHTML = "✦ Global AI";

  const aiBox = document.createElement("div");
  aiBox.id = "spgGlobalAiBox";
  aiBox.innerHTML =
    '<div class="spg-ai-head"><span>✦ SkyPort Global AI</span><span id="spgAiClose" style="cursor:pointer;font-size:18px;">✕</span></div>' +
    '<div class="spg-ai-msgs" id="spgAiMsgs"><div class="spg-msg-bot">Hello! 👋 Welcome to <strong>SkyPort Global AI</strong>. How can I help you with your travel plans today?</div></div>' +
    '<div class="spg-ai-input"><input type="text" id="spgAiInput" placeholder="Type your message..." /><button id="spgAiSend">Send</button></div>';

  document.body.appendChild(aiBtn);
  document.body.appendChild(aiBox);

  const msgs = document.getElementById("spgAiMsgs");
  const input = document.getElementById("spgAiInput");
  const sendBtn = document.getElementById("spgAiSend");

  let step = "INITIAL_ENGLISH";
  let selectedLang = "English";
  let activeTopic = "";

  const langPack = {
    English: {
      menuIntro: "Great! Let's continue in <strong>English</strong>. Please choose one of the options below:",
      options: ["✈️ Flight Tickets", "🏨 Hotel Booking", "🛂 Visa & Passport", "🏔️ Domestic Tours", "🌍 International Tours", "👥 Group Tours", "💬 Other"],
      askOtherService: "Please type what travel assistance you need:",
      responses: {
        "✈️ Flight Tickets": "For <strong>Flight Tickets</strong>, share your <em>From City, To City, Travel Date, and Passengers</em>.",
        "🏨 Hotel Booking": "For <strong>Hotel Bookings</strong>, tell me your <em>Destination, Check-in/Check-out dates, and Rooms</em>.",
        "🛂 Visa & Passport": "We assist with <strong>Tourist Visas & Passports</strong> (Dubai, Vietnam, Thailand, US, Singapore). Which country?",
        "🏔️ Domestic Tours": "<strong>Kashmir, Manali, Goa, Kerala & Rajasthan</strong> tours have <strong>15% OFF (Code: SHYAM15)</strong>. Which place?",
        "🌍 International Tours": "<strong>Dubai, Thailand, Bali, Singapore & Vietnam</strong> tours have <strong>10% OFF + Visa Help (Code: SHYAM10)</strong>. Which country?",
        "👥 Group Tours": "Get <strong>12% Group Discount (Code: GROUP12)</strong>. Share your group size and destination!",
        "💬 Other": "Please type your exact travel requirement and I will help you right away!"
      }
    },
    Hinglish: {
      menuIntro: "Done! Ab hum <strong>Hinglish</strong> mein baat karenge. Neeche diye gaye options mein se ek select karein:",
      options: ["✈️ Flight Tickets", "🏨 Hotel Booking", "🛂 Visa & Passport", "🏔️ Domestic Tours", "🌍 International Tours", "👥 Group Tours", "💬 Other"],
      askOtherService: "Aapko kis cheez mein help chahiye, please type karke batayein:",
      responses: {
        "✈️ Flight Tickets": "<strong>Flight Tickets</strong> ke liye apna <em>From City, To City, Travel Date aur Passengers</em> batayein.",
        "🏨 Hotel Booking": "<strong>Hotel Bookings</strong> ke liye apni <em>City, Check-in/Check-out date aur Rooms</em> batayein.",
        "🛂 Visa & Passport": "Hum <strong>Tourist Visa aur Passport</strong> mein help karte hain (Dubai, Vietnam, Thailand, US, Singapore). Kis country ka visa chahiye?",
        "🏔️ Domestic Tours": "<strong>Kashmir, Manali, Goa, Kerala aur Rajasthan</strong> par <strong>15% OFF (Code: SHYAM15)</strong> hai. Kahan jaana hai?",
        "🌍 International Tours": "<strong>Dubai, Thailand, Bali, Singapore aur Vietnam</strong> par <strong>10% OFF + Visa Help (Code: SHYAM10)</strong> hai. Kaunsi country?",
        "👥 Group Tours": "Group bookings par <strong>12% Discount (Code: GROUP12)</strong> hai. Kitne log hain aur kahan jaana hai?",
        "💬 Other": "Aapko jo bhi help chahiye yahan likhein, main turant madad karunga!"
      }
    },
    Hindi: {
      menuIntro: "बहुत बढ़िया! अब हम <strong>हिन्दी</strong> में बात करेंगे। कृपया नीचे दिए गए विकल्पों में से चुनें:",
      options: ["✈️ फ्लाइट टिकट", "🏨 होटल बुकिंग", "🛂 वीज़ा और पासपोर्ट", "🏔️ डोमेस्टिक टूर", "🌍 इंटरनेशनल टूर", "👥 ग्रुप टूर", "💬 अन्य (Other)"],
      askOtherService: "कृपया लिखें कि आपको यात्रा से जुड़ी क्या सहायता चाहिए:",
      responses: {
        "✈️ फ्लाइट टिकट": "<strong>फ्लाइट टिकट</strong> के लिए अपना <em>शहर, गंतव्य, यात्रा की तारीख और यात्रियों की संख्या</em> बताएं।",
        "🏨 होटल बुकिंग": "<strong>होटल बुकिंग</strong> के लिए कृपया शहर और तारीख बताएं।",
        "🛂 वीज़ा और पासपोर्ट": "हम <strong>टूरिस्ट वीज़ा और पासपोर्ट सहायता</strong> देते हैं। आपको किस देश के वीज़ा की जानकारी चाहिए?",
        "🏔️ डोमेस्टिक टूर": "<strong>कश्मीर, मनाली, गोवा, केरल और राजस्थान</strong> पर <strong>15% छूट (कोड: SHYAM15)</strong> है। आप कहाँ घूमना चाहते हैं?",
        "🌍 इंटरनेशनल टूर": "<strong>दुबई, थाईलैंड, बाली और सिंगापुर</strong> पर <strong>10% छूट + वीज़ा सहायता (कोड: SHYAM10)</strong> है। किस देश की यात्रा करनी है?",
        "👥 ग्रुप टूर": "ग्रुप बुकिंग पर <strong>12% छूट (कोड: GROUP12)</strong> पाएं। यात्रियों की संख्या और गंतव्य बताएं।",
        "💬 अन्य (Other)": "कृपया अपनी आवश्यकता लिखें, मैं आपकी तुरंत सहायता करूँगा!"
      }
    },
    Marathi: {
      menuIntro: "छान! आता आपण <strong>मराठीत</strong> बोलूया. कृपया खालीलपैकी एक पर्याय निवडा:",
      options: ["✈️ फ्लाइट तिकिटे", "🏨 हॉटेल बुकिंग", "🛂 व्हिसा आणि पासपोर्ट", "🏔️ डोमेस्टिक टूर्स", "🌍 इंटरनॅशनल टूर्स", "👥 ग्रुप टूर्स", "💬 इतर (Other)"],
      askOtherService: "तुम्हाला नेमकी कोणती मदत हवी आहे ते कृपया टाईप करा:",
      responses: {
        "✈️ फ्लाइट तिकिटे": "<strong>फ्लाइट तिकिटांसाठी</strong> तुमचे <em>शहर, प्रवासाची तारीख आणि प्रवासी संख्या</em> सांगा.",
        "🏨 हॉटेल बुकिंग": "<strong>हॉटेल बुकिंगसाठी</strong> कृपया शहर आणि तारखा सांगा.",
        "🛂 व्हिसा आणि पासपोर्ट": "आम्ही <strong>टुरिस्ट व्हिसा आणि पासपोर्ट मार्गदर्शन</strong> करतो. कोणत्या देशाचा व्हिसा हवा आहे?",
        "🏔️ डोमेस्टिक टूर्स": "<strong>काश्मीर, मनाली, गोवा, केरळ आणि राजस्थान</strong> वर <strong>15% सूट (कोड: SHYAM15)</strong> आहे. कुठे फिरायला जायचे आहे?",
        "🌍 इंटरनॅशनल टूर्स": "<strong>दुबई, थायलंड, बाली आणि सिंगापूर</strong> वर <strong>10% सूट + व्हिसा मदत (कोड: SHYAM10)</strong> आहे. कोणत्या देशाचा प्लॅन आहे?",
        "👥 ग्रुप टूर्स": "ग्रुप बुकिंगसाठी <strong>12% सवलत (कोड: GROUP12)</strong> आहे. ग्रुप संख्या आणि ठिकाण सांगा.",
        "💬 इतर (Other)": "तुम्हाला कोणतीही इतर माहिती हवी असल्यास येथे लिहा!"
      }
    },
    Gujarati: {
      menuIntro: "સરસ! હવે આપણે <strong>ગુજરાતીમાં</strong> વાત કરીશું. કૃપા કરીને નીચેનામાંથી એક વિકલ્પ પસંદ કરો:",
      options: ["✈️ ફ્લાઇટ ટિકિટ", "🏨 હોટેલ બુકિંગ", "🛂 વિઝા અને પાસપોર્ટ", "🏔️ ડોમેસ્ટિક ટૂર", "🌍 ઇન્ટરનેશનલ ટૂર", "👥 ગ્રુપ ટૂર", "💬 અન્ય (Other)"],
      askOtherService: "તમને મુસાફરી માટે કઈ મદદ જોઈએ છે તે કૃપા કરીને લખો:",
      responses: {
        "✈️ ફ્લાઇટ ટિકિટ": "<strong>ફ્લાઇટ ટિકિટ</strong> માટે તમારું <em>શહેર, મુસાફરીની તારીખ અને મુસાફરોની સંખ્યા</em> જણાવો.",
        "🏨 હોટેલ બુકિંગ": "<strong>હોટેલ બુકિંગ</strong> માટે કૃપા કરીને શહેર અને તારીખ જણાવો.",
        "🛂 વિઝા અને પાસપોર્ટ": "અમે <strong>ટુરિસ્ટ વિઝા અને પાસપોર્ટ સહાય</strong> આપીએ છીએ. કયા દેશના વિઝા જોઈએ છે?",
        "🏔️ ડોમેસ્ટિક ટૂર": "<strong>કાશ્મીર, મનાલી, ગોવા, કેરળ અને રાજસ્થાન</strong> પર <strong>15% ડિસ્કાઉન્ટ (કોડ: SHYAM15)</strong> છે. ક્યાં જવું છે?",
                "🌍 ઇન્ટરનેશનલ ટૂર": "<strong>દુબઈ, થાઈલેન્ડ, બાલી અને સિંગાપોર</strong> પર <strong>10% ડિસ્કાઉન્ટ + વિઝા સહાય (કોડ: SHYAM10)</strong> છે. કયા દેશમાં જવું છે?",
        "👥 ગ્રુપ ટૂર": "ગ્રુપ બુકિંગ પર <strong>12% ડિસ્કાઉન્ટ (કોડ: GROUP12)</strong> છે. લોકોની સંખ્યા અને સ્થળ જણાવો.",
        "💬 અન્ય (Other)": "તમારી જરૂરિયાત અહીં લખો."
      }
    }
  };

   function addMsg(content, who, isHtml) {
    const div = document.createElement("div");
    div.className = who === "user" ? "spg-msg-user" : "spg-msg-bot";
    if (isHtml) div.innerHTML = content;
    else div.textContent = content;
    msgs.appendChild(div);

    if (who !== "user") {
      const typing = document.createElement("div");
      typing.className = "spg-msg-bot spg-typing";
      typing.innerHTML = "<span></span><span></span><span></span>";
      msgs.insertBefore(typing, div);
      div.style.display = "none";
      setTimeout(function () {
        typing.remove();
        div.style.display = "";
        msgs.scrollTop = msgs.scrollHeight;
      }, 800);
    }

    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  function addChips(parent, list, onPick) {
    const wrap = document.createElement("div");
    wrap.className = "spg-chip-wrap";
    list.forEach(function (label) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "spg-chip" + (label.startsWith("💬") ? " other-chip" : "");
      chip.textContent = label;
      chip.addEventListener("click", function () { onPick(label); });
      wrap.appendChild(chip);
    });
    parent.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function askLanguage() {
    step = "LANGUAGE";
    const m = addMsg("Please choose your language:", "bot", false);
    addChips(m, Object.keys(langPack), pickLanguage);
  }

  function pickLanguage(lang) {
    selectedLang = lang;
    step = "MENU";
    addMsg(lang, "user", false);
    const m = addMsg(langPack[lang].menuIntro, "bot", true);
    addChips(m, langPack[lang].options, pickTopic);
  }

  function pickTopic(topic) {
    const pack = langPack[selectedLang];
    if (!pack.responses[topic]) return; // purani language ka button
    activeTopic = topic;
    step = "DETAILS";
    addMsg(topic, "user", false);
    addMsg(topic.startsWith("💬") ? pack.askOtherService : pack.responses[topic], "bot", true);
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    addMsg(text, "user", false);
    if (step === "INITIAL_ENGLISH" || step === "LANGUAGE") {
      askLanguage();
    } else {
      // Yahan apna asli WhatsApp number daalein
      addMsg("Please send these details to our team on WhatsApp: +91 9850158460", "bot", false);
    }
  }

  aiBtn.addEventListener("click", function () {
    aiBox.style.display = aiBox.style.display === "flex" ? "none" : "flex";
  });
  document.getElementById("spgAiClose").addEventListener("click", function () {
    aiBox.style.display = "none";
  });
  sendBtn.addEventListener("click", handleSend);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") handleSend();
  });
});
