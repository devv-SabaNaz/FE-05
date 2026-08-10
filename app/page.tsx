"use client";

import { useState } from "react";
import Modal from "./playground/Modal";
import Tabs from "./playground/Tabs";
import Disclosure from "./playground/Disclosure";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">
            FE-05
          </p>

          <h1 className="mt-3 text-4xl font-bold text-slate-900">
            Accessible Component Playground
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Three interactive components built from scratch with
            accessibility and keyboard interaction in mind.
          </p>
        </div>

        <section className="mt-10 rounded-2xl bg-white p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-slate-900">
            Modal Dialog
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Open the modal and test it using your keyboard.
          </p>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="mt-6 rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            Open Modal
          </button>
        </section>

        <Tabs />

        <Disclosure />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </main>
  );
}