import ContactPageClient from "./ContactPageClient";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { profile } from "../../lib/profile";

export const metadata = {
  title: "Contact",
  description: "Contact " + profile.name + " about AI/ML roles and engineering projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="mx-auto min-h-[65vh] max-w-6xl px-4 pt-28 pb-20 outline-none sm:px-6 md:pt-36">
        <ContactPageClient />
      </main>
      <Footer />
    </>
  );
}
