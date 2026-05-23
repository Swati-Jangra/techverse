"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    setStatus("Sending...");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Unable to send your message.");
      return;
    }

    event.currentTarget.reset();
    setStatus("Message sent. The editorial inbox received your request.");
  }

  return (
    <form className="contact-form card" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          <span>Name</span>
          <input name="name" type="text" required placeholder="Your name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required placeholder="you@example.com" />
        </label>
      </div>
      <label>
        <span>Topic</span>
        <select name="topic" defaultValue="Story idea">
          <option>Story idea</option>
          <option>Product review request</option>
          <option>Partnership</option>
          <option>Advertising</option>
          <option>Community support</option>
        </select>
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell TechVerse what you need, what product or topic is involved, and any timeline."
        />
      </label>
      <button type="submit" className="button button-primary">
        Send Message
      </button>
      {status ? <p className="form-status">{status}</p> : null}
    </form>
  );
}
