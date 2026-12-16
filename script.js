
const AI_API_URL = AQ.Ab8RN6IJM_0n8DZQhwer6NwUdgsXkGzUHX8WMzgheLTvRzM2qA
  "https://weathered-credit-dc67.graj77803.workers.dev/chat";

let chatHistory = [];
let isSending = false;

// Open and close AI chat
function toggleChat() {
  const chat = document.getElementById("chatBox");

  if (!chat) return;

  const isVisible = window.getComputedStyle(chat).display !== "none";
  chat.style.display = isVisible ? "none" : "flex";
}

// Add chat message
function addMsg(text, cls, id = null) {
  const box = document.getElementById("chatMsgs");
  if (!box) return null;

  const div = document.createElement("div");
  div.className = cls;
  div.innerText = text;

  if (id) div.id = id;

  box.appendChild(div);
  box.scrollTop = box.scrollHeight;

  return div;
}

// Send customer message to Cloudflare AI
async function sendMsg() {
  if (isSending) return;

  const inp = document.getElementById("userInp");
  const sendBtn = document.querySelector(".chat-in button");

  if (!inp) return;

  const txt = inp.value.trim();
  if (!txt) return;

  addMsg(txt, "msg-user");
  inp.value = "";

  isSending = true;

  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.innerText = "Wait...";
  }

  const loading = addMsg(
    "🙏 Jay Shree Shyam! Thinking...",
    "msg-bot"
  );

  chatHistory.push({
    role: "user",
    text: txt
  });

  try {
    const response = await fetch(AI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: chatHistory
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Server error: " + response.status);
    }

    if (!data.reply) {
      throw new Error("AI response not received.");
    }

    if (loading) loading.innerText = data.reply;

    chatHistory.push({
      role: "model",
      text: data.reply
    });

  } catch (error) {
    console.error("Shree Shyam AI:", error);

    if (loading) {
      loading.innerText =
        "🙏 Jay Shree Shyam! Connection problem. Please try again.";
    }

    chatHistory.pop();

  } finally {
    isSending = false;

    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.innerText = "Send";
    }

    inp.focus();
  }
}

function toggleChat(event) {
  if (event) event.preventDefault();

  const chat = document.getElementById("chatBox");
  if (!chat) return;

  const isVisible = window.getComputedStyle(chat).display !== "none";
  chat.style.display = isVisible ? "none" : "flex";
}
