import { WebSocketServer, WebSocket } from "ws";

const PORT = 3001;

interface Client extends WebSocket {
  id: string;
}

// Lista de mensagens armazenadas
const messages: string[] = [];

const wss = new WebSocketServer({ port: PORT });

wss.on("connection", (ws: Client) => {
  ws.id = Date.now().toString(); // id simples para cada cliente
  console.log(`Cliente conectado: ${ws.id}`);

  // Envia para o cliente todas as mensagens anteriores
  messages.forEach((msg) => ws.send(msg));

  // Quando o cliente envia uma mensagem
  ws.on("message", (message: string | Buffer) => {
    const msg = message.toString();
    console.log(`Mensagem recebida: ${msg}`);

    // Armazena a mensagem
    messages.push(msg);

    // Envia para todos os clientes conectados (broadcast)
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });

  ws.on("close", () => {
    console.log(`Cliente desconectado: ${ws.id}`);
  });
});

console.log(`Servidor WebSocket rodando na porta ${PORT}`);
