import { useState } from "react";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    // 1. Add user message to UI
    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input; // save before clearing
    setInput("");

    // 2. Call backend API
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentInput }),
      });

      const data = await res.json();

      // 3. Add Gemini's reply to UI
      const botMessage = { role: "bot", text: data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Error: could not reach server" },
      ]);
    }
  };

  return (
    <div className="p-4">
      {/* Chat history */}
      <div className="h-96 overflow-y-auto border rounded p-2 mb-2">
        {messages.map((msg, i) => (
          <p key={i} className={msg.role === "user" ? "text-blue-600" : "text-green-600"}>
            <b>{msg.role}:</b> {msg.text}
          </p>
        ))}
      </div>

      {/* Input + Send */}
      <div className="flex">
        <input
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="ml-2 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
