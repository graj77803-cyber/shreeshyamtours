function toggleChat() {
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function sendMsg() {
  const inp = document.getElementById("userInp");
  const txt = inp.value.trim();
  if (!txt) return;
  addMsg(txt, "msg-user");
  inp.value = "";

  setTimeout(() => {
    const reply = getSmartReply(txt);
    addMsg(reply, "msg-bot");
  }, 400);
}

function addMsg(text, cls) {
  const box = document.getElementById("chatMsgs");
  const div = document.createElement("div");
  div.className = cls;
  div.innerText = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function getSmartReply(input) {
  const m = input.toLowerCase();
  // Detect Hindi/Hinglish keywords vs pure English
  const isHindi = /[\u0900-\u097F]/.test(input) || 
                  /\b(kya|kab|kaise|kahan|batao|bhai|kitna|paisa|rate|ghumne|jagah|namaste|ram|shyam|accha|sahi)\b/.test(m);

  // 1. Price / Fare Inquiry (Strictly No Prices)
  if (m.includes("price") || m.includes("cost") || m.includes("fare") || m.includes("ticket") || m.includes("rate") || m.includes("kitna") || m.includes("paisa") || m.includes("charge")) {
    return isHindi 
      ? "🙏 Jay Shree Shyam! ✨ Humari yatra ke packages aapki pasand aur days ke hisaab se customize hote hain. Kripya 'Book Tour' page par apni details bharein, humari team aapko best package ki jaankari degi! 皇家🚩"
      : "🙏 Jay Shree Shyam! ✨ Our heritage tour packages are customized based on your preferences and group size. Please fill out the 'Book Tour' form, and our travel experts will share complete package details with you! 🏰🌿";
  }

  // 2. Taj Mahal
  if (m.includes("taj") || m.includes("agra")) {
    return isHindi
      ? "🙏 Jay Shree Shyam! 🕌 Taj Mahal (Agra) duniya ke saat ajoobon mein se ek hai. Subah sunrise ke waqt yahan ka nazara sabse khoobsurat hota hai (Friday ko band rehta hai). Paas mein aap Agra Fort aur Mehtab Bagh bhi ghum sakte hain! ✨📸"
      : "🙏 Jay Shree Shyam! 🕌 The Taj Mahal in Agra is an iconic white-marble wonder. Early sunrise (6:00 AM) is the best time to visit (Closed on Fridays). Nearby gems include Agra Fort and Mehtab Bagh! ✨📸";
  }

  // 3. Hawa Mahal / Jaipur
  if (m.includes("hawa") || m.includes("jaipur") || m.includes("rajasthan")) {
    return isHindi
      ? "🙏 Jay Shree Shyam! 🏰 Hawa Mahal (Jaipur) apni 953 khidkiyon aur Rajputana shaan ke liye mashhoor hai. Subah 9 baje se shaam 5 baje tak ghumna best hai. Paas mein Amer Fort, Jal Mahal aur City Palace zaroor dekhein! 🐪✨"
      : "🙏 Jay Shree Shyam! 🏰 Hawa Mahal in Jaipur is famous for its 953 intricately carved windows. Visiting between 9:00 AM and 5:00 PM is ideal. Don't miss Amer Fort, Jal Mahal, and City Palace nearby! 🐪✨";
  }

  // 4. India Gate / Delhi
  if (m.includes("delhi") || m.includes("india gate")) {
    return isHindi
      ? "🙏 Jay Shree Shyam! 🇮🇳 India Gate (New Delhi) shaam ko royal lighting mein bahut shandaar lagta hai. Iske aas-paas aap Rashtrapati Bhavan, Qutub Minar aur Red Fort bhi explore kar sakte hain! 🌟🚶‍♂️"
      : "🙏 Jay Shree Shyam! 🇮🇳 India Gate in New Delhi looks breathtaking during evening illuminations. Nearby attractions include Rashtrapati Bhavan, Qutub Minar, and the Red Fort! 🌟🚶‍♂️";
  }

  // 5. Ajanta & Ellora / Maharashtra
  if (m.includes("ajanta") || m.includes("ellora") || m.includes("maharashtra") || m.includes("sambhajinagar")) {
    return isHindi
      ? "🙏 Jay Shree Shyam! ⛰️ Ajanta aur Ellora ki gufayein (Maharashtra) prachin kala aur Kailasa Temple ke liye world-famous hain. October se March yahan ghumne ka sabse badhiya mausam hai! 🛕🌿"
      : "🙏 Jay Shree Shyam! ⛰️ Ajanta & Ellora Caves in Maharashtra are world-renowned for ancient rock-cut architecture and the Kailasa Temple. October to March is the best season to visit! 🛕🌿";
  }

  // 6. Greetings (Hi / Hello / Namaste / Jay Shree Shyam)
  if (m.includes("hi") || m.includes("hello") || m.includes("namaste") || m.includes("shyam") || m.includes("hey")) {
    return isHindi
      ? "🙏 Jay Shree Shyam! 🌸 Shree Shyam Tours mein aapka swagat hai! Aap kis heritage jagah (jaise Taj Mahal, Jaipur, Delhi, ya Ajanta-Ellora) ke baare mein jaanna chahte hain? 😊🚩"
      : "🙏 Jay Shree Shyam! 🌸 Welcome to Shree Shyam Tours! Which heritage destination (Taj Mahal, Jaipur, Delhi, or Ajanta-Ellora) would you like to explore today? 😊🚩";
  }

  // 7. Default Smart Answer for Any Other Question
  return isHindi
    ? "🙏 Jay Shree Shyam! ✨ Main aapki yatra ko yaadgaar banane ke liye yahan hoon. Aap mujhse kisi bhi heritage place ke ghumne ke best time, aas-paas ki jagahon, ya tour booking ke baare mein pooch sakte hain! 🏰🗺️"
    : "🙏 Jay Shree Shyam! ✨ I am here to help plan your royal heritage journey! Feel free to ask me about the best visiting seasons, nearby landmarks, or how to book a customized tour! 🏰🗺️";
}
