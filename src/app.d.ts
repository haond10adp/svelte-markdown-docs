// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces

// Declare markdown module types
declare module '*.md' {
  import type { ComponentType } from 'svelte';

  const component: ComponentType;
  export default component;

  export const metadata: {
    title?: string;
    description?: string;
    [key: string]: any;
  };
}

declare global {
  namespace App {
    // interface Error {}
    // interface Locals {}
    // interface PageData {}
    // interface PageState {}
    // interface Platform {}
  }
}

// Markdown module declarations
declare module '*.md' {
  import type { ComponentType } from 'svelte';

  const component: ComponentType;
  export default component;

  export const metadata: {
    title?: string;
    description?: string;
    date?: string;
    author?: string;
    tags?: string[];
  };
}

export {};
