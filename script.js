const subDomain = "long-frost-7b9d.graj77803";
const WORKER_URL = "https://" + subDomain + ".workers.dev";

document.addEventListener("DOMContentLoaded", () => {
  const oldBtns = document.querySelectorAll(".ai-btn, .floating-ai, #aiBtn");
  oldBtns.forEach(btn => btn.remove());

  if (!document.getElementById("chatBox")) {
    const chatHTML = `
      <div id="chatBox" style="display:none; position:fixed; bottom:100px; right:25px; width:340px; max-width:90vw; height:440px; background:#fffdf9; border:2px solid #e0a541; border-radius:16px; box-shadow:0 12px 35px rgba(16,35,63,0.3); flex-direction:column; overflow:hidden; z-index:9999; font-family:sans-serif;">
        <div style="background:#10233f; color:#e0a541; padding:14px 16px; display:flex; justify-content:space-between; align-items:center; font-weight:bold; font-size:15px;">
          <span>🤖 Shree Shyam AI Guide <span style="font-size:11px; color:#22c55e;">● Live</span></span>
          <span onclick="toggleChat()" style="cursor:pointer; font-size:20px; color:#fff;">✖</span>
        </div>
        <div id="chatMsgs" style="flex:1; padding:14px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; font-size:14px;">
          <div class="msg-bot" style="background:#10233f; color:#fff; padding:10px 14px; border-radius:12px 12px 12px 2px; align-self:flex-start; max-width:85%;">
            🙏 Jai Shree Shyam! How can I help you plan your journey today? ✨
          </div>
        </div>
        <div style="display:flex; border-top:1px solid #e0a541; background:#fff;">
          <input type="text" id="userInp" placeholder="Ask anything..." onkeypress="if(event.key==='Enter') sendMsg()" style="flex:1; border:none; padding:12px; outline:none; font-size:14px;">
          <button onclick="sendMsg()" style="background:#e2672b; color:#fff; border:none; padding:0 18px; font-weight:bold; cursor:pointer;">Send</button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", chatHTML);
  }

  if (!document.getElementById("liveAiRoundBtn")) {
    const roundBtn = document.createElement("button");
    roundBtn.id = "liveAiRoundBtn";
    roundBtn.className = "ai-float-btn";
    roundBtn.title = "Drag to move or Click to chat";
    roundBtn.innerHTML = `🤖<span class="ai-live-dot"></span>`;
    document.body.appendChild(roundBtn);

    makeDraggable(roundBtn);
  }
});

// Button ko screen par kahin bhi move (drag) karne aur click se chat kholne ka function
function makeDraggable(el) {
  let isDragging = false;
  let hasMoved = false;
  let offsetX = 0, offsetY = 0;

  // Mouse (Computer) ke liye
  el.addEventListener("mousedown", (e) => {
    isDragging = true;
    hasMoved = false;
    offsetX = e.clientX - el.getBoundingClientRect().left;
    offsetY = e.clientY - el.getBoundingClientRect().top;
    el.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    hasMoved = true;
    el.style.left = (e.clientX - offsetX) + "px";
    el.style.top = (e.clientY - offsetY) + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
  });

  document.addEventListener("mouseup", () => {
    if (isDragging) {
      isDragging = false;
      el.style.cursor = "grab";
    }
  });

  // Touch (Mobile phone) ke liye
  el.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    isDragging = true;
    hasMoved = false;
    offsetX = touch.clientX - el.getBoundingClientRect().left;
    offsetY = touch.clientY - el.getBoundingClientRect().top;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    hasMoved = true;
    const touch = e.touches[0];
    el.style.left = (touch.clientX - offsetX) + "px";
    el.style.top = (touch.clientY - offsetY) + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
  }, { passive: true });

  document.addEventListener("touchend", () => {
    isDragging = false;
  });

  // Sirf click karne par chat box khulega (drag karte time nahi)
  el.addEventListener("click", (e) => {
    if (!hasMoved) {
      toggleChat(e);
    }
  });
}

function toggleChat(e) {
  if (e) e.preventDefault();
  const box = document.getElementById("chatBox");
  if (box) {
    box.style.display = box.style.display === "flex" ? "none" : "flex";
  }
}

function formatReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

async function sendMsg() {
  const input = document.getElementById("userInp");
  const msgs = document.getElementById("chatMsgs");
  const text = input.value.trim();

  if (!text) return;

  const userDiv = document.createElement("div");
  userDiv.className = "msg-user";
  userDiv.style.cssText = "background:#e0a541; color:#10233f; font-weight:500; padding:10px 14px; border-radius:12px 12px 2px 12px; align-self:flex-end; max-width:85%;";
  userDiv.textContent = text;
  msgs.appendChild(userDiv);

  input.value = "";
  msgs.scrollTop = msgs.scrollHeight;

  const botDiv = document.createElement("div");
  botDiv.className = "msg-bot";
  botDiv.style.cssText = "background:#10233f; color:#fff; padding:10px 14px; border-radius:12px 12px 12px 2px; align-self:flex-start; max-width:85%; line-height:1.5;";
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
