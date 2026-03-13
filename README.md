# Arilyd and Associates - Professional Website

A modern, responsive website for Arilyd and Associates, a leading financial and business consultancy firm specializing in comprehensive business solutions.

## About Arilyd and Associates

Arilyd and Associates is a professional consultancy firm offering expert financial and business services. We specialize in helping businesses navigate complex regulatory environments and achieve sustainable growth through strategic planning and compliance management.

## Services

- **Company Registration** - Local and foreign company registration services
- **Tax Services** - Corporate and personal tax planning and compliance
- **Accounting & Bookkeeping** - Professional financial record management
- **Payroll Management** - Comprehensive payroll processing solutions
- **Business Development** - Strategic growth and expansion consulting
- **Training & Consultancy** - Professional development and business training
- **Financial Planning** - Long-term financial strategy and planning
- **Compliance & Regulatory** - Ensuring adherence to local and international regulations

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Arilydassociates
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the application for production
- `npm run start` - Starts the production server
- `npm run lint` - Runs ESLint to check for code issues

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind configuration
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Homepage
└── components/
    ├── Header.tsx           # Navigation header
    ├── Hero.tsx             # Hero section
    ├── Services.tsx         # Services showcase
    ├── About.tsx            # About section
    ├── Contact.tsx          # Contact information
    └── Footer.tsx           # Footer
```

## Features

- ✅ Responsive design for all devices
- ✅ Modern, professional UI
- ✅ Service showcase with detailed descriptions
- ✅ Contact form and information
- ✅ SEO optimized
- ✅ Fast loading with Next.js optimization
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for maintainable styling

## Deployment

The website can be deployed to various platforms:

### Vercel (Recommended for Next.js)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the `out` folder to Netlify
```

### Traditional Hosting
```bash
npm run build
npm run start
```

## Contact

For questions about this website or Arilyd and Associates services:

- **Email**: info@arilydassociates.com
- **Phone**: +233 XX XXX XXXX
- **Address**: Accra, Ghana

## License

This project is proprietary and confidential. All rights reserved by Arilyd and Associates.
