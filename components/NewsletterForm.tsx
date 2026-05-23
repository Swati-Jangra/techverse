"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Submitting...");

    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    const payload = await response.json();

    if (!response.ok) {
      setStatus(payload.error ?? "Something went wrong.");
      return;
    }

    setStatus(`Subscribed. ${payload.total} readers are now on the briefing list.`);
    setEmail("");
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email for the daily tech briefing"
      />
      <button type="submit" className="button button-primary">
        Join Newsletter
      </button>
      {status ? <p className="form-status">{status}</p> : null}
    </form>
  );
}
