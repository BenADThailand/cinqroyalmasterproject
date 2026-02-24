import { z } from "zod";

export const unitEditSchema = z.object({
  titleEn: z.string().min(1, "English title is required"),
  titleMy: z.string().optional().or(z.literal("")),
  descriptionEn: z.string().min(1, "English description is required"),
  descriptionMy: z.string().optional().or(z.literal("")),
  storyEn: z.string().optional().or(z.literal("")),
  storyMy: z.string().optional().or(z.literal("")),
  status: z.enum(["AVAILABLE", "RESERVED", "SOLD", "HIDDEN"]),
  priceUsd: z.coerce.number().min(0).optional(),
});

export const eventCreateSchema = z.object({
  titleEn: z.string().min(1, "English title is required"),
  titleMy: z.string().optional().or(z.literal("")),
  descriptionEn: z.string().min(1, "Description is required"),
  descriptionMy: z.string().optional().or(z.literal("")),
  location: z.string().min(1, "Location is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  maxCapacity: z.coerce.number().min(1, "Capacity must be at least 1"),
});

export const contentBlockSchema = z.object({
  page: z.string().min(1),
  section: z.string().min(1),
  type: z.enum(["TEXT", "IMAGE", "VIDEO", "HTML"]),
  contentEn: z.string().min(1, "English content is required"),
  contentMy: z.string().optional().or(z.literal("")),
  isPublished: z.boolean().default(true),
});

export type UnitEditInput = z.infer<typeof unitEditSchema>;
export type EventCreateInput = z.infer<typeof eventCreateSchema>;
export type ContentBlockInput = z.infer<typeof contentBlockSchema>;
