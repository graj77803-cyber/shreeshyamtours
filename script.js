const part1 = "AQ.Ab8RN6JHLtLveXBAX03a";
const part2 = "CmIBCSM31jV6G5sW-rXxxQatjJIXnQ";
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
          {
            parts: [
              {
                text: `You are the official AI Travel Guide for 'Shree Shyam Tours'.
                STRICT RULES:
                1. ALWAYS start every single reply with "🙏 Jay Shree Shyam!"
                2. Reply in the EXACT same language the user used (Hindi, Hinglish, English, Marathi, etc.).
                3. Use warm, friendly emojis in every response.
                4. NEVER mention any ticket prices, tour fares, or money amounts. If asked about price/cost/fare, politely say that packages are customized and ask them to fill out the 'Book Tour' form on the website.
                5. Keep answers concise, helpful, and focused on Indian heritage tourism, best visiting times, and nearby places.

                User's message: ${txt}`
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();

    if (data.error) {
      document.getElementById(loadingId).innerText =
        "🙏 Jay Shree Shyam! Error: " + data.error.message;
      return;
    }

    const aiReply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "🙏 Jay Shree Shyam! ✨ How can I help plan your royal tour today? 🏰";

    document.getElementById(loadingId).innerText = aiReply;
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
