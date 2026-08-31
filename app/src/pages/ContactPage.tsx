import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // TODO: Student Exercise — Implement Contact Page & Radix UI Confirmation Modal
  // 1. Manage state for modalOpen (boolean)
  // 2. On form submit, set modalOpen(true)
  // 3. Render a Radix UI Dialog popup modal confirming message submission. See app/EXERCISE.md.

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message has been received.`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Page Title */}
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Contact Us
        </h1>
        <p className="text-sm text-gray-500">
          Have questions or feedback about Yumewealth? Send us a message and our
          team will respond shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {/* Contact Info Sidebar */}
        <div className="flex flex-col justify-between space-y-6 rounded-2xl bg-blue-600 p-6 text-white shadow-md">
          <div>
            <h2 className="mb-2 text-xl font-bold">Get in Touch</h2>
            <p className="text-xs text-blue-100">
              We are here to help you learn React, React Router, and backend
              APIs.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 text-blue-200" />
                <span>support@yumewealth.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 text-blue-200" />
                <span>+1 (800) 555-0199</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-5 w-5 text-blue-200" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className="border-t border-blue-500/50 pt-6 text-xs text-blue-200">
            Student Learning Exercise — Yumewealth
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs sm:p-8 md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label
                htmlFor="contact-msg"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="contact-msg"
                required
                rows={4}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-xs transition-all hover:bg-blue-700 hover:shadow-md sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
