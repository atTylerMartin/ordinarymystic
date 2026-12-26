import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/button";
import { CONTACT_EMAIL } from "@/lib/config";
import { THANKS_REPORT as C } from "@/lib/content/report-2027";
import { NOINDEX } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Thanks for your order",
  description: "Your 2027 report is ordered. It arrives by email as a PDF.",
  ...NOINDEX,
};

const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  C.mailtoSubject,
)}&body=${encodeURIComponent(C.mailtoBody)}`;

export default function ThanksReportPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        {C.title}
      </h1>
      <div className="space-y-4 text-base leading-relaxed text-slate-700">
        <p>{C.have}</p>
        <p>{C.missing}</p>
      </div>
      <p>
        <a href={mailto} className={buttonVariants()}>
          <Mail className="mr-2 h-4 w-4" aria-hidden />
          {C.mailtoLabel}
        </a>
      </p>
      <p className="text-sm text-slate-700">
        Or write to{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-slate-900 underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <p>
        <Link
          href="/"
          className="text-sm font-medium text-slate-700 underline-offset-4 hover:text-slate-900 hover:underline"
        >
          Back to home
        </Link>
      </p>
    </div>
  );
}
