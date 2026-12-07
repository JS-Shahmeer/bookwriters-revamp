import React from "react";
import { Mail, Phone, PencilLine, User } from "lucide-react";
import ContactForm from "../ContactForm";
import { accentLastWords } from "@/lib/text";

const Hero = () => {
  return (
    <section className="ebook-writing-hero-section flex items-center pt-[80px] md:pb-0 pb-10 bg-cover bg-no-repeat min-h-screen">
      <div className="global-container">
        <div className="flex md:flex-row flex-col md:gap-2 gap-6 md:items-center justify-between">
          <div className="md:w-1/2 text-white">
            <h2 className="poppins-medium uppercase text-lg mb-3 text-mustard">
              {accentLastWords("Your Go-to Ebook Writing Partners")}
            </h2>
            <h1 className="poppins-bold md:text-5xl text-3xl mb-3">
              Bring Your Idea to Life with Our
              <span className="text-mustard"> Ebook Writing Services </span>
            </h1>
            <p>
              We turn your thoughts into easy-to-read and professionally written
              ebooks at Nexell that reflect your voice. Trust us to be your
              book-writing companions, and you sure will be amazed.
            </p>
          </div>
          {/* Right Side - Form */}
          <div className="md:w-[40%] bg-[#3d405b9c] backdrop-blur-md md:p-8 p-6 rounded-[40px] w-full">
            <h3 className="text-3xl poppins-semibold text-mustard mb-6">
              Let's Talk <br />
              <span className="text-white">About Your Book</span>
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
