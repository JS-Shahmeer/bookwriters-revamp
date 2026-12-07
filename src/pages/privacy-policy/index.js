import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Head from "next/head";
import { accentLastWords } from "@/lib/text";

const index = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy | Nexell Book Writing</title>
        <meta
          name="description"
          content="Read the Privacy Policy of Nexell Book Writing to understand how we collect, use, and protect your personal information."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="overflow-x-clip">
        <Header />
        <section className="md:pt-28 pt-24 pb-20 bg-[#091a13] text-white">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-3xl font-bold text-center mb-8">
              {accentLastWords("Privacy Policy")}
            </h1>
            <p className="mb-6">
              Welcome to <strong>Nexell Book Writing</strong> ("Company", "we",
              "our", or "us"). Your privacy is important to us. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website{" "}
              <a
                href="https://www.nexellbookwriting.com"
                className="text-mustard underline"
              >
                www.nexellbookwriting.com
              </a>
              , including any other media form, media channel, mobile website,
              or mobile application related or connected thereto (collectively,
              the “Site”).
            </p>
            <p className="mb-6">
              By using our Site or services, you consent to the practices
              described in this policy.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 1. Information We Collect */}
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
            <p className="mb-4">We may collect the following types of information:</p>

            <h3 className="text-xl font-medium mb-2">a. Personal Information</h3>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Mailing address</li>
              <li>Billing information (for payment processing)</li>
              <li>Manuscripts or documents you voluntarily submit</li>
            </ul>

            <h3 className="text-xl font-medium mb-2">b. Non-Personal Information</h3>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Browser type</li>
              <li>IP address</li>
              <li>Device type</li>
              <li>Pages visited</li>
              <li>Time spent on the website</li>
              <li>Referring URL</li>
            </ul>

            <h3 className="text-xl font-medium mb-2">c. Cookies and Tracking Technologies</h3>
            <p className="mb-6">
              We use cookies and similar technologies to enhance your experience
              and analyze website usage.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 2. How We Use Your Information */}
            <h2 className="text-2xl font-semibold mb-4">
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

            <hr className="border-gray-600 my-8" />

            {/* 3. Sharing Your Information */}
            <h2 className="text-2xl font-semibold mb-4">3. Sharing Your Information</h2>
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

            <hr className="border-gray-600 my-8" />

            {/* 4. Data Security */}
            <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
            <p className="mb-6">
              We implement industry-standard security measures to protect your
              personal information from unauthorized access, disclosure,
              alteration, or destruction. However, no method of internet
              transmission or electronic storage is 100% secure.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 5. Your Data Rights */}
            <h2 className="text-2xl font-semibold mb-4">5. Your Data Rights</h2>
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
                href="mailto:demo@example.com"
                className="text-mustard underline"
              >
                demo@example.com
              </a>
              .
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 6. Third-Party Links */}
            <h2 className="text-2xl font-semibold mb-4">6. Third-Party Links</h2>
            <p className="mb-6">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices or content of these external
              sites.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 7. Children’s Privacy */}
            <h2 className="text-2xl font-semibold mb-4">7. Children’s Privacy</h2>
            <p className="mb-6">
              Our services are not intended for individuals under the age of 13.
              We do not knowingly collect personal information from children
              under 13.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 8. Changes to This Policy */}
            <h2 className="text-2xl font-semibold mb-4">8. Changes to This Policy</h2>
            <p className="mb-6">
              We reserve the right to update or modify this Privacy Policy at
              any time. We will notify you of any significant changes by posting
              the new Privacy Policy on our website.
            </p>

            <hr className="border-gray-600 my-8" />

            {/* 9. Contact Us */}
            <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
            </p>
            <p className="mt-4">
              <strong>Nexell Book Writing</strong>
              <br />
              Email:{" "}
              <a
                href="mailto:demo@example.com"
                className="text-mustard underline"
              >
                demo@example.com
              </a>
              <br />
              Website:{" "}
              <a
                href="https://www.nexellbookwriting.com"
                className="text-mustard underline"
              >
                www.nexellbookwriting.com
              </a>
            </p>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
};

export default index;
