"use client";

import { useState } from "react";
import { Bot, Send, User } from "lucide-react";
import { Card } from "@/components/ui/card";

type Message = {
  role: "user" | "assistant";
  text: string;
};

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi, I am your demo AI Finance Assistant. Ask me about equity premium, risk aversion, rare disasters, CCAPM, or your simulation result.",
    },
  ]);

  function getAnswer(q: string) {
    const text = q.toLowerCase();

    if (text.includes("equity premium")) {
      return "The equity premium is the extra return investors expect from stocks compared to safer assets such as government bonds. The puzzle exists because historical stock returns are much higher than standard models predict.";
    }

    if (text.includes("risk aversion") || text.includes("risk")) {
      return "Higher risk aversion usually increases the simulated equity premium. But if risk aversion becomes too high, the model may become unrealistic.";
    }

    if (text.includes("disaster")) {
      return "Rare disaster theory explains the equity premium by assuming investors fear low-probability but severe economic crashes. Increasing disaster probability or disaster size can raise the model premium.";
    }

    if (text.includes("ccapm") || text.includes("capm")) {
      return "The Consumption CAPM connects asset returns to consumption risk. It often struggles to explain the large historical equity premium because consumption growth is usually too smooth.";
    }

    if (text.includes("below") || text.includes("6") || text.includes("historical")) {
      return "If your model is below the historical 6.2% premium, try increasing disaster probability, disaster size, or risk aversion. You can also explore habit formation and long-run risk models.";
    }

    if (text.includes("improve") || text.includes("better")) {
      return "To improve your result, test one change at a time: first increase risk aversion, then increase disaster probability, then compare the simulated premium against the historical benchmark.";
    }

    return "Good question. For this demo version, I can explain equity premium, CCAPM, risk aversion, rare disasters, and simulation results. Try asking: Why is my model below 6%?";
  }

  function askAI() {
    if (!question.trim()) return;

    const userMessage: Message = {
      role: "user",
      text: question,
    };

    const aiMessage: Message = {
      role: "assistant",
      text: getAnswer(question),
    };

    setMessages([...messages, userMessage, aiMessage]);
    setQuestion("");
  }

  return (
    <Card className="border-purple-500/20 bg-black/40">
      <div className="flex items-center gap-3">
        <Bot className="text-purple-400" />
        <h2 className="text-2xl font-bold">AI Finance Assistant</h2>
      </div>

      <div className="mt-5 max-h-80 space-y-4 overflow-y-auto rounded-2xl bg-white/5 p-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {msg.role === "assistant" && <Bot className="mt-1 h-5 w-5 text-purple-400" />}

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-900 text-slate-300"
              }`}
            >
              {msg.text}
            </div>

            {msg.role === "user" && <User className="mt-1 h-5 w-5 text-blue-400" />}
          </div>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") askAI();
          }}
          placeholder="Ask about your simulation..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-400"
        />

        <button
          type="button"
          onClick={askAI}
          className="rounded-xl bg-purple-600 px-5 py-3 font-bold hover:bg-purple-700"
        >
          <Send size={18} />
        </button>
      </div>
    </Card>
  );
}
