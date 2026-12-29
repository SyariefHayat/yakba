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

type ProductOrderDialogProps = {
  productName: string;
  productSlug: string;
  consentVersion: string | null;
  consentContent: string | null;
  whatsappNumber: string;
  whatsappTemplate: string;
};

export function ProductOrderDialog({
  productName,
  productSlug,
  consentVersion,
  consentContent,
  whatsappNumber,
  whatsappTemplate,
}: ProductOrderDialogProps) {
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
        Beli Via WhatsApp
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-hidden p-0 sm:max-w-lg">
        <ScrollArea className="max-h-[90dvh]">
          <div className="p-4 sm:p-6">
            <DialogHeader className="pr-8">
              <DialogTitle className="text-xl font-bold">
                Pemesanan produk
              </DialogTitle>
              <DialogDescription>
                Produk yang dipilih: <strong>{productName}</strong>
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5">
              {formConfigured && consentVersion && consentContent ? (
                <LeadForm
                  targetType="product"
                  targetName={productName}
                  targetSlug={productSlug}
                  consentContent={consentContent}
                  consentVersion={consentVersion}
                  whatsappNumber={whatsappNumber}
                  whatsappTemplate={whatsappTemplate}
                />
              ) : (
                <p className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                  Form pemesanan belum tersedia karena pengaturan persetujuan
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
