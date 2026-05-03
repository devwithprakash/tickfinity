import { publisher, subscriber } from "../redis-connection.js";
import { CHECKBOX_CHANNEL } from "../config/constants.js";

export async function publishCheckboxChange(data) {
  await publisher.publish(CHECKBOX_CHANNEL, JSON.stringify(data));
}

export async function subscribeCheckboxChanges(callback) {
  await subscriber.subscribe(CHECKBOX_CHANNEL);

  subscriber.on("message", (channel, message) => {
    if (channel === CHECKBOX_CHANNEL) {
      callback(JSON.parse(message));
    }
  });
}
