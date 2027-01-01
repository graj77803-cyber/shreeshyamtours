document.addEventListener("DOMContentLoaded", function () {
  if (document.getElementById("spgGlobalAiBtn")) return;

  // 1. चैट विजेट की स्टाइलिंग (CSS)
  const aiStyle = document.createElement("style");
  aiStyle.textContent = `
    #spgGlobalAiBtn {
      position: fixed; bottom: 22px; right: 22px; z-index: 99999;
      background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff;
      border: 1px solid rgba(255,255,255,0.2); border-radius: 50px;
      padding: 12px 22px; font-weight: 700; font-size: 14px; cursor: pointer;
      box-shadow: 0 10px 25px rgba(15,23,42,0.35); display: flex; align-items: center; gap: 8px;
      transition: transform 0.2s ease; font-family: inherit;
    }
    #spgGlobalAiBtn:hover { transform: translateY(-2px); }
    #spgGlobalAiBox {
      position: fixed; bottom: 78px; right: 22px; width: 360px; max-width: calc(100vw - 36px);
      background: #ffffff; border-radius: 16px; box-shadow: 0 20px 50px rgba(0,0,0,0.28);
      border: 1px solid #cbd5e1; z-index: 99999; display: none; flex-direction: column; overflow: hidden;
      font-family: inherit;
    }
    .spg-ai-head {
      background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff;
      padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; font-weight: 700;
    }
    .spg-ai-msgs {
      height: 320px; overflow-y: auto; padding: 14px; background: #f8fafc;
      display: flex; flex-direction: column; gap: 10px; font-size: 13.5px; line-height: 1.45;
    }
    .spg-msg-bot {
      background: #e2e8f0; color: #0f172a; padding: 10px 13px; border-radius: 14px 14px 14px 2px;
      align-self: flex-start; max-width: 88%;
    }
    .spg-msg-user {
      background: #1e3a8a; color: #fff; padding: 10px 13px; border-radius: 14px 14px 2px 14px;
      align-self: flex-end; max-width: 85%;
    }
    .spg-chip-wrap {
      display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;
    }
    .spg-chip {
      background: #ffffff; color: #1e3a8a; border: 1px solid #1e3a8a; border-radius: 20px;
      padding: 6px 12px; font-size: 12.5px; font-weight: 600; cursor: pointer; transition: all 0.15s;
    }
    .spg-chip:hover { background: #1e3a8a; color: #fff; }
    .spg-chip.other-chip { border-color: #d97706; color: #b45309; width: 100%; text-align: center; }
    .spg-chip.other-chip:hover { background: #d97706; color: #fff; }
    .spg-ai-input {
      display: flex; border-top: 1px solid #e2e8f0; background: #fff; padding: 8px; gap: 6px;
    }
    .spg-ai-input input {
      flex: 1; border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 10px; outline: none; font-size: 13.5px;
    }
    .spg-ai-input button {
      background: #1e3a8a; color: #fff; border: none; border-radius: 8px; padding: 0 14px; font-weight: 600; cursor: pointer;
    }
  `;
  document.head.appendChild(aiStyle);

  // 2. बटन और चैट विंडो बनाएँ
  const aiBtn = document.createElement("button");
  aiBtn.id = "spgGlobalAiBtn";
  aiBtn.innerHTML = "✦ Global AI";

  const aiBox = document.createElement("div");
  aiBox.id = "spgGlobalAiBox";
  aiBox.innerHTML = `
    <div class="spg-ai-head">
      <span>✦ SkyPort Global AI</span>
      <span id="spgAiClose" style="cursor:pointer;font-size:18px;">✕</span>
    </div>
    <div class="spg-ai-msgs" id="spgAiMsgs">
      <div class="spg-msg-bot">Hello! 👋 Welcome to <strong>SkyPort Global AI</strong>. How can I help you with your travel plans today?</div>
    </div>
    <div class="spg-ai-input">
      <input type="text" id="spgAiInput" placeholder="Type your message..." />
      <button id="spgAiSend">Send</button>
    </div>
  `;

  document.body.appendChild(aiBtn);
  document.body.appendChild(aiBox);

  const msgs = document.getElementById("spgAiMsgs");
  const input = document.getElementById("spgAiInput");
  const sendBtn = document.getElementById("spgAiSend");

  let step = "INITIAL_ENGLISH";
  let selectedLang = "English";
  let activeTopic = "";

  // 3. भाषाओं के अनुसार 6 ऑप्शंस और जवाब
  const langPack = {
    English: {
      menuIntro: "Great! Let's continue in <strong>English</strong>. Please choose one of the options below:",
      options: ["✈️ Flight Tickets", "🏨 Hotel Booking", "🛂 Visa & Passport", "🏔️ Domestic Tours", "🌍 International Tours", "👥 Group Tours", "💬 Other"],
      askOtherService: "Please type what travel assistance you need, and I will help you right away:",
      responses: {
        "✈️ Flight Tickets": "For <strong>Domestic & International Flight Tickets</strong>, share your <em>From City, To City, Travel Date, and Passengers</em>. You can also search directly on our Home page!",
        "🏨 Hotel Booking": "We offer verified budget to 5-star <strong>Hotel Bookings</strong> across India & worldwide. Tell me your <em>Destination, Check-in/Check-out dates, and Rooms</em>!",
        "🛂 Visa & Passport": "We provide complete <strong>Tourist Visa & Passport Assistance</strong> (Dubai 3-4 days, Vietnam 4-5 days, Thailand Visa-Free guidance, US/Singapore slots). Which country's visa do you need?",
        "🏔️ Domestic Tours": "Explore <strong>Kashmir, Manali, Goa, Kerala & Rajasthan</strong> with up to <strong>15% OFF (Code: SHYAM15)</strong>. Includes hotels, cab & sightseeing. Which destination are you planning?",
        "🌍 International Tours": "Get <strong>10% OFF + Visa Assistance (Code: SHYAM10)</strong> on <strong>Dubai, Thailand, Bali, Singapore & Vietnam</strong> packages. Share your country and travel month!",
        "👥 Group Tours": "Planning a family, friends, or corporate trip? Get <strong>12% Special Group Discount (Code: GROUP12)</strong>. Tell me your group size and destination!",
        "💬 Other": "Please type your exact requirement (cab rental, train/bus ticket, custom itinerary, or callback request) and I will assist you right away!"
      }
    },
    Hinglish: {
      menuIntro: "Done! Ab hum <strong>Hinglish</strong> mein baat karenge. Neeche diye gaye options mein se ek select karein:",
      options: ["✈️ Flight Tickets", "🏨 Hotel Booking", "🛂 Visa & Passport", "🏔️ Domestic Tours", "🌍 International Tours", "👥 Group Tours", "💬 Other"],
      askOtherService: "Aapko kis cheez mein help chahiye, please type karke batayein:",
      responses: {
        "✈️ Flight Tickets": "<strong>Domestic aur International Flight Tickets</strong> ke liye apna <em>From City, To City, Travel Date aur Passengers</em> batayein. Best fare deals ke liye Home page par bhi search kar sakte hain!",
        "🏨 Hotel Booking": "Hum India aur International destinations par best <strong>Hotel Bookings</strong> dete hain. Apni <em>City, Check-in/Check-out date aur Rooms</em> batayein!",
        "🛂 Visa & Passport": "Hum <strong>Tourist Visa aur Passport Assistance</strong> dete hain (Dubai 3-4 din, Vietnam 4-5 din, Thailand, US/Singapore). Aapko kis country ka visa chahiye?",
        "🏔️ Domestic Tours": "<strong>Kashmir, Manali, Goa, Kerala aur Rajasthan</strong> packages par abhi <strong>15% OFF (Code: SHYAM15)</strong> chal raha hai. Aap kahan jaana chahte hain?",
        "🌍 International Tours": "<strong>Dubai, Thailand, Bali, Singapore aur Vietnam</strong> tours par <strong>10% OFF + Visa Help (Code: SHYAM10)</strong> mil raha hai. Kaunsi country plan kar rahe hain?",
        "👥 Group Tours": "Family, friends ya corporate group ke liye <strong>12% Special Discount (Code: GROUP12)</strong> available hai. Kitne log hain aur kahan jaana hai?",
        "💬 Other": "Aapko jo bhi help chahiye (Cab, Train/Bus ticket, ya custom package) yahan likhein, main turant madad karunga!"
      }
    },
    Hindi: {
      menuIntro: "बहुत बढ़िया! अब हम <strong>हिन्दी</strong> में बात करेंगे। कृपया नीचे दिए गए विकल्पों में से चुनें:",
      options: ["✈️ फ्लाइट टिकट", "🏨 होटल बुकिंग", "🛂 वीज़ा और पासपोर्ट", "🏔️ डोमेस्टिक टूर", "🌍 इंटरनेशनल टूर", "👥 ग्रुप टूर", "💬 अन्य (Other)"],
      askOtherService: "कृपया लिखें कि आपको यात्रा से जुड़ी क्या सहायता चाहिए:",
      responses: {
        "✈️ फ्लाइट टिकट": "<strong>डोमेस्टिक और इंटरनेशनल फ्लाइट टिकट</strong> के लिए अपना <em>शहर, गंतव्य, यात्रा की तारीख और यात्रियों की संख्या</em> बताएं।",
        "🏨 होटल बुकिंग": "हम भारत और विदेश में बेहतरीन <strong>होटल बुकिंग</strong> की सुविधा देते हैं। कृपया शहर और तारीख बताएं।",
        "🛂 वीज़ा और पासपोर्ट": "हम <strong>टूरिस्ट वीज़ा और पासपोर्ट सहायता</strong> प्रदान करते हैं (दुबई, वियतनाम, थाईलैंड, सिंगापुर, यूएसए)। आपको किस देश के वीज़ा की जानकारी चाहिए?",
        "🏔️ डोमेस्टिक टूर": "<strong>कश्मीर, मनाली, गोवा, केरल और राजस्थान</strong> पैकेज पर <strong>15% की छूट (कोड: SHYAM15)</strong> उपलब्ध है। आप कहाँ घूमने की योजना बना रहे हैं?",
        "🌍 इंटरनेशनल टूर": "<strong>दुबई, थाईलैंड, बाली और सिंगापुर</strong> पैकेज पर <strong>10% छूट + वीज़ा सहायता (कोड: SHYAM10)</strong> उपलब्ध है। आप किस देश की यात्रा करना चाहते हैं?",
        "👥 ग्रुप टूर": "परिवार या कॉर्पोरेट ग्रुप बुकिंग पर <strong>12% विशेष छूट (कोड: GROUP12)</strong> पाएं। कृपया यात्रियों की संख्या और गंतव्य बताएं।",
        "💬 अन्य (Other)": "कृपया अपनी आवश्यकता लिखें (कैब, ट्रेन/बस टिकट या कस्टम पैकेज), मैं आपकी तुरंत सहायता करूँगा!"
      }
    },
    Marathi: {
      menuIntro: "छान! आता आपण <strong>मराठीत</strong> बोलूया. कृपया खालीलपैकी एक पर्याय निवडा:",
      options: ["✈️ फ्लाइट तिकिटे", "🏨 हॉटेल बुकिंग", "🛂 व्हिसा आणि पासपोर्ट", "🏔️ डोमेस्टिक टूर्स", "🌍 इंटरनॅशनल टूर्स", "👥 ग्रुप टूर्स", "💬 इतर (Other)"],
      askOtherService: "तुम्हाला नेमकी कोणती मदत हवी आहे ते कृपया टाईप करा:",
      responses: {
        "✈️ फ्लाइट तिकिटे": "<strong>डोमेस्टिक आणि इंटरनॅशनल फ्लाइट तिकिटांसाठी</strong> तुमचे <em>शहर, प्रवासाची तारीख आणि प्रवासी संख्या</em> सांगा.",
        "🏨 हॉटेल बुकिंग": "आम्ही भारत आणि परदेशात उत्तम <strong>हॉटेल बुकिंग</strong> सुविधा देतो. कृपया शहर आणि तारखा सांगा.",
