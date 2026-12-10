'use client';

import { useState, type FormEvent } from "react";
import { BUSINESS } from "@/lib/business";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email", string>>;

// Service values match the labels in app/api/contact/route.ts.
export const SERVICE_OPTIONS = [
  { value: "maintenance", label: "Weekly or bi-weekly maintenance" },
  { value: "repair", label: "Equipment repair" },
  { value: "renovation", label: "Renovation guidance" },
  { value: "other", label: "Something else" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validate(data: { name: string; email: string }): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Enter your name so we know who to ask for.";
  if (!EMAIL_RE.test(data.email.trim())) errors.email = "Enter an email like name@example.com.";
  return errors;
}

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form form-success" role="status">
        <h3>Request sent</h3>
        <p>Thanks. We&apos;ll be in touch to set up your free consultation. For anything urgent, call {BUSINESS.phone.display}.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title">
      <h3 id="form-title">Request a free quote</h3>
      <div className="row">
        <div className={`field${errors.name ? " invalid" : ""}`}>
          <label htmlFor="f-name">Name</label>
          <input id="f-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "f-name-err" : undefined} />
          {errors.name && <span className="err" id="f-name-err">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone <span className="opt">(optional)</span></label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
      </div>
      <div className={`field${errors.email ? " invalid" : ""}`}>
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "f-email-err" : undefined} />
        {errors.email && <span className="err" id="f-email-err">{errors.email}</span>}
      </div>
      <div className="field">
        <label htmlFor="f-service">What do you need?</label>
        <select id="f-service" name="service" defaultValue="">
          <option value="">Choose one</option>
          {SERVICE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-msg">About your pool <span className="opt">(optional)</span></label>
        <textarea id="f-msg" name="message" placeholder="Size, equipment, neighborhood, or what's going on" />
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          That didn&apos;t send. Please try again, or call <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>.
        </p>
      )}
      <div className="form-foot">
        <p>We only use your details to reply.</p>
        <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
      </div>
    </form>
  );
}
