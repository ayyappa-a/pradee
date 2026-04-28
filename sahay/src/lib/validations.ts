/**
 * Form validation schemas using Zod
 * Ensure data integrity throughout the app
 */

import { z } from 'zod';

// User Registration
export const UserRegistrationSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name required'),
  lastName: z.string().min(1, 'Last name required'),
});

export type UserRegistration = z.infer<typeof UserRegistrationSchema>;

// Chat Message
export const ChatMessageSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty').max(5000),
  conversationId: z.string().optional(),
  userId: z.string(),
});

export type ChatMessage = z.infer<typeof ChatMessageSchema>;

// Care Contact
export const CareContactSchema = z.object({
  name: z.string().min(1, 'Name required'),
  relationship: z.enum(['family', 'friend', 'professional', 'volunteer']),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  helpCategories: z.array(z.string()).default([]),
});

export type CareContact = z.infer<typeof CareContactSchema>;

// Location Query
export const LocationQuerySchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  placeType: z.string().default('parks'),
});

export type LocationQuery = z.infer<typeof LocationQuerySchema>;

// Settings Update
export const SettingsSchema = z.object({
  notificationsEnabled: z.boolean().default(true),
  locationServicesEnabled: z.boolean().default(true),
  autoSaveJournal: z.boolean().default(true),
  privacyConsent: z.boolean(),
});

export type Settings = z.infer<typeof SettingsSchema>;
