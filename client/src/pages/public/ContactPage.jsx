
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
    <div className="min-h-screen bg-[#f1f1f1] dark:bg-[#050505]">

      {/* Hero */}
      <section className="h-150 flex justify-center text-center">
        <div className="flex-col w-full mx-auto px-6 lg:px-8 flex justify-center items-center">
          <span className="text-sm w-fit font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
            Contact Us
          </span>
          <h1 className="stockpilot text-[#050505] dark:text-[#f1f1f1] max-sm:leading-11 max-sm:mt-5 w-full sm:w-[80%] text-center text-4xl md:w-[58%] md:text-5xl lg:text-[3.8rem] font-bold leading-[1.1] tracking-tighter">
              let's start a
              <span className="bg-linear-to-tr from-[#019c59] to-[#006d3e] bg-clip-text text-transparent"> conversation</span>
          </h1>

          <p className="text-[#050505] dark:text-[#f1f1f1] text-md text-center font-light leading-relaxed mt-7 max-w-xl">
            Have a question, suggestion, or need help with StockPilot?
            We'd love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="px-6 pb-15">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="lg:col-span-2 flex flex-col justify-between my-5">
            <div>
                <span className="text-sm font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
                  Get in Touch
                </span>

                <h2 className="text-5xl mt-5 font-semibold dark:text-[#f1f1f1] text-[#050505]">
                  We'd love to hear from you.
                </h2>

                <p className="mt-4 font-light leading-7 text-gray-500">
                  Whether you're experiencing an issue or simply want to share
                  your feedback, send us a message using the contact form.
                </p>
            </div>


            <div className="mt-10 space-y-4">

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#0f0f0f] text-[#019c59]">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="mt-1 font-light dark:text-[#f1f1f1] text-[#050505]">
                    contact@stockpilot.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#0f0f0f] text-[#019c59]">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="mt-1 font-light dark:text-[#f1f1f1] text-[#050505]">
                    +92 123 456 7890
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#0f0f0f] text-[#019c59]">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="mt-1 font-light dark:text-[#f1f1f1] text-[#050505]">
                    Karachi, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white dark:bg-[#0f0f0f] text-[#019c59]">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="mt-1 font-light dark:text-[#f1f1f1] text-[#050505]">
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
