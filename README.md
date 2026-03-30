# Shah Faisal Khalil - Full-Stack Web Developer Portfolio

A modern, performant portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)

## 🚀 Features

- ⚡ **Next.js 16** - React framework with SSR/SSG
- 🎨 **Tailwind CSS 4** - Utility-first CSS framework
- 🎯 **TypeScript** - Type-safe development
- 🌓 **Dark Mode** - System theme detection
- 📱 **Responsive** - Mobile-first design
- ♿ **Accessible** - WCAG 2.1 compliant
- 🔍 **SEO Optimized** - Metadata, sitemap, structured data
- 🎭 **shadcn/ui** - Beautiful UI components
- 📊 **Analytics** - Vercel Analytics integration

## 📋 Prerequisites

- Node.js 20+ ([Download](https://nodejs.org/))
- npm, pnpm, or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd b_24wDe1s2cpg-1774874573280
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── sitemap.ts           # Dynamic sitemap
├── components/
│   ├── ui/                  # shadcn/ui components
│   └── theme-provider.tsx   # Theme provider
├── hooks/                   # Custom React hooks
├── lib/                     # Utility functions
├── public/                  # Static assets
├── styles/                  # Additional styles
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
├── next.config.mjs          # Next.js configuration
├── package.json             # Dependencies & scripts
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── robots.txt               # Robots.txt
```

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run type-check` | TypeScript type checking |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Docker

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

### Manual

```bash
npm run build
npm run start
```

## 🎨 Customization

### Update Personal Information

Edit `app/page.tsx` to update:
- Name and title
- Bio and description
- Skills and expertise
- Projects
- Contact information
- Social links

### Theme Configuration

Modify `app/globals.css` to customize:
- Color palette
- Typography
- Spacing
- Border radius
- Shadows

### Add New Pages

```bash
mkdir app/about
touch app/about/page.tsx
```

## 🧪 Testing

```bash
# Unit tests (setup required)
npm run test

# E2E tests (setup required)
npm run test:e2e
```

## 📊 Performance

Current performance metrics (target):

- **Lighthouse Score**: 95+
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

## 🔒 Security

- Security headers configured
- XSS protection enabled
- Content-Type sniffing prevention
- Strict Transport Security (HSTS)

## 📝 License

MIT License - feel free to use this project for your portfolio.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📬 Contact

- **Website**: [shahfaisalkhalil.com](https://shahfaisalkhalil.com)
- **Email**: [your-email@example.com](mailto:your-email@example.com)
- **GitHub**: [@yourusername](https://github.com/yourusername)
- **LinkedIn**: [Your Profile](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vercel](https://vercel.com/)

---

Built with ❤️ by Shah Faisal Khalil
