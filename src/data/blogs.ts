import { BlogType } from "@/types/blog";

export const blogs: BlogType[] = [
 {
  id: "a1b2c3",
  publishedDate: "Nov 10, 2023",
  img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80",
  title: "Getting Started with E-Commerce",
  subTitle:
   "A beginner’s roadmap to launching your online store. This guide covers the essential steps for building your brand and understanding your target audience. Avoid common pitfalls and discover strategies for long-term growth.",
  name: "John Doe",
  description: `
  An introductory guide for new entrepreneurs looking to launch their first online store. Learn the basics of setting up an e-commerce business, from choosing a niche to selecting the right tools. This article covers essential steps for building your brand and understanding your target audience. Discover common pitfalls to avoid and strategies for long-term growth. By the end, you'll have a clear roadmap to kickstart your e-commerce journey with confidence. 
  
  Discover how to craft a compelling value proposition that sets you apart from competitors. Master the fundamentals of online marketing to attract and retain your ideal customers. Understand the importance of analytics and how to use data to drive business decisions. Gain confidence in managing logistics, payments, and customer support for your new store near roadmap to kickstart your e-commerce journey with confidence.
  
  #### 1. Know What You're Selling
  Start with clarity. What are you offering—products, services, or digital goods? Is it something people already want, [or do you need to educate them first?](/) 

  Do your homework:
  - What are similar products priced at?
  - Who’s your competition?
  - Why would someone pick yours over theirs?

  <Quote name="Albert Einstein">
    "You don’t need to have it all figured out to start. Start with what you have, learn as you go, and let progress shape the plan. In e-commerce, action beats perfection—every time."
  </Quote>

  #### 2. Choose Your Business Model 
  
  Common options:
  - **Dropshipping:** No inventory, but thinner margins.
  - **Own Inventory:** More control, better margins, more upfront cost.
  - **Digital Products:** Great margins, but requires content or tools people want.
  - **Subscription:** Predictable revenue if you offer repeat value.
  
  Pick based on your skills, cashflow, and long-term goals.

  #### 3. Pick Your Platform
  
  The popular ones:
  - **Shopify:** Best for most. Easy, scalable, and reliable.
  - **WooCommerce:** WordPress-based, more flexibility, more upkeep.
  - **BigCommerce:** Great for scale and multichannel sales.
  - **Custom Build:** Only if you need something highly specific.
  
  Start simple. Migrate later if needed.

  #### 4. Set Up Your Storefront
  
  Don’t overthink the design. Prioritize clarity:
  - Clean product photos
  - Clear product descriptions
  - Transparent pricing and shipping
  - Mobile-first experience
  - Fast load times

  Add only what’s essential—extra stuff slows you down and confuses buyers.

  #### 5. Sort Out Payments & Shipping
  
  Enable trusted payment methods:
  - Stripe
  - PayPal
  - Apple Pay / Google Pay

  <BlogImg src="https://images.unsplash.com/photo-1726137569906-14f8079861fa?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Some random image"/>

  Shipping? Be clear about:
  - Rates
  - Delivery timelines
  - Return policies
  
  Consider flat rates or free shipping built into the product price.

  #### 6. Build Trust from Day One
  
  You’re new. People don’t know you yet.
  So:
  - Add social proof (testimonials, reviews, IG highlights)
  - Have a real About page
  - Show your face or brand story
  - Use live chat or a chatbot for fast replies

  The more human you feel, the more people trust.
  
  #### 7. Get Traffic That Converts
  
  Start with organic + low-cost marketing:
  - Post regularly on IG/TikTok about your product, process, or results
  - Use email marketing to follow up with visitors and buyers
  - Run small ad tests (Meta, Google) to learn what works

  Don’t aim for viral. Aim for consistent, steady attention.
  
  #### 8. Track What Matters
  
  Don’t just launch and hope.
  Use tools like:
  - Google Analytics
  - Hotjar (to see how people use your site)
  - Shopify reports

  Watch what’s working. Drop what isn’t.
  E-commerce is a game of small, continuous tweaks.
  `,
  tags: [
   "Sell Online",
   "Digital Products",
   "E-commerce Beginner",
   "Shopify Tips",
  ],
 },
 {
  id: "7667shhs",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1740&q=80",
  title: "Mastering Responsive Design",
  subTitle:
   "Techniques and best practices to build websites that look great on every screen size. From media queries to modern CSS, this guide walks through how to design with flexibility, speed, and user experience in mind.",
  name: "Saad Karim",
  description: `A complete guide for web developers aiming to build responsive, mobile-friendly websites. Understand the principles of flexible design, breakpoints, mobile-first workflows, and key tools for testing responsiveness. Learn how to go beyond media queries and build layouts that adapt smoothly across devices.
  
  This post walks you through best practices, modern CSS techniques like \`clamp()\` and \`container queries\`, and common mistakes to avoid. By the end, you'll have a repeatable process for making every project look great—no matter the screen size.
  
  #### 1. Start Mobile-First
  
  Design for the smallest screen first. It forces you to prioritize:
  - Core layout
  - Key content
  - Performance

  Once that works, scale up with media queries.
  
  \`\`\`css
  /* Base styles: Mobile first */
  body {
    font-size: 16px;
  }
  
  /* Scale up for larger screens */
  @media (min-width: 768px) {
    body {
      font-size: 18px;
    }
  }
  \`\`\`
  
  <Quote name="Ethan Marcotte">
    "Responsive design is not a trend — it's a fundamental shift in how we build for the web."
  </Quote>
  
  #### 2. Use Relative Units
  
  Avoid hardcoded pixels.
  Use:
  - \`rem\` for typography
  - \`%\`, \`vw\`, \`vh\` for layout
  - \`clamp()\` for fluid sizing
  
  \`\`\`css
  h1 {
    font-size: clamp(1.5rem, 2vw + 1rem, 3rem);
  }
  \`\`\`
  
  #### 3. Breakpoints That Make Sense
  
  Don’t follow arbitrary device widths.
  Instead, add breakpoints when your layout **breaks**.
  
  Common breakpoints (as a reference):
  - 480px – small phones
  - 768px – tablets
  - 1024px – small laptops
  - 1280px – desktops
  
  But again: base it on your design, not someone else’s template.
  
  #### 4. Modern Layout Tools
  
  Make use of:
  - Flexbox for 1D layout
  - CSS Grid for 2D layout
  - \`minmax()\`, \`auto-fit\`, and \`auto-fill\` for flexible grids
  
  \`\`\`css
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
  }
  \`\`\`
  
  #### 5. Test on Real Devices
  
  Use browser dev tools, but don’t stop there.
  Also test:
  - Your own phone
  - A tablet if possible
  - Screen readers (if accessibility matters)
  
  Tools like:
  - [Responsively App](https://responsively.app/)
  - [BrowserStack](https://www.browserstack.com/)
  - Chrome's device toolbar
  
  <BlogImg src="https://images.unsplash.com/photo-1615800001997-cb9f68304c35?auto=format&fit=crop&w=1740&q=80" alt="Responsive design in action"/>
  
  #### 6. Performance Still Wins
  
  A site that’s responsive but slow = still a bad experience.
  
  Optimize:
  - Images (use \`srcset\`)
  - Fonts (subset, preload)
  - CSS (avoid bloated frameworks)
  
  Use [Lighthouse](https://developers.google.com/web/tools/lighthouse/) to audit.
  
  #### 7. Go Beyond Media Queries
  
  New CSS specs let you target layout context directly:
  - **Container Queries** (CSS now supports them)
  - **Aspect-ratio**
  - **\`:has()\`** pseudo selector for parent-state logic
  
  \`\`\`css
  @container (min-width: 600px) {
    .card {
      flex-direction: row;
    }
  }
  \`\`\`
  
  This is the future of responsive design: based on context, not just screen width.
  
  #### 8. Final Thoughts
  
  Responsive design is a skill.
  It’s not about memorizing breakpoints—it’s about thinking fluidly.
  
  Start small.
  Test often.
  And always design with the end user in mind.
  
  Your sites will look and feel better across the board.
  `,
  tags: [
   "Responsive Design",
   "CSS Tips",
   "Frontend Best Practices",
   "Web Design",
  ],
 },
 {
  id: "6632hhs6",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1740&q=80",
  title: "AI Chatbots for Ecommerce",
  subTitle:
   "How AI chatbots are transforming customer service, increasing conversions, and saving hours of support time for ecommerce businesses.",
  name: "Saad Karim",
  description: `
AI chatbots have moved beyond gimmicks—they're now business-critical tools.
In ecommerce, fast, 24/7 support can be the difference between a sale and an abandoned cart.

This guide breaks down how AI chatbots work, where to deploy them, and how to train them to feel like an extension of your team.

#### 1. Why AI Chatbots Work

They respond instantly, handle repeat questions, and never get tired.
Perfect for:
- Order tracking
- FAQs
- Product suggestions
- Upselling and cross-selling

<Quote name="Fezey Studio">
  "Think of a chatbot as your store’s best rep—on duty 24/7."
</Quote>

#### 2. Where to Use Them

- Website (popup chat, floating button)
- Instagram DMs
- Facebook Messenger
- WhatsApp Business

Each platform reaches your customer where they already spend time.

#### 3. Training Your Bot

Use your own content:
- Past support chats
- Product descriptions
- Brand voice

Our bots at Fezey are custom-trained on this, so they sound natural—not robotic.

#### 4. Making Sales (Not Just Support)

Well-trained bots = better conversions.
Use them to:
- Answer objections in real-time
- Recommend bundles
- Capture emails or phone numbers for abandoned carts

\`\`\`json
{
  "intent": "order_help",
  "response": "Sure! Can you share your order ID so I can check the status?"
}
\`\`\`

#### 5. Metrics That Matter

Track:
- Response rate
- Conversion lift
- Time saved per agent

Tools like Manychat, Intercom, or custom GPT bots give detailed analytics.

<BlogImg src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?auto=format&fit=crop&w=1740&q=80" alt="Ecommerce chatbot interface"/>

#### 6. Costs & ROI

Some tools are free.
But custom-trained bots (like ours) cost ~$399/mo.
Worth it if you’re doing $10k+ in monthly sales.

Why?
- More sales
- Fewer support tickets
- Happier customers

#### 7. Wrap-Up

AI chatbots are no longer optional.
They’re part of the modern ecommerce stack.
Start small. Automate one flow.
Then scale it.
  `,
  tags: ["AI Automation", "Ecommerce Growth", "Chatbots", "Customer Support"],
 },
 // Blog 3
 {
  id: "k92bx7le",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1740&q=80",
  title: "The Power of Visual Hierarchy in Web Design",
  subTitle:
   "Good design isn’t just about colors and fonts. It’s about directing attention. Learn how to use visual hierarchy to guide users and improve UX.",
  name: "Lena James",
  description: `
Design tells a story—even before a user clicks.

#### 1. What is Visual Hierarchy?

It’s the order in which users process content.
Use:
- Size
- Color
- Contrast
- Spacing

to guide them.

<Quote name="Steve Krug">
  "Don't make me think."
</Quote>

#### 2. Headline First, Always

Your H1 should be the loudest voice.
Don’t let it compete with other elements.

#### 3. Make CTAs Pop

Buttons should be:
- High contrast
- Consistent
- Positioned logically

\`\`\`css
.cta {
  background: #111;
  color: white;
  padding: 1rem 2rem;
  border-radius: 6px;
}
\`\`\`

#### 4. Spacing is a Superpower

White space = breathing room.
It creates separation and focus.

#### 5. One Focus Per Section

Don’t crowd multiple ideas into one screen.

<BlogImg src="https://images.unsplash.com/photo-1581276879432-15a76b1f027c?auto=format&fit=crop&w=1740&q=80" alt="Website layout with clear visual hierarchy"/>

#### 6. Typography Rules

Hierarchy isn’t just size.
Use:
- Weight (bold/regular)
- Case (uppercase for impact)
- Style (italic/subtle)

#### 7. Consistency Wins

Make the rules and follow them.
That’s how your site feels polished.

  `,
  tags: ["UI Design", "UX Tips", "Frontend", "Visual Design"],
 },

 // Blog 4
 {
  id: "8px1czr3",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1633307057722-a4740ba0c5d0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  title: "Boosting Web Performance with Lazy Loading",
  subTitle:
   "Speed is currency on the web. Learn how to implement lazy loading to improve page load times and user satisfaction.",
  name: "Jamal Torres",
  description: `
Lazy loading = load content only when needed.
Saves bandwidth. Speeds up page.

#### 1. Why It Matters

Faster sites:
- Rank higher
- Convert better
- Get more engagement

#### 2. How It Works

Instead of loading all images/scripts at once...
You load them **on scroll** or **on interaction**.

#### 3. Native Lazy Loading

It’s built into HTML now:
\`\`\`html
<img src="product.jpg" loading="lazy" alt="Product"/>
\`\`\`

#### 4. Lazy Load Video & Iframes

Same logic applies:
\`\`\`html
<iframe src="video.mp4" loading="lazy"></iframe>
\`\`\`

#### 5. JS-Based Solutions

For more control:
- Lozad.js
- LazyLoad.js

<BlogImg src="https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1740&q=80" alt="Performance optimization graph"/>

#### 6. Watch for SEO Impact

Use fallback content or noscript tags:
\`\`\`html
<noscript>
  <img src="product.jpg" alt="Product"/>
</noscript>
\`\`\`

#### 7. Test Results

Use Lighthouse or WebPageTest to compare performance before/after.

  `,
  tags: ["Web Performance", "Frontend", "SEO", "Lazy Loading"],
 },

 // Blog 5
 {
  id: "p7mx3i2t",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1740645580343-efafff76d4c6?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  title: "Dark Mode Design: Best Practices",
  subTitle:
   "Dark mode is here to stay. Learn how to design dark interfaces that are accessible, readable, and beautiful.",
  name: "Maya Chen",
  description: `
Dark mode isn’t just a trend.
It improves battery life and reduces eye strain.

#### 1. Start With a Color System

Use neutral backgrounds:
- #121212 (Android spec)
- #1e1e1e

Pair with:
- Muted accents
- Soft shadows

#### 2. Don’t Invert Your UI

Reversing colors ≠ good design.
Design specifically for dark mode.

#### 3. Typography Tips

Avoid pure white (#fff).
Use:
- #e0e0e0
- #ccc for secondary

<BlogImg src="https://images.unsplash.com/photo-1617055662219-4ec42b2465d6?auto=format&fit=crop&w=1740&q=80" alt="Dark mode UI"/>

#### 4. Contrast is Critical

Use [WCAG contrast checker](https://webaim.org/resources/contrastchecker/)

#### 5. Icons & Imagery

Use:
- Transparent PNGs
- SVGs with currentColor
- Avoid images with white backgrounds

#### 6. Let Users Toggle

Respect system preferences:
\`\`\`css
@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: #e0e0e0;
  }
}
\`\`\`

  `,
  tags: ["Dark Mode", "UI Design", "Accessibility", "Frontend"],
 },

 // Blog 6
 {
  id: "n5rtvl83",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1740&q=80",
  title: "Design Systems: Build Once, Reuse Forever",
  subTitle:
   "Why modern teams rely on design systems to scale faster, stay consistent, and reduce dev/design waste.",
  name: "Aiden Brooks",
  description: `
Design systems = source of truth.

#### 1. What’s Inside a Design System?

- Color palette
- Typography rules
- Components (buttons, forms, nav)
- Tokens (spacing, shadows)

#### 2. Benefits

- Faster dev
- Consistency
- Easier onboarding
- Better handoffs

<Quote name="Brad Frost">
  "Design systems empower teams to build better products, faster."
</Quote>

#### 3. Tools to Build One

- Figma
- Storybook
- Zeroheight
- Tailwind UI (atomic systems)

<BlogImg src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=1740&q=80" alt="Design system components"/>

#### 4. Keep It Simple

Start with:
- 5–10 reusable components
- Clear naming
- Usage documentation

  `,
  tags: [
   "Design Systems",
   "Component Design",
   "Team Workflow",
   "UI Engineering",
  ],
 },

 // Blog 7
 {
  id: "f0vkg12s",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1740&q=80",
  title: "Intro to Technical SEO for Developers",
  subTitle:
   "What every developer should know about indexing, crawling, and performance when it comes to SEO.",
  name: "Zane Reid",
  description: `
SEO isn’t just for marketers.

#### 1. Crawlability Basics

Check:
- robots.txt
- Sitemap.xml
- Canonical URLs

Use:
\`\`\`html
<link rel="canonical" href="https://yourdomain.com/page"/>
\`\`\`

#### 2. Meta Matters

Set:
- Page titles
- Descriptions
- Open Graph data

#### 3. Speed = Ranking

Use:
- Lazy loading
- Image compression
- Code splitting

Tools:
- Lighthouse
- PageSpeed Insights

<BlogImg src="https://images.unsplash.com/photo-1505666283005-17b1b7c9f5b4?auto=format&fit=crop&w=1740&q=80" alt="SEO audit dashboard"/>

#### 4. Structured Data

Use schema.org for:
- Products
- Articles
- FAQs

#### 5. Mobile-First Indexing

Make sure your mobile version = your desktop one.

  `,
  tags: ["Technical SEO", "Web Dev", "Google Ranking", "Performance"],
 },
 // Blog 8
 {
  id: "z81nb3cf",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1740&q=80",
  title: "How to Write Maintainable CSS",
  subTitle:
   "Messy stylesheets grow fast. Here's how to write CSS that's scalable, readable, and doesn’t come back to haunt you.",
  name: "Tara Mills",
  description: `
Writing CSS is easy.
Maintaining it? Not so much.

#### 1. Use a Naming Convention

BEM, SMACSS, or your own system.
Avoid one-letter class names.

\`\`\`css
.card__title--highlighted {
  color: #f43f5e;
}
\`\`\`

#### 2. Avoid Deep Nesting

Keep selectors flat.
It’s cleaner and performs better.

\`\`\`scss
// Bad
.container .section .box .text {}

// Good
.box-text {}
\`\`\`

#### 3. Group by Component

Don’t dump everything into one file.
Split by UI parts.

<BlogImg src="https://images.unsplash.com/photo-1583225572786-dc896bccb814?auto=format&fit=crop&w=1740&q=80" alt="Organized CSS structure"/>

#### 4. Remove Unused Styles

Use tools like:
- PurgeCSS
- UnCSS

#### 5. Embrace Utility Classes (when it makes sense)

Frameworks like Tailwind aren’t bad if used well.

#### 6. Document Your Styles

Comment why something exists.
Future you will thank you.

  `,
  tags: ["CSS Tips", "Frontend Dev", "Clean Code", "Best Practices"],
 },

 // Blog 9
 {
  id: "vd9k0lqe",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1545997281-2cfe4d4b740f?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  title: "Animation Tips for Delightful UI",
  subTitle:
   "Smooth animations can elevate your UI. But too much can hurt. Here’s how to strike the right balance.",
  name: "Ryan Koh",
  description: `
Animations should feel natural, not distracting.

#### 1. Timing is Everything

Use easing:
- ease-in for entrance
- ease-out for exit
- cubic-bezier for custom polish

\`\`\`css
transition: all 300ms ease-in-out;
\`\`\`

#### 2. Animate Intentionally

Don’t animate just to animate.
Use it to:
- Show change
- Provide feedback
- Guide users

<Quote name="Val Head">
  "Good UI animation is invisible but powerful."
</Quote>

#### 3. Keep It Short

100ms–500ms is the sweet spot.
Anything longer feels laggy.

#### 4. Use Motion Libraries

- Framer Motion (React)
- GSAP (JS)
- Motion One

<BlogImg src="https://images.unsplash.com/photo-1627398242452-8e78fd6a7e42?auto=format&fit=crop&w=1740&q=80" alt="UI motion design"/>

#### 5. Respect Accessibility

Add \`prefers-reduced-motion\` queries:

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
  }
}
\`\`\`

  `,
  tags: ["UI Animation", "UX Design", "Frontend", "Motion"],
 },

 // Blog 10
 {
  id: "krlxq7df",
  publishedDate: "May 26, 2025",
  img: "https://images.unsplash.com/photo-1632304529453-f9338ac1c3e2?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  title: "Building Reusable React Components",
  subTitle:
   "Stop rewriting the same button. Learn how to build flexible, composable components that scale with your app.",
  name: "Elena Novak",
  description: `
Reusable components save time and reduce bugs.

#### 1. Start with Atomic Thinking

Build from:
- Button
- Input
- Card
Then scale up to:
- Forms
- Modals
- Layouts

#### 2. Use Props Wisely

Make components flexible, not bloated.

\`\`\`js
<Button variant="primary" size="lg" disabled>
  Submit
</Button>
\`\`\`

#### 3. Composition > Prop Explosion

Use children and slots instead of 10+ props.

\`\`\`js
<Card>
  <Card.Header />
  <Card.Body />
  <Card.Footer />
</Card>
\`\`\`

#### 4. Document Usage

Use Storybook.
Or just comment well in code.

<BlogImg src="https://images.unsplash.com/photo-1610465293041-65987db58f8f?auto=format&fit=crop&w=1740&q=80" alt="React component structure"/>

#### 5. Avoid Coupling

Components shouldn’t know too much about their parent.

#### 6. Reuse with Intent

Don’t force reuse if it doesn’t simplify things.
Sometimes copy-paste is fine.

  `,
  tags: ["React", "Component Design", "Frontend Dev", "Code Reuse"],
 },
];
