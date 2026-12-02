
import React from "react";
import ContactInfo from "./Contact/ContactInfo";
import ContactForm from "./Contact/ContactForm";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-accent py-16"
    >
      <div className="w-[90%] mx-auto">

        <div className="
          grid
          grid-cols-1
          lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]
          gap-10
          xl:gap-16
          items-start
        ">

          <div className="w-full min-w-0">
            <ContactInfo />
          </div>

          <div className="w-full min-w-0">
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
