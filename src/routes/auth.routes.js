import { Router } from "express";
import { URLSearchParams } from "node:url";

const router = Router();

router.get("/login", (req, res) => {
  const authUrl =
    "https://my-auth-48v9.onrender.com/oauth/authorize?" +
    new URLSearchParams({
      client_id: process.env.CLIENT_ID,
      redirect_uri: process.env.REDIRECT_URI,
      reponse_type: "code",
      scope: "openid profile email",
      state: "test123",
    });

  res.redirect(authUrl);
});

router.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Logout failed");
    }

    res.clearCookie("connect.sid", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.redirect("https://my-auth-48v9.onrender.com/oauth/logout");
  });
});

router.get("/callback", async (req, res) => {
  try {
    const tokenResponse = await fetch("https://my-auth-48v9.onrender.com/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: req.query.code,
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        redirect_uri: process.env.REDIRECT_URI,
      }),
    });

    const tokens = await tokenResponse.json();

    console.log("token", tokens);

    req.session.user = {
      accessToken: tokens.access_token,
    };

    return res.redirect("/");
  } catch (error) {
    console.log("Error:", error);
    res.status(500).send("Token exchange failed");
  }
});

router.get("/me", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ authenticated: false });
  }

  return res.status(200).json({ authenticated: true });
});

export default router;
