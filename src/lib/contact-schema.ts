import { z } from "zod";
import { locales } from "@/i18n/config";

export const contactSchema = z.object({
  nom: z.string().trim().min(1, "nom").max(120),
  org: z.string().trim().max(160).optional().default(""),
  contact: z.string().trim().min(6, "contact").max(160),
  msg: z.string().trim().max(4000).optional().default(""),
  type: z.string().max(60).nullable().optional(),
  langue: z.enum(locales),
  /** Pot de miel anti-robot : doit rester vide. */
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
