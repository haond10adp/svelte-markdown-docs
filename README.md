# Svelte Markdown Documentation Site

A production-ready, generic SvelteKit-based markdown documentation site template with full-text search, auto-generated navigation, and interactive component support. Perfect for creating beautiful documentation sites for any project.

## ✨ Features

- 📝 **Markdown-Based Content** - Write documentation in simple markdown files with frontmatter
- 🔍 **Full-Text Search** - Powered by Pagefind for fast, static search without a backend
- 📱 **Responsive Design** - Mobile-friendly with collapsible navigation and touch-optimized UI
- 🎨 **Custom Components** - Embed interactive Svelte components directly in markdown
- 🧭 **Auto-Generated Navigation** - Automatically builds sidebar navigation from folder structure
- 📑 **Table of Contents** - On-page navigation with smooth scrolling and current section highlighting
- 🎯 **SEO Optimized** - Meta tags, Open Graph, and structured data support
- ⚡ **Static Site** - Pre-rendered for optimal performance and deployment anywhere
- 🎨 **Customizable Styling** - Design tokens and CSS variables for easy theming
- 🔄 **Previous/Next Navigation** - Automatic page controls for better user flow
- 📋 **Copy-to-Clipboard** - Easy code snippet copying
- ⌨️ **Keyboard Shortcuts** - Quick access to search (Ctrl/Cmd+K)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- pnpm, npm, or yarn package manager

### Installation

```bash
# Clone or download this repository
cd svelte-markdown-docs

# Install dependencies
pnpm install
# or npm install
# or yarn install
```

### Development

```bash
# Start the development server
pnpm dev

# Open http://localhost:5173
```

The site will automatically reload as you edit files.

### Building for Production

```bash
# Build the site and generate search index
pnpm build

# Preview the production build locally
pnpm preview
```

The build output will be in the `build/` directory, ready to deploy.

## 📁 Content Organization

Content is organized in the `content/` directory using a numbered folder structure for automatic ordering:

```
content/
├── 10-getting-started/
│   ├── index.md                    # Section landing page
│   ├── 10-introduction.md
│   └── 20-folder-structure.md
├── 20-guides/
│   ├── index.md
│   ├── 10-writing-markdown.md
│   └── 20-adding-components.md
└── 30-reference/
    ├── index.md
    └── 10-configuration.md
```

### Naming Conventions

**Folders:**

- Prefix with numbers (e.g., `10-`, `20-`, `30-`) to control ordering in navigation
- Use kebab-case for folder names
- Each folder becomes a section in the navigation sidebar

**Files:**

- Prefix with numbers (e.g., `10-`, `20-`) for ordering within a section
- Use kebab-case for file names
- Must have `.md` extension
- Each file becomes a page in your documentation

**Index Files:**

- Each section should have an `index.md` file
- Serves as the landing page when clicking a section in the sidebar

### Front Matter

Each markdown file should include front matter metadata:

```markdown
---
title: Your Page Title
description: A brief description for SEO and meta tags
---

# Your Content Here

Write your markdown content below the frontmatter.
```

**Required fields:**

- `title` - The page title (used in browser tab and navigation)
- `description` - Brief description (used for SEO and meta tags)

## 🎨 Custom Components

You can embed Svelte components in your markdown using the double-colon syntax:

```markdown
::Alert{type="info"}
This is an informational alert!
::

::Counter{initialCount=10}
::

::Callout{title="Important"}
Pay attention to this information.
::
```

### Built-in Components

**Alert** - Display colored alert boxes

```markdown
::Alert{type="info"}
Your message here
::
```

Types: `info`, `warning`, `error`, `success`

**Callout** - Highlight important information

```markdown
::Callout{title="Note"}
Important information here
::
```

**Counter** - Interactive counter (example component)

```markdown
::Counter{initialCount=5}
::
```

### Adding Your Own Components

1. **Create the component** in `src/lib/components/mdx/YourComponent.svelte`:

```svelte
<script lang="ts">
  interface Props {
    message: string;
    variant?: 'primary' | 'secondary';
  }

  let { message, variant = 'primary' }: Props = $props();
</script>

<div class="custom-component {variant}">
  {message}
</div>

<style>
  .custom-component {
    padding: 1rem;
    border-radius: 8px;
  }
  .primary {
    background: #e3f2fd;
  }
  .secondary {
    background: #f3e5f5;
  }
</style>
```

2. **Register the component** in `src/lib/components/MarkdownRenderer.svelte`:

```typescript
import YourComponent from './mdx/YourComponent.svelte';

const componentMap: Record<string, any> = {
  Counter,
  Alert,
  Callout,
  YourComponent, // Add your component here
};
```

3. **Use it in markdown**:

```markdown
::YourComponent{message="Hello!" variant="secondary"}
::
```

## 🎨 Customization

### Styling and Theming

The site uses CSS variables for easy theming. Customize these files:

**Design Tokens** (`src/lib/styles/design-tokens.css`)

- Color scheme
- Typography (fonts, sizes, weights)
- Spacing scale
- Border radius
- Shadows

**Global Styles** (`src/app.css`)

- Base element styles
- Global overrides
- Custom CSS utilities

### Branding

**Update Site Name:**

- Edit `src/lib/components/NavBar.svelte` - Change the logo/title
- Edit `src/routes/[section]/[slug]/+page.svelte` - Update page title format

**Add Logo:**

- Place logo image in `static/` folder
- Import and display in `NavBar.svelte`

**Customize Colors:**

- Edit color variables in `src/lib/styles/design-tokens.css`
- Adjust component-specific colors as needed

### Configuration

**Site Configuration:**

- `package.json` - Project name, version, dependencies
- `svelte.config.js` - SvelteKit adapter, prerender settings, paths
- `vite.config.ts` - Vite build configuration

**Base Path** (for subdirectory deployment):
Edit `svelte.config.js`:

```javascript
kit: {
  paths: {
    base: '/your-subdirectory';
  }
}
```

**Navigation:**
Customize the navigation components:

- `src/lib/components/NavBar.svelte` - Top navigation bar
- `src/lib/components/SideBar.svelte` - Sidebar navigation
- `src/lib/components/MobileTOC.svelte` - Mobile table of contents

## 📂 Project Structure

```
svelte-markdown-docs/
├── content/                         # Your markdown documentation
│   ├── 10-getting-started/
│   ├── 20-guides/
│   └── 30-reference/
│
├── src/
│   ├── lib/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── mdx/                 # Custom markdown components
│   │   │   │   ├── Alert.svelte
│   │   │   │   ├── Callout.svelte
│   │   │   │   └── Counter.svelte
│   │   │   ├── MarkdownRenderer.svelte
│   │   │   ├── NavBar.svelte
│   │   │   ├── SideBar.svelte
│   │   │   ├── OnThisPage.svelte
│   │   │   ├── PageControls.svelte
│   │   │   ├── CopySection.svelte
│   │   │   ├── MobileTOC.svelte
│   │   │   └── SearchDropdown.svelte
│   │   ├── styles/                  # Design system and CSS
│   │   │   └── design-tokens.css
│   │   ├── types/                   # TypeScript definitions
│   │   ├── content.ts               # Content API (client-side)
│   │   ├── content-server.ts        # Content reader (server-side)
│   │   ├── markdown-renderer.ts     # Markdown parser with components
│   │   └── slugify.ts               # URL slug generation
│   │
│   ├── routes/                      # SvelteKit routes
│   │   ├── [section]/[slug]/        # Dynamic content pages
│   │   ├── api/content-structure/   # Content structure API
│   │   ├── +layout.svelte           # Root layout
│   │   ├── +layout.server.ts        # Server-side layout logic
│   │   ├── +page.svelte             # Home page
│   │   └── +error.svelte            # Error page
│   │
│   ├── app.css                      # Global styles
│   ├── app.d.ts                     # TypeScript declarations
│   └── app.html                     # HTML template
│
├── static/                          # Static assets (served as-is)
│   └── robots.txt
│
├── package.json                     # Dependencies and scripts
├── svelte.config.js                 # SvelteKit configuration
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite build configuration
├── .gitignore
├── LICENSE                          # MIT License
└── README.md                        # This file
```

## 🛠️ Tech Stack

- **[SvelteKit](https://kit.svelte.dev/)** 2.x - Full-stack framework
- **[Svelte](https://svelte.dev/)** 5 - UI framework with modern runes syntax
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and better DX
- **[Vite](https://vitejs.dev/)** - Lightning-fast build tool
- **[Marked](https://marked.js.org/)** - Markdown parser
- **[Pagefind](https://pagefind.app/)** - Static full-text search
- **pnpm** - Fast, disk space efficient package manager (npm/yarn also supported)

## 📜 Available Scripts

| Command            | Description                                   |
| ------------------ | --------------------------------------------- |
| `pnpm dev`         | Start development server at localhost:5173    |
| `pnpm build`       | Build production site + generate search index |
| `pnpm preview`     | Preview production build locally              |
| `pnpm index`       | Rebuild search index only                     |
| `pnpm check`       | Run TypeScript type checking                  |
| `pnpm check:watch` | Type checking in watch mode                   |

## 🚀 Deployment

The site is pre-rendered as a static site and can be deployed to any static hosting provider:

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your repository in the Vercel dashboard for automatic deployments.

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

Or drag and drop the `build/` folder to Netlify's web interface.

### GitHub Pages

```bash
# Build the site
pnpm build

# Push build folder to gh-pages branch
git subtree push --prefix build origin gh-pages
```

### Cloudflare Pages

Connect your repository and configure:

- **Build command**: `pnpm build`
- **Build output directory**: `build`

### Other Hosts

Simply upload the contents of the `build/` directory to any static web server:

- AWS S3 + CloudFront
- Azure Static Web Apps
- DigitalOcean App Platform
- Any traditional web hosting

**Build settings for all platforms:**

- Build command: `pnpm build` (or `npm run build`)
- Output directory: `build`
- Node version: 18+

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Use a different port
pnpm dev --port 3000
```

### Search Not Working

The search index is generated during the build process:

```bash
# Rebuild to regenerate search index
pnpm build
```

### TypeScript Errors

```bash
# Run type checking
pnpm check

# Fix common issues
pnpm check --fail-on-warnings
```

### Clear Cache and Reinstall

```bash
# Remove generated files and dependencies
rm -rf .svelte-kit node_modules build

# Reinstall
pnpm install
```

### Build Fails

1. Check Node.js version (requires 18+)
2. Verify all markdown files have valid frontmatter
3. Ensure no syntax errors in Svelte components
4. Check build logs for specific error messages

## ✅ Pre-Launch Checklist

### Setup

- [ ] Dependencies installed: `pnpm install`
- [ ] Dev server works: `pnpm dev`
- [ ] Production build succeeds: `pnpm build`
- [ ] No TypeScript errors: `pnpm check`

### Content

- [ ] Replace example content in `content/` directory
- [ ] All markdown files have frontmatter (title, description)
- [ ] Folders use numbered prefixes for ordering
- [ ] Links between pages work correctly
- [ ] Images load properly

### Branding

- [ ] Site name updated in `NavBar.svelte`
- [ ] Page titles customized
- [ ] Colors customized in `design-tokens.css`
- [ ] Logo added (if applicable)

### Search & Navigation

- [ ] Search index builds successfully
- [ ] Search returns relevant results
- [ ] Sidebar navigation renders correctly
- [ ] Mobile menu works
- [ ] Table of contents displays properly

### Testing

- [ ] Test on mobile viewport (< 768px)
- [ ] Test on tablet viewport (768px - 1024px)
- [ ] Test on desktop viewport (> 1024px)
- [ ] No console errors
- [ ] All links work (no 404s)
- [ ] Cross-browser testing (Chrome, Firefox, Safari)

### Deployment

- [ ] Build output tested locally
- [ ] Domain configured
- [ ] SSL certificate active (HTTPS)
- [ ] Live site tested

## 📚 Example Content

The `content/` directory includes example documentation:

- **Getting Started** - Introduction and folder structure guide
- **Guides** - Writing markdown and adding components
- **Reference** - Configuration options

Replace this content with your own documentation while maintaining the folder structure pattern.

## 🤝 Contributing

This is a template project. Feel free to:

- Fork and modify for your needs
- Submit issues for bugs or suggestions
- Create pull requests for improvements
- Share your customizations with the community

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

This template is provided as-is for use in your own projects. Customize and use it however you like!

## 💡 Tips & Best Practices

1. **Content Organization**: Keep related content together in sections
2. **Naming**: Use descriptive, kebab-case names for files and folders
3. **Navigation**: Number prefixes determine order (10, 20, 30, not 1, 2, 3)
4. **Frontmatter**: Always include title and description for SEO
5. **Components**: Keep components simple and reusable
6. **Styling**: Use design tokens for consistency
7. **Testing**: Test on multiple devices and browsers before deployment
8. **Performance**: Optimize images before adding to `static/` folder
9. **Search**: Build regularly to keep search index updated
10. **Version Control**: Commit often with descriptive messages

## 🎯 What's Next?

1. **Customize branding** - Update colors, fonts, and logo
2. **Add your content** - Replace example documentation with yours
3. **Create custom components** - Build interactive elements for your docs
4. **Configure deployment** - Set up continuous deployment with your host
5. **Add analytics** - Track usage with your preferred analytics tool
6. **Enhance SEO** - Add sitemap and submit to search engines
7. **Get feedback** - Share with users and iterate

## 🌟 Features Coming Soon

This template is actively maintained. Future enhancements may include:

- Dark/light theme toggle
- Version selector for documentation
- i18n support for multiple languages
- More built-in components
- Enhanced search with filters
- Code syntax highlighting themes

## 📞 Support

- Check the [example documentation](http://localhost:5173) in the `content/` directory
- Review this README for detailed information
- Search existing issues in the repository
- Create a new issue for bugs or feature requests

---

**Ready to create beautiful documentation?** 🚀

```bash
pnpm install && pnpm dev
```

Happy documenting! 📖✨
