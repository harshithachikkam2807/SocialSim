// 1. DATA SCENARIOS (Both Case 1 and Case 2)
const scenarios = {
    itSupport: {
        partnerName: "🖥️ IT_Support_Alex (Internal)",
        startStep: "start",
        tree: {
            start: {
                botText: "Hello! This is Alex from Corporate IT Security. We've detected an anomalous login attempt on your workstation from an unknown IP address. Are you currently logging in from outside the office?",
                choices: [
                    { text: "No, that's not me! What should I do?", nextStep: "urgency" },
                    { text: "Let me check my login history on our official dashboard first.", nextStep: "safeCheck" }
                ]
            },
            urgency: {
                botText: "Okay, don't panic. This looks like an active attack. To protect your corporate account, I need to verify your access credentials immediately. Can you confirm your employee username?",
                choices: [
                    { text: "Sure, my username is corporate\\jsmith12.", nextStep: "mfaTrap" },
                    { text: "I can't share that. I'm going to hang up and call the IT desk extension directly.", nextStep: "safeExit" }
                ]
            },
            safeCheck: {
                botText: "While you check, the malicious connection remains active! I am triggering an authorization notification to your phone right now. Please approve it quickly so I can block the connection.",
                choices: [
                    { text: "Okay, I see the push prompt. Clicking 'Approve' now.", nextStep: "hackedMFA" },
                    { text: "No, I never approve MFA tokens I didn't personally trigger. Rejecting.", nextStep: "smartDenial" }
                ]
            },
            mfaTrap: {
                botText: "Got it. I've initiated an account sync. You should receive a 6-digit Multi-Factor (MFA) token code on your phone right now. Read it back to me to complete the sync.",
                choices: [
                    { text: "Okay, the code is 482 910.", nextStep: "hackedCode" },
                    { text: "No way. Company policy states IT will never ask for an MFA code.", nextStep: "safeExit" }
                ]
            },
            smartDenial: {
                botText: "Good catch. Your account is mostly locked down, but your password might be exposed. Click this internal link to instantly reset it: reset-password-internal.net",
                choices: [
                    { text: "Clicking the link to quickly change my password.", nextStep: "hackedLink" },
                    { text: "I'll manually browse to our official portal to change it, not click a chat link.", nextStep: "perfectScore" }
                ]
            }
        }
    },
    ceoFraud: {
        partnerName: "👔 Robert Vance (CEO)",
        startStep: "start",
        tree: {
            start: {
                botText: "Hi, I am in a board meeting right now and my reception is terrible, so I can only text. I need you to handle a highly confidential task for me immediately. Are you at your desk?",
                choices: [
                    { text: "Yes Mr. Vance, what do you need me to do?", nextStep: "theTrap" },
                    { text: "Hi. Before I execute anything, let me send a confirmation email to your official corporate address.", nextStep: "safeCeoExit" }
                ]
            },
            theTrap: {
                botText: "Perfect. We are closing a secret vendor acquisition today. I need you to purchase 5 electronic Apple gift cards worth $200 each for the presentation. Send the voucher numbers here. Do not mention this to anyone else yet.",
                choices: [
                    { text: "On it. Heading out to grab those gift cards right now.", nextStep: "hackedMoney" },
                    { text: "This sounds unusual. Company policy states all vendor allocations require an official PO invoice. I cannot do this without routing it through accounting.", nextStep: "safeCeoExit" }
                ]
            }
        }
    }
};

// 2. Global Simulator State
let currentScenarioKey = "";
let currentTree = {};

// 3. DOM Cache
const menuStage = document.getElementById("menu-stage");
const chatStage = document.getElementById("chat-stage");
const awarenessStage = document.getElementById("awareness-stage");
const chatLog = document.getElementById("chat-log");
const choicesContainer = document.getElementById("choices-container");
const chatPartnerName = document.getElementById("chat-partner-name");
const debriefContent = document.getElementById("debrief-content");

// 4. Menu Navigation Functions
function startScenario(scenarioKey) {
    currentScenarioKey = scenarioKey;
    currentTree = scenarios[scenarioKey].tree;
    
    // UI Transitions
    menuStage.classList.add("hidden");
    chatStage.classList.remove("hidden");
    chatPartnerName.innerText = scenarios[scenarioKey].partnerName;
    
    // Clear old logs and run
    chatLog.innerHTML = "";
    renderStep(scenarios[scenarioKey].startStep);
}

function returnToMenu() {
    awarenessStage.classList.add("hidden");
    menuStage.classList.remove("hidden");
}

// 5. Chat Interface Helpers
function appendMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", `${sender}-message`);
    msgDiv.innerText = text;
    chatLog.appendChild(msgDiv);
    chatLog.scrollTop = chatLog.scrollHeight;
}

function showTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.id = "typing-indicator-bubble";
    indicator.classList.add("message", "bot-message", "typing-indicator");
    indicator.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatLog.appendChild(indicator);
    chatLog.scrollTop = chatLog.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById("typing-indicator-bubble");
    if (indicator) indicator.remove();
}

// 6. Step Engine Handler
function renderStep(stepKey) {
    choicesContainer.innerHTML = "";

    // Win Conditions
    const winScenarios = ["safeExit", "perfectScore", "safeCeoExit"];
    // Loss Conditions
    const loseScenarios = ["hackedMFA", "hackedCode", "hackedLink", "hackedMoney"];

    if (winScenarios.includes(stepKey)) {
        endSimulation(true, stepKey);
        return;
    }
    if (loseScenarios.includes(stepKey)) {
        endSimulation(false, stepKey);
        return;
    }

    const stepData = currentTree[stepKey];
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        appendMessage(stepData.botText, "bot");

        stepData.choices.forEach(choice => {
            const btn = document.createElement("button");
            btn.classList.add("choice-btn");
            btn.innerText = choice.text;
            btn.onclick = () => {
                appendMessage(choice.text, "user");
                renderStep(choice.nextStep);
            };
            choicesContainer.appendChild(btn);
        });
    }, 1000);
}

// 7. Dynamic Awareness Evaluation
function endSimulation(isSafe, finalCondition) {
    showTypingIndicator();

    setTimeout(() => {
        removeTypingIndicator();
        chatStage.classList.add("hidden");
        awarenessStage.classList.remove("hidden");

        if (isSafe) {
            let winTitle = finalCondition === "perfectScore"
                ? "🏆 Elite Defense Defended!" 
                : "🎉 Level Clear! Security Maintained.";
                
            let winDesc = finalCondition === "safeCeoExit"
                ? "Excellent instincts. Attackers frequently use Business Email Compromise (BEC) techniques, pretending to be busy executives asking for urgent favors. Demanding alternative verification or strict accounting checks blocks them completely."
                : "Great lookouts! You systematically rejected secondary links, unexpected mobile multi-factor configurations, and unverified support personnel.";

            debriefContent.innerHTML = `
                <h3 class="debrief-title" style="color: var(--accent-color);">${winTitle}</h3>
                <p>${winDesc}</p>
            `;
        } else {
            let lossDesc = "";
            if (finalCondition === "hackedMFA") {
                lossDesc = "You fell for <strong>MFA Fatigue Exploitation</strong>. Threat actors send continuous alerts to users, hoping they click accept out of frustration or distraction.";
            } else if (finalCondition === "hackedCode") {
                lossDesc = "You manually surrendered your <strong>One-Time Passcode</strong>. No corporate organization, system administrator, or help desk will ever require you to tell them your MFA string.";
            } else if (finalCondition === "hackedLink") {
                lossDesc = "You clicked an unverified text domain connection. This directs your system into a duplicate <strong>Credential Harvesting Landing Page</strong> built to steal your main authorization passwords.";
            } else if (finalCondition === "hackedMoney") {
                lossDesc = "You succumbed to <strong>CEO Gift Card Fraud</strong>. Attackers establish fake hierarchy positions, using isolation commands ('Don't tell anyone') and artificial confidentiality to demand digital currency card vouchers.";
            }

            debriefContent.innerHTML = `
                <h3 class="debrief-title" style="color: var(--danger-color);">🚨 Compromised: You Were Hooked</h3>
                <p>${lossDesc}</p>
            `;
        }
    }, 1000);
}
// ==========================================================================
// 8. MODERN LIGHT / DARK MODE TOGGLE ENGINE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    const htmlElement = document.documentElement;

    // Check for an existing saved preference in local storage, default to light
    const savedTheme = localStorage.getItem("theme") || "light";
    htmlElement.setAttribute("data-theme", savedTheme);

    themeToggleBtn.addEventListener("click", () => {
        // Toggle the state configuration directly
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        // Update both the DOM layout and storage persistence
        htmlElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });
});