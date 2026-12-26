import {
  CheckCircle2,
  ArrowRight,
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
    
       setTimeout(() => {
      setSubmitted(false);
    }, 5000)


    setContactName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <>
              {/* Contact Form */}
          <div className="rounded-3xl bg-white dark:bg-[#0f0f0f] p-7 shadow-sm md:p-10 lg:col-span-3">
            <h2 className="text-3xl font-semibold dark:text-[#f1f1f1] text-[#050505]">
              Send us a message
            </h2>

            <p className="mt-2 text-sm font-light text-gray-500">
              Fill out the form below and let us know how we can help
            </p>

            {submitted && (
              <div className="mt-6 flex items-center font-light gap-3 rounded-full dark:bg-green-950 bg-green-50 p-4 text-sm dark:text-green-200 text-green-800">
                <CheckCircle2 size={20} />
                Form submitted locally. Email delivery is not configured yet.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-light text-[#050505] dark:text-[#f1f1f1]">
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
                    className="w-full rounded-full bg-[#f1f1f1] dark:bg-[#050505] text-[#050505] dark:text-[#f1f1f1] font-light px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#145C48]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-light text-[#050505] dark:text-[#f1f1f1]">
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
                    className="w-full rounded-full bg-[#f1f1f1] dark:bg-[#050505] text-[#050505] dark:text-[#f1f1f1] font-light px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#145C48]/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-[#050505] dark:text-[#f1f1f1]">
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
                  className="w-full rounded-full bg-[#f1f1f1] dark:bg-[#050505] text-[#050505] dark:text-[#f1f1f1] font-light px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#145C48]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-light text-[#050505] dark:text-[#f1f1f1]">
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
                  className="w-full rounded-3xl bg-[#f1f1f1] dark:bg-[#050505] text-[#050505] dark:text-[#f1f1f1] font-light px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#145C48]/10"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
              >
                Send Message
                <ArrowRight size={19} className="group-hover:-rotate-45 transition-all duration-300"/>
              </button>

            </form>
          </div>
    </>
  )
}

export default ContactForm