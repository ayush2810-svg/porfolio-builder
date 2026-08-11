import { useState } from "react";
import "../styles/AIChat.css";
import API from "../services/api";
import Chatbot from "../assets/image.png";

export default function AIChat({ data, onUpdate, context, }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState([
    {
      sender: "ai",
      text: "yo! iam ur guide, ask me anything regarding devfolio and ill help u find solution 😉",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessage((prev) => [...prev, userMessage]);
    setLoading(true);
    setInput("");

    try {
      console.log("AI DATA:", data);
      console.log("CURRENT SUMMARY:", data?.summary);
      const res = await API.post("/chats", { message: input, context, data, currentSummary: data.summary });
      const reply = res.data.reply;

      if(reply.action === "update_summary" && typeof onUpdate === "function"){
        onUpdate((prev)=>({
          ...prev,
          summary:reply.value,
        }));
      }
      if (reply.action === "add_skill") {
          onUpdate((prev) => ({
            ...prev,
            skills: [...prev.skills, reply.value],
          }));
        }

        if (reply.action === "remove_skill") {
          onUpdate((prev) => ({
            ...prev,
            skills: prev.skills.filter(
              (skill) => skill !== reply.value
            ),
          }));
        }

        setMessage((prev) => [
          ...prev,
          {
            sender: "ai",
            text: reply.value,
          },
        ]);
      } catch (error) {
        console.log(error);

        setMessage((prev) => [
          ...prev,
          {
            sender: "ai",
            text: `There's an error. Check your console.`,
          },
        ]);
    }
   finally {
      setLoading(false);
   }
}

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      <button
        className={`ai-chat-button ${open ? "is-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle AI Chat"
      >
        <span className="ai-chat-button-glow" />
        <span className="ai-chat-button-icon">{open ? ( "✕" ):(<img src={Chatbot} alt="AI" className="robot-icon" />)}</span>
      </button>

      {open && (
        <div className="ai-chat-window">
          <div className="ai-chat-blob ai-chat-blob-1" />
          <div className="ai-chat-blob ai-chat-blob-2" />

          <div className="ai-chat-header">
            <div className="ai-chat-header-left">
              <div className="ai-chat-avatar"><img src={Chatbot} alt="AI" className="robot-icon-avatar" /></div>
              <div>
                <div className="ai-chat-title">DevFolio AI</div>
                <div className="ai-chat-status">
                  <span className="ai-chat-status-dot" />
                  Online
                </div>
              </div>
            </div>
            <button
              className="ai-chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="ai-chat-body">
            {message.map((msg, index) => (
              <div
                key={index}
                className={`ai-chat-row ${
                  msg.sender === "user" ? "ai-chat-row-user" : "ai-chat-row-ai"
                }`}
              >
                {msg.sender === "ai" && (
                  <div className="ai-chat-bubble-avatar" ><img src={Chatbot} alt="AI" className="robot-icon-bubble-avatar" /></div>
                )}
                <div className="ai-chat-bubble">{msg.text}</div>
              </div>
            ))}

            {loading && (
              <div className="ai-chat-row ai-chat-row-ai">
                <div className="ai-chat-bubble-avatar"><img src={Chatbot} alt="AI" className="robot-icon-bubble-avatar" /></div>
                <div className="ai-chat-bubble ai-chat-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <div className="ai-chat-footer">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
            />
            <button onClick={sendMessage} disabled={!input.trim()}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}