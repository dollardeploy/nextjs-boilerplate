"use client";

import { useState, type FormEvent } from "react";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "error"; message: string };

export function MailForm({ enabled }: { enabled: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending" });
    const res = await fetch("/api/mail", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), message: data.get("message") }),
    }).catch(() => null);
    if (res?.ok) {
      form.reset();
      setStatus({ kind: "sent" });
    } else {
      const body = (await res?.json().catch(() => null)) as { error?: string } | null;
      setStatus({ kind: "error", message: body?.error ?? "Could not send email" });
    }
  }

  const field =
    "w-full rounded-lg border border-border bg-background px-4 py-3 outline-none focus:border-muted disabled:opacity-50";

  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-3">
      <input
        name="email"
        type="email"
        required
        maxLength={254}
        placeholder="you@example.com"
        aria-label="Your email"
        disabled={!enabled}
        className={field}
      />
      <textarea
        name="message"
        required
        maxLength={5000}
        rows={4}
        placeholder="Your message"
        aria-label="Message"
        disabled={!enabled}
        className={field}
      />
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!enabled || status.kind === "sending"}
          className="rounded-full bg-foreground px-6 py-3 font-medium text-background transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status.kind === "sending" ? "Sending…" : "Send email"}
        </button>
        <output className="font-mono text-sm text-muted">
          {!enabled
            ? "set SMTP_HOST, SMTP_USER, SMTP_PASSWORD to enable"
            : status.kind === "sent"
              ? "sent"
              : status.kind === "error"
                ? status.message
                : ""}
        </output>
      </div>
    </form>
  );
}
