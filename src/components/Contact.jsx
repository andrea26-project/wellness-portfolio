import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, Clock, MapPin, ShieldCheck } from "lucide-react";

export default function Contact() {
  const email = "wellwithsienna@gmail.com";
  const whatsapp = "6281234567890";

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const f = e.currentTarget;

    // Honeypot (bots fill this hidden field)
    if (f.website.value) return;

    const name = f.name.value.trim();
    const from = f.email.value.trim();
    const topic = f.topic.value;
    const message = f.message.value.trim();

    // basic validation
    if (!name || !from || !message) return;
    if (!/^\S+@\S+\.\S+$/.test(from)) {
      alert("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    // Mailto
    const subject = encodeURIComponent(`[${topic}] Clarity Call Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${from}\nTopic: ${topic}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:${email}?subject=${subject}&body=${body}`;

    // WhatsApp (prefilled)
    const waText = encodeURIComponent(
      `Hi Sienna, I'm ${name}. Topic: ${topic}.\n\n${message}\n\n(My email: ${from})`
    );
    const waUrl = `https://wa.me/${whatsapp}?text=${waText}`;

    // Open email compose in a new tab/window
    window.location.href = mailtoUrl;

    // Light UX: mark as sent; keep WA CTA available
    setTimeout(() => {
      setSent(true);
      setSubmitting(false);
    }, 400);
  }

  return (
    <section id="contact" className="scroll-mt-24 py-28 bg-rose-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 md:p-12"
        >
          <div className="grid lg:grid-cols-2 gap-10">
            
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-emerald-900">Let’s talk</h2>
              <p className="mt-3 text-gray-700">
                Curious if we’re a fit? Send a note and I’ll reply within 1–2 days.
              </p>

              
              <div aria-live="polite">
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-xl bg-emerald-50 text-emerald-900 px-4 py-3 text-sm"
                  >
                    Thanks! Your email draft is open. If it didn’t appear, use the buttons on the right to message me.
                  </motion.div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                
                <input
                  type="text"
                  name="website"
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label htmlFor="name" className="block text-sm text-gray-600 mb-1">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full border rounded-xl px-3 py-3 focus:ring-2 focus:ring-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full border rounded-xl px-3 py-3 focus:ring-2 focus:ring-emerald-600 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="topic" className="block text-sm text-gray-600 mb-1">
                    Topic
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    className="w-full border rounded-xl px-3 py-3 bg-white focus:ring-2 focus:ring-emerald-600 outline-none"
                    defaultValue="Clarity Call"
                  >
                    <option>Clarity Call</option>
                    <option>1:1 Coaching</option>
                    <option>Nervous System Reset</option>
                    <option>Ritual Design</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-gray-600 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="How can I support you?"
                    className="w-full border rounded-xl px-3 py-3 focus:ring-2 focus:ring-emerald-600 outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    disabled={submitting}
                    className={`bg-emerald-700 text-white px-6 py-3 rounded-full hover:bg-emerald-800 transition ${
                      submitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                  >
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-3 rounded-full border hover:bg-gray-50"
                    aria-label="Open WhatsApp"
                  >
                    <MessageCircle className="h-5 w-5" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 px-5 py-3 rounded-full border hover:bg-gray-50"
                    aria-label="Send Email"
                  >
                    <Mail className="h-5 w-5" /> Email
                  </a>
                </div>

                <p className="text-xs text-gray-500 mt-2 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  No spam. Unsubscribe anytime.
                </p>
              </form>
            </div>

            {/* Right: Info card */}
            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border p-6 bg-rose-50/60"
            >
              <h3 className="text-lg font-semibold text-emerald-900">Prefer quick chat?</h3>
              <p className="text-sm text-gray-700 mt-1">
                Reach me on WhatsApp or email. I usually reply within a day.
              </p>

              <div className="mt-4 grid gap-3 text-sm">
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-3 hover:bg-gray-50"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-700" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-xl border bg-white px-4 py-3 hover:bg-gray-50"
                >
                  <Mail className="h-5 w-5 text-emerald-700" />
                  <span>{email}</span>
                </a>
              </div>

              <div className="mt-6 grid gap-3 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-700" />
                  <span>Response time: 24–48 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-700" />
                  <span>Bali, Indonesia (GMT+8)</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-6">
                Your message is private and confidential. By contacting me, you agree to be reached about coaching services.
              </p>
            </motion.aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
