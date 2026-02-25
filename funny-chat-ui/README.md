# 🐾 Citrus Luca Bot

A hilarious, interactive, and beautifully animated React web application that uses AI to act as a sassy corporate feline named "Citrus Luca." The cat observes your colleagues and delivers real office gossip/feedback in the form of witty roasts, combined with cat-like physical actions and emojis!

![Citrus Luca Sneak Peek](./public/cat.jpg)

## 🌟 Features

- **Interactive AI Persona**: Powered by Groq's blindingly fast LLM (`llama-3.3-70b-versatile`), the bot acts exactly like a sassy corporate feline who knows all the office tea.
- **Dynamic CSS Animations**:
  - The cat "breathes" using CSS keyframes while waiting for you.
  - The cat eagerly "bounces" while the AI is generating a response.
- **Rich Responses**: The cat not only gives you verbal feedback but also describes its physical actions (e.g., *knocks over coffee cup*, *flicks tail*).
- **Secure Architecture**: API keys are requested at runtime in a sleek, frosted-glass secure screen and saved to your local browser storage—they are never hardcoded in the UI.
- **Gorgeous UI/UX**: Built with Tailwind CSS, featuring a beautiful dark-mode gradient, typing indicators, animated speech bubbles, and frosted-glass effects.

## 🚀 Quick Start

### 1. Prerequisites
- Node.js installed on your machine.
- A free API key from [Groq](https://console.groq.com/keys).

### 2. Installation
Clone the repository and install the Node modules:
\`\`\`bash
cd funny-chat-ui
npm install
\`\`\`

### 3. Run the Development Server
Start the Vite development server:
\`\`\`bash
npm run dev
\`\`\`
The terminal will provide a localhost link (usually \`http://localhost:5173\`). Open that link in your browser!

### 4. Provide your API Key
When the app loads, you will be greeted by a secure login screen. Paste your **Groq API Key** here. It will be saved securely in your browser's \`localStorage\` for future visits.

## 📝 Customizing the Gossip (Feedback)

The Office Cat knows exactly what you tell it! To change the office gossip or add more colleagues, modify the \`FEEDBACKS\` array inside \`src/App.jsx\`:

\`\`\`javascript
const FEEDBACKS = [
  "1. Jaleel is great, but always microwaves fish in the breakroom.",
  "2. Sinju's desk is so organized it's actually intimidating.",
  // Add your own office gossip here!
];
\`\`\`

The AI will intelligently use these exact facts to answer questions that users ask it.

## 🛠️ Tech Stack
- **React.js** (Vite)
- **Tailwind CSS v4** (Styling & CSS Animations)
- **Groq SDK** (AI LLM inference)
- **Lucide React** (Beautiful open-source icons)

## 🎨 Changing the Cat Image
Don't like the default cat? You can change it at any time!
1. Find a square image of a cat you like.
2. Name it \`cat.jpg\`.
3. Save it into the \`public/\` folder, overwriting the existing image. The UI will instantly update!

---
*Built with ❤️ (and tuna) for your local office colleagues.*
