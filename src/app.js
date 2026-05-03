import express from "express";
import path from "path";

import checkboxRoutes from "./routes/checkbox.routes.js";
import authRoutes from "./routes/auth.routes.js";
import session from "express-session";

const app = express();

app.use(express.static(path.resolve("./public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 86400000,
    },
  }),
);

app.get("/health", (req, res) => res.json({ healthy: true }));

app.use("/checkboxes", checkboxRoutes);
app.use("/auth", authRoutes);

export default app;
