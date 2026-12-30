import type { Metadata } from "next";
import { Suspense } from "react";
import { getPayload } from "payload";
import ContactForm from "@/components/modules/contact/ContactForm";
import ContactFormFallback from "@/components/modules/contact/ContactFormFallback";
import ContactText from "@/components/modules/contact/ContactText";
import HeroSection from "@/components/modules/home/HeroSection";
import { buildPageMetadata } from "@/lib/seo";
import config from "@/payload.config";

export const metadata: Metadata = buildPageMetadata({
  title: "Hubungi Kami",
  description:
    "Hubungi YAKBA Learning Center untuk informasi program, dukungan & bantuan, atau kritik dan saran melalui formulir kontak maupun WhatsApp.",
  path: "/contact",
});

const ContactFormSection = async () => {
  let whatsappNumber = "";

  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({
      slug: "site-settings",
      overrideAccess: false,
    });
    whatsappNumber = settings.whatsapp_number?.replace(/\D/g, "") ?? "";
  } catch {
    // Keep the contact page available when site settings cannot be loaded.
  }

  return <ContactForm whatsappNumber={whatsappNumber} />;
};

const Page = () => {
  return (
    <main>
      <HeroSection>
        <ContactText />
      </HeroSection>
      <Suspense fallback={<ContactFormFallback />}>
        <ContactFormSection />
      </Suspense>
    </main>
  );
};

export default Page;
