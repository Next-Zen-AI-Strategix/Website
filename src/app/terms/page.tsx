"use client";

import { Header, Footer, Background, FadeInUp } from "@/components";
import Link from "next/link";

export default function Terms() {
  return (
    <>
      <Background />
      <Header />
      <main className="flex-1 pt-24 sm:pt-32 md:pt-40 pb-16 sm:pb-20 md:pb-32 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 sm:mb-12">
            <Link
              href="/"
              className="text-zen text-xs uppercase tracking-widest font-bold hover:underline"
            >
              ← Back to Home
            </Link>
          </div>

          <FadeInUp>
            <div className="mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
                Terms of Service
              </h1>
              <p className="text-gray-500">
                Last updated: January 2, 2026
              </p>
            </div>
          </FadeInUp>

          <FadeInUp>
            <div className="prose prose-gray max-w-none">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 md:p-10 space-y-8">
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    1. Agreement to Terms
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    By accessing or using the services provided by Next Zen AI Strategix LLC (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    2. Services
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Next Zen AI Strategix LLC provides technology consulting services including AI strategy, cloud infrastructure, cybersecurity, data analytics, and custom software development. The specific scope of services will be defined in individual service agreements.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    3. Intellectual Property
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    All content on this website, including text, graphics, logos, and software, is the property of Next Zen AI Strategix LLC and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    4. User Responsibilities
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    When using our services, you agree to:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Maintain the confidentiality of any account credentials</li>
                    <li>Use our services only for lawful purposes</li>
                    <li>Not attempt to interfere with or disrupt our services</li>
                    <li>Comply with all applicable laws and regulations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    5. Limitation of Liability
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    To the maximum extent permitted by law, Next Zen AI Strategix LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of our services. Our total liability shall not exceed the amount paid by you for the services in question.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    6. Confidentiality
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Both parties agree to maintain the confidentiality of any proprietary or confidential information disclosed during the course of our engagement. This obligation shall survive the termination of any service agreement.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    7. Termination
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    We reserve the right to terminate or suspend access to our services at any time, with or without cause, and with or without notice. Upon termination, your right to use our services will immediately cease.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    8. Governing Law
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    These Terms shall be governed by and construed in accordance with the laws of the State of New Jersey, United States, without regard to its conflict of law provisions.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    9. Changes to Terms
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page and updating the &quot;Last updated&quot; date.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    10. Contact Us
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    If you have questions about these Terms of Service, please contact us at:
                  </p>
                  <p className="text-gray-900 font-semibold mt-2">
                    info@nextzenaistrategix.com
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    11. SMS / Text Messaging — Personal Information Statement
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Next Zen AI Strategix LLC is committed to protecting your privacy. Any personal information you provide when opting into our SMS/text messaging program will <strong>not</strong> be shared, sold, or disclosed to third parties for promotional or marketing purposes. Your information is used solely to deliver the communications described below and to manage your messaging preferences.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    12. SMS / Text Messaging — Brand Name
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    SMS and text messages under this program are sent by <strong>Next Zen AI Strategix LLC</strong>, the registered company name as submitted in our official business and 10 DLC registration documents.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    13. SMS / Text Messaging — Types of Messages
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    By opting into our SMS program, you may receive the following types of messages from Next Zen AI Strategix LLC:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Service updates and project status notifications</li>
                    <li>Appointment reminders and scheduling confirmations</li>
                    <li>Responses to inquiries submitted through our contact form or other channels</li>
                    <li>Important account and billing notifications</li>
                    <li>General company announcements relevant to your engagement with us</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    14. SMS / Text Messaging — Message Frequency
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Message frequency varies depending on your interactions and the nature of your engagement with Next Zen AI Strategix LLC. You may receive up to <strong>4 messages per month</strong> under normal circumstances. Transactional or time-sensitive messages (e.g., appointment reminders, direct replies to your inquiries) may be sent as needed.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    15. SMS / Text Messaging — Data Rates Disclosure
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    <strong>Message and data rates may apply.</strong> Please check with your mobile carrier for details on your messaging and data plan. Next Zen AI Strategix LLC is not responsible for any charges incurred from your carrier in connection with receiving our text messages.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    16. SMS / Text Messaging — Support Contact Information
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    If you need help or have questions about our SMS program, you can reach us through any of the following methods:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Text <strong>HELP</strong> to the number from which you received our message to receive support information.</li>
                    <li>Email us at <strong>info@nextzenaistrategix.com</strong> for assistance.</li>
                    <li>Visit our website at <strong>nextzenaistrategix.com</strong> and use the Contact form.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                    17. SMS / Text Messaging — Opt-Out Information
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    You may opt out of receiving SMS messages from Next Zen AI Strategix LLC at any time. To unsubscribe, text <strong>STOP</strong> to the number from which you received our message. After opting out, you will receive a single confirmation message and no further messages will be sent to your number, except as required by law. To re-subscribe at any time, text <strong>START</strong> to the same number.
                  </p>
                </section>
              </div>
            </div>
          </FadeInUp>
        </div>
      </main>
      <Footer />
    </>
  );
}

