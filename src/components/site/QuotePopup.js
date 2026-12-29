"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import useContactForm from "@/lib/useContactForm";
import LeadFields from "./LeadFields";
import { DISCOUNT_LABEL } from "./siteContent";
import PopupBook from "../../../public/ebookwriting-page-assets/section-three/right-book.png";

const AUTO_OPEN_DELAY_MS = 4000;
const SEEN_KEY = "inkspire-quote-popup-seen";

const QuotePopupContext = createContext(() => {});

export const useQuotePopup = () => useContext(QuotePopupContext);

export function QuotePopupProvider({ children, autoOpen = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!autoOpen || sessionStorage.getItem(SEEN_KEY)) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setIsOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => clearTimeout(timer);
  }, [autoOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && close();
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <QuotePopupContext.Provider value={open}>
      {children}
      <QuotePopup isOpen={isOpen} onClose={close} />
    </QuotePopupContext.Provider>
  );
}

const POPUP_FIELDS = {
  control:
    "w-full rounded-[10px] border border-gray-300 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-navy invalid:text-black/45",
  error: "mt-1 block text-xs text-red-500",
};

function QuotePopup({ isOpen, onClose }) {
  const { form, setField, errors, loading, handleSubmit } = useContactForm({
        onSuccess: onClose,
  });

  return (
    <div
      inert={!isOpen}
      onClick={onClose}
      className={`fixed inset-0 z-[10000] flex items-end justify-center bg-black/70 px-4 pb-6 transition-opacity duration-500 sm:items-center sm:pb-0 ${
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-popup-title"
        onClick={(event) => event.stopPropagation()}
        className={`relative flex max-h-[calc(100dvh-3rem)] w-full max-w-[700px] overflow-y-auto overflow-x-hidden rounded-[15px] bg-white shadow-2xl transition-all duration-700 ease-out ${
          isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
      >
        <span className="absolute -left-12 top-6 z-10 w-44 -rotate-45 bg-navy py-1.5 text-center text-sm text-white poppins-bold">
          {DISCOUNT_LABEL}
        </span>

        <div className="hidden w-[38%] items-center justify-center bg-cream p-6 md:flex">
          <Image src={PopupBook} alt="" className="w-full animate-float" />
        </div>

        <div className="flex-1 p-[30px] pt-16 md:pt-[30px]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 cursor-pointer text-navy transition-transform duration-300 hover:rotate-90"
          >
            <X className="h-5 w-5" />
          </button>

          <h5 id="quote-popup-title" className="text-xl text-navy md:text-2xl">
            Wait! Looking For <br />
            <span className="text-3xl text-sage md:text-4xl">Exclusive Discount?</span>
          </h5>
          <p className="mt-2 text-sm text-navy poppins-bold">
            Get your book written, edited and published!
          </p>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2" noValidate>
            <LeadFields
              form={form}
              setField={setField}
              errors={errors}
              classes={POPUP_FIELDS}
              rows={3}
            />
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer rounded-[10px] bg-sage py-3 text-white transition hover:bg-navy disabled:opacity-60 poppins-medium sm:col-span-2"
            >
              {loading ? "Sending..." : "Submit Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
