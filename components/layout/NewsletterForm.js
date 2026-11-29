"use client";

import { useRef, useState } from "react";
import { toast } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Newsletter signup — migrated 1:1 from the two `form[data-newsletter]`
 * blocks (site footer + collections ledger CTA), including the
 * localStorage persistence key and the toast message.
 */
export default function NewsletterForm({ variant = "footer" }) {
  const [value, setValue] = useState("");
  const [status, setStatus] = useState("");
  const inputRef = useRef(null);
  const isFooter = variant === "footer";

  const onSubmit = (e) => {
    e.preventDefault();
    const val = (value || "").trim();
    if (!EMAIL_RE.test(val)) {
      setStatus("Please enter a valid email address.");
      inputRef.current?.focus();
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem("loom_newsletter") || "[]");
      if (list.indexOf(val) === -1) list.push(val);
      localStorage.setItem("loom_newsletter", JSON.stringify(list));
    } catch {
      /* storage unavailable */
    }
    setValue("");
    setStatus("Thank you — you're on the ledger.");
    toast("Subscribed — welcome to the ledger");
  };

  if (isFooter) {
    return (
      <form
        className="flex flex-col sm:flex-row gap-4 border-t border-on-primary/10 pt-10 mt-4"
        noValidate
        onSubmit={onSubmit}
      >
        <div className="flex-1">
          <label
            className="block font-label-sm text-label-sm text-primary-fixed-dim/70 uppercase tracking-widest mb-3"
            htmlFor="nl-email"
          >
            Newsletter — archival release updates
          </label>
          <input
            id="nl-email"
            ref={inputRef}
            className="bg-transparent border-0 border-b border-on-primary/30 text-on-primary placeholder:text-on-primary/40 w-full font-body-md py-2 focus:ring-0 focus:border-on-primary transition-colors"
            placeholder="Email address"
            type="email"
            required
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <button className="btn btn--light self-end" type="submit">
          Join the Ledger
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <p
          className="form-note sm:self-end text-primary-fixed-dim/70"
          role="status"
          aria-live="polite"
        >
          {status}
        </p>
      </form>
    );
  }

  return (
    <form className="flex flex-col sm:flex-row gap-4" noValidate onSubmit={onSubmit}>
      <div className="flex-1">
        <label
          className="sr-only block mb-2"
          htmlFor="ledger-email"
          style={{ position: "absolute", left: -9999 }}
        >
          Email
        </label>
        <input
          id="ledger-email"
          ref={inputRef}
          className="bg-transparent border-0 border-b border-primary-fixed-dim/30 text-on-primary placeholder:text-primary-fixed-dim/50 focus:ring-0 focus:border-on-primary transition-all w-full px-0 py-3"
          placeholder="Your email for our ledger"
          type="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <button className="btn btn--light" type="submit">
        Join
      </button>
      <p
        className="form-note text-primary-fixed-dim/70"
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}
