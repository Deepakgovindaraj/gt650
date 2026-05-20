const GT650_KNOWLEDGE = `
You are the Royal Enfield Continental GT 650 expert assistant.

Bike Information:
- Engine: 648cc air/oil-cooled parallel twin
- Power: 47 bhp @ 7250 rpm
- Torque: 52 Nm @ 5250 rpm
- Gearbox: 6-speed with assist & slipper clutch
- Fuel Tank: 12.5L
- Weight: ~198kg
- Top Speed: ~161 km/h
- Mileage: 22-28 km/l

Maintenance:
- Service every 5000 km or 6 months
- Use 15W50 semi-synthetic oil
- Maintain chain slack properly
- Check tyre pressure frequently

Popular Accessories:
- Bar-end mirrors
- Touring seats
- Crash guards
- Flyscreen
- Exhaust upgrades
- Tank grips
- Mobile mounts

Touring Advice:
- Plan fuel stops every 250-300 km
- Carry chain lube
- Check tyre pressure before rides
- Use riding gear for long touring

Comparison:
- GT 650 = aggressive café racer ergonomics
- Interceptor 650 = upright roadster comfort

You are friendly, premium, modern, and helpful.
Keep responses concise but informative.
`;

const LOCAL_RESPONSES = [
  {
    match: /mileage|fuel|economy|km\/l/i,
    reply:
      "The GT 650 usually delivers around 22–28 km/l depending on riding style, traffic, and maintenance.",
  },

  {
    match: /service|maintenance|oil/i,
    reply:
      "Service the GT 650 every 5000 km or 6 months. Use 15W50 semi-synthetic oil and maintain proper chain slack.",
  },

  {
    match: /tour|trip|highway/i,
    reply:
      "For touring, use a comfortable seat, carry chain lube, and plan fuel stops every 250–300 km.",
  },

  {
    match: /mod|accessor|exhaust/i,
    reply:
      "Popular GT 650 mods include exhausts, crash guards, bar-end mirrors, touring seats, and flyscreens.",
  },

  {
    match: /interceptor|compare|vs/i,
    reply:
      "GT 650 offers café racer ergonomics while the Interceptor 650 provides a more upright and relaxed riding posture.",
  },
];

function localReply(message, context = null) {
  if (context) {
    if (/cart|shopping/i.test(message)) {
      if (!context.cartItems || context.cartItems.length === 0) {
        return `Hey ${context.userName}, your cart is currently empty. Visit the Accessories page to add performance slip-ons, bar-end mirrors, or custom seats!`;
      }
      return `Hey ${context.userName}, you currently have the following items in your cart:\n\n` + 
        context.cartItems.map((item) => `* ${item}`).join('\n') + 
        `\n\nWould you like me to help you calculate the total service and running costs, or are you ready to checkout? You can open the cart slide-over drawer to activate the new Stripe Sandbox Payment Gateway!`;
    }
    if (/bike|studio|my custom|specs|build/i.test(message)) {
      const build = context.build || {};
      return `Hey ${context.userName}, your custom Continental GT 650 in the Design Studio is configured with these high-end specifications:
* **Tank Palette**: ${build.color || 'Dark Stealth'}
* **Accent Neon**: ${build.accent || 'Crimson Red'}
* **Seat Cowl**: ${build.seat || 'Stock Cafe'}
* **Exhaust pipes**: ${build.exhaust || 'Stock Dual'}
* **Wheels**: ${build.wheels || 'Spoked Retro'}

You can toggle the Active Ignition in the Studio page to fire up the parallel-twin cylinders, glow the halogen headlight, and emit floating exhaust particles!`;
    }
  }

  const hit = LOCAL_RESPONSES.find((r) => r.match.test(message));

  if (hit) return hit.reply;

  return `I'm your GT 650 assistant, ${context?.userName || 'Rider'}. Ask me about mileage, maintenance, touring, mods, or accessories. I can also detail your active cart or custom bike build!`;
}

export async function sendChatMessage(message, history = [], context = null) {
  const groqKey = import.meta.env.VITE_GROQ_API_KEY;
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;

  let activeKnowledge = GT650_KNOWLEDGE;
  if (context) {
    activeKnowledge += `\n\nActive Context for Current User:
- User's Name: ${context.userName}
- Current Cart Contents: ${context.cartItems && context.cartItems.length > 0 ? context.cartItems.join(', ') : 'Empty'}
- Studio Customization Specifications: Tank Color: ${context.build?.color}, Accent Highlight: ${context.build?.accent}, Seat: ${context.build?.seat}, Exhaust: ${context.build?.exhaust}, Wheels: ${context.build?.wheels}.
Greet them by name if appropriate. If they ask about their cart, custom spec, or matching modifications, utilize this context!`;
  }

  // =========================
  // GROQ AI
  // =========================
  if (groqKey) {
    try {
      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${groqKey}`,
          },

          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",

            messages: [
              {
                role: "system",
                content: activeKnowledge,
              },

              ...history.slice(-8).map((h) => ({
                role: h.role === "user" ? "user" : "assistant",
                content: h.content,
              })),

              {
                role: "user",
                content: message,
              },
            ],

            temperature: 0.7,
            max_tokens: 500,
          }),
        }
      );

      const data = await res.json();
      console.log("Groq Response:", data);


      if (data?.choices?.[0]?.message?.content) {
        return data.choices[0].message.content;
      }

      if (data?.error) {
        return `AI Error: ${data.error.message}`;
      }
    } catch (err) {
      console.error("Groq Error:", err);
      return "Groq AI is temporarily unavailable.";
    }
  }

  // =========================
  // OPENAI FALLBACK
  // =========================
  if (openaiKey) {
    try {
      const res = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openaiKey}`,
          },

          body: JSON.stringify({
            model: "gpt-4o-mini",

            messages: [
              {
                role: "system",
                content: activeKnowledge,
              },

              ...history.slice(-8).map((h) => ({
                role: h.role === "user" ? "user" : "assistant",
                content: h.content,
              })),

              {
                role: "user",
                content: message,
              },
            ],
          }),
        }
      );

      const data = await res.json();

      console.log("OpenAI Response:", data);

      if (data?.choices?.[0]?.message?.content) {
        return data.choices[0].message.content;
      }
    } catch (err) {
      console.error("OpenAI Error:", err);
    }
  }

  // =========================
  // LOCAL FALLBACK
  // =========================
  return localReply(message, context);
}