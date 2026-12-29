import React from "react";
import SiteFooter from "@/components/site/SiteFooter";
import { QuotePopupProvider } from "@/components/site/QuotePopup";
import SiteHeader from "@/components/site/SiteHeader";
import Head from "next/head";
import { accentLastWords } from "@/lib/text";

const index = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy | Inkspire Publisher</title>
        <meta
          name="description"
          content="Read the Privacy Policy of Inkspire Publisher to understand how we collect, use, and protect your personal information."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <QuotePopupProvider autoOpen={false}>
        <SiteHeader solid />
        <main className="overflow-x-clip">
        <section className="md:pt-40 pt-32 pb-20 bg-white text-charcoal">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-3xl font-bold text-center mb-8 text-navy">
              {accentLastWords("Privacy Policy")}
            </h1>
            <p className="mb-6">
              Welcome to <strong>Inkspire Publisher</strong> ("Company", "we",
              "our", or "us"). Your privacy is important to us. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website{" "}
              <a
                href="https://www.inkspirepublisher.com"
                className="text-[#c2610c] underline"
              >
                www.inkspirepublisher.com
              </a>
              , including any other media form, media channel, mobile website,
              or mobile application related or connected thereto (collectively,
              the “Site”).
            </p>
            <p className="mb-6">
              By using our Site or services, you consent to the practices
              described in this policy.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 1. Information We Collect */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">1. Information We Collect</h2>
            <p className="mb-4">We may collect the following types of information:</p>

            <h3 className="text-xl font-medium mb-2 text-navy">a. Personal Information</h3>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Mailing address</li>
              <li>Billing information (for payment processing)</li>
              <li>Manuscripts or documents you voluntarily submit</li>
            </ul>

            <h3 className="text-xl font-medium mb-2 text-navy">b. Non-Personal Information</h3>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Browser type</li>
              <li>IP address</li>
              <li>Device type</li>
              <li>Pages visited</li>
              <li>Time spent on the website</li>
              <li>Referring URL</li>
            </ul>

            <h3 className="text-xl font-medium mb-2 text-navy">c. Cookies and Tracking Technologies</h3>
            <p className="mb-6">
              We use cookies and similar technologies to enhance your experience
              and analyze website usage.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 2. How We Use Your Information */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>To provide and manage our writing, editing, and publishing services</li>
              <li>To respond to inquiries and provide customer support</li>
              <li>To process transactions and send invoices</li>
              <li>To send promotional emails (with your consent)</li>
              <li>To improve our website and services</li>
              <li>To ensure legal compliance</li>
            </ul>

            <hr className="border-gray-200 my-8" />

            {/* 3. Sharing Your Information */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">3. Sharing Your Information</h2>
            <p className="mb-4">
              We do not sell or rent your personal data. We may share your
              information with:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>
                Trusted third-party service providers who assist in operating
                the website or conducting our business (e.g., payment processors,
                web hosting providers)
              </li>
              <li>Law enforcement or regulatory authorities if required by law</li>
              <li>
                Business transfers, in case of a merger, acquisition, or asset
                sale
              </li>
            </ul>

            <hr className="border-gray-200 my-8" />

            {/* 4. Data Security */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">4. Data Security</h2>
            <p className="mb-6">
              We implement industry-standard security measures to protect your
              personal information from unauthorized access, disclosure,
              alteration, or destruction. However, no method of internet
              transmission or electronic storage is 100% secure.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 5. Your Data Rights */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">5. Your Data Rights</h2>
            <p className="mb-4">Depending on your location, you may have the following rights:</p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Access your personal information</li>
              <li>Correct or delete your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent at any time (where applicable)</li>
            </ul>
            <p className="mb-6">
              To exercise these rights, contact us at{" "}
              <a
                href="mailto:info@inkspirepublisher.com"
                className="text-[#c2610c] underline"
              >
                info@inkspirepublisher.com
              </a>
              .
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 6. Third-Party Links */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">6. Third-Party Links</h2>
            <p className="mb-6">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices or content of these external
              sites.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 7. Children’s Privacy */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">7. Children’s Privacy</h2>
            <p className="mb-6">
              Our services are not intended for individuals under the age of 13.
              We do not knowingly collect personal information from children
              under 13.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 8. Changes to This Policy */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">8. Changes to This Policy</h2>
            <p className="mb-6">
              We reserve the right to update or modify this Privacy Policy at
              any time. We will notify you of any significant changes by posting
              the new Privacy Policy on our website.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 9. Contact Us */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <p className="mt-4">
              <strong>Inkspire Publisher</strong>
              <br />
              Email:{" "}
              <a
                href="mailto:info@inkspirepublisher.com"
                className="text-[#c2610c] underline"
              >
                info@inkspirepublisher.com
              </a>
              <br />
              Website:{" "}
              <a
                href="https://www.inkspirepublisher.com"
                className="text-[#c2610c] underline"
              >
                www.inkspirepublisher.com
              </a>
            </p>
          </div>
        </section>
        </main>
        <SiteFooter />
      </QuotePopupProvider>
    </>
  );
};

export default index;
