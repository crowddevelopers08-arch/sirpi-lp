import type { Metadata } from "next";

import Footer from "@/components/generic-lp/footer";
import ThankYou from "@/components/generic-lp/thankyou";
import Navbared from "@/components/generic-lp/thank-navbar";

export const metadata: Metadata = {
  title: "Thank You | Sirpi Aesthetics",
  description: "Confirmation page for consultation and enquiry submissions.",
  robots: { index: false, follow: false },
};

const GENERAL_FORM_CONVERSION = `gtag('event', 'conversion', {
  'send_to': 'AW-11106084367/qvmPCMvfm8odEI_M5a8p',
  'value': 1.0,
  'currency': 'INR'
});`;

export default function ThankYouPage() {
  return (
    <>
      <script id="general-form-conversion" dangerouslySetInnerHTML={{ __html: GENERAL_FORM_CONVERSION }} />
      <Navbared />
      <ThankYou />
      <Footer />
    </>
  );
}
