// src/pages/AuthCallback.js
import { useEffect } from "react";
import axios from "axios";

export default function AuthCallback() {
  useEffect(() => {
    // get ?code= from GitHub redirect
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (code) {
      // send code to your .NET backend
      axios.post("/api/Users/LoginWithGithub", { code })
        .then(res => {
          localStorage.setItem("token", res.data.token); // save JWT
          window.location.href = "/"; // redirect to homepage
        })
        .catch(err => console.error(err));
    }
  }, []);

  return <p>Logging you in...</p>;
}
