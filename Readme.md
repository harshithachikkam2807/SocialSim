# 🛡️ SocialSim.net

An elegant, conversational security awareness application designed to simulate modern social engineering vectors. By leveraging a multi-stage dialogue architecture, this simulator demonstrates real-world threat actor tactics—including rapport building, pretexting, MFA fatigue, and lookalike domains—to train users on human-risk mitigation.

---

## ✨ Features

*   **🎭 Multi-Stage Dialogue Matrix:** Simulates extended, realistic conversations with natural pacing, conversational filler, and tactical pivots.
*   **🌓 Adaptive Theme Engine:** Seamless switching between clean light mode and immersive dark mode with persistence across page refreshes.
*   **🧠 Comprehensive Debrief System:** Dynamically evaluates player decisions at the end of each branch, providing actionable educational analysis on why a vector succeeded or failed.
*   **📱 Glassmorphic Layout:** A scannable, modern user interface featuring responsive components, smooth text-reveal loops, and interactive choice controllers.

---

## 🛠️ Simulated Threat Vectors

The simulator tests user resilience against three of the most critical contemporary cyber-attack methodologies:

| Vector | Tactic Demonstrated | Core Defensive Lesson |
| :--- | :--- | :--- |
| **MFA Fatigue** | Flooding targets with push notifications to exploit distraction or frustration. | Never approve unrequested authentication requests; report them to security immediately. |
| **Credential Harvesting** | Deploying deceptive lookalike domains (`corporate-identity-portal.net`) via chat channels. | Always navigate to internal portals manually using trusted, bookmarked URLs. |
| **OTP Extraction** | Attempting to harvest 6-digit one-time passcodes under the guise of an urgent administrative fix. | Legitimate IT administrators will never request temporary security codes over chat. |

---

## 📁 Architecture & File Structure

```text
├── index.html          # Core application shell and layout containers
├── style.css           # Styling architecture, micro-interactions, and variables
└── script.js           # Multi-stage dialogue matrix and state execution engine