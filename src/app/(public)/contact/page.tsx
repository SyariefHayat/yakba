import { getPayload } from "payload";
import ContactForm from "@/components/modules/contact/ContactForm";
import ContactText from "@/components/modules/contact/ContactText";
import HeroSection from "@/components/modules/home/HeroSection";
import config from "@/payload.config";

const Page = async () => {
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({
    slug: "site-settings",
    overrideAccess: false,
  });
  const whatsappNumber = settings.whatsapp_number?.replace(/\D/g, "") ?? "";

  return (
    <main>
      <HeroSection>
        <ContactText />
      </HeroSection>
      <ContactForm whatsappNumber={whatsappNumber} />
    </main>
  );
};

export default Page;
