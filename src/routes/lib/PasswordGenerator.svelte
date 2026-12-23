<script>
  import { Copy, RefreshCw } from "@lucide/svelte";

  let {
    password = $bindable(),
    length = $bindable(),
    includeUppercase = $bindable(),
    includeLowercase = $bindable(),
    includeNumbers = $bindable(),
    includeSpecial = $bindable(),
    generatePassword,
    copyToClipboard,
  } = $props();

  let isGenerating = $state(false);

  async function handleGenerate() {
    if (isGenerating) return;
    isGenerating = true;
    setTimeout(() => {
      try {
        generatePassword();
      } finally {
        isGenerating = false;
      }
    }, 200);
  }
</script>

<div
  class="rounded-2xl bg-white p-6 shadow-xl transition-all duration-300 hover:shadow-2xl dark:bg-gray-800"
>
  <h2 class="mb-6 text-2xl font-semibold text-gray-800 dark:text-white">
    Create a password
  </h2>

  <!-- Generated Password Display -->
  <div class="mb-6">
    <label
      for="generated-password"
      class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
    >
      Generated Password
    </label>
    <div class="relative">
      <input
        type="text"
        readonly
        value={password}
        class="w-full rounded-lg border border-gray-300 bg-gray-50 p-4 pr-24 font-mono text-lg transition-all duration-200 focus:border-transparent focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
        placeholder="Your secure password will appear here..."
        id="generated-password"
        autocomplete="off"
        spellcheck="false"
      />
      <div
        class="absolute top-1/2 right-2 flex -translate-y-1/2 transform gap-2"
      >
        <button
          onclick={copyToClipboard}
          type="button"
          aria-label="Copy password"
          disabled={!password}
          class="rounded-md p-2 text-gray-500 transition-colors duration-200 hover:bg-gray-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-blue-400"
          title="Copy to clipboard"
        >
          <Copy size={20} />
        </button>
        <button
          onclick={handleGenerate}
          type="button"
          aria-label="Generate another password"
          disabled={isGenerating}
          class="rounded-md p-2 text-gray-500 transition-all duration-200 hover:bg-gray-100 hover:text-green-600 focus-visible:outline-2 focus-visible:outline-green-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-green-400 {isGenerating
            ? 'animate-spin'
            : ''}"
          title="Generate new password"
        >
          <RefreshCw size={20} />
        </button>
      </div>
    </div>
  </div>

  <!-- Password Length -->
  <div class="mb-6">
    <label
      for="password-length"
      class="mb-2 flex items-center justify-between text-sm font-medium text-gray-700 dark:text-gray-300"
    >
      <span>Password length</span>
      <output
        for="password-length"
        class="font-semibold text-blue-600 dark:text-blue-400"
      >
        {length} characters
      </output>
    </label>
    <input
      type="range"
      min="8"
      max="128"
      bind:value={length}
      class="slider h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 dark:bg-gray-700"
      id="password-length"
      aria-valuetext="{length} characters"
    />
    <div
      class="mt-1 flex justify-between text-xs text-gray-500 dark:text-gray-400"
    >
      <span>8</span>
      <span>128</span>
    </div>
  </div>

  <!-- Character Options -->
  <div class="space-y-4">
    <h3 class="text-lg font-medium text-gray-800 dark:text-white">
      Character Options
    </h3>
    <p class="text-sm text-gray-600 dark:text-gray-300">
      Each password character is selected from the groups you enable. If all
      groups are off, lowercase letters are used.
    </p>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label class="group flex cursor-pointer items-center space-x-3">
        <input
          type="checkbox"
          bind:checked={includeUppercase}
          class="h-5 w-5 rounded border-gray-300 bg-gray-100 text-blue-600 transition-all duration-200 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
          id="uppercase"
        />
        <span
          class="text-gray-700 transition-colors duration-200 group-hover:text-blue-600 dark:text-gray-300 dark:group-hover:text-blue-400"
        >
          Uppercase (A-Z)
        </span>
      </label>

      <label class="group flex cursor-pointer items-center space-x-3">
        <input
          type="checkbox"
          bind:checked={includeLowercase}
          class="h-5 w-5 rounded border-gray-300 bg-gray-100 text-blue-600 transition-all duration-200 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
          id="lowercase"
        />
        <span
          class="text-gray-700 transition-colors duration-200 group-hover:text-blue-600 dark:text-gray-300 dark:group-hover:text-blue-400"
        >
          Lowercase (a-z)
        </span>
      </label>

      <label class="group flex cursor-pointer items-center space-x-3">
        <input
          type="checkbox"
          bind:checked={includeNumbers}
          class="h-5 w-5 rounded border-gray-300 bg-gray-100 text-blue-600 transition-all duration-200 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
          id="numbers"
        />
        <span
          class="text-gray-700 transition-colors duration-200 group-hover:text-blue-600 dark:text-gray-300 dark:group-hover:text-blue-400"
        >
          Numbers (0-9)
        </span>
      </label>

      <label class="group flex cursor-pointer items-center space-x-3">
        <input
          type="checkbox"
          bind:checked={includeSpecial}
          class="h-5 w-5 rounded border-gray-300 bg-gray-100 text-blue-600 transition-all duration-200 focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
          id="special"
        />
        <span
          class="text-gray-700 transition-colors duration-200 group-hover:text-blue-600 dark:text-gray-300 dark:group-hover:text-blue-400"
        >
          Symbols and punctuation
        </span>
      </label>
    </div>
  </div>

  <!-- Generate Button -->
  <button
    onclick={handleGenerate}
    type="button"
    disabled={isGenerating}
    class="mt-6 w-full transform rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-gray-800"
  >
    Generate New Password
  </button>
</div>

<style>
  .slider::-webkit-slider-thumb {
    appearance: none;
    height: 20px;
    width: 20px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
  }

  .slider::-webkit-slider-thumb:hover {
    background: #2563eb;
    transform: scale(1.1);
  }

  .slider::-moz-range-thumb {
    height: 20px;
    width: 20px;
    border-radius: 50%;
    background: #3b82f6;
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
  }

  .slider::-moz-range-thumb:hover {
    background: #2563eb;
    transform: scale(1.1);
  }

  .slider:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 4px;
  }
</style>
