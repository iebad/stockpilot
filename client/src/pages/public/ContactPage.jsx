
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
} from "lucide-react";
import ContactForm from "../../components/ContactForm";

const ContactPage = () => {

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-gray-800">

      {/* Hero */}
      <section className="bg-[#0D241D] px-6 py-20 text-center text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#75D6AA]">
            <MessageSquare size={28} />
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#75D6AA]">
            Contact Us
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">
            Let's Start a Conversation
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
            Have a question, suggestion, or need help with StockPilot?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="lg:col-span-2">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#145C48]">
              Get in Touch
            </p>

            <h2 className="text-3xl font-bold text-gray-900">
              We'd love to hear from you.
            </h2>

            <p className="mt-4 leading-7 text-gray-500">
              Whether you're experiencing an issue or simply want to share
              your feedback, send us a message using the contact form.
            </p>

            <div className="mt-10 space-y-7">

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#145C48]">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Contact email coming soon
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#145C48]">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Phone</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Phone support coming soon
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#145C48]">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Location</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Karachi, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#145C48]">
                  <Clock size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Availability</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Send us a message anytime
                  </p>
                </div>
              </div>

            </div>
          </div>

        <ContactForm />
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
