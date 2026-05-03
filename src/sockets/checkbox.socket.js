import {
  canPerformAction,
  updateRateLimit,
} from "../services/rate-limit.service.js";

import { updateCheckbox } from "../services/checkbox.service.js";

import { publishCheckboxChange } from "../services/pub-sub.service.js";

export function registerCheckboxSocket(io) {
  io.on("connection", (socket) => {
    console.log("Socket connected", socket.id);

    socket.on("client:checkbox:change", async (data) => {
      const allowed = await canPerformAction(socket.id);

      if (!allowed) {
        socket.emit("server:error", {
          error: "Please wait",
        });
        return;
      }

      await updateRateLimit(socket.id);

      await updateCheckbox(data.index, data.checked);

      await publishCheckboxChange(data);
    });
  });
}
