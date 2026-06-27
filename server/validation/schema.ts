import { z } from 'zod';

export const RegisterSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(['STUDENT', 'SELLER', 'ADMIN']).optional()
});

export const LoginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required")
});

export const ProductCreationSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: "Price must be a positive number"
  }),
  category: z.enum(['PYQs', 'Mind Maps', 'Notes'], {
    errorMap: () => ({ message: "Category must be one of: PYQs, Mind Maps, Notes" })
  }),
  format: z.string().min(1, "Format is required")
});
