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
    const m = txt.toLowerCase();
    let rep = "Ask me about timings, tickets, or best seasons for Taj Mahal, Hawa Mahal, India Gate, or Ajanta-Ellora!";
    if (m.includes("taj")) rep = "Taj Mahal is in Agra. Open 6 AM to 6:30 PM (Closed Fridays). Indian ticket is ₹50.";
    else if (m.includes("hawa") || m.includes("jaipur")) rep = "Hawa Mahal is in Jaipur. Open 9 AM to 5 PM daily. Indian ticket is ₹50.";
    else if (m.includes("delhi") || m.includes("india gate")) rep = "India Gate is in New Delhi. Open 24 hours and entry is FREE.";
    else if (m.includes("ajanta") || m.includes("ellora")) rep = "Ajanta & Ellora Caves are in Maharashtra. Ticket is ₹40 for Indians.";
    addMsg(rep, "msg-bot");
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
