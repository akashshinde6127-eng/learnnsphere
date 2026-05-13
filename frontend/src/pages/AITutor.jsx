import { useState } from "react";

export default function AITutor() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askAI = () => {
    setAnswer("AI Tutor response placeholder for: " + question);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Tutor Chatbot</h1>
      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask anything..."
      />
      <button onClick={askAI}>Ask</button>
      <p>{answer}</p>
    </div>
  );
}