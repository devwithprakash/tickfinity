import { redis } from "../redis-connection.js";
import { CHECKBOX_SIZE, CHECKBOX_STATE_KEY } from "../config/constants.js";

export async function getCheckboxes() {
  const existingState = await redis.get(CHECKBOX_STATE_KEY);

  if (!existingState) {
    return new Array(CHECKBOX_SIZE).fill(false);
  }

  return JSON.parse(existingState);
}

export async function updateCheckbox(index, checked) {
  const checkboxes = await getCheckboxes();

  checkboxes[index] = checked;
  await redis.set(CHECKBOX_STATE_KEY, JSON.stringify(checkboxes));

  return checkboxes;
}
