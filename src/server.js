import http from "http";
import { Server } from "socket.io";
import "dotenv/config";

import app from "./app.js";

import { registerCheckboxSocket } from "./sockets/checkbox.socket.js";
import { subscribeCheckboxChanges } from "./services/pub-sub.service.js";

async function main() {
  const PORT = process.env.PORT || 8000;

  const server = http.createServer(app);

  const io = new Server(server);

  await subscribeCheckboxChanges((data) => {
    io.emit("server:checkbox:change", data);
  });

  registerCheckboxSocket(io);

  server.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
}

main();
