<script>
  import { Sun, Moon } from 'lucide-svelte';

  let { theme, toggleTheme } = $props();
</script>

<button
  onclick={toggleTheme}
  class="relative p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
  title="Toggle theme"
>
  <div class="relative w-6 h-6">
    <Sun 
      class="absolute inset-0 text-yellow-500 transition-all duration-300 {theme === 'light' ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'}"
      size={24}
    />
    <Moon 
      class="absolute inset-0 text-blue-400 transition-all duration-300 {theme === 'dark' ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}"
      size={24}
    />
  </div>
</button>
