<script lang="ts">
  import type { Snippet } from 'svelte';
  import NavBar from '$lib/components/NavBar.svelte';
  import '../app.css';

  interface Props {
    data: any;
    children: Snippet;
  }

  let { data, children }: Props = $props();
</script>

<NavBar
  firstPageUrl={data.firstPageUrl}
  contentStructure={data.contentStructure}
/>
{@render children()}
