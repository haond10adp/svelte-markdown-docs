---
title: Folder Structure
description: Understanding the content organization
---

# Folder Structure

This documentation site uses a file-based routing system that automatically generates navigation from your folder structure.

## Organization

Content is organized in numbered folders:

```
content/
├── 10-getting-started/
│   ├── 10-introduction.md
│   └── 20-folder-structure.md
├── 20-guides/
│   ├── 10-writing-markdown.md
│   └── 20-adding-components.md
└── 30-reference/
    └── 10-configuration.md
```

## Naming Convention

### Folders

- Prefix with numbers for ordering (e.g., `10-`, `20-`, `30-`)
- Use kebab-case for folder names
- Number prefix determines the order in navigation

### Files

- Prefix with numbers for ordering within a section
- Use kebab-case for file names
- The `.md` extension is required
- Each file becomes a page in your documentation

## Front Matter

Each markdown file should include front matter:

```markdown
---
title: Page Title
description: Page description for SEO
---
```

The `title` field is used in navigation and page headers.
