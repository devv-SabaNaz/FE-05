"use client";

import { useRef, useState } from "react";

const tabs = [
  {
    id: "overview",
    label: "Overview",
    content:
      "This playground contains accessible React components built from scratch.",
  },
  {
    id: "keyboard",
    label: "Keyboard",
    content:
      "Use Tab, Shift + Tab, Enter, Space, Escape, and arrow keys to interact with the components.",
  },
  {
    id: "accessibility",
    label: "Accessibility",
    content:
      "The components use semantic roles, labels, focus management, and keyboard interaction patterns.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = (index: number) => {
    setActiveTab(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextIndex = (index + 1) % tabs.length;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    }

    if (event.key === "Home") {
      event.preventDefault();
      nextIndex = 0;
    }

    if (event.key === "End") {
      event.preventDefault();
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== index) {
      selectTab(nextIndex);
    }
  };

  return (
    <section className="mt-8 rounded-2xl bg-white p-8 shadow-lg">
      <h2 className="text-2xl font-bold text-slate-900">
        Tabs
      </h2>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Accessible information tabs"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === index}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => selectTab(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`rounded-lg px-4 py-2 font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
              activeTab === index
                ? "bg-cyan-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`panel-${tabs[activeTab].id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tabs[activeTab].id}`}
        tabIndex={0}
        className="mt-5 rounded-xl bg-slate-50 p-5 leading-7 text-slate-600"
      >
        {tabs[activeTab].content}
      </div>
    </section>
  );
}