# AI-Powered Web3 Wallet Landing Page

A modern, accessible landing page for an AI-powered Web3 wallet designed to make cryptocurrency accessible to everyone, including visually impaired users.

## 🚀 Features

- **Modern Design**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **ShadCN Components**: Consistent, accessible UI components
- **Dark/Light Mode**: Full theme switching support with next-themes
- **Responsive Design**: Mobile-first approach with fluid layouts
- **Accessibility First**: Screen reader support, keyboard navigation, and WCAG compliance
- **Smooth Animations**: Framer Motion for engaging micro-interactions
- **Performance Optimized**: Fast loading and excellent Core Web Vitals

## 🎨 Design Highlights

### Sections Included:

1. **Hero Section** - Compelling introduction with key value propositions
2. **Problem Statement** - Highlights current accessibility barriers in crypto
3. **Features Section** - Core AI-powered and accessibility features
4. **How It Works** - Step-by-step user journey
5. **Security Section** - Trust indicators and security certifications
6. **Call-to-Action** - Beta waitlist signup with social proof
7. **FAQ Section** - Common questions with accordion interface
8. **Footer** - Links, social media, and company information

### Key Components:

- Responsive navigation with mobile hamburger menu
- Theme toggle for dark/light mode switching
- Animated cards and sections with scroll-triggered animations
- Accessible form inputs and interactive elements
- Proper semantic HTML structure

## 🛠 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with ShadCN UI components
- **Animations**: Framer Motion
- **Theme Management**: next-themes
- **Icons**: Lucide React
- **Build Tool**: Turbopack

## 🎯 Accessibility Features

- **Keyboard Navigation**: Full keyboard accessibility throughout
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **High Contrast Support**: Dark/light theme with accessible color ratios
- **Focus Management**: Clear focus indicators and logical tab order
- **Alternative Text**: Descriptive alt text for all images and icons
- **Reduced Motion**: Respects user's motion preferences

## 🚀 Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

## 🎨 Theme Configuration

The design system uses CSS custom properties for theming:

- Primary color: Purple (#8B5CF6)
- Secondary color: Blue (#3B82F6)
- Background: Adaptive (white/dark)
- Text: High contrast ratios for accessibility

## 📈 Performance

- **Core Web Vitals**: Optimized for excellent scores
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic route-based code splitting
- **Font Optimization**: Self-hosted fonts with preloading

## 🔧 Development

### Project Structure:

```
/app
  layout.tsx          # Root layout with theme provider
  page.tsx           # Main landing page
  globals.css        # Global styles and theme variables
/components
  /ui                # ShadCN UI components
  /sections          # Page sections (hero, features, etc.)
  site-header.tsx    # Navigation header
  site-footer.tsx    # Page footer
  theme-toggle.tsx   # Dark/light mode toggle
  mobile-nav.tsx     # Mobile navigation menu
```

### Adding New Sections:

1. Create component in `/components/sections/`
2. Import and add to main page layout
3. Update navigation links if needed

## 🌟 Future Enhancements

- [ ] Interactive wallet demo
- [ ] Beta signup form with backend integration
- [ ] Blog/documentation pages
- [ ] Multi-language support
- [ ] Enhanced animations and micro-interactions
- [ ] A/B testing for conversion optimization

## 📄 License

This project is for demonstration purposes as part of the AI-powered Web3 wallet concept.

---

Built with ❤️ for accessibility and inclusion in Web3.
