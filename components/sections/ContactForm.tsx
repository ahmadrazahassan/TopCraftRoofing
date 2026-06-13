"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const services = [
  "Roof repair",
  "Roof replacement",
  "Roof inspection",
  "Storm / hail damage",
  "Commercial roofing",
  "Emergency service",
  "Something else",
];

const fieldClasses =
  "w-full rounded-[10px] border border-border bg-white px-4 py-3 text-sm text-dark transition-colors placeholder:text-body/60 focus:border-yellow focus:outline-none";
const labelClasses = "mb-1.5 block text-sm font-medium text-dark";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const update =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend wired up — show an optimistic confirmation.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-[14px] border border-border bg-card p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow/15">
          <CheckCircle2 className="h-7 w-7 text-yellow" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-dark">
          Thanks, {form.name.split(" ")[0] || "there"}!
        </h3>
        <p className="mt-2 max-w-[360px] text-body">
          Your request is in. A member of the Top Craft team will reach out
          within one business hour — or call us now for anything urgent.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-semibold text-dark underline-offset-4 hover:text-yellow hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[14px] border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Jane Doe"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={update("phone")}
            placeholder="(469) 000-0000"
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="email" className={labelClasses}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={update("email")}
          placeholder="jane@example.com"
          className={fieldClasses}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="service" className={labelClasses}>
          What do you need?
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={update("service")}
          className={fieldClasses}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us a bit about your roof or the issue you're seeing…"
          className={`${fieldClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-transparent bg-yellow px-7 py-3.5 font-semibold text-dark transition-colors duration-200 hover:border-yellow hover:bg-dark hover:text-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
      >
        <Send
          className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
        Send message
      </button>
      <p className="mt-3 text-center text-xs text-body">
        We typically respond within one business hour during opening times.
      </p>
    </form>
  );
}
