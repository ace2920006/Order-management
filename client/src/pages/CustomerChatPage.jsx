import { useState } from "react";
import { api } from "../services/api";

export default function CustomerChatPage() {
  const [message, setMessage] = useState("SKU RICE25 QTY 2 CUSTOMER Rahul");
  const [log, setLog] = useState([]);

  async function send() {
    try {
      const response = await api.processWhatsappOrder(message);
      setLog((prev) => [...prev, { who: "user", text: message }, { who: "bot", text: response.reply }]);
    } catch (err) {
      setLog((prev) => [...prev, { who: "bot", text: err.message }]);
    }
  }

  return (
    <div className="page">
      <h2>Customer Assistant Chat</h2>
      <div className="chat glass">
        {log.map((item, idx) => (
          <div key={idx} className={`bubble ${item.who}`}>{item.text}</div>
        ))}
      </div>
      <div className="row">
        <input className="input" value={message} onChange={(e) => setMessage(e.target.value)} />
        <button onClick={send}>Send</button>
      </div>
    </div>
  );
}
