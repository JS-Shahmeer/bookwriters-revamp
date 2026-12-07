"use client";
import React from "react";
import { Mail, PencilLine, Phone, User } from "lucide-react";
import { SERVICE_GROUPS } from "@/lib/navigation";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", wide: true, icon: User },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", icon: Mail },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", inputMode: "numeric", icon: Phone },
];

/**
 * The shared lead-form field set, in one order everywhere:
 * full name (full row), email + phone (half rows), service dropdown, message.
 * Place it inside a two-column grid (`sm:grid-cols-2`); each form passes its own
 * `classes` so the fields match that page's styling.
 *
 * classes: { control, select?, textarea?, error?, caption?, icon? }
 * captions: render a visible caption above each control instead of relying on placeholders.
 * icons: show a small icon inside each text control.
 */
export default function LeadFields({
  form,
  setField,
  errors,
  classes,
  captions = false,
  icons = false,
  messageLabel = "Message",
  messagePlaceholder = "Tell us about your book",
  rows = 4,
}) {
  const {
    control,
    select = control,
    textarea = control,
    error = "mt-1 block text-sm text-red-600",
    caption = "",
    icon = "pointer-events-none absolute right-3 top-3.5 h-5 w-5 text-black/40",
  } = classes;

  const wrap = (key, label, child, wide = true, Icon = null) => {
    const content = (
      <>
        {captions && <span className={caption}>{label}</span>}
        <span className="relative block">
          {child}
          {icons && Icon && <Icon aria-hidden="true" className={icon} />}
        </span>
        {errors[key] && <span className={error}>{errors[key]}</span>}
      </>
    );
    const span = wide ? "sm:col-span-2" : "";
    return captions ? (
      <label key={key} className={`block ${span}`}>
        {content}
      </label>
    ) : (
      <div key={key} className={span}>
        {content}
      </div>
    );
  };

  return (
    <>
      {FIELDS.map(({ name, label, wide = false, icon: Icon, ...input }) =>
        wrap(
          name,
          label,
          <input
            {...input}
            name={name}
            placeholder={captions ? undefined : label}
            aria-label={captions ? undefined : label}
            aria-invalid={Boolean(errors[name])}
            value={form[name]}
            onChange={(event) => setField(name, event.target.value)}
            className={`${control} ${icons ? "pr-10" : ""}`}
          />,
          wide,
          Icon,
        ),
      )}

      {wrap(
        "service",
        "Service",
        <select
          name="service"
          required
          aria-label={captions ? undefined : "Select a service"}
          aria-invalid={Boolean(errors.service)}
          value={form.service}
          onChange={(event) => setField("service", event.target.value)}
          className={`cursor-pointer ${select}`}
        >
          <option value="" disabled>
            Select a Service
          </option>
          {SERVICE_GROUPS.map((group) => (
            <optgroup key={group.title} label={group.title}>
              {group.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </optgroup>
          ))}
        </select>,
      )}

      {wrap(
        "message",
        messageLabel,
        <textarea
          name="message"
          rows={rows}
          placeholder={messagePlaceholder}
          aria-label={captions ? undefined : messageLabel}
          value={form.message}
          onChange={(event) => setField("message", event.target.value)}
          className={`resize-none ${textarea} ${icons ? "pr-10" : ""}`}
        />,
        true,
        PencilLine,
      )}
    </>
  );
}
