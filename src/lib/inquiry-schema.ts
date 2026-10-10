import { z } from "zod";
import { budgetOptions, projectTypeOptions, timelineOptions } from "@/config/inquiry-options";

type ValuesOf<T extends readonly { value: string }[]> = T[number]["value"];

function enumFrom<T extends readonly { value: string }[]>(options: T, message: string) {
  const values = options.map((option) => option.value) as [ValuesOf<T>, ...ValuesOf<T>[]];
  return z.enum(values, { error: message });
}

/** Optional enum: empty string or missing becomes `undefined`. */
function optionalEnumFrom<T extends readonly { value: string }[]>(options: T) {
  return z.union([enumFrom(options, "Please choose a valid option."), z.literal("")]).optional().transform((v) => v || undefined);
}

function optionalText(max: number, message: string) {
  return z.string().trim().max(max, message).optional().transform((v) => v || undefined);
}

const phone = z
  .string()
  .trim()
  .max(30, "Phone number is too long.")
  .optional()
  .transform((v) => v || undefined)
  .refine((v) => {
    if (v === undefined) return true;
    const digits = v.replace(/\D/g, "");
    return /^\+?[\d\s\-().]+$/.test(v) && digits.length >= 7 && digits.length <= 15;
  }, "Use 7–15 digits. Spaces, dashes and a leading + are fine.");

const existingWebsite = z
  .string()
  .trim()
  .max(300, "Website address is too long.")
  .optional()
  .transform((value, ctx) => {
    if (!value) return undefined;
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : `https://${value}`;
    try {
      const url = new URL(withScheme);
      const okProtocol = url.protocol === "http:" || url.protocol === "https:";
      if (!okProtocol || !url.hostname.includes(".") || url.href.length > 300) throw new Error("invalid");
      return url.href;
    } catch {
      ctx.addIssue({ code: "custom", message: "Enter a valid website address, e.g. example.com." });
      return z.NEVER;
    }
  });

export const inquirySchema = z.object({
  name: z.string({ error: "Please enter your name." }).trim().min(1, "Please enter your name.").max(100, "Name is too long (100 characters max)."),
  email: z
    .string({ error: "Please enter a valid email address." })
    .trim()
    .max(254, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  phone,
  businessName: optionalText(120, "Business name is too long (120 characters max)."),
  projectType: enumFrom(projectTypeOptions, "Please choose a project type."),
  requirements: z
    .string({ error: "Please describe your project." })
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000, "Please keep details under 3000 characters."),
  budget: optionalEnumFrom(budgetOptions),
  timeline: optionalEnumFrom(timelineOptions),
  existingWebsite,
  privacyAccepted: z.literal(true, { error: "Please accept the privacy notice to continue." }),
  /** Honeypot: real visitors never see or fill this field. */
  faxNumber: z.string().max(200).optional(),
});

/** Validated + normalised data (output of the schema). */
export type InquiryInput = z.infer<typeof inquirySchema>;

/** Shape of the raw form state before validation. */
export type InquiryFormValues = {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  projectType: string;
  requirements: string;
  budget: string;
  timeline: string;
  existingWebsite: string;
  privacyAccepted: boolean;
  faxNumber: string;
};

/** Returns the first error message per field. */
export function firstFieldErrors(error: z.ZodError): Record<string, string> {
  const flat = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  const result: Record<string, string> = {};
  for (const [field, messages] of Object.entries(flat)) {
    if (messages?.[0]) result[field] = messages[0];
  }
  return result;
}
