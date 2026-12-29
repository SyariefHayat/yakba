import { z } from "zod";

export const productReviewInputSchema = z
  .object({
    reviewerName: z.string().trim().min(1).max(80),
    rating: z.number().int().min(1).max(5),
    title: z.string().trim().min(1).max(120),
    comment: z.string().trim().min(1).max(2000),
    publicationConsent: z.literal(true),
    website: z.string().max(200).optional().default(""),
  })
  .strict();
