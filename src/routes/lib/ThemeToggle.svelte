<script>
  import { Sun, Moon } from "@lucide/svelte";

  let { theme, toggleTheme } = $props();
</script>

<button
  onclick={toggleTheme}
  type="button"
  aria-label="Toggle color theme"
  class="relative transform rounded-full bg-white p-3 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:bg-gray-800 dark:focus:ring-offset-gray-900"
  title="Toggle theme"
>
  <div class="relative h-6 w-6">
    <Sun
      class="absolute inset-0 text-yellow-500 transition-all duration-300 {theme ===
      'light'
        ? 'rotate-0 opacity-100'
        : 'rotate-180 opacity-0'}"
      size={24}
    />
    <Moon
      class="absolute inset-0 text-blue-400 transition-all duration-300 {theme ===
      'dark'
        ? 'rotate-0 opacity-100'
        : '-rotate-180 opacity-0'}"
      size={24}
    />
  </div>
</button>
