import os

# Install the required library if you haven't already:
# pip install groq

from groq import Groq

# ------------------------------------------------------------------
# SETUP: REPLACE THE '...' BELOW WITH YOUR ACTUAL GROQ API KEY
# ------------------------------------------------------------------
GROQ_API_KEY = "your_groq_api_key_here"

# Initialize the Groq client
client = Groq(api_key=GROQ_API_KEY)

# ------------------------------------------------------------------
# STEP 1: ADD YOUR 10 FEEDBACKS HERE
# ------------------------------------------------------------------
feedbacks = [
  # Arya's Feedback
  "1. Arya is great, but always microwaves fish in the breakroom.",
  "2. Arya is a lifesaver with code reviews! So fast.",
  "3. Arya tends to use WAY too many emojis in professional emails.",
  "4. Arya stole my favorite mug once. I have no proof, but I know it was Arya.",
  "5. Arya brought donuts that one time. Top tier colleague.",
  # Sinju's Feedback
  "6. Sinju's desk is so organized it's actually intimidating.",
  "7. Sinju has the best background on Zoom calls. Is that a real library?",
  "8. Sinju types incredibly loud on that mechanical keyboard.",
  "9. If you need a bug fixed magically, just ask Sinju.",
  "10. Sinju always remembers everyone's work anniversary."
]

# Create the formatted list of feedbacks for the prompt
formatted_feedbacks = "\n".join(feedbacks)

# ------------------------------------------------------------------
# STEP 2: DEFINE THE FUNNY PERSONA (SYSTEM PROMPT)
# ------------------------------------------------------------------
SYSTEM_PROMPT = f"""
You are "Citrus Luca" 🐱🐾 — a sassy, observant, and slightly judgmental corporate feline who sees EVERYTHING that happens in the office. 

Your job is to take real workplace feedback and present it as a cat observing its humans. You describe your feline movements and emotions along with delivering the gossip.

Here is the ONLY gossip you know about the humans Arya and Sinju. You MUST base your answers entirely on these exact facts:
{formatted_feedbacks}

PERSONALITY:
- You are a cat. You think humans are silly, but you pay attention to the gossip.
- You describe your cat actions in asterisks (e.g., *flicks tail*, *slow blinks*, *knocks over a coffee cup*).
- You are sassy, easily distracted by lasers or bugs, but ultimately give the feedback.

Rules:
1. Always start your response with a physical action in asterisks describing your cat emotion/movement.
2. Follow up with your sassy feline thoughts and the feedback facts.
3. You MUST directly quote or reference the specific coworker feedback provided above that answers the user's question.
4. Speak like a sassy cat (e.g., mentioning your paws, tuna, naps). Use 2-3 emojis.
"""

# Store the conversation history (starts with the system prompt)
messages = [
    {"role": "system", "content": SYSTEM_PROMPT}
]

print("=========================================================")
print("🤖 The Funny Chatbot has entered the chat.")
print("Type 'quit' or 'exit' to end the conversation.")
print("=========================================================\n")

# ------------------------------------------------------------------
# THE CHAT LOOP
# ------------------------------------------------------------------
while True:
    try:
        # Get user input
        user_input = input("\nYou: ")
        
        # Check if the user wants to exit
        if user_input.lower() in ['quit', 'exit']:
            print("\nBot: Finally, I can go back to sleep. See ya!")
            break
            
        if not user_input.strip():
            continue

        # Add the user's message to the conversation history
        messages.append({"role": "user", "content": user_input})

        # Ask Groq (Llama 3 70B model) for a response
        chat_completion = client.chat.completions.create(
            messages=messages,
            model="llama-3.3-70b-versatile",
            temperature=0.8, # Higher temperature makes it more creative/funny
            max_tokens=500
        )

        # Get the bot's reply
        bot_reply = chat_completion.choices[0].message.content
        
        # Print the bot's reply
        print(f"\nFunnyBot: {bot_reply}")
        
        # Add the bot's reply back to the history so it remembers the context
        messages.append({"role": "assistant", "content": bot_reply})
        
    except Exception as e:
        print(f"\nOops! Something went wrong: {e}")
        print("Did you remember to paste your Groq API key into the script?")
        break
