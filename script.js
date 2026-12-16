<!-- Shree Shyam AI Guide Widget Start -->
<style>
  .shyam-ai-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #d97706, #b45309);
    color: #fff;
    border: none;
    padding: 12px 20px;
    border-radius: 50px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    z-index: 999999 !important;
  }

  .shyam-chat-box {
    display: none;
    position: fixed;
    bottom: 80px;
    right: 20px;
    width: 330px;
    max-width: 90vw;
    background: #1e293b;
    color: #fff;
    border-radius: 15px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.4);
    overflow: hidden;
    font-family: sans-serif;
    z-index: 999999 !important;
  }

  .shyam-chat-header {
    background: #0f172a;
    padding: 14px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    border-bottom: 1px solid #334155;
  }

  .shyam-chat-messages {
    height: 280px;
    overflow-y: auto;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 14px;
  }

  .msg-bot {
    background: #334155;
    padding: 10px 12px;
    border-radius: 12px 12px 12px 0;
    align-self: flex-start;
    max-width: 85%;
    line-height: 1.4;
  }

  .msg-user {
    background: #d97706;
    color: #fff;
    padding: 10px 12px;
    border-radius: 12px 12px 0 12px;
    align-self: flex-end;
    max-width: 85%;
    line-height: 1.4;
  }

  .shyam-chat-input {
    display: flex;
    border-top: 1px solid #334155;
    background: #0f172a;
  }

  .shyam-chat-input input {
    flex: 1;
    padding: 12px;
    border: none;
    background: transparent;
    color: #fff;
    outline: none;
    font-size: 14px;
  }

  .shyam-chat-input button {
    background: #d97706;
    color: #fff;
    border: none;
    padding: 0 18px;
    font-weight: bold;
    cursor: pointer;
  }
</style>

<button class="shyam-ai-btn" onclick="toggleShyamChat()">💬 AI Guide</button>

<div class="shyam-chat-box" id="shyamChatBox">
  <div class="shyam-chat-header">
    <span>🙏 Shree Shyam AI Guide</span>
    <span style="cursor:pointer;" onclick="toggleShyamChat()">✖</span>
  </div>
  
  <div class="shyam-chat-messages" id="shyamMessages">
    <div class="msg-bot">🙏 Jay Shree Shyam! Ask me anything in Hindi, English, or any language!</div>
  </div>
  
  <div class="shyam-chat-input">
    <input type="text" id="shyamUserInput" placeholder="Ask anything..." onkeypress="if(event.key==='Enter') sendShyamMsg()">
    <button onclick="sendShyamMsg()">Send</button>
  </div>
</div>

<script>
  // यहाँ अपनी Google AI Studio की API Key पेस्ट करें
  const GEMINI_API_KEY = "AQ.Ab8RN6KcnrAgnMR6Qf5SokLHRiTIrpBoCFLwwkQmk1Uh4CUswA";

  function toggleShyamChat() {
    const box = document.getElementById("shyamChatBox");
    box.style.display = (box.style.display === "block") ? "none" : "block";
  }

  async function sendShyamMsg() {
    const input = document.getElementById("shyamUserInput");
    const msgBox = document.getElementById("shyamMessages");
    const userText = input.value.trim();
    if (!userText) return;

    msgBox.innerHTML += `<div class="msg-user">${userText}</div>`;
    input.value = "";
    msgBox.scrollTop = msgBox.scrollHeight;

    const loadingId = "loading-" + Date.now();
    msgBox.innerHTML += `<div class="msg-bot" id="${loadingId}">Typing...</div>`;
    msgBox.scrollTop = msgBox.scrollHeight;

    try {
      const apiUrl = "https://googleapis.com" + GEMINI_API_KEY;
      
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are the helpful AI assistant for Shree Shyam Tours. Answer every question clearly, politely, and accurately in the exact same language the user uses (Hindi, English, Hinglish, Marathi, Gujarati, or any world language). Keep answers concise and helpful."
            }]
          },
          contents: [{
            parts: [{ text: userText }]
          }]
        })
      });

      const data = await response.json();
      document.getElementById(loadingId).remove();

      if (data.candidates && data.candidates[0].content) {
        const aiReply = data.candidates[0].content.parts[0].text;
        msgBox.innerHTML += `<div class="msg-bot">${aiReply.replace(/\n/g, "<br>")}</div>`;
      } else {
        msgBox.innerHTML += `<div class="msg-bot">⚠️ API Key check karein ya dobara try karein.</div>`;
      }
    } catch (error) {
      document.getElementById(loadingId).remove();
      msgBox.innerHTML += `<div class="msg-bot">❌ Network error! Internet ya API Key check karein.</div>`;
    }
    msgBox.scrollTop = msgBox.scrollHeight;
  }
</script>
<!-- Shree Shyam AI Guide Widget End -->
