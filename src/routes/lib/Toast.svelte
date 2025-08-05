<script>
  import { CheckCircle } from 'lucide-svelte';

  let { message } = $props();
</script>

<div class="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2 duration-300">
  <div class="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 max-w-sm">
    <CheckCircle size={20} />
    <span class="font-medium">{message}</span>
  </div>
</div>

<style>
  @keyframes slide-in-from-bottom-2 {
    from {
      transform: translateY(8px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  .animate-in {
    animation: slide-in-from-bottom-2 0.3s ease-out;
  }
</style>
