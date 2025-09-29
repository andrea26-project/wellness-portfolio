import { useState } from "react";
const faqs = [
  { q: "What is somatic-informed coaching?", a: "A body-first approach using breath, interoception, and regulation tools to build safety and capacity." },
  { q: "Do you offer single sessions?", a: "Yes. Single sessions are available, though most clients benefit from a 4–8 week container." },
  { q: "Can we work online?", a: "Absolutely—Zoom sessions with async support between calls." },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl text-emerald-900 text-center">FAQ</h2>
        <div className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="border rounded-xl">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left px-5 py-4">
                <span className="font-medium text-emerald-900">{f.q}</span>
              </button>
              {open === i && <div className="px-5 pb-5 text-gray-700">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
