"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LeadForm } from "@/modules/lead/components/LeadForm";

type ProgramRegistrationDialogProps = {
  targetName: string;
  targetSlug: string;
  consentVersion: string | null;
  consentContent: string | null;
  whatsappNumber: string;
  whatsappTemplate: string;
};

export function ProgramRegistrationDialog({
  targetName,
  targetSlug,
  consentVersion,
  consentContent,
  whatsappNumber,
  whatsappTemplate,
}: ProgramRegistrationDialogProps) {
  const formConfigured = Boolean(
    consentVersion &&
      consentContent &&
      /^\d{10,15}$/.test(whatsappNumber) &&
      whatsappTemplate.includes("{nama}") &&
      whatsappTemplate.includes("{target}"),
  );

  return (
    <Dialog>
      <DialogTrigger className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#0B5D2E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084923] sm:text-base">
        Daftar Program
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-hidden p-0 sm:max-w-lg">
        <ScrollArea className="max-h-[90dvh]">
          <div className="p-4 sm:p-6">
            <DialogHeader className="pr-8">
              <DialogTitle className="text-xl font-bold">
                Form pendaftaran program
              </DialogTitle>
              <DialogDescription>
                Program yang dipilih: <strong>{targetName}</strong>
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5">
              {formConfigured && consentVersion && consentContent ? (
                <LeadForm
                  consentContent={consentContent}
                  consentVersion={consentVersion}
                  targetName={targetName}
                  targetSlug={targetSlug}
                  whatsappNumber={whatsappNumber}
                  whatsappTemplate={whatsappTemplate}
                />
              ) : (
                <p className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                  Form pendaftaran belum tersedia karena pengaturan persetujuan
                  atau WhatsApp belum lengkap. Silakan coba kembali nanti.
                </p>
              )}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
