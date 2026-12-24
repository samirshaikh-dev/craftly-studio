import { z } from "zod";

export const contactFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(50, "First name is too long"),
  lastName: z.string().trim().min(1, "Last name is required").max(50, "Last name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().trim().max(20, "Phone number is too long").optional().or(z.literal("")),
  company: z.string().trim().max(100, "Company name is too long").optional().or(z.literal("")),
  projectType: z.string().trim().max(100, "Project type is too long").optional().or(z.literal("")),
  priorityLevel: z.string().trim().min(1, "Please select a priority level"),
  budgetRange: z.string().trim().min(1, "Please select a budget range"),
  timeline: z.string().trim().min(1, "Please select a timeline"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000, "Message is too long"),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200, "Title is too long"),
  slug: z.string().trim().min(1, "Slug is required").max(200, "Slug is too long").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase with hyphens only"),
  excerpt: z.string().trim().min(1, "Excerpt is required").max(500, "Excerpt is too long"),
  content: z.string().trim().min(10, "Content must be at least 10 characters"),
  coverImage: z.string().trim().url("Cover image must be a valid URL").or(z.literal("")),
  category: z.string().trim().min(1, "Category is required").max(100, "Category is too long"),
  tags: z.string().trim().max(200, "Tags string is too long"),
  author: z.string().trim().min(1, "Author is required").max(100, "Author name is too long"),
  status: z.enum(["draft", "published"]),
  seoTitle: z.string().trim().max(200, "SEO title is too long"),
  seoDescription: z.string().trim().max(500, "SEO description is too long"),
  seoKeywords: z.string().trim().max(300, "SEO keywords string is too long"),
});

export const updateLeadSchema = z.object({
  status: z.enum(["new", "contacted", "converted", "archived"]).optional(),
  notes: z.string().trim().max(2000, "Notes cannot exceed 2000 characters").optional(),
});

export const createDashboardLeadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().trim().max(20, "Phone number is too long").optional().or(z.literal("")),
  company: z.string().trim().max(100, "Company name is too long").optional().or(z.literal("")),
  projectType: z.string().trim().max(100, "Project type is too long").optional().or(z.literal("")),
  priorityLevel: z.string().trim().max(50, "Priority level is too long").optional().or(z.literal("")),
  budgetRange: z.string().trim().max(50, "Budget range is too long").optional().or(z.literal("")),
  timeline: z.string().trim().max(50, "Timeline is too long").optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(5000, "Message is too long"),
  source: z.string().trim().max(50, "Source is too long").optional().or(z.literal("")),
  status: z.enum(["new", "contacted", "converted", "archived"]).optional(),
  notes: z.string().trim().max(2000, "Notes cannot exceed 2000 characters").optional(),
});

export const testimonialSchema = z.object({
  author: z.string().trim().min(1, "Author name is required").max(100, "Author name is too long"),
  role: z.string().trim().min(1, "Role/Designation is required").max(150, "Role is too long"),
  company: z.string().trim().max(100, "Company name is too long").optional().or(z.literal("")),
  quote: z.string().trim().min(10, "Quote must be at least 10 characters").max(1000, "Quote is too long"),
  rating: z.number().min(1, "Rating must be at least 1").max(5, "Rating cannot exceed 5"),
  avatar: z.string().trim().url("Avatar must be a valid URL").optional().or(z.literal("")),
  initials: z.string().trim().max(5, "Initials too long").optional().or(z.literal("")),
  gradient: z.string().trim().optional().or(z.literal("")),
  status: z.enum(["draft", "published"]),
  featured: z.boolean(),
  order: z.number(),
});

export const caseStudySchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(150, "Title is too long"),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(150, "Slug is too long")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase with hyphens only"),
  badge: z.string().trim().min(1, "Badge is required").max(80, "Badge is too long"),
  problem: z.string().trim().min(10, "Problem description must be at least 10 characters").max(1000, "Problem description is too long"),
  approach: z.string().trim().min(10, "Approach description must be at least 10 characters").max(1000, "Approach description is too long"),
  highlights: z
    .array(z.string().trim().min(1, "Highlight cannot be empty").max(150, "Highlight is too long"))
    .max(10, "Maximum 10 highlights allowed"),
  tags: z
    .array(z.string().trim().min(1, "Tag cannot be empty").max(50, "Tag is too long"))
    .max(10, "Maximum 10 tags allowed"),
  image: z.string().trim().url("Image must be a valid URL").or(z.literal("")),
  ctaHref: z.string().trim().max(250, "CTA link is too long").optional().or(z.literal("")),
  status: z.enum(["draft", "published"]),
  featured: z.boolean().optional(),
  order: z.number().finite().int().min(0).optional(),
});

