# GitHub Copilot Instructions for Arilyd and Associates Website

## Project Overview
This is a professional website for Arilyd and Associates, a financial and business consultancy firm based in Ghana. The website showcases their comprehensive business services and expertise.

## Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: npm

## Project Structure
```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Homepage that imports all components
└── components/
    ├── Header.tsx           # Navigation header
    ├── Hero.tsx             # Hero section with CTA
    ├── Services.tsx         # Services showcase
    ├── About.tsx            # About company section
    ├── Contact.tsx          # Contact information and form
    └── Footer.tsx           # Footer with company info
```

## Services Offered
- Company Registration (Local & Foreign)
- Tax Services (Corporate & Personal)
- Accounting & Bookkeeping
- Payroll Management
- Business Development
- Training & Consultancy
- Financial Planning
- Compliance & Regulatory

## Development Guidelines
1. **Responsive Design**: All components should work on mobile, tablet, and desktop
2. **Professional Appearance**: Use clean, modern design principles
3. **Accessibility**: Follow WCAG guidelines
4. **Performance**: Optimize images and use Next.js best practices
5. **SEO**: Include proper meta tags and semantic HTML

## Color Scheme
- Primary: Blue (#3B82F6)
- Secondary: Gray shades
- Accent: Green for success states
- Background: White/Light gray

## Common Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Content Guidelines
- Professional tone throughout
- Emphasize expertise and reliability
- Include clear calls-to-action
- Showcase local Ghana market knowledge
- Highlight international business capabilities
