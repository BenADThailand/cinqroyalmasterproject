import { z } from "zod";

export const viewingRequestSchema = z.object({
  preferredDate: z.string().min(1, "Please select a date"),
  preferredTime: z.string().min(1, "Please select a time"),
  notes: z.string().optional(),
});

export const eventRegistrationSchema = z.object({
  timeSlotId: z.string().min(1, "Please select a time slot"),
  guestCount: z.coerce.number().min(0).max(5, "Maximum 5 guests"),
});

export const customizationSchema = z.object({
  layoutChoice: z.string().optional(),
  lifestyleTheme: z.string().optional(),
  selections: z.record(z.string(), z.string()).optional(),
});

export const settingsSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  preferredLocale: z.enum(["en", "my"]),
});

export type ViewingRequestInput = z.infer<typeof viewingRequestSchema>;
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type CustomizationInput = z.infer<typeof customizationSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
