---
title: Getting Started
description: Learn how to use this documentation site template
---

# Getting Started

Welcome to your new documentation site! This template provides a complete markdown-based documentation system with the following features:

## Features

- 📝 **Markdown Support**: Write your documentation in simple markdown files
- 🔍 **Full-text Search**: Powered by Pagefind for fast static search
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🎨 **Custom Components**: Embed interactive components in your markdown
- 🧭 **Auto Navigation**: Automatically generated from your folder structure
- 📑 **Table of Contents**: On-page navigation for easy browsing

## Quick Start

1. Add your markdown files to the `content/` directory
2. Organize them in numbered folders (e.g., `10-getting-started/`, `20-guides/`)
3. Run `npm run dev` to start the development server
4. Build with `npm run build` for production

## Writing Content

Create markdown files with frontmatter:

```markdown
---
title: Your Page Title
description: A brief description
---

# Your Content Here

Write your documentation using standard markdown syntax.
```

## Custom Components

You can use custom components in your markdown:

::Alert{type="info"}
This is an informational alert!
::

::Counter{initialCount=5}
::

See the Components section for more examples.
