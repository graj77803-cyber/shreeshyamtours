// Yahan apna Cloudflare Worker ka link paste karein:
const WORKER_URL = "https://long-frost-7b9d.graj77803.workers.dev/";

function toggleChat(e) {
  if (e) e.preventDefault();
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function formatReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Bold text
    .replace(/\n/g, "<br>"); // Line breaks
}

async function sendMsg() {
  const input = document.getElementById("userInp");
  const msgs = document.getElementById("chatMsgs");
  const text = input.value.trim();

  if (!text) return;

  // User ka message dikhayein
  const userDiv = document.createElement("div");
  userDiv.className = "msg-user";
  userDiv.textContent = text;
  msgs.appendChild(userDiv);

  input.value = "";
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const botDiv = document.createElement("div");
  botDiv.className = "msg-bot";
  botDiv.innerHTML = "<em>Soch raha hoon... ✨</em>";
  msgs.appendChild(botDiv);
  msgs.scrollTop = msgs.scrollHeight;

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userMessage: text }),
    });

    const data = await res.json();

    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      const rawReply = data.candidates[0].content.parts[0].text;
      botDiv.innerHTML = formatReply(rawReply);
    } else if (data.error) {
      botDiv.innerHTML = `⚠️ Error: ${data.error.message || data.error}`;
    } else {
      botDiv.innerHTML = "⚠️ Jawab nahi mil paya, kripya dubara poochein.";
    }
  } catch (error) {
    botDiv.innerHTML = "⚠️ Connection problem! Internet ya Worker link check karein.";
  }

  msgs.scrollTop = msgs.scrollHeight;
}
