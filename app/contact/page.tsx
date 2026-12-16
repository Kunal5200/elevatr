import type { Metadata } from "next";
import ContactLayout from "@/components/layouts/contact";

export const metadata: Metadata = {
  title: "Contact Us - elevatr.in",
  description: "Let's talk. Reach out to the elevatr team.",
};

export default function ContactPage() {
  return <ContactLayout />;
}
