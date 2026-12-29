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
        <title>Terms and Conditions | Inkspire Publisher</title>
        <meta
          name="description"
          content="Read the Terms and Conditions of Inkspire Publisher to understand our service policies, usage terms, and client agreements."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <QuotePopupProvider autoOpen={false}>
        <SiteHeader solid />
        <main className="overflow-x-clip">
        <section className="md:pt-40 pt-32 pb-20 bg-white text-charcoal">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-3xl font-bold text-center mb-8 text-navy">
              {accentLastWords("Terms and Conditions")}
            </h1>
            <p className="mb-6">
              Welcome to <strong>Inkspire Publisher</strong> ("Company", "we",
              "our", or "us"). These Terms and Conditions ("Terms") govern your
              access to and use of our website, services, and any related
              content provided by{" "}
              <a
                href="https://www.inkspirepublisher.com"
                className="text-[#c2610c] underline"
              >
                www.inkspirepublisher.com
              </a>{" "}
              ("Website").
            </p>
            <p className="mb-6">
              By accessing or using our Website, you agree to be bound by these
              Terms. If you do not agree with any part of these Terms, please do
              not use our Website or services.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 1. Services */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">1. Services</h2>
            <p className="mb-6">
              Inkspire Publisher offers professional book writing, editing,
              publishing, and marketing services. The scope of services and
              deliverables will be outlined in the individual agreements or
              invoices provided at the time of engagement.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 2. Use of Website */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">2. Use of Website</h2>
            <p className="mb-4">
              You agree to use our Website only for lawful purposes and in
              accordance with these Terms. You must not:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on our intellectual property or the rights of others</li>
              <li>Distribute harmful content such as malware or viruses</li>
              <li>Attempt to gain unauthorized access to our systems</li>
            </ul>

            <hr className="border-gray-200 my-8" />

            {/* 3. Intellectual Property */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">3. Intellectual Property</h2>
            <p className="mb-6">
              All content on the Website, including but not limited to text,
              images, graphics, logos, and software, is the property of Inkspire Publisher or its content suppliers and is protected by
              copyright, trademark, and other intellectual property laws. You
              may not reproduce, distribute, modify, or use any content from
              this Website without our prior written consent.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 4. Client Content and Submissions */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">
              4. Client Content and Submissions
            </h2>
            <p className="mb-4">
              When you submit manuscripts, ideas, or any other content to Inkspire Publisher:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>You retain ownership of your content</li>
              <li>
                You grant us a non-exclusive license to use the content solely
                for the purpose of providing the requested services
              </li>
              <li>
                You represent that your content does not infringe upon any
                third-party rights
              </li>
            </ul>
            <p className="mb-6">
              We do not claim ownership of your manuscript or creative work
              unless otherwise agreed upon in writing.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 5. Payment and Refunds */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">5. Payment and Refunds</h2>
            <p className="mb-4">
              All payments for services are due as agreed upon in the invoice or
              service agreement. Refunds may be granted only under the following
              conditions:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>If the project has not yet started</li>
              <li>If the Company is unable to deliver the agreed-upon service</li>
              <li>
                Any refund request must be made in writing within 7 calendar
                days of payment
              </li>
            </ul>
            <p className="mb-6">
              Custom work (e.g., writing, editing, or design) that has been
              started or completed is non-refundable.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 6. Claims for Defects */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">6. Claims for Defects</h2>
            <p className="mb-6">
              Claims for defects, damages, or shortages must be made by the
              customer in writing no later than 07 calendar days after delivery.
              If no such claim is made, Inkspire Publisher and the customer
              will understand that the job has been accepted. By accepting the
              job, the customer acknowledges that Inkspire Publisher's
              performance has fully satisfied all terms, conditions, and
              specifications. Inkspire Publisher's liability will be limited to
              the quoted printing and binding price of defective goods without
              additional charge for special or consequential damages. As
              security for payment of any sum due under the terms of an
              agreement, Inkspire Publisher has the right to hold and place a
              lien on all customer property in Inkspire Publisher's possession.
              This right applies even if credit has been extended, notes have
              been accepted, trade acceptances have been made, or payment has
              been guaranteed. If payment is not made, the customer is liable
              for all collection costs incurred.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 7. Limitation of Liability */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">
              7. Limitation of Liability
            </h2>
            <p className="mb-4">Inkspire Publisher is not liable for:</p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>Any indirect, incidental, or consequential damages</li>
              <li>Delays caused by factors outside our control</li>
              <li>
                Client dissatisfaction arising from vague or incomplete project
                instructions
              </li>
            </ul>
            <p className="mb-6">
              Our total liability for any claim related to the services shall
              not exceed the amount paid by the client for those services.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 8. Confidentiality */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">8. Confidentiality</h2>
            <p className="mb-6">
              We respect your privacy and treat all client content and
              communications as confidential. We will not disclose your
              materials to third parties except:
            </p>
            <ul className="list-disc list-inside mb-6 space-y-1">
              <li>As necessary to deliver the services (e.g., freelance writers under NDA)</li>
              <li>When required by law</li>
            </ul>

            <hr className="border-gray-200 my-8" />

            {/* 9. Third-Party Links */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">9. Third-Party Links</h2>
            <p className="mb-6">
              Our Website may contain links to third-party websites. We are not
              responsible for the content or privacy practices of such websites.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 10. Termination */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">10. Termination</h2>
            <p className="mb-6">
              We reserve the right to suspend or terminate your access to our
              Website or services at our discretion, especially if you violate
              these Terms or engage in harmful conduct.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 11. Governing Law */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">11. Governing Law</h2>
            <p className="mb-6">
              These Terms are governed by and construed in accordance with the
              laws of the United States, without regard to
              conflict of law principles.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 12. Changes to These Terms */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">
              12. Changes to These Terms
            </h2>
            <p className="mb-6">
              We may update these Terms from time to time. Continued use of the
              Website after changes have been posted constitutes your acceptance
              of the revised Terms.
            </p>

            <hr className="border-gray-200 my-8" />

            {/* 13. Contact Us */}
            <h2 className="text-2xl font-semibold mb-4 text-navy">13. Contact Us</h2>
            <p>
              For any questions or concerns regarding these Terms, please
              contact us:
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
