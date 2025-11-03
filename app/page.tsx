"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<string[]>([]);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [input, setInput] = useState("");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3001");

    socket.onopen = () => {
      console.log("Conectado ao servidor WebSocket");
    };

    socket.onmessage = (event) => {
      setMessages((prev) => [...prev, event.data]);
    };

    socket.onclose = () => {
      console.log("Conexão WebSocket fechada");
    };

    socket.onerror = (err) => {
      console.error("Erro no WebSocket:", err);
    };

    setWs(socket);

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = () => {
    if (ws && ws.readyState === WebSocket.OPEN && input.trim() !== "") {
      ws.send(input);
      setInput("");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Chat em tempo real</h1>

      <div style={{ marginBottom: 10 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Digite sua mensagem"
          style={{ width: "300px", padding: "5px" }}
        />
        <button onClick={sendMessage} style={{ marginLeft: 5 }}>
          Enviar
        </button>
      </div>

      <div>
        <h2>Mensagens:</h2>
        <ul>
          {messages.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
