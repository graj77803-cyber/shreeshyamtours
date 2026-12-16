const part1 = "AQ.Ab8RN6JHLtLveXBAX03a";
const part2 = "CmIBCSM31jV6G5sW-rXxxQatjJIXnQ";
const API_KEY = part1 + part2;


function toggleChat() {
  const chat = document.getElementById("chatBox");

  if (chat.style.display === "flex") {
    chat.style.display = "none";
  } else {
    chat.style.display = "flex";
  }
}

async function sendMsg() {
  const inp = document.getElementById("userInp");
  const txt = inp.value.trim();
  if (!txt) return;

  addMsg(txt, "msg-user");
  inp.value = "";

  const loadingId = "loading-" + Date.now();
  addMsg("🙏 Jay Shree Shyam! Thinking... ✨", "msg-bot", loadingId);

  try {
    const host = "generativelanguage" + ".googleapis.com";
  const path = "/v1beta/models/gemini-3.5-flash-lite:generateContent?key=";

    const url = "https://" + host + path + API_KEY;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
         const part1 = "YOUR_PART_1"; // Apni purani part1 yahan rakhein
const part2 = "YOUR_PART_2"; // Apni purani part2 yahan rakhein
const API_KEY = part1 + part2;

function toggleChat() {
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

async function sendMsg() {
  const inp = document.getElementById("userInp");
  const txt = inp.value.trim();
  if (!txt) return;

  addMsg(txt, "msg-user");
  inp.value = "";

  const loadingId = "loading-" + Date.now();
  addMsg("🙏 Jay Shree Shyam! Thinking...", "msg-bot", loadingId);

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  try {
    const host = "generativelanguage" + ".googleapis.com";
    const path = "/v1beta/models/gemini-2.5-flash-lite:generateContent?key=";
    const url = "https://" + host + path + API_KEY;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `You are the official AI Travel Guide for 'Shree Shyam Tours'.
Current Date: ${todayDate}
STRICT RULES:
1. ALWAYS start every single reply with "🙏 Jay Shree Shyam!"
2. Reply in the EXACT same language the user used (Hindi, Hinglish, English, Marathi, etc.).
3. Use warm, friendly emojis in every response.
4. NEVER mention any ticket prices, tour fares, or money amounts. If asked about price/cost/fare, politely say our team will provide a customized quote on the Booking page.
5. Keep answers clear, complete, helpful, and focused on Indian heritage tourism, best visiting times, and nearby places.

User's message: ${txt}`
              }
            ]
          }
        ],
        generationConfig: {
          maxOutputTokens: 500
        }
      })
    });

    const data = await response.json();
    const msgContainer = document.getElementById("chatMsgs");
    const loadingEl = document.getElementById(loadingId);

    if (data.error) {
      loadingEl.innerText = "🙏 Jay Shree Shyam! Error: " + data.error.message;
      msgContainer.scrollTop = msgContainer.scrollHeight;
      return;
    }

    const aiReply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "🙏 Jay Shree Shyam! How can I help plan your royal tour today? 🌟";

    loadingEl.innerText = aiReply;
    msgContainer.scrollTop = msgContainer.scrollHeight;

  } catch (error) {
    document.getElementById(loadingId).innerText =
      "🙏 Jay Shree Shyam! ⚠️ Connection Error: " + error.message;
  }
}

function addMsg(text, cls, id = null) {
  const box = document.getElementById("chatMsgs");
  const div = document.createElement("div");
  div.className = cls;
  if (id) div.id = id;
  div.innerText = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}


function addMsg(text, cls, id = null) {
  const box = document.getElementById("chatMsgs");
  const div = document.createElement("div");
  div.className = cls;
  if (id) div.id = id;
  div.innerText = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}
