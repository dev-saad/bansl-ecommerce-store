# Bansl E-commerce

A storefront starter built with Next.js and TypeScript. Live demo: https://bansl-ecommerce-store.vercel.app

## Features

- Home page with banners and product carousels
- Product listing with search, category filter, sorting and pagination
- Product pages and a cart
- Checkout page with shipping and payment method selection (interface only)
- Blog with MDX posts, served by the app's own API routes
- Login, sign-up and account pages (interface only)

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Motion, Zustand, React Hook Form, Zod

## Run locally

1. Install dependencies: `npm install`
2. Create `.env.local`:

   ```
   NEXT_PUBLIC_BASE_URL=your-products-api-url
   NEXT_PUBLIC_BASE_BLOG_URL=http://localhost:3000
   ```

   Products come from an external API that is not part of this repository. Without it, product lists stay empty.

3. Start the app: `npm run dev`, then open http://localhost:3000
