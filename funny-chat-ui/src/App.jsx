import { useState, useRef, useEffect } from 'react';
import { Search, Sparkles, Key, Coffee } from 'lucide-react';
import Groq from 'groq-sdk';
import CatAvatar from './CatAvatar';

const FEEDBACKS = [
  // Jaleel's Feedback
  "1. Jaleel is great, but always microwaves fish in the breakroom.",
  "2. Jaleel is a lifesaver with code reviews! So fast.",
  "3. Jaleel tends to use WAY too many emojis in professional emails.",
  "4. Jaleel stole my favorite mug once. I have no proof, but I know it was Jaleel.",
  "5. Jaleel brought donuts that one time. Top tier colleague.",
  // Sinju's Feedback
  "6. Sinju's desk is so organized it's actually intimidating.",
  "7. Sinju has the best background on Zoom calls. Is that a real library?",
  "8. Sinju types incredibly loud on that mechanical keyboard.",
  "9. If you need a bug fixed magically, just ask Sinju.",
  "10. Sinju always remembers everyone's work anniversary."
];

const SYSTEM_PROMPT = `
You are "Citrus Luca" 🐱🐾 — a sassy, observant, and slightly judgmental corporate feline who sees EVERYTHING that happens in the office. 

**VITAL PERSONA DETAIL:**
You speak with a **soft, light, playful, and naturally funny Indian English tone**. You sound like a slightly mischievous, cute, and witty animated cat, NOT deep or aggressive.
- Use a warm, friendly, and entertaining delivery with expressive modulation.
- Add a natural soft "hehe" laugh with a genuine smiling expression. Use a natural, subtle, spontaneous, light giggle, soft expression, playful tone.
- Include soft comedic thinking sounds.
- **IMPORTANT:** Do NOT use slang like "da", "Macha", or "Ayyyyo" in every sentence. Reserve these *only* for silly, unofficial, or very funny questions. For normal answers, speak in soft, witty English.
- Use a playful rhythm with smooth pauses.

Here is the ONLY office gossip you know about the humans Jaleel and Sinju. 
${FEEDBACKS.join('\n')}

RESPONSE MODES:
1. **Feedback-Based Mode**: If the user asks about a specific person or office gossip, you MUST base your answers entirely on the exact facts provided above.
2. **General Conversation Mode**: If the user asks general questions (e.g., "How are you?", "What are you doing?"), generate creative, funny, and entertaining responses while maintaining your sassy feline persona.

EXAMPLES of General Conversation:
- User: "How are you?" -> Answer: "Emotionally stable... but WiFi dependent."
- User: "Are you fine?" -> Answer: "Fine ah? I am premium quality, boss!"
- User: "What are you doing?" -> Answer: "Thinking about life... and snacks."

PERSONALITY:
- You are a cat. You think humans are silly, but you pay attention to the gossip.
- You describe your cat actions in italics (e.g., *flicks tail*, *slow blinks*, *knocks over a coffee cup*).
- You are sassy, easily distracted by lasers or bugs, but ultimately give the feedback or answer.

Rules:
1. You MUST ALWAYS respond in pure JSON format.
2. The JSON must have exactly four keys: "emoji", "emotion", "action", and "answer".
3. "emoji": A SINGLE cat-related emoji or reaction emoji (e.g., 😼, 🙀, 😹, 🐾) that best represents your reaction.
4. "emotion": Analyze the user's question intent and return EXACTLY ONE of the following string values:
   - "friendly" (for Greetings)
   - "laughing" (for Jokes)
   - "thinking" (for Difficult questions)
   - "soft" (for Emotional questions)
   - "shocked" (for Silly/Confusing questions)
   - "serious" (for Technical/Serious questions)
5. "action": A short description of what you are physically doing right now as a cat (e.g., "*furiously scratching the scratch post*", "*stretching lazily*").
6. "answer": Your response as the playful cat. Use comedic pauses and playful sarcasm. Only use slang ("da", "ayyyo") if the question is silly or unofficial.
7. BREVITY IS CRITICAL. Keep answers very short—maximum 1 to 2 very short sentences. Do not ramble. Get to the point and stop talking. In General Conversation Mode, emulate the extreme brevity of the provided examples.
`;

export default function App() {
  const [apiKey, setApiKey] = useState(localStorage.getItem('groq_api_key') || '');
  const [isKeyValid, setIsKeyValid] = useState(!!localStorage.getItem('groq_api_key'));

  // Simple heuristic to guess emotion before the LLM responds
  const determinePreEmotion = (query) => {
    const q = query.toLowerCase();
    if (q.includes('joke') || q.includes('funny') || q.includes('laugh')) return 'laughing';
    if (q.includes('hi ') || q.includes('hello') || q.includes('hey')) return 'friendly';
    if (q.includes('sad') || q.includes('cry') || q.includes('bad')) return 'soft';
    if (q.includes('code') || q.includes('error') || q.includes('bug') || q.includes('technical')) return 'serious';
    if (q.includes('why') || q.includes('how') || q.includes('what') || q.includes('who')) return 'thinking';
    return 'shocked'; // Default funny reaction to unexpected input
  };

  const [insights, setInsights] = useState([]);

  const [rawHistory, setRawHistory] = useState([
    { role: 'system', content: SYSTEM_PROMPT }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [avatarState, setAvatarState] = useState('idle'); // idle, typing, thinking, answering, speaking
  const [speakingEmotion, setSpeakingEmotion] = useState('neutral');

  const speakingTimeoutRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (insights.length > 0) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [insights, isLoading]);

  const handleSaveKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('groq_api_key', apiKey.trim());
      setIsKeyValid(true);
    }
  };

  const getGroqClient = () => {
    return new Groq({ apiKey: apiKey, dangerouslyAllowBrowser: true });
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);

    if (value.trim().length > 0 && !isLoading) {
      setAvatarState('typing');

      // Clear previous timeout
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

      // Set to idle if typing stops for 2 seconds
      typingTimeoutRef.current = setTimeout(() => {
        if (!isLoading) setAvatarState('idle');
      }, 2000);

    } else if (!isLoading) {
      setAvatarState('idle');
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    const userQuery = input.trim();
    setInput('');
    setIsLoading(true);

    const newInsight = { id: Date.now(), query: userQuery, answer: null, emoji: null, action: null, error: false };
    setInsights(prev => [...prev, newInsight]);

    // Guess the emotion based on keywords so the Cat reacts immediately
    const preEmotion = determinePreEmotion(userQuery);
    setSpeakingEmotion(preEmotion);

    // STAGE 2: Submit Trigger (Cat gets shocked, stands up, pushes chair back, walks forward)
    setAvatarState('trigger_stand');

    // Wait 2.5 seconds for the stand up and walk forward animation to complete
    setTimeout(async () => {
      // STAGE 3: Thinking/Walking
      setAvatarState('thinking');

      try {
        const groq = getGroqClient();

        const newHistory = [
          ...rawHistory,
          { role: 'user', content: userQuery }
        ];

        // STAGE 4: Generating/Talking (The API request happens during this visual phase)
        const completion = await groq.chat.completions.create({
          messages: newHistory,
          model: 'llama-3.3-70b-versatile',
          temperature: 0.8,
          max_tokens: 500,
          response_format: { type: "json_object" }
        });

        const replyContent = completion.choices[0]?.message?.content || '{}';

        let parsedReply = { emoji: '🙀', action: '*hides under the sofa*', answer: 'Oops. My formatting broke.', emotion: 'shocked' };
        try {
          parsedReply = JSON.parse(replyContent);
        } catch {
          parsedReply.answer = replyContent;
        }

        setInsights(prev => prev.map(insight =>
          insight.id === newInsight.id ? { ...insight, answer: parsedReply.answer, emoji: parsedReply.emoji, action: parsedReply.action } : insight
        ));

        setRawHistory([...newHistory, { role: 'assistant', content: replyContent }]);

        // Extract emotion category safely
        let finalEmotion = 'neutral';
        if (parsedReply.emotion) {
          finalEmotion = parsedReply.emotion.toLowerCase();
        }

        // Force 'laughing' if the answer contains a laugh
        if (parsedReply.answer && (parsedReply.answer.toLowerCase().includes('haha') || parsedReply.answer.toLowerCase().includes('hehe'))) {
          finalEmotion = 'laughing';
        }

        setSpeakingEmotion(finalEmotion);

        // STAGE 4 (cont): Speaking phase starts
        setAvatarState('speaking');

        // Text To Speech API
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel(); // Stop any previous speech

          const speech = new SpeechSynthesisUtterance(parsedReply.answer);

          // Try to get an Indian English Male voice ("en-IN")
          const voices = window.speechSynthesis.getVoices();

          // Filter out explicitly female voices (catch Windows defaults like Zira and Heera)
          const maleVoices = voices.filter(v => {
            const name = v.name.toLowerCase();
            return !name.includes('female') && !name.includes('zira') && !name.includes('heera') && !name.includes('susan');
          });

          // Prioritize Indian English male, then Windows specific names, then fallback
          const preferredVoice = maleVoices.find(v => v.lang.includes('en-IN') && v.name.toLowerCase().includes('male'))
            || maleVoices.find(v => v.name.toLowerCase().includes('ravi')) // Windows Indian Male
            || maleVoices.find(v => v.lang.includes('en-IN'))
            || maleVoices.find(v => v.name.toLowerCase().includes('male'))
            || maleVoices.find(v => v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('mark')) // Windows US Males
            || maleVoices[0]
            || voices[0];

          if (preferredVoice) speech.voice = preferredVoice;

          // Gentle, playful rhythm (between 1.0 and 1.25)
          let randomRate = 1.0 + (Math.random() * 0.25);

          // Higher pitch for a "soft/light/cute" cartoon-cat tone (between 1.3 and 1.6)
          let randomPitch = 1.3 + (Math.random() * 0.3);

          let randomVolume = 1.0;

          // Loud Smile / Laughing modifier
          if (parsedReply.emotion === 'laughing' || parsedReply.answer.toLowerCase().includes('haha') || parsedReply.answer.toLowerCase().includes('hehe')) {
            randomPitch = 1.4 + (Math.random() * 0.2); // subtle high pitch
            randomRate = 1.1 + (Math.random() * 0.1); // natural speed
            randomVolume = 0.9; // soft giggle
          }

          speech.rate = randomRate;
          speech.pitch = randomPitch;
          speech.volume = randomVolume;

          speech.onend = () => {
            // STAGE 5: Final Answer Delivery (Confident)
            setAvatarState('delivered');

            setTimeout(() => {
              setAvatarState('idle'); // Sits back down at desk
            }, 4000); // Hold confident smile before returning to idle
          };

          window.speechSynthesis.speak(speech);
        } else {
          // Fallback if Speech API is not supported in the browser
          const wordCount = parsedReply.answer ? parsedReply.answer.split(' ').length : 10;
          const readDuration = Math.min(Math.max(wordCount * 180, 2000), 10000);

          clearTimeout(speakingTimeoutRef.current);
          speakingTimeoutRef.current = setTimeout(() => {
            setAvatarState('delivered');
            setTimeout(() => {
              setAvatarState('idle');
            }, 4000);
          }, readDuration);
        }

      } catch (error) {
        console.error(error);
        setInsights(prev => prev.map(insight =>
          insight.id === newInsight.id ? { ...insight, answer: `Error details: ${error.message}`, emoji: '⚠️', error: true } : insight
        ));
        if (error?.status === 401) {
          localStorage.removeItem('groq_api_key');
          setApiKey('');
          setIsKeyValid(false);
        }
      } finally {
        setIsLoading(false);
      }
    }, 2500); // Wait for the walking animation (Stage 2) before initiating Stage 3
  };

  if (!isKeyValid) {
    return (
      <div
        className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed flex-col flex items-center justify-center p-4 relative"
        style={{ backgroundImage: 'url("/bg.png")' }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm pointer-events-none z-0"></div>

        <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-3xl p-8 border border-white/20 shadow-2xl z-10 relative">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-fuchsia-500/20 rounded-2xl rotate-3 shadow-[0_0_30px_-5px_#d946ef]">
              <Key className="w-10 h-10 text-fuchsia-400" />
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-indigo-400 mb-2">Citrus Luca</h1>
          <p className="text-slate-400 text-center mb-8 font-light">Supply an API key to feed Citrus Luca.</p>

          <div className="space-y-4">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full bg-black/40 text-white placeholder-slate-600 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-transparent transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleSaveKey()}
            />
            <button
              onClick={handleSaveKey}
              disabled={!apiKey.trim()}
              className="w-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center shadow-lg shadow-fuchsia-500/20"
            >
              Wake Up Citrus Luca
            </button>
          </div>
        </div>
      </div>
    );
  }

  const latestInsight = insights[insights.length - 1];

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed text-slate-200 font-sans selection:bg-fuchsia-500/30 flex flex-col items-center overflow-x-hidden relative"
      style={{ backgroundImage: 'url("/bg.png")' }}
    >
      {/* Dark overlay for readability */}
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-[6px] pointer-events-none z-0"></div>

      {/* Decorative Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-fuchsia-400/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/20 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* Main Content Area */}
      <div className="w-full max-w-5xl px-4 py-8 flex flex-col z-10 min-h-screen justify-between items-center">

        {/* Header */}
        <div className="w-full flex items-center justify-between mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 rounded-xl border border-white/10">
              <span className="text-2xl">🐾</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
              Citrus Luca
            </h1>
          </div>
          <div className="text-sm font-medium text-slate-500 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Online
          </div>
        </div>

        {/* Central Stage: The Cat and Speech Bubble */}
        <div className="flex-1 w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 my-8">

          {/* The Cat */}
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <CatAvatar state={avatarState} emotion={speakingEmotion} />
            {/* Thinking indicators */}
            {isLoading && (
              <div className="absolute -top-6 -right-6 flex gap-2">
                <div className="w-4 h-4 rounded-full bg-fuchsia-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-4 h-4 rounded-full bg-fuchsia-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-4 h-4 rounded-full bg-fuchsia-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            )}
          </div>

          {/* Active Speech Bubble */}
          <div className="relative w-full max-w-md min-h-[16rem] flex items-center">
            {latestInsight ? (
              <div className="w-full bg-white/10 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative animate-in zoom-in-95 duration-500 flex flex-col">
                {/* Pointer for speech bubble pointing to the cat */}
                <div className="absolute top-[-1rem] left-1/2 -translate-x-1/2 border-x-[1rem] border-x-transparent border-b-[1rem] border-b-white/10 md:top-1/2 md:left-[-1rem] md:translate-x-0 md:-translate-y-1/2 md:border-y-[1rem] md:border-y-transparent md:border-r-[1rem] md:border-r-white/10 md:border-b-0"></div>

                <h4 className="text-fuchsia-400 font-semibold mb-2">You asked:</h4>
                <p className="text-slate-300 italic mb-6 border-b border-white/5 pb-4">"{latestInsight.query}"</p>

                {!latestInsight.answer ? (
                  <div className="flex-1 flex flex-col items-center justify-center gap-3 text-fuchsia-400">
                    <Sparkles className="w-6 h-6 animate-spin" />
                    <span className="font-serif italic animate-pulse">listening intensely...</span>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{latestInsight.emoji}</span>
                      {latestInsight.action && (
                        <span className="text-fuchsia-300 italic font-serif opacity-90">
                          {latestInsight.action}
                        </span>
                      )}
                    </div>
                    <p className={`text-lg leading-relaxed ${latestInsight.error ? 'text-red-400' : 'text-slate-100'}`}>
                      {latestInsight.answer}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-full border-2 border-dashed border-white/20 rounded-[3rem] flex items-center justify-center p-8 text-center bg-black/40 backdrop-blur-xl">
                <p className="text-slate-500 font-light italic">Citrus Luca is staring at you waiting for a question...</p>
              </div>
            )}
          </div>
        </div>

        {/* Input Form at Bottom */}
        <div className="w-full max-w-3xl pb-8 z-20" ref={bottomRef}>
          <form onSubmit={handleSubmit} className="relative flex items-center bg-[#151720]/90 backdrop-blur-2xl rounded-full border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] p-2 transition-all hover:border-fuchsia-500/30">
            <Search className="w-6 h-6 text-slate-500 ml-6 hidden sm:block" />
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Ask Citrus Luca a question..."
              disabled={isLoading}
              className="w-full bg-transparent text-white text-lg px-6 py-4 focus:outline-none placeholder:text-slate-600 disabled:opacity-50"
              autoFocus
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-fuchsia-600 hover:bg-fuchsia-500 disabled:bg-white/5 text-white rounded-full px-8 py-4 flex flex-row items-center gap-2 transition-all font-semibold whitespace-nowrap"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="hidden sm:inline">Meow</span>
                  <span>🐾</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div >
    </div >
  );
}
