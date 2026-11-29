"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice, inquiryTypeFromParam } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-()]{6,19}$/;

/* Validation rules — migrated 1:1 from inquiry.html's `rules` object. */
const RULES = {
  name: (v) => v.trim().length >= 2,
  email: (v) => EMAIL_RE.test(v.trim()),
  phone: (v) => v.trim() === "" || PHONE_RE.test(v.trim()),
  message: (v) => v.trim().length >= 10,
};

const TYPE_CHIPS = [
  { value: "Collection", label: "Collection" },
  { value: "Bespoke Commission", label: "Bespoke" },
  { value: "Trade / Interior Designer", label: "Trade" },
  { value: "Portfolio Request", label: "Portfolio" },
];

/**
 * Inquiry form — migrated 1:1 from inquiry.html's initPage: product
 * prefill (`?product=`), type chips (`?type=`), blur/input/submit
 * validation states, localStorage persistence, success/error alerts and
 * the portfolio-CTA listener (`loom:inquiry-type` event).
 */
export default function InquiryForm({ products, categories }) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });
  // field → { touched, cls: "" | "is-valid" | "is-invalid" }
  const [meta, setMeta] = useState({});
  const [type, setType] = useState("Collection");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const formRef = useRef(null);
  const msgRef = useRef(null);
  const successRef = useRef(null);
  const preselectRef = useRef("");
  const didInit = useRef(false);

  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const previewProduct = values.product ? byId[values.product] : null;

  /* ---------- initial prefill from the URL (post-hydration, as the
       original ran initPage after DOM ready) ---------------------- */
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;

    const sp = new URLSearchParams(window.location.search);
    const preselect = sp.get("product") || "";
    if (preselect && byId[preselect]) {
      preselectRef.current = preselect;
      setValues((v) => ({ ...v, product: preselect }));
    }
    const pretype = inquiryTypeFromParam(sp.get("type"));
    if (pretype) setType(pretype);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- portfolio CTA deep-link (see PortfolioCta) ---------- */
  useEffect(() => {
    const onType = (e) => {
      setType(e.detail);
      msgRef.current?.focus();
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("loom:inquiry-type", onType);
    return () => window.removeEventListener("loom:inquiry-type", onType);
  }, []);

  /* ---------- scroll the success alert into view once visible -------- */
  useEffect(() => {
    if (success) successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [success]);

  /* ---------- validation (same class rules as the original) ---------- */
  const validateField = (name, value, live) => {
    const prev = meta[name] || { touched: false, cls: "" };
    const ok = RULES[name] ? RULES[name](value) : true;
    let cls = prev.cls;
    if (!live || value.trim() !== "" || prev.touched) {
      cls = !ok ? "is-invalid" : value.trim() !== "" ? "is-valid" : "";
    }
    setMeta((m) => ({ ...m, [name]: { touched: true, cls } }));
    return ok;
  };

  const onBlur = (name) => () => validateField(name, values[name], true);

  const onInput = (name) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [name]: val }));
    // only re-validate a field that is currently showing an error
    if (meta[name]?.cls === "is-invalid") validateField(name, val, true);
  };

  /* ---------- submit ---------- */
  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const fields = ["name", "email", "phone", "message"];
    const invalid = fields.filter((n) => !validateField(n, values[n], false));

    if (invalid.length) {
      setError(
        "Please correct the highlighted field" +
          (invalid.length > 1 ? "s" : "") +
          " before sending your inquiry.",
      );
      const firstWrap = formRef.current?.querySelector(
        `[data-field="${invalid[0]}"]`,
      );
      const firstInput = firstWrap?.querySelector("input, textarea");
      firstInput?.focus();
      firstInput?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const payload = {
      type,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      product: values.product,
      message: values.message.trim(),
      at: new Date().toISOString(),
    };
    try {
      const log = JSON.parse(localStorage.getItem("loom_inquiries") || "[]");
      log.push(payload);
      localStorage.setItem("loom_inquiries", JSON.stringify(log));
    } catch {
      /* storage unavailable */
    }

    setSuccess(
      "Thank you, " +
        payload.name +
        ". Your " +
        payload.type.toLowerCase() +
        " inquiry has been received — a curator will reply to " +
        payload.email +
        " within two working days.",
    );

    // form.reset() + field classes + chips, restoring the preselected piece
    setValues({
      name: "",
      email: "",
      phone: "",
      product: preselectRef.current,
      message: "",
    });
    setMeta({});
    setType("Collection");
  };

  const fieldCls = (name) => {
    const cls = meta[name]?.cls;
    return cls ? `field ${cls}` : "field";
  };

  return (
    <div className="lg:col-span-7" data-reveal>
      <form
        id="inquiry-form"
        ref={formRef}
        className="bg-surface-container-low p-7 md:p-12 border border-outline-variant/30"
        noValidate
        onSubmit={onSubmit}
      >
        <div className="flex items-baseline justify-between mb-10">
          <h2 className="display-sm">Send an Inquiry</h2>
          <span className="count-note" id="form-step">
            All fields marked * required
          </span>
        </div>

        {/* alerts */}
        <div
          className={"form-alert error mb-8" + (error ? " is-visible" : "")}
          id="alert-error"
          role="alert"
        >
          {error}
        </div>
        <div
          className={"form-alert success mb-8" + (success ? " is-visible" : "")}
          id="alert-success"
          role="status"
          ref={successRef}
        >
          {success}
        </div>

        {/* selected product preview (hidden unless prefilled) */}
        {previewProduct ? (
          <div
            className="flex items-center gap-5 mb-10 pb-10 border-b border-outline-variant/30"
            id="product-preview"
          >
            <Image
              id="preview-img"
              src={previewProduct.image}
              alt={previewProduct.name}
              width={512}
              height={512}
              className="w-20 h-24 object-cover"
            />
            <div>
              <span className="kicker block mb-1">Inquiring about</span>
              <p className="display-sm" id="preview-name">
                {previewProduct.name}
              </p>
              <p className="form-note" id="preview-price">
                From {formatPrice(previewProduct.price)} ·{" "}
                {catById[previewProduct.category]?.name ?? previewProduct.category}
              </p>
            </div>
            <Link
              href={`/product/${previewProduct.id}`}
              className="link-sweep ml-auto"
              id="preview-change"
            >
              View piece
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 mb-10">
          <div className={fieldCls("name")} data-field="name">
            <label htmlFor="f-name">Full Name *</label>
            <input
              id="f-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
              value={values.name}
              onChange={onInput("name")}
              onBlur={onBlur("name")}
            />
            <span className="field-error" data-error>
              {" "}
              Please tell us your name (at least 2 characters).
            </span>
          </div>
          <div className={fieldCls("email")} data-field="email">
            <label htmlFor="f-email">Email *</label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={values.email}
              onChange={onInput("email")}
              onBlur={onBlur("email")}
            />
            <span className="field-error" data-error>
              {" "}
              Please enter a valid email address.
            </span>
          </div>
          <div className={fieldCls("phone")} data-field="phone">
            <label htmlFor="f-phone">Phone (optional)</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              value={values.phone}
              onChange={onInput("phone")}
              onBlur={onBlur("phone")}
            />
            <span className="field-error" data-error>
              {" "}
              Please enter a valid phone number.
            </span>
          </div>
          <div className="field" data-field="product">
            <label htmlFor="f-product">Piece of Interest</label>
            <select
              id="f-product"
              name="product"
              value={values.product}
              onChange={(e) =>
                setValues((v) => ({ ...v, product: e.target.value }))
              }
            >
              <option value="">General inquiry</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — From {formatPrice(p.price)}
                </option>
              ))}
            </select>
            <span className="field-error" data-error />
          </div>
        </div>

        <div className="mb-10">
          <span className="kicker block mb-4">Inquiry Type</span>
          <div
            className="flex flex-wrap gap-3"
            id="type-chips"
            role="group"
            aria-label="Inquiry type"
          >
            {TYPE_CHIPS.map((c) => (
              <button
                key={c.value}
                type="button"
                className={"chip" + (type === c.value ? " is-active" : "")}
                data-type={c.value}
                aria-pressed={type === c.value}
                onClick={() => setType(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className={fieldCls("message") + " mb-10"} data-field="message">
          <label htmlFor="f-message">Your Message *</label>
          <textarea
            id="f-message"
            name="message"
            rows={5}
            ref={msgRef}
            placeholder="Dimensions, room, timeline — anything that helps us help you."
            required
            value={values.message}
            onChange={onInput("message")}
            onBlur={onBlur("message")}
          />
          <span className="field-error" data-error>
            {" "}
            Please write at least 10 characters so we can help properly.
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <button type="submit" className="btn btn--solid group">
            Send Inquiry
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <p className="form-note">
            We reply within two working days. Your details stay private.
          </p>
        </div>
      </form>
    </div>
  );
}
