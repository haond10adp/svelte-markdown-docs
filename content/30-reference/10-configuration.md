---
title: Configuration
description: Configure your documentation site
---

# Configuration

Customize your documentation site through various configuration files.

## Site Configuration

### `svelte.config.js`

The main SvelteKit configuration file:

```javascript
import adapter from '@sveltejs/adapter-static';

const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
    }),
    prerender: {
      entries: ['*'],
    },
  },
};
```

### `vite.config.ts`

Vite build configuration:

```typescript
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
});
```

## Styling

Customize the appearance by editing:

- `src/app.css` - Global styles
- `src/lib/styles/design-tokens.css` - Design system tokens

## Search Configuration

The search is powered by Pagefind. It's automatically built when you run:

```bash
npm run build
```

To manually rebuild the search index:

```bash
npm run index
```

## Navigation

Navigation is automatically generated from your `content/` folder structure. No configuration needed!

The system:

- Reads folder names for section titles
- Orders sections and pages by numeric prefixes
- Generates clean URLs without numeric prefixes
