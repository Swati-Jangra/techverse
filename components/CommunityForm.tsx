"use client";

import { FormEvent, useState } from "react";

export function CommunityForm() {
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    setStatus("Posting...");

    const response = await fetch("/api/community", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      setStatus(data.error ?? "Could not publish the discussion.");
      return;
    }

    event.currentTarget.reset();
    setStatus(`Posted: ${data.post.title}`);
  }

  return (
    <form className="community-form card" onSubmit={handleSubmit}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">Start A Thread</p>
          <h2>Ask the community something useful</h2>
        </div>
      </div>
      <div className="field-grid">
        <label>
          <span>Name</span>
          <input name="author" type="text" required placeholder="Screen name" />
        </label>
        <label>
          <span>Category</span>
          <select name="category" defaultValue="Q&A">
            <option>Q&A</option>
            <option>Forums</option>
            <option>User Reviews</option>
            <option>Tech Discussions</option>
          </select>
        </label>
      </div>
      <label>
        <span>Title</span>
        <input name="title" type="text" required placeholder="What are you trying to decide or solve?" />
      </label>
      <label>
        <span>Short description</span>
        <textarea name="excerpt" rows={4} required placeholder="Share enough detail so others can give useful recommendations." />
      </label>
      <button type="submit" className="button button-primary">
        Publish Discussion
      </button>
      {status ? <p className="form-status">{status}</p> : null}
    </form>
  );
}
