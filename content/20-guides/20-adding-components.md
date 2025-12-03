---
title: Adding Components
description: How to add interactive components to your markdown
---

# Adding Components

You can embed interactive Svelte components directly in your markdown files.

## Component Syntax

Use the double-colon syntax to embed components:

```markdown
::ComponentName{prop1="value" prop2=123}
Optional content here
::
```

## Available Components

### Alert

Display informative alerts in different styles:

::Alert{type="info"}
This is an informational alert.
::

::Alert{type="warning"}
This is a warning alert.
::

::Alert{type="error"}
This is an error alert.
::

::Alert{type="success"}
This is a success alert.
::

### Callout

Highlight important information:

::Callout{title="Important Note"}
This is a callout box that can contain any markdown content.
::

### Counter

An interactive counter example:

::Counter{initialCount=0}
::

::Counter{initialCount=10}
::

## Creating Custom Components

To add your own components:

1. Create a Svelte component in `src/lib/components/mdx/`
2. Import it in `MarkdownRenderer.svelte`
3. Add it to the `componentMap` object
4. Use it in your markdown with the `::ComponentName` syntax

Example component (`MyComponent.svelte`):

```svelte
<script lang="ts">
  interface Props {
    title: string;
    message?: string;
  }

  let { title, message = "Hello!" }: Props = $props();
</script>

<div class="my-component">
  <h3>{title}</h3>
  <p>{message}</p>
</div>

<style>
  .my-component {
    padding: 1rem;
    border: 2px solid #ccc;
    border-radius: 8px;
  }
</style>
```

Then use it in markdown:

```markdown
::MyComponent{title="Custom Component" message="This is amazing!"}
::
```
