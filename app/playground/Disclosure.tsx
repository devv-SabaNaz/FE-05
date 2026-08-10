"use client";

import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900">
        Disclosure
      </h2>

      <p className="mt-3 leading-7 text-slate-600">
        A collapsible section that can be opened and closed with the
        keyboard.
      </p>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="disclosure-panel"
        onClick={() => setIsOpen((current) => !current)}
        className="mt-6 flex w-full items-center justify-between rounded-lg bg-slate-100 px-5 py-4 text-left font-semibold text-slate-900 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500"
      >
        <span>What is accessibility?</span>

        <span aria-hidden="true">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        id="disclosure-panel"
        hidden={!isOpen}
        className="mt-3 rounded-lg bg-slate-50 p-5 leading-7 text-slate-600"
      >
        Accessibility means designing websites and applications so
        that people with different abilities can use and navigate
        them effectively.
      </div>
    </section>
  );
}