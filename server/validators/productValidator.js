const { z } = require('zod');

const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  category: z.string().min(2, 'Category is required'),
  brand: z.string().optional(),
  description: z.string().optional(),
  specifications: z.array(z.object({
    key: z.string(),
    value: z.string()
  })).optional(),
  mrp: z.number().or(z.string().transform(Number)).optional(),
  distributorPrice: z.string().optional(),
  availability: z.enum(['In Stock', 'Out of Stock', 'Ask for Quote', 'Bulk Only']).optional(),
  featured: z.boolean().or(z.string().transform(val => val === 'true')).optional(),
  popular: z.boolean().or(z.string().transform(val => val === 'true')).optional(),
  status: z.enum(['active', 'inactive']).optional(),
  icon: z.string().optional(),
});

module.exports = { productSchema };
