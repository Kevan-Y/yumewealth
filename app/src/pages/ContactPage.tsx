import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

// TODO: Student Exercise — Style the Contact Page with Tailwind CSS
// Follow "Step 6" in app/EXERCISE.md. The JSX structure below is complete and
// unstyled — your job is to add className="..." Tailwind utilities to:
//   1. Center the page title and give it nice typography.
//   2. Style the blue "Get in Touch" info sidebar (rounded corners, padding,
//      spacing between the icon rows).
//   3. Style the form: rounded borders on inputs, spacing between fields,
//      a nice focus ring, and a styled submit button.
// Then also finish the behavior:
//   4. Manage state for modalOpen (boolean)
//   5. On form submit, set modalOpen(true)
//   6. Render a Radix UI Dialog popup modal confirming message submission.

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${name}! Your message has been received.`);
  };

  return (
    <div>
      {/* Page Title */}
      <div>
        <h1>Contact Us</h1>
        <p>
          Have questions or feedback about Yumewealth? Send us a message and our
          team will respond shortly.
        </p>
      </div>

      <div>
        {/* Contact Info Sidebar */}
        <div>
          <div>
            <h2>Get in Touch</h2>
            <p>
              We are here to help you learn React, React Router, and backend
              APIs.
            </p>

            <div>
              <div>
                <Mail />
                <span>support@yumewealth.com</span>
              </div>
              <div>
                <Phone />
                <span>+1 (800) 555-0199</span>
              </div>
              <div>
                <MapPin />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div>Student Learning Exercise — Yumewealth</div>
        </div>

        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="jane@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="contact-msg">Message</label>
              <textarea
                id="contact-msg"
                required
                rows={4}
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit">
              <Send />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
