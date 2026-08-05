const { z } = require('zod');

const enquirySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Valid phone number is required'),
  company: z.string().optional(),
  address: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(5, 'Message must be at least 5 characters'),
  items: z.array(z.object({
    product: z.string().optional(),
    productName: z.string(),
    quantity: z.number().optional(),
    unit: z.string().optional()
  })).optional(),
});

module.exports = { enquirySchema };
