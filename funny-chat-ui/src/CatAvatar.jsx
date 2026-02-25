import React, { useState, useEffect } from 'react';

export default function CatAvatar({ state = 'idle', emotion = 'neutral' }) {
    // state can be 'idle', 'typing', 'thinking', 'delivered', 'speaking', 'trigger_stand'
    // emotion can be 'neutral', 'friendly', 'laughing', 'thinking', 'soft', 'shocked', 'serious'

    const isSpeaking = state === 'speaking';
    const isThinking = state === 'thinking';
    const isTyping = state === 'typing';
    const isDelivered = state === 'delivered';
    const isTrigger = state === 'trigger_stand';

    // Derived state for standing (cat remains standing while thinking, speaking, or delivered)
    const isStanding = isTrigger || isThinking || isSpeaking || isDelivered;

    // Emotion applies as soon as the user hits submit (trigger -> thinking -> speaking)
    const isActiveEmotion = isTrigger || isThinking || isSpeaking;

    // State to handle simulated blinking independently
    const [isBlinking, setIsBlinking] = useState(false);

    // Dynamic speaking sub-states 
    const [speakState, setSpeakState] = useState('neutral');

    useEffect(() => {
        let interval;
        if (isSpeaking) {
            const states = ['surprised', 'serious', 'overdramatic', 'smirk', 'neutral'];
            interval = setInterval(() => {
                setSpeakState(states[Math.floor(Math.random() * states.length)]);
            }, 1200);
        } else {
            setSpeakState('neutral');
        }
        return () => clearInterval(interval);
    }, [isSpeaking]);

    useEffect(() => {
        // Random blinking interval
        const blinkInterval = setInterval(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 150);
        }, Math.random() * 3000 + 2000); // Blink every 2-5 seconds

        return () => clearInterval(blinkInterval);
    }, []);

    return (
        <div className="relative w-64 h-64 md:w-96 md:h-[32rem]">
            {/* ViewBox changed to taller aspect ratio for full body */}
            <svg viewBox="0 0 400 600" className="w-full h-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <defs>
                    <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FDE047" />
                        <stop offset="70%" stopColor="#CA8A04" />
                        <stop offset="100%" stopColor="#713F12" />
                    </radialGradient>
                    <linearGradient id="bodyGradWhite" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="60%" stopColor="#F3F4F6" />
                        <stop offset="100%" stopColor="#D1D5DB" />
                    </linearGradient>
                    <linearGradient id="bodyGradOrange" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#F97316" />
                        <stop offset="60%" stopColor="#D97706" />
                        <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                    <linearGradient id="bowtieGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#991B1B" />
                        <stop offset="50%" stopColor="#EF4444" />
                        <stop offset="100%" stopColor="#991B1B" />
                    </linearGradient>
                    <linearGradient id="earGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FBCFE8" />
                        <stop offset="100%" stopColor="#F472B6" />
                    </linearGradient>

                    {/* Suit Gradients */}
                    <linearGradient id="suitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="100%" stopColor="#0F172A" />
                    </linearGradient>
                    <linearGradient id="pantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#1E293B" />
                        <stop offset="100%" stopColor="#020617" />
                    </linearGradient>

                    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.3" />
                    </filter>
                    <filter id="chairShadow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="15" stdDeviation="10" floodColor="#000" floodOpacity="0.5" />
                    </filter>
                </defs>

                {/* --- Ergonomic IT Office Chair --- */}
                {/* Chair pushes back when cat stands up */}
                <g filter="url(#chairShadow)" className={isTrigger ? 'animate-chair-push' : isStanding ? 'opacity-50 -translate-x-10 transition-all duration-300' : 'transition-all duration-1000'}>

                    {/* Pneumatic Cylinder */}
                    <rect x="190" y="500" width="20" height="45" fill="#1E293B" />

                    {/* 5-Star Wheel Base (Showing 3 front legs) */}
                    <path d="M 200 545 L 120 575 M 200 545 L 280 575 M 200 545 L 200 590" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
                    <circle cx="120" cy="575" r="10" fill="#020617" />
                    <circle cx="280" cy="575" r="10" fill="#020617" />
                    <circle cx="200" cy="590" r="10" fill="#020617" />

                    {/* Central Back Spine */}
                    <path d="M 200 480 L 200 180" stroke="#334155" strokeWidth="20" strokeLinecap="round" />

                    {/* Mesh Backrest Frame */}
                    <path d="M 120 420 C 80 150 320 150 280 420 C 270 440 130 440 120 420 Z" fill="none" stroke="#0F172A" strokeWidth="16" strokeLinejoin="round" />

                    {/* Inner Mesh Fabric (Semi-transparent representation) */}
                    <path d="M 128 420 C 95 160 305 160 272 420 Z" fill="#1E293B" opacity="0.95" />

                    {/* Lumbar Support Pad */}
                    <rect x="140" y="380" width="120" height="35" rx="15" fill="#0F172A" />

                    {/* Ergonomic Headrest */}
                    <path d="M 140 160 C 140 110 260 110 260 160 C 260 180 140 180 140 160 Z" fill="#0F172A" />

                    {/* Contoured Seat Cushion */}
                    <path d="M 80 430 C 80 400 320 400 320 430 C 330 460 70 460 80 430 Z" fill="#0F172A" />

                    {/* Adjustable 3D Arm Rests */}
                    {/* Left support */}
                    <path d="M 120 420 L 90 360" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
                    {/* Left pad */}
                    <rect x="50" y="350" width="80" height="15" rx="6" fill="#020617" />

                    {/* Right support */}
                    <path d="M 280 420 L 310 360" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
                    {/* Right pad */}
                    <rect x="270" y="350" width="80" height="15" rx="6" fill="#020617" />
                </g>

                {/* --- CAT FULL BODY GROUP --- */}
                <g className={isTrigger ? "animate-cat-walk" : isStanding ? "translate-y-[-80px] translate-x-[30px] scale-[1.2] transition-all duration-500" : "transition-all duration-1000"}>
                    {/* --- Tail (Swishing behind leg) --- */}
                    <g filter="url(#shadow)">
                        {/* Fur tail sticking out from chair, straightens when shocked and then swishes */}
                        <path
                            d={isTrigger ? "M 280 440 C 320 540 330 580 300 590" : "M 280 440 C 360 460 380 520 330 560 C 300 580 270 560 280 530"}
                            fill="none"
                            stroke="url(#bodyGradWhite)"
                            strokeWidth="25"
                            strokeLinecap="round"
                            className={`origin-[280px_440px] ${isTrigger ? '' : 'animate-tail-swish'} ${isTyping ? 'animate-pulse' : ''}`}
                        />
                    </g>

                    {/* --- Legs and Pants (Lower Body) --- */}
                    <g filter="url(#shadow)">
                        {/* Left Leg (Pants) - Animates walk */}
                        <g className={isTrigger ? "origin-[155px_440px] animate-leg-left" : ""}>
                            <path d="M 130 440 L 140 540 C 140 550 160 550 160 540 L 180 440 Z" fill="url(#pantsGrad)" />
                            {/* Left Shoe */}
                            <path d="M 130 540 C 110 560 170 570 180 540 Z" fill="#000000" />
                            <ellipse cx="155" cy="545" rx="10" ry="3" fill="#333" /> {/* Shoe shine */}
                        </g>

                        {/* Right Leg (Pants) - Animates walk */}
                        <g className={isTrigger ? "origin-[245px_440px] animate-leg-right" : ""}>
                            <path d="M 220 440 L 240 540 C 240 550 260 550 260 540 L 270 440 Z" fill="url(#pantsGrad)" />
                            {/* Right Shoe */}
                            <path d="M 220 540 C 230 570 290 560 270 540 Z" fill="#000000" />
                            <ellipse cx="245" cy="545" rx="10" ry="3" fill="#333" /> {/* Shoe shine */}
                        </g>
                    </g>

                    {/* --- Body (Breathing Animation) --- */}
                    <g className={isTrigger ? "" : "origin-[200px_400px] animate-breathe"}>
                        {/* Main Torso Block (Suit Jacket Body) */}
                        <path d="M 120 460 C 100 250 300 250 280 460 C 280 480 120 480 120 460 Z" fill="url(#suitGrad)" filter="url(#shadow)" />

                        {/* Dress Shirt (White/Crisp) */}
                        <path d="M 145 420 C 140 280 260 280 255 420 Z" fill="#F8FAFC" />

                        {/* Suit Jacket Lapels */}
                        <path d="M 120 480 C 100 250 160 270 190 480 Z" fill="#1E293B" filter="url(#shadow)" />
                        <path d="M 150 275 L 185 400 L 165 290 Z" fill="#0F172A" /> {/* Lapel shading */}

                        <path d="M 280 480 C 300 250 240 270 210 480 Z" fill="#1E293B" filter="url(#shadow)" />
                        <path d="M 250 275 L 215 400 L 235 290 Z" fill="#0F172A" /> {/* Lapel shading */}

                        {/* Shirt Buttons */}
                        <circle cx="200" cy="330" r="3" fill="#0F172A" />
                        <circle cx="200" cy="370" r="3" fill="#0F172A" />
                        <circle cx="200" cy="410" r="3" fill="#0F172A" />
                    </g>

                    {/* --- Head Group (Tilts/Bobs) --- */}
                    <g className={`origin-[200px_200px] transition-transform duration-500 ease-in-out ${isTrigger ? 'translate-y-8 animate-[pulse_0.5s_infinite]' : ''} ${isThinking ? 'rotate-[10deg] -translate-y-4' : ''} ${(isActiveEmotion && emotion === 'laughing' && !isThinking) ? 'rotate-6' : ''} ${isTyping ? '-rotate-[5deg] translate-x-2' : ''} ${isDelivered ? 'animate-head-bob' : ''} ${isSpeaking ? 'animate-head-bob' : ''}`}>

                        {/* Ears */}
                        <g filter="url(#shadow)">
                            {/* Left Ear (White) */}
                            <path d="M 110 180 C 80 120 70 80 90 90 C 110 100 150 140 160 160 Z" fill="#F3F4F6" />
                            <path d="M 105 165 C 85 115 80 95 95 105 C 110 115 140 145 145 155 Z" fill="url(#earGrad)" />

                            {/* Right Ear (Orange Patch) */}
                            <path d="M 290 180 C 320 120 330 80 310 90 C 290 100 250 140 240 160 Z" fill="#D97706" />
                            <path d="M 295 165 C 315 115 320 95 305 105 C 290 115 260 145 255 155 Z" fill="url(#earGrad)" opacity="0.8" />
                        </g>

                        {/* Main Head Base (White) */}
                        <path d="M 200 120 C 100 120 90 230 140 260 C 180 280 220 280 260 260 C 310 230 300 120 200 120 Z" fill="url(#bodyGradWhite)" filter="url(#shadow)" />

                        {/* Head Orange Patches */}
                        <path d="M 200 120 C 250 120 280 160 280 200 C 260 160 220 140 200 145 C 180 140 140 160 120 200 C 120 160 150 120 200 120 Z" fill="url(#bodyGradOrange)" opacity="0.9" />

                        {/* Muzzle / White Face Area */}
                        <path d="M 200 190 C 150 190 130 240 160 265 C 180 280 220 280 240 265 C 270 240 250 190 200 190 Z" fill="#FFFFFF" />

                        {/* Eyes */}
                        <g className={`transition-transform duration-500 ease-out 
                        ${isThinking ? '-translate-y-6 translate-x-4' : ''} 
                        ${isTyping ? 'translate-y-2' : ''} 
                        ${isDelivered ? '-translate-y-1' : ''}
                        ${isSpeaking && speakState === 'surprised' ? '-translate-y-4 scale-110' : ''}
                    `}>

                            {/* Dynamic Eyebrows (Expressions) */}
                            <g stroke="#111827" strokeWidth="4" strokeLinecap="round" className="transition-all duration-300">
                                {/* Left Eyebrow */}
                                <path
                                    d={isTyping ? "M 130 170 Q 155 160 180 175" : // Confused/anxious 
                                        isDelivered ? "M 135 175 Q 155 165 175 175" : // Confident/relaxed
                                            (isActiveEmotion && emotion === 'serious') ? "M 135 178 Q 155 175 175 178" :
                                                (isActiveEmotion && emotion === 'shocked') ? "M 130 160 Q 155 155 180 160" :
                                                    (isActiveEmotion && emotion === 'laughing') ? "M 135 170 Q 155 160 175 175" :
                                                        (isActiveEmotion && emotion === 'soft') ? "M 135 165 Q 155 175 175 165" :
                                                            (isActiveEmotion && emotion === 'friendly') ? "M 135 170 Q 155 160 175 170" :
                                                                isThinking ? "M 135 170 Q 155 165 175 175" : // Default Thinking fallback
                                                                    (isSpeaking && speakState === 'surprised') ? "M 130 160 Q 155 155 180 160" :
                                                                        (isSpeaking && speakState === 'overdramatic') ? "M 130 165 Q 155 150 180 175" :
                                                                            "M 135 175 Q 155 170 175 175"} // Idle
                                />
                                {/* Right Eyebrow */}
                                <path
                                    d={isTyping ? "M 220 175 Q 245 160 270 170" :
                                        isDelivered ? "M 225 175 Q 245 165 265 175" :
                                            (isActiveEmotion && emotion === 'serious') ? "M 225 178 Q 245 175 265 178" :
                                                (isActiveEmotion && emotion === 'shocked') ? "M 220 160 Q 245 155 270 160" :
                                                    (isActiveEmotion && emotion === 'laughing') ? "M 225 170 Q 245 160 265 175" :
                                                        (isActiveEmotion && emotion === 'soft') ? "M 225 165 Q 245 175 265 165" :
                                                            (isActiveEmotion && emotion === 'friendly') ? "M 225 170 Q 245 160 265 170" :
                                                                isThinking ? "M 225 175 Q 245 160 265 165" : // Default Thinking fallback
                                                                    (isSpeaking && speakState === 'surprised') ? "M 220 160 Q 245 155 270 160" :
                                                                        (isSpeaking && speakState === 'overdramatic') ? "M 220 175 Q 245 150 270 165" :
                                                                            "M 225 175 Q 245 170 265 175"}
                                />
                            </g>

                            {/* Left Eye */}
                            <g>
                                {/* Outline/Eyeliner */}
                                <path
                                    d={isDelivered || (isActiveEmotion && emotion === 'laughing') ? "M 140 193 C 155 185 175 188 180 195 C 170 200 145 198 140 193 Z" : // Squinting confidently
                                        (isTyping || (isActiveEmotion && emotion === 'shocked') || (isSpeaking && speakState === 'surprised')) ? "M 138 188 C 155 170 175 175 182 193 C 170 208 145 203 138 188 Z" : // Wide eyed
                                            (isActiveEmotion && emotion === 'soft') ? "M 140 191 C 155 180 175 182 180 193 C 170 198 145 196 140 191 Z" : // Soft eyes
                                                "M 140 190 C 155 175 175 180 180 195 C 170 205 145 200 140 190 Z"}
                                    fill="#111827" className="transition-all duration-300"
                                />
                                {/* Iris */}
                                <path
                                    d={isDelivered || (isActiveEmotion && emotion === 'laughing') ? "M 145 193 C 155 188 170 190 175 195 C 165 198 150 196 145 193 Z" :
                                        (isTyping || (isActiveEmotion && emotion === 'shocked') || (isSpeaking && speakState === 'surprised')) ? "M 143 188 C 155 175 170 180 177 193 C 165 205 150 200 143 188 Z" :
                                            (isActiveEmotion && emotion === 'soft') ? "M 145 191 C 155 185 170 187 175 193 C 165 195 150 193 145 191 Z" :
                                                "M 145 190 C 155 180 170 185 175 195 C 165 202 150 198 145 190 Z"}
                                    fill="url(#eyeGrad)" className="transition-all duration-300"
                                />

                                {/* Pupil & Blink */}
                                <g className={`origin-[160px_190px] transition-transform duration-100 ease-in-out ${isBlinking || isTrigger ? 'scale-y-0' : 'scale-y-100'}`}>
                                    <ellipse cx={isTyping ? "158" : "160"} cy="191" rx={(isTrigger || isTyping || speakState === 'surprised') ? "2.5" : isDelivered ? "3" : "4"} ry={(isTrigger || isTyping || speakState === 'surprised') ? "2.5" : isDelivered ? "6" : "9"} fill="#000" className="transition-all duration-300" />
                                    {/* Catchlight (Eye Reflection) */}
                                    <circle cx="157" cy="186" r="3" fill="#FFF" opacity="0.9" />
                                    <circle cx="163" cy="194" r="1.5" fill="#FFF" opacity="0.6" />
                                </g>
                            </g>

                            {/* Right Eye */}
                            <g>
                                {/* Outline/Eyeliner */}
                                <path
                                    d={isDelivered || (isActiveEmotion && emotion === 'laughing') ? "M 260 193 C 245 185 225 188 220 195 C 230 200 255 198 260 193 Z" :
                                        (isTyping || (isActiveEmotion && emotion === 'shocked') || (isSpeaking && speakState === 'surprised')) ? "M 262 188 C 245 170 225 175 218 193 C 230 208 255 203 262 188 Z" :
                                            (isActiveEmotion && emotion === 'soft') ? "M 260 191 C 245 180 225 182 220 193 C 230 198 255 196 260 191 Z" :
                                                "M 260 190 C 245 175 225 180 220 195 C 230 205 255 200 260 190 Z"}
                                    fill="#111827" className="transition-all duration-300"
                                />
                                {/* Iris */}
                                <path
                                    d={isDelivered || (isActiveEmotion && emotion === 'laughing') ? "M 255 193 C 245 188 230 190 225 195 C 235 198 250 196 255 193 Z" :
                                        (isTyping || (isActiveEmotion && emotion === 'shocked') || (isSpeaking && speakState === 'surprised')) ? "M 257 188 C 245 175 230 180 223 193 C 235 205 250 200 257 188 Z" :
                                            (isActiveEmotion && emotion === 'soft') ? "M 255 191 C 245 185 230 187 225 193 C 235 195 250 193 255 191 Z" :
                                                "M 255 190 C 245 180 230 185 225 195 C 235 202 250 198 255 190 Z"}
                                    fill="url(#eyeGrad)" className="transition-all duration-300"
                                />

                                {/* Pupil & Blink */}
                                <g className={`origin-[240px_190px] transition-transform duration-100 ease-in-out ${isBlinking || isTrigger ? 'scale-y-0' : 'scale-y-100'}`}>
                                    <ellipse cx={isTyping ? "242" : "240"} cy="191" rx={(isTrigger || isTyping || speakState === 'surprised') ? "2.5" : isDelivered ? "3" : "4"} ry={(isTrigger || isTyping || speakState === 'surprised') ? "2.5" : isDelivered ? "6" : "9"} fill="#000" className="transition-all duration-300" />
                                    {/* Catchlight */}
                                    <circle cx="237" cy="186" r="3" fill="#FFF" opacity="0.9" />
                                    <circle cx="243" cy="194" r="1.5" fill="#FFF" opacity="0.6" />
                                </g>
                            </g>
                        </g>

                        {/* Realistic Glasses (Thin black oval rims) */}
                        <g filter="url(#shadow)">
                            {/* Arms of glasses */}
                            <path d="M 80 170 L 125 190" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
                            <path d="M 320 170 L 275 190" stroke="#111827" strokeWidth="2" strokeLinecap="round" />

                            {/* Left Oval Frame */}
                            <ellipse cx="160" cy="192" rx="25" ry="18" fill="none" stroke="#111827" strokeWidth="4" />
                            {/* Right Oval Frame */}
                            <ellipse cx="240" cy="192" rx="25" ry="18" fill="none" stroke="#111827" strokeWidth="4" />

                            {/* Bridge */}
                            <path d="M 185 190 Q 200 185 215 190" fill="none" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
                        </g>

                        {/* Realistic Nose (Light Pink) */}
                        <path d="M 190 220 C 200 218 210 220 200 230 C 196 226 190 225 190 220 Z" fill="#F472B6" />
                        <path d="M 194 220 C 200 219 206 220 200 225 C 197 223 194 222 194 220 Z" fill="#FBCFE8" />

                        {/* Realistic Mouth Component */}
                        <g className="origin-[200px_235px] transition-all duration-300">
                            {isSpeaking && emotion === 'laughing' ? (
                                // Action: Cute Soft Giggle
                                <g className="origin-[200px_235px] animate-lip-sync">
                                    {/* Small Open Mouth Cavity */}
                                    <path d="M 185 240 C 190 250 210 250 215 240 C 210 238 190 238 185 240 Z" fill="#4C0519" />
                                    {/* Tongue */}
                                    <path d="M 190 245 C 195 242 205 242 210 245 C 205 248 195 248 190 245 Z" fill="#F43F5E" />
                                    {/* Cheek raises */}
                                    <path d="M 175 235 Q 180 230 185 235" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
                                    <path d="M 225 235 Q 220 230 215 235" fill="none" stroke="#9CA3AF" strokeWidth="1.5" />
                                </g>
                            ) : isSpeaking ? (
                                // Action: Speaking Profile (dynamic based on generated answer length)
                                <g className={`origin-[200px_235px] ${speakState === 'overdramatic' ? 'scale-125' : 'animate-lip-sync'}`}>
                                    {/* Outer Lip/Cavity */}
                                    <path d="M 185 235 C 195 225 205 225 215 235 C 220 260 180 260 185 235 Z" fill="#4C0519" />
                                    {/* Tongue */}
                                    <path d="M 190 245 C 195 240 205 240 210 245 C 208 255 192 255 190 245 Z" fill="#F43F5E" />
                                    {/* Fangs/Teeth */}
                                    <path d="M 188 234 L 192 240 L 195 234 Z" fill="white" />
                                    <path d="M 212 234 L 208 240 L 205 234 Z" fill="white" />
                                </g>
                            ) : isDelivered || (isSpeaking && speakState === 'smirk') ? (
                                // Action: Confident Smirk
                                <g stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none">
                                    <path d="M 200 230 L 200 240" />
                                    <path d="M 185 240 C 190 245 200 242 200 240" />
                                    <path d="M 220 235 C 215 245 200 242 200 240" /> {/* Smirk up on right */}
                                </g>
                            ) : isThinking ? (
                                // Action: Hmm movement
                                <g stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none">
                                    <path d="M 200 230 L 200 240" />
                                    <path d="M 185 245 Q 195 235 215 245" />
                                </g>
                            ) : (isTyping || isTrigger) ? (
                                // Action: Anxious/Confused squiggly mouth (or shocked open mouth)
                                <g stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none">
                                    <path d="M 200 230 L 200 240" />
                                    {isTrigger ?
                                        <ellipse cx="200" cy="245" rx="8" ry="12" fill="#4C0519" stroke="none" />
                                        :
                                        <path d="M 185 245 Q 190 240 195 245 T 205 245 T 215 245" />
                                    }
                                </g>
                            ) : (
                                // Action: Idle Muzzle lines
                                <g stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none">
                                    <path d="M 200 230 L 200 240" />
                                    <path d="M 185 245 C 190 248 200 242 200 240" />
                                    <path d="M 215 245 C 210 248 200 242 200 240" />
                                </g>
                            )}
                        </g>

                        {/* Whiskers (Fine and realistic curves) */}
                        <g stroke="#E5E7EB" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8" filter="url(#shadow)">
                            {/* Left */}
                            <path d="M 160 225 C 120 210 80 220 60 230" />
                            <path d="M 160 235 C 110 235 70 245 50 260" />
                            <path d="M 165 245 C 125 255 90 270 70 290" />

                            {/* Right */}
                            <path d="M 240 225 C 280 210 320 220 340 230" />
                            <path d="M 240 235 C 290 235 330 245 350 260" />
                            <path d="M 235 245 C 275 255 310 270 330 290" />
                        </g>

                        {/* Red Tie (Professional style) */}
                        <g className="origin-[200px_280px]" filter="url(#shadow)">
                            {/* Knot */}
                            <path d="M 190 270 L 210 270 L 205 285 L 195 285 Z" fill="url(#bowtieGrad)" />
                            {/* Tie Body */}
                            <path d="M 195 285 L 205 285 L 215 360 L 200 380 L 185 360 Z" fill="url(#bowtieGrad)" />
                        </g>
                    </g>

                    {/* --- Arms / Paws --- */}

                    {/* Left Arm (Suit Sleeve resting on chair edge) */}
                    <g filter="url(#shadow)" className={`transition-transform duration-500 origin-[130px_300px] ${isStanding ? 'rotate-12 translate-y-10' : ''} ${isTrigger ? 'animate-arm-left' : ''}`}>
                        {/* Sleeve */}
                        <path d="M 130 300 C 90 320 80 400 100 420 C 130 430 140 380 130 300 Z" fill="url(#suitGrad)" />
                        {/* Cuff */}
                        <path d="M 90 405 L 120 425 L 130 410 L 105 390 Z" fill="#F8FAFC" />
                        {/* White Paw peeking out */}
                        <path d="M 80 425 C 70 415 110 445 125 435 C 130 415 100 420 80 425 Z" fill="url(#bodyGradWhite)" />
                        {/* Toes */}
                        <path d="M 95 435 L 90 425 M 105 440 L 100 430 M 115 435 L 110 425" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" />
                    </g>

                    {/* Right Arm (Suit Sleeve - Raises when thinking or speaking) */}
                    <g
                        className={`origin-[270px_350px] transition-transform duration-500 ease-in-out 
                            ${isThinking ? '-translate-y-20 -translate-x-12 -rotate-[60deg]' : ''} 
                            ${isSpeaking ? 'animate-paw-wave' : ''}
                            ${isStanding && !isThinking && !isSpeaking ? '-rotate-12 translate-y-10 translate-x-5' : ''}
                            ${isDelivered ? '-translate-y-24 translate-x-4 -rotate-45' : ''}
                            ${isTrigger ? 'animate-arm-right' : ''}
                        `}
                        filter="url(#shadow)"
                    >
                        {/* Sleeve rests naturally mirroring left, raises when talking */}
                        <path d="M 270 300 C 310 320 320 400 300 420 C 270 430 260 380 270 300 Z" fill="url(#suitGrad)" />
                        {/* Cuff */}
                        <path d="M 310 405 L 280 425 L 270 410 L 295 390 Z" fill="#F8FAFC" />
                        {/* White Paw peeking out */}
                        <path d="M 320 425 C 330 415 290 445 275 435 C 270 415 300 420 320 425 Z" fill="url(#bodyGradWhite)" />

                        {/* Toe dividers */}
                        <path d="M 305 435 L 310 425 M 295 440 L 300 430 M 285 435 L 290 425" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" />

                        {/* Pink Paw Pads (only visible when raised/waving) */}
                        {(isThinking || isSpeaking || isDelivered) && (
                            <g fill="#F472B6" opacity="0.9" className="origin-[300px_420px] -rotate-45">
                                <ellipse cx="300" cy="425" rx="8" ry="6" />
                                <circle cx="285" cy="410" r="4" />
                                <circle cx="300" cy="405" r="4" />
                                <circle cx="315" cy="410" r="4" />
                            </g>
                        )}
                    </g>
                </g>{/* --- Desk and Laptop Foreground (Only visible when sitting) --- */}
                <g className={`transition-opacity duration-700 pointer-events-none ${isDelivered || isThinking || isSpeaking ? 'opacity-0' : 'opacity-100'}`}>
                    {/* Desk Surface */}
                    <path d="M 0 540 L 400 540 L 400 600 L 0 600 Z" fill="#4B5563" />
                    <path d="M 0 540 L 400 540 L 400 550 L 0 550 Z" fill="#374151" />

                    {/* Laptop Base */}
                    <path d="M 120 520 L 280 520 L 310 545 L 90 545 Z" fill="#9CA3AF" filter="url(#shadow)" />
                    {/* Keyboard/Trackpad area */}
                    <path d="M 140 525 L 260 525 L 280 535 L 120 535 Z" fill="#4B5563" />
                    <rect x="180" y="538" width="40" height="5" rx="2" fill="#6B7280" />

                    {/* Laptop Screen (Back of monitor facing us) */}
                    <path d="M 120 420 C 120 410 280 410 280 420 L 280 520 L 120 520 Z" fill="#E5E7EB" filter="url(#shadow)" />

                    {/* Glowing Apple/Logo on back of laptop */}
                    <circle cx="200" cy="470" r="10" fill="#38BDF8" className="animate-laptop-glow" />
                    <path d="M 198 460 C 200 458 202 458 204 460 C 202 462 200 462 198 460" fill="#38BDF8" className="animate-laptop-glow" />
                </g>

            </svg>
        </div>
    );
}
