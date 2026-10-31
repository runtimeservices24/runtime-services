import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Runtime Services",
  description:
    "How Runtime Services collects, uses, and protects the information you share through our website.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "October 31, 2026";
const CONTACT_EMAIL = "runtimeservices24@gmail.com";

const sections = [
  {
    title: "Information We Collect",
    body: (
      <>
        <p>
          When you submit the contact form on this website, we collect the
          information you choose to provide:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Your full name</li>
          <li>Your email address</li>
          <li>The type of project you are interested in</li>
          <li>Your budget range (optional)</li>
          <li>The message you write to us</li>
        </ul>
        <p>
          We also use Vercel Web Analytics to count page visits. It collects
          anonymous, aggregated data (such as pages viewed, country, and
          device type), does not use cookies, and cannot identify you
          personally.
        </p>
        <p>
          We do not use cookies for tracking or advertising, and we do not ask
          you to create an account.
        </p>
      </>
    ),
  },
  {
    title: "How We Use Your Information",
    body: (
      <p>
        We use the information you submit only to respond to your inquiry,
        discuss your project, and provide the services you request. We do not
        sell, rent, or share your personal information with third parties for
        marketing purposes.
      </p>
    ),
  },
  {
    title: "Service Providers",
    body: (
      <p>
        Contact form submissions are delivered to our inbox by email using{" "}
        <a
          href="https://resend.com/legal/privacy-policy"
          target="_blank"
          rel="noreferrer"
          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
        >
          Resend
        </a>
        , and this website is hosted on{" "}
        <a
          href="https://vercel.com/legal/privacy-policy"
          target="_blank"
          rel="noreferrer"
          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
        >
          Vercel
        </a>
        . These providers process data on our behalf only to deliver those
        services.
      </p>
    ),
  },
  {
    title: "How Long We Keep Your Information",
    body: (
      <p>
        We keep your inquiry only for as long as needed to respond to you and
        to manage any project that follows. When it is no longer needed, we
        delete it.
      </p>
    ),
  },
  {
    title: "Your Rights",
    body: (
      <p>
        You can ask us at any time to see, correct, or delete the personal
        information we hold about you. Email us at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4"
        >
          {CONTACT_EMAIL}
        </a>{" "}
        and we will respond promptly.
      </p>
    ),
  },
  {
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this policy from time to time. Any changes will be posted
        on this page with an updated date.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative z-10 bg-[#02020a] text-slate-100 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 md:px-12 pt-16 pb-24">
        {/* Back to home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200 mb-12"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        {/* Header */}
        <div className="text-xs font-bold uppercase tracking-widest text-[#5c64ec] mb-3">
          LEGAL
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 mb-12">
          Last updated: {LAST_UPDATED}
        </p>

        <p className="text-slate-400 text-base leading-relaxed mb-12">
          Runtime Services (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
          privacy. This policy explains what information we collect through
          runtimeservices.online and how we use it.
        </p>

        {/* Sections */}
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-white mb-4">
                {section.title}
              </h2>
              <div className="text-slate-400 text-base leading-relaxed space-y-4">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
