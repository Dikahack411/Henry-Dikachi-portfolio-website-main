# Henry Dikachi - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This website showcases professional skills, projects, and provides a platform for potential clients and employers to get in touch.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark mode support
- **Responsive Layout**: Fully responsive design that works on all devices
- **Page-based Routing**: Multiple pages using Next.js App Router
- **Server-side Rendering**: Optimized for SEO and performance
- **Interactive Components**: Dynamic forms, filtering, and animations
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Detailed project portfolio with filtering
- **Blog Section**: Blog posts with categories and featured articles
- **Skills Display**: Visual representation of technical skills
- **Social Integration**: Links to professional social profiles

## 📁 Project Structure

```
portfolio-website/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx          # About page
│   │   ├── projects/
│   │   │   └── page.tsx          # Projects page
│   │   ├── blog/
│   │   │   └── page.tsx          # Blog page
│   │   ├── contact/
│   │   │   └── page.tsx          # Contact page
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   └── globals.css           # Global styles
│   └── components/
│       ├── Navigation.tsx        # Navigation component
│       ├── Footer.tsx            # Footer component
│       ├── HeroSection.tsx       # Hero section
│       ├── SkillsSection.tsx     # Skills display
│       └── FeaturedProjects.tsx  # Featured projects
├── public/
│   └── images/                   # Static images
├── package.json
├── tailwind.config.js
└── README.md
```

## 🛠️ Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React**: UI library
- **ESLint**: Code linting
- **PostCSS**: CSS processing

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization

### Personal Information

The following files have been updated with Henry Dikachi's information:

1. **Layout.tsx**: Updated metadata (title, description, keywords)
2. **Navigation.tsx**: Updated name in the navigation
3. **HeroSection.tsx**: Updated name, title, and description
4. **About page**: Ready for experience, education, and personal story updates
5. **Contact page**: Updated contact information
6. **Footer.tsx**: Updated social links and contact details

### Projects

Update the projects in:

- `src/components/FeaturedProjects.tsx`
- `src/app/projects/page.tsx`

### Skills

Modify the skills in `src/components/SkillsSection.tsx`

### Blog Posts

Update the blog posts in `src/app/blog/page.tsx`

## 🎨 Styling

The website uses Tailwind CSS for styling. You can customize:

- Colors: Update the color scheme in `tailwind.config.js`
- Typography: Modify font families and sizes
- Layout: Adjust spacing and grid layouts
- Dark mode: Customize dark mode colors

## 📱 Responsive Design

The website is fully responsive with breakpoints:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The website can be deployed to any platform that supports Next.js:

- **Netlify**: Use the Next.js build command
- **AWS Amplify**: Connect your repository
- **Railway**: Deploy with one click
- **DigitalOcean App Platform**: Simple deployment

### Build for Production

```bash
npm run build
npm start
```

## 🔧 Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Code Structure

- **Components**: Reusable UI components in `src/components/`
- **Pages**: Page components in `src/app/`
- **Styles**: Global styles in `src/app/globals.css`
- **Public**: Static assets in `public/`

## 📊 Performance

The website is optimized for performance with:

- Server-side rendering (SSR)
- Static generation where possible
- Optimized images with Next.js Image component
- Minimal JavaScript bundle
- Efficient CSS with Tailwind

## 🔒 SEO

SEO optimizations include:

- Meta tags and Open Graph data
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images
- Sitemap generation (can be added)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to:

- Open an issue on GitHub
- Contact via the contact form on the website
- Reach out via email

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- The open-source community for inspiration and tools

---

**Happy coding! 🎉**
