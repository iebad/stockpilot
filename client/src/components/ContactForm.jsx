import {
  Send,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import api from "../services/api";

const ContactForm = () => {


  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitted, setSubmitted] = useState(false);


  const handleSubmit =  async (e) => {
    e.preventDefault();
try {
  
  const result = await api.post("/api/contact", {
        contactName : contactName,
        email : email,
        subject : subject,
        message : message
  });
} catch (error) {
  console.error(error.message);
}
    
    console.log("Contact form data:");

    setSubmitted(true);
    setContactName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <>
              {/* Contact Form */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-10 lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-900">
              Send us a message
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below and let us know how we can help.
            </p>

            {submitted && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                <CheckCircle2 size={20} />
                Form submitted locally. Email delivery is not configured yet.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    value={contactName}
                    onChange={(e) => {
                      setContactName(e.target.value)
                    }
                    }
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                    }}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value)
                  }}
                  placeholder="What is this about?"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                  }}
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#145C48] px-6 py-3.5 font-semibold text-white transition hover:bg-[#104936] sm:w-auto"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>
    </>
  )
}

export default ContactForm