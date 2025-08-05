<script>
  import { Copy, RefreshCw } from 'lucide-svelte';

  let { 
    password = $bindable(),
    length = $bindable(),
    includeUppercase = $bindable(),
    includeLowercase = $bindable(),
    includeNumbers = $bindable(),
    includeSpecial = $bindable(),
    generatePassword,
    copyToClipboard
  } = $props();

  let isGenerating = $state(false);

  async function handleGenerate() {
    isGenerating = true;
    // Small delay for animation
    setTimeout(() => {
      generatePassword();
      isGenerating = false;
    }, 200);
  }
</script>

<div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 transition-all duration-300 hover:shadow-2xl">
  <h2 class="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Password Generator</h2>
  
  <!-- Generated Password Display -->
  <div class="mb-6">
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
      Generated Password
    </label>
    <div class="relative">
      <input
        type="text"
        readonly
        value={password}
        class="w-full p-4 pr-24 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg font-mono text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        placeholder="Your secure password will appear here..."
        aria-labelledby="generated-password-label"
        id="generated-password"
      />
      <div class="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-2">
        <button
          onclick={copyToClipboard}
          class="p-2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md"
          title="Copy to clipboard"
        >
          <Copy size={20} />
        </button>
        <button
          onclick={handleGenerate}
          class="p-2 text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-md {isGenerating ? 'animate-spin' : ''}"
          title="Generate new password"
        >
          <RefreshCw size={20} />
        </button>
      </div>
    </div>
  </div>

  <!-- Password Length -->
  <div class="mb-6">
    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
      Password Length: <span class="text-blue-600 dark:text-blue-400 font-semibold">{length}</span>
    </label>
    <input
      type="range"
      min="8"
      max="128"
      bind:value={length}
      class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
      aria-labelledby="password-length-label"
      id="password-length"
    />
    <div class="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
      <span>8</span>
      <span>128</span>
    </div>
  </div>

  <!-- Character Options -->
  <div class="space-y-4">
    <h3 class="text-lg font-medium text-gray-800 dark:text-white">Character Options</h3>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <label class="flex items-center space-x-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={includeUppercase}
          class="w-5 h-5 text-blue-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200"
          aria-labelledby="uppercase-label"
          id="uppercase"
        />
        <span id="uppercase-label" class="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          Uppercase (A-Z)
        </span>
      </label>

      <label class="flex items-center space-x-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={includeLowercase}
          class="w-5 h-5 text-blue-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200"
          aria-labelledby="lowercase-label"
          id="lowercase"
        />
        <span id="lowercase-label" class="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          Lowercase (a-z)
        </span>
      </label>

      <label class="flex items-center space-x-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={includeNumbers}
          class="w-5 h-5 text-blue-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200"
          aria-labelledby="numbers-label"
          id="numbers"
        />
        <span id="numbers-label" class="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          Numbers (0-9)
        </span>
      </label>

      <label class="flex items-center space-x-3 cursor-pointer group">
        <input
          type="checkbox"
          bind:checked={includeSpecial}
          class="w-5 h-5 text-blue-600 bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2 transition-all duration-200"
          aria-labelledby="special-label"
          id="special"
        />
        <span id="special-label" class="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          Special (!@#$%^&*)
        </span>
      </label>
    </div>
  </div>

  <!-- Generate Button -->
  <button
    onclick={handleGenerate}
    class="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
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
</style>
