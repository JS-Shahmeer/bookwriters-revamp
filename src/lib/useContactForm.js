"use client";
import { useState } from "react";
import Swal from "sweetalert2";
import { matchServiceOption } from "./navigation";

// Served by public/api/contact.php (Hostinger SMTP). PHP does not run under `next dev`.
const CONTACT_ENDPOINT = "/api/contact.php";

const EMPTY_FORM = { name: "", email: "", phone: "", service: "", message: "" };

const SANITIZERS = {
  name: (value) => value.replace(/[^A-Za-z\s]/g, ""),
  phone: (value) => value.replace(/\D/g, "").slice(0, 15),
};

export function validateContact(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your full name.";
  else if (!/^[A-Za-z\s]+$/.test(form.name)) errors.name = "Only letters allowed.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Invalid email format.";
  if (!form.service) errors.service = "Please select a service.";
  if (form.phone && !/^[0-9]{7,15}$/.test(form.phone)) {
    errors.phone = "Phone must be 7–15 digits.";
  }
  return errors;
}

const brandColor = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export default function useContactForm({ defaults = {}, onSuccess } = {}) {
  // Preselect the page's service in the dropdown when it matches one of the options.
  const initial = { ...EMPTY_FORM, ...defaults, service: matchServiceOption(defaults.service) };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const setField = (field, value) => {
    const sanitize = SANITIZERS[field];
    setForm((prev) => ({ ...prev, [field]: sanitize ? sanitize(value) : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateContact(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      setForm(initial);
      onSuccess?.();
      Swal.fire({
        title: "Success!",
        text: "Your message has been sent successfully. We'll get back to you soon!",
        icon: "success",
        confirmButtonColor: brandColor("--color-sage"),
        color: brandColor("--color-navy"),
      });
    } catch (error) {
      console.error("Contact form submission failed:", error);
      Swal.fire({
        title: "Something went wrong",
        text: "We couldn't send your message. Please try again or call us directly.",
        icon: "error",
        confirmButtonColor: brandColor("--color-sage"),
        color: brandColor("--color-navy"),
      });
    } finally {
      setLoading(false);
    }
  };

  return { form, setField, errors, loading, handleSubmit };
}
