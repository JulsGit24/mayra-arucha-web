# VA Insurance LLC - Website

This repository contains the source code for the **VA Insurance LLC** website, representing independent insurance agent Mayra Arucha. It is a modern, responsive, and SEO-optimized web application built with React and Vite. The site features information about Medicare, an interactive service map, a floating AI assistant, bilingual support (English/Spanish), and a seamless user experience.

## Features

- **Modern UI & Animations:** Built with Framer Motion, GSAP, and Lenis smooth scrolling for a premium, engaging feel.
- **Bilingual Support:** Fully internationalized with `react-i18next` supporting English and Spanish.
- **Interactive US Map:** Visualizes service areas (Virginia, Maryland, Washington D.C.) using `react-simple-maps`.
- **Floating AI Assistant:** A custom glassmorphism slide-out assistant that responds to insurance inquiries.
- **SEO Optimized:** Metadata, schema markup, and dynamic titles handled via `react-helmet-async`.
- **Responsive Navigation:** Mobile-friendly layouts including integrated sticky action buttons.

## Technologies Used

- **Frameworks & Build Tools:** [React 18](https://reactjs.org/) and [Vite](https://vitejs.dev/)
- **Routing:** [React Router DOM](https://reactrouter.com/)
- **Styling:** Vanilla CSS / [Sass](https://sass-lang.com/) with Lucide React for icons
- **Animations:** [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/)
- **Localization:** [i18next](https://www.i18next.com/)
- **Mapping:** [React Simple Maps](https://www.react-simple-maps.io/)

## Prerequisites

Ensure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/en/) (v16.0.0 or higher recommended)
- `npm` (comes with Node.js) or `yarn`

## Local Development

Follow these steps to run the project locally:

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd MayraArucha
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   If the project requires environment variables (e.g., API keys, email service configs), create a `.env` file based on `.env.example` (if available) and fill in the required values.
   ```bash
   cp .env.example .env
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173/` (or whichever port Vite assigns).

## Building for Production

To create a production-ready build, run:
```bash
npm run build
```
This will compile the application into the `dist/` directory.

To test the production build locally before deploying:
```bash
npm run preview
```

## Deployment

This application is configured for deployment on standard hosting platforms such as **Hostinger**, Netlify, or Vercel. Simply upload the contents of the generated `dist/` folder to your server's public root directory (`public_html` or similar).

## License

All rights reserved to **JCLL_Labs**.
