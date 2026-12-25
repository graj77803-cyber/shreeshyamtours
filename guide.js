(function () {
    const CUSTOM_WORKER_URL = "";

    const styles = `
    <style id="spg-ai-styles">
        #spg-ai-btn {
            position: fixed;
            bottom: 22px;
            right: 22px;
            background: linear-gradient(135deg, #10233f 0%, #1e3a8a 100%);
            color: #ffffff;
            border: 2px solid #e0a541;
            border-radius: 50px;
            padding: 13px 22px;
            font-size: 0.96rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 12px 28px rgba(16, 35, 63, 0.4);
            z-index: 99990;
            display: flex;
            align-items: center;
            gap: 9px;
            font-family: system-ui, -apple-system, sans-serif;
            transition: all 0.25s ease;
        }
        #spg-ai-btn:hover { transform: translateY(-2px) scale(1.03); }

        #spg-ai-box {
            display: none;
            position: fixed;
            bottom: 84px;
            right: 22px;
            width: 415px;
            max-width: calc(100vw - 26px);
            height: 575px;
            max-height: calc(100vh - 105px);
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 24px 48px rgba(15, 23, 42, 0.32);
            border: 1px solid #cbd5e1;
            z-index: 99995;
            flex-direction: column;
            overflow: hidden;
            font-family: system-ui, -apple-system, sans-serif;
        }
        .spg-ai-header {
            background: linear-gradient(135deg, #10233f, #172f54);
            color: #ffffff;
            padding: 13px 16px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #e0a541;
        }
        .spg-ai-header h4 { margin: 0; font-size: 0.98rem; color: #ffffff; }
        .spg-ai-header span { font-size: 0.73rem; color: #facc15; display: block; margin-top: 2px; }
        .spg-ai-actions { display: flex; align-items: center; gap: 6px; }
        .spg-ai-mini-btn {
            background: rgba(255,255,255,0.14);
            border: 1px solid rgba(255,255,255,0.28);
            color: #fff;
            font-size: 0.72rem;
            padding: 4px 8px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
        }
        .spg-ai-mini-btn:hover { background: rgba(255,255,255,0.25); }
        .spg-ai-close {
            background: none;
            border: none;
            color: #ffffff;
            font-size: 1.4rem;
            cursor: pointer;
            line-height: 1;
            padding: 0 4px;
        }
        #spg-ai-msgs {
            flex: 1;
            padding: 14px;
            overflow-y: auto;
            background: #f1f5f9;
            display: flex;
            flex-direction: column;
            gap: 11px;
            font-size: 0.9rem;
            line-height: 1.55;
        }
        .ai-msg, .user-msg {
            max-width: 90%;
            padding: 11px 14px;
            border-radius: 14px;
            word-wrap: break-word;
            white-space: pre-wrap;
        }
        .ai-msg {
            background: #ffffff;
            color: #0f172a;
            border: 1px solid #e2e8f0;
            align-self: flex-start;
            border-bottom-left-radius: 3px;
            box-shadow: 0 2px 6px rgba(0,0,0,0.04);
        }
        .user-msg {
            background: linear-gradient(135deg, #1d4ed8, #1e40af);
            color: #ffffff;
            align-self: flex-end;
            border-bottom-right-radius: 3px;
        }
        .spg-opt-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 7px;
            margin-top: 10px;
        }
        .spg-opt-btn {
            background: #f8fafc;
            color: #10233f;
            border: 1px solid #cbd5e1;
            border-radius: 9px;
            padding: 8px 10px;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            text-align: left;
            transition: all 0.18s;
        }
        .spg-opt-btn:hover {
            background: #1d4ed8;
            color: #ffffff;
            border-color: #1d4ed8;
        }
        .spg-ai-input-area {
            display: flex;
            padding: 10px;
            background: #ffffff;
            border-top: 1px solid #e2e8f0;
            gap: 8px;
        }
        #spg-ai-input {
            flex: 1;
            padding: 10px 13px;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
            font-size: 0.9rem;
            outline: none;
        }
        #spg-ai-input:focus { border-color: #1d4ed8; }
        #spg-ai-send {
            background: #e2672b;
            color: #ffffff;
            border: none;
            border-radius: 10px;
            padding: 0 18px;
            font-weight: 700;
            cursor: pointer;
        }
        #spg-ai-send:hover { background: #c2511b; }
    </style>`;

    const LANGUAGES = [
        { code: "English", label: "1. English", promptLang: "English" },
        { code: "Hindi", label: "2. हिंदी (Hindi)", promptLang: "Hindi (in Devanagari script)" },
        { code: "Hinglish", label: "3. Hinglish", promptLang: "Hinglish (Hindi written in English Roman script)" },
        { code: "Marathi", label: "4. मराठी (Marathi)", promptLang: "Marathi (in Devanagari script)" },
        { code: "Gujarati", label: "5. ગુજરાતી (Gujarati)", promptLang: "Gujarati" },
        { code: "Bengali", label: "6. বাংলা (Bengali)", promptLang: "Bengali" },
        { code: "Tamil", label: "7. தமிழ் (Tamil)", promptLang: "Tamil" },
        { code: "Telugu", label: "8. తెలుగు (Telugu)", promptLang: "Telugu" },
        { code: "Kannada", label: "9. ಕನ್ನಡ (Kannada)", promptLang: "Kannada" },
        { code: "Arabic", label: "10. العربية (Arabic)", promptLang: "Arabic" }
    ];

    const CATEGORIES = [
        { id: "Enquiry", label: "📋 Enquiry" },
        { id: "Customer Care", label: "🎧 Customer Care" },
        { id: "Booking", label: "✈️ Booking" },
        { id: "Destination", label: "🌍 Destination" },
        { id: "Offers", label: "🎁 Offers" },
        { id: "Transaction & Any Other", label: "💳 Transaction / Any Other" }
    ];

    let selectedLang = null;
    let selectedTopic = null;
    let chatHistory = [];

    function buildSystemPrompt() {
        const langRule = selectedLang
            ? `You MUST reply 100% in ${selectedLang.promptLang}. Do not switch to another language unless the user explicitly asks.`
            : `Reply in English until the user selects a language.`;

        const topicRule = selectedTopic
            ? `The user has selected the category: "${selectedTopic}". Focus your assistance around this topic while also answering any follow-up or general questions in full detail.`
            : ``;

        return `You are the official Global AI Assistant for SkyPort Global (a venture of Shree Shyam Tours, Jalgaon, Maharashtra, India | Email: explore.shreeshyamtours@gmail.com).
${langRule}
${topicRule}

Key Business Details for Accurate Answers:
- Services: Domestic & International Tour Packages, Flight Booking, Railway/Train Ticket Assistance, Bus Booking, Local/Outstation Cab Booking, Hotel Stays, Group Tours, and Passport/Visa Guidance.
- Office Location: Jalgaon, Maharashtra, India.
- Customer Care Email: explore.shreeshyamtours@gmail.com (Available for booking enquiries, custom quotes, and support).
- Offers: Special group tour discounts, seasonal holiday deals, and zero-hassle visa & itinerary planning assistance.
- Transactions: Users can check their Account ID (SST-XXXXXX), bookings, and transaction history anytime inside the Profile Dashboard after logging in.
- General & Any Other Questions: If the user asks ANY general knowledge, travel, study, tech, or daily life question, answer it thoroughly, politely, and in structured points in ${selectedLang ? selectedLang.promptLang : "English"}.`;
    }

    const html = `
    <button id="spg-ai-btn" type="button">✨ Global AI Guide</button>
    <div id="spg-ai-box">
        <div class="spg-ai-header">
            <div>
                <h4>🌐 SkyPort Global AI</h4>
                <span id="spg-ai-subtitle">Step 1: Choose Your Language</span>
            </div>
            <div class="spg-ai-actions">
                <button class="spg-ai-mini-btn" id="spg-ai-lang-reset" type="button" title="Change Language">🌐 Language</button>
                <button class="spg-ai-mini-btn" id="spg-ai-menu-btn" type="button" title="Main Menu">☰ Menu</button>
                <button class="spg-ai-close" id="spg-ai-close" type="button">&times;</button>
            </div>
        </div>
        <div id="spg-ai-msgs"></div>
        <form class="spg-ai-input-area" id="spg-ai-form">
            <input type="text" id="spg-ai-input" placeholder="Select a language above or type here..." autocomplete="off" required />
            <button type="submit" id="spg-ai-send">Send</button>
        </form>
    </div>`;

    function initAI() {
        if (document.getElementById("spg-ai-btn")) return;
        document.head.insertAdjacentHTML("beforeend", styles);
        document.body.insertAdjacentHTML("beforeend", html);

        const btn = document.getElementById("spg-ai-btn");
        const box = document.getElementById("spg-ai-box");
        const closeBtn = document.getElementById("spg-ai-close");
        const langResetBtn = document.getElementById("spg-ai-lang-reset");
        const menuBtn = document.getElementById("spg-ai-menu-btn");
        const form = document.getElementById("spg-ai-form");
        const input = document.getElementById("spg-ai-input");
        const msgs = document.getElementById("spg-ai-msgs");
        const subtitle = document.getElementById("spg-ai-subtitle");

        function addMessage(text, type) {
            const div = document.createElement("div");
