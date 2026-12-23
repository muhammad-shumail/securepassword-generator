<script>
  import { AlertTriangle, CheckCircle } from "@lucide/svelte";

  let { message, type = "success" } = $props();
</script>

<div
  class="animate-in slide-in-from-bottom-2 fixed right-4 bottom-4 z-50 duration-300"
  role={type === "error" ? "alert" : "status"}
>
  <div
    class="{type === 'error'
      ? 'bg-red-600'
      : 'bg-green-600'} flex max-w-sm items-center gap-3 rounded-lg px-6 py-3 text-white shadow-lg"
  >
    {#if type === "error"}
      <AlertTriangle size={20} />
    {:else}
      <CheckCircle size={20} />
    {/if}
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
