// यहाँ अपनी Google AI Studio की नई API Key डालें
const GEMINI_API_KEY = "AQ.Ab8RN6I45gCEdvw-x-6p6IsVq-pz2MorN8kGanqf8-WlDXdCeQ";

// चैट बॉक्स खोलने और बंद करने का फंक्शन
function toggleChat() {
    const chatBox = document.getElementById("chatBox");
    if (chatBox.style.display === "block") {
        chatBox.style.display = "none";
    } else {
        chatBox.style.display = "block";
    }
}

// मैसेज भेजने और AI से जवाब लाने का फंक्शन
async function sendMsg() {
    const input = document.getElementById("userInp");
    const msgBox = document.getElementById("chatMsgs");
    const userText = input.value.trim();

    if (!userText) return;

    // यूज़र का मैसेज स्क्रीन पर दिखाएं
    msgBox.innerHTML += `<div style="background:#d97706; color:#fff; padding:8px 12px; border-radius:10px; margin:5px 0; align-self:flex-end; max-width:80%; margin-left:auto;">${userText}</div>`;
    input.value = "";
    msgBox.scrollTop = msgBox.scrollHeight;

    // टाइपिंग इंडिकेटर दिखाएं
    const loadingId = "loading-" + Date.now();
    msgBox.innerHTML += `<div id="${loadingId}" class="msg-bot">Typing...</div>`;
    msgBox.scrollTop = msgBox.scrollHeight;

    try {
        const sub = "generativelanguage";
        const dom = "googleapis.com";
        const apiUrl = "https://" + sub + "." + dom + "/v1beta/models/gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY;


        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{
                        text: "You are the helpful AI Guide for Shree Shyam Tours. Answer every question clearly and accurately in the exact same language the user uses (Hindi, English, Hinglish, Marathi, Gujarati, or any language)."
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
            const errMsg = data.error ? data.error.message : "API Key ya model check karein.";
            msgBox.innerHTML += `<div class="msg-bot">⚠️ Error: ${errMsg}</div>`;
        }
    } catch (error) {
        document.getElementById(loadingId).remove();
        msgBox.innerHTML += `<div class="msg-bot">❌ Network Error: ${error.message}</div>`;
    }

    msgBox.scrollTop = msgBox.scrollHeight;
}
