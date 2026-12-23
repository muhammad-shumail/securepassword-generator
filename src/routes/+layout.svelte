<script lang="ts">
  import "../app.css";

  let { children } = $props();
</script>

<svelte:head>
  <title>SecurePass Generator</title>
  <meta
    name="description"
    content="Generate strong passwords locally with cryptographically secure randomness."
  />
</svelte:head>

{@render children()}
