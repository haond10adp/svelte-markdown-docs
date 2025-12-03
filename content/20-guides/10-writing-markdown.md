---
title: Writing Markdown
description: Learn how to write effective documentation
---

# Writing Markdown

This site supports standard markdown syntax along with some extended features.

## Headings

Use `#` for headings. The site automatically generates a table of contents from your headings.

```markdown
# Heading 1

## Heading 2

### Heading 3
```

## Text Formatting

- **Bold text** with `**bold**`
- _Italic text_ with `*italic*`
- `Inline code` with backticks

## Lists

### Unordered Lists

- Item 1
- Item 2
  - Nested item
  - Another nested item

### Ordered Lists

1. First item
2. Second item
3. Third item

## Code Blocks

Use triple backticks for code blocks with syntax highlighting:

```javascript
function greet(name) {
  console.log(`Hello, ${name}!`);
}
```

```typescript
interface User {
  name: string;
  age: number;
}
```

## Links and Images

[Link text](https://example.com)

![Alt text](https://via.placeholder.com/400x200)

## Blockquotes

> This is a blockquote.
> It can span multiple lines.

## Tables

| Column 1 | Column 2 | Column 3 |
| -------- | -------- | -------- |
| Data 1   | Data 2   | Data 3   |
| Data 4   | Data 5   | Data 6   |
