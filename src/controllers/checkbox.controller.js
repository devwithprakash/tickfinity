import { getCheckboxes } from "../services/checkbox.service.js";

export async function getAllCheckboxes(req, res) {
  if (!req.session.user) {
   
    return res.status(401).json({
      redirect: "/auth/login",
    });
  }

  const checkboxes = await getCheckboxes();

  return res.json({ checkboxes });
}
