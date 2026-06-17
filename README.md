# Wrapped - Premium Gift Shop

A production-grade, visually stunning e-commerce showcase website designed to convert browsing into WhatsApp conversations.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Customization Guide

All site configuration is centralized. You do NOT need to edit React components to change the brand name, contact details, or add products.

### 1. Changing Brand Name, WhatsApp Number & Audiences
Edit `data/site-config.ts`:
- Update `brandName` (e.g., "Wrapped")
- Update `businessWhatsAppNumber` (Use international format without '+' or spaces, e.g., `919876543210`)
- Update the `audiences` array to reflect your real college names or target groups.

### 2. Adding or Editing Products
Edit `data/products.ts`:
- Add a new object following the `Product` interface.
- Ensure the `categoryId` matches an existing category in `data/categories.ts`.

### 3. Adding or Editing Categories
Edit `data/categories.ts`:
- Update the `categories` array. The `iconKey` refers to Lucide-React icons.

### 4. Changing Colors
This project uses Tailwind CSS v4. Theme variables are located in `app/globals.css` within the `@theme inline` block and `:root` variables.
- To change the primary accent color, update `--color-accent-*` and the corresponding `oklch` values in `:root`.

## Technologies Used
- Next.js 14+ (App Router)
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Lenis (Smooth Scrolling)
- React Hook Form + Zod
