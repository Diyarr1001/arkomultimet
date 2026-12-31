# ARKO Multimet Website

Corporate website for **ARKO Multimet Private Limited**, a non-ferrous metal casting company based in Kolhapur, Maharashtra.

The site presents the company's profile, manufacturing capabilities, products, industries served, quality standards, infrastructure, careers, and contact information.

## Features

- Responsive, animated pages built with React and Framer Motion
- Company and product information managed from shared data modules
- Detailed product pages using dynamic routes
- Corporate pages for manufacturing, quality, infrastructure, careers, and industries
- Contact, privacy policy, and terms and conditions pages
- Tailwind CSS 4 styling and Lucide icons
- Client-side routing with React Router

## Technology Stack

- React 19
- TypeScript 5.7
- Vite 6
- React Router 7
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production Build

```bash
npm run build
```

The generated production files are placed in `dist/`. The build also prerenders every public route to static HTML for no-JavaScript browsing and search engines.

### Preview the Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/products` | Products |
| `/products/:slug` | Product details |
| `/industries` | Industries served |
| `/manufacturing` | Manufacturing |
| `/quality` | Quality |
| `/infrastructure` | Infrastructure |
| `/careers` | Careers |
| `/contact` | Contact |
| `/admin` | Admin |
| `/privacy-policy` | Privacy policy |
| `/terms-and-conditions` | Terms and conditions |

## Project Structure

```text
src/
  components/       Shared UI and page components
  data/             Company, content, and product data
  hooks/            Reusable React hooks
  pages/            Route-level pages
  App.tsx           Application routes and layout
  index.css         Global styles
  main.tsx          React entry point
public/
  images/           Website image assets
```

## Customization

Company details are stored in `src/data/company.ts`.

Product information is stored in `src/data/productStore.ts`. Shared page content is stored in `src/data/content.ts`.

Images used by the website are located in `public/images/`.

## Company Information

- **Company:** ARKO Multimet Private Limited
- **Activity:** Casting of non-ferrous metals
- **NIC Code:** 24320
- **Address:** Plot No. D-176, Five Star MIDC, Kagal, Kolhapur, Maharashtra - 416216, India
