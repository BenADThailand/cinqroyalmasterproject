import { z } from "zod";

export const pinSchema = z.string()
  .length(4, "PIN must be 4 digits")
  .regex(/^\d{4}$/, "PIN must contain only digits");

export const registerDetailsSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  referralCode: z.string().optional().or(z.literal("")),
});

export const registerRoleSchema = z.object({
  role: z.enum(["BUYER", "AGENT"]),
});

export type PinInput = z.infer<typeof pinSchema>;
export type RegisterDetailsInput = z.infer<typeof registerDetailsSchema>;
export type RegisterRoleInput = z.infer<typeof registerRoleSchema>;
