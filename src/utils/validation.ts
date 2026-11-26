import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters'),
  organization: z.string().trim().min(2, 'Organization name is required'),
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const createReportSchema = z.object({
  title: z.string().trim().min(4, 'Title must be at least 4 characters'),
  category: z.enum(['plastic', 'floating_waste', 'oil', 'other']),
  locationName: z.string().trim().min(3, 'Please specify a location name'),
  description: z.string().trim().min(10, 'Please provide at least 10 characters of detail'),
});

export type CreateReportFormValues = z.infer<typeof createReportSchema>;

export const createMissionSchema = z.object({
  name: z.string().trim().min(4, 'Mission name must be at least 4 characters'),
  locationName: z.string().trim().min(3, 'Target location is required'),
  overview: z.string().trim().min(8, 'Provide a brief mission overview'),
  priority: z.enum(['critical', 'high', 'medium', 'low']),
});

export type CreateMissionFormValues = z.infer<typeof createMissionSchema>;
