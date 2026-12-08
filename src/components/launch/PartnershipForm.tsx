"use client";

import { useState } from "react";
import "./partnership-form.css";

const orgTypes = [
  "Academy / Club player care",
  "Post-release programme / Trust",
  "University / Education provider",
  "Semi-pro or grassroots club",
  "League / Football association",
] as const;

export function PartnershipForm() {
  const [organisationType, setOrganisationType] = useState<string>(orgTypes[0]);
  const [whoYouSupport, setWhoYouSupport] = useState("");
  const [collaboration, setCollaboration] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/partnerships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organisationType, whoYouSupport, collaboration, email }),
      });
      const data = (await response.json()) as { ok?: boolean; reference?: string; error?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Please check your details and try again.");
        return;
      }
      setReference(data.reference ?? "PLY-PARTNER");
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage("Connection interrupted — please try sending again.");
    }
  }

  if (status === "done") {
    return (
      <div className="partner-form-done" role="status" aria-live="polite">
        <span className="partner-form-tag">✓ PARTNERSHIP BRIEF RECEIVED · {reference}</span>
        <h3>We’ve logged your partnership note.</h3>
        <p>
          <strong>{organisationType}</strong> supporting <strong>{whoYouSupport}</strong>. Our partnerships team reviews cohort and club enquiries directly{email ? ` and will reply to ${email}` : ""}.
        </p>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            setStatus("idle");
            setWhoYouSupport("");
            setCollaboration("");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="partner-form" onSubmit={onSubmit}>
      <div className="partner-form-row">
        <label htmlFor="partner-org-type">01 / Organisation type</label>
        <select
          id="partner-org-type"
          value={organisationType}
          onChange={event => setOrganisationType(event.target.value)}
        >
          {orgTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="partner-form-split">
        <div className="partner-form-row">
          <label htmlFor="partner-who">02 / Who you support</label>
          <input
            id="partner-who"
            type="text"
            required
            placeholder="e.g. Released U18 scholars in Greater Manchester"
            value={whoYouSupport}
            onChange={event => setWhoYouSupport(event.target.value)}
          />
        </div>
        <div className="partner-form-row">
          <label htmlFor="partner-email">Contact email</label>
          <input
            id="partner-email"
            type="email"
            required
            placeholder="you@organisation.org"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div className="partner-form-row">
        <label htmlFor="partner-how">03 / How you’d like to work together</label>
        <textarea
          id="partner-how"
          rows={3}
          required
          placeholder="e.g. Onboarding a cohort of 24 players, running showcase trials or co-funding travel milestones"
          value={collaboration}
          onChange={event => setCollaboration(event.target.value)}
        />
      </div>

      {status === "error" && (
        <p className="partner-form-error" role="alert">
          {message}
        </p>
      )}

      <div className="partner-form-actions">
        <button type="submit" className="button hot" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending partnership note…" : "Send partnership brief"}
        </button>
      </div>
    </form>
  );
}
