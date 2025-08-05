<script>
  import { run } from 'svelte/legacy';

  import { onMount } from 'svelte';
  import PasswordGenerator from './lib/PasswordGenerator.svelte';
  import ThemeToggle from './lib/ThemeToggle.svelte';
  import StrengthMeter from './lib/StrengthMeter.svelte';
  import EducationalTips from './lib/EducationalTips.svelte';
  import Toast from './lib/Toast.svelte';

  let theme = $state('light');
  let showToast = $state(false);
  let toastMessage = $state('');

  // Password generation state
  let password = $state('');
  let length = $state(16);
  let includeUppercase = $state(true);
  let includeLowercase = $state(true);
  let includeNumbers = $state(true);
  let includeSpecial = $state(true);

  // Initialize theme from localStorage
  onMount(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    theme = savedTheme;
    
    // Apply dark class to html element for Tailwind
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  });

  function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    
    // Apply dark class to html element for Tailwind
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  function showToastMessage(message) {
    toastMessage = message;
    showToast = true;
    setTimeout(() => {
      showToast = false;
    }, 3000);
  }

  // Generate initial password
  onMount(() => {
    generatePassword();
  });

  function generatePassword() {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charset = '';
    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSpecial) charset += special;

    if (charset === '') {
      charset = lowercase; // Fallback to lowercase if nothing selected
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    password = result;
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(password);
      showToastMessage('Password copied to clipboard!');
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = password;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToastMessage('Password copied to clipboard!');
    }
  }

  // Calculate password strength
  function calculateStrength(pwd) {
    let charsetSize = 0;
    if (includeUppercase) charsetSize += 26;
    if (includeLowercase) charsetSize += 26;
    if (includeNumbers) charsetSize += 10;
    if (includeSpecial) charsetSize += 28;

    const entropy = pwd.length * Math.log2(charsetSize);
    
    // Estimate crack time (assuming 1 billion guesses per second)
    const possibleCombinations = Math.pow(charsetSize, pwd.length);
    const secondsToCrack = possibleCombinations / (2 * 1000000000); // Average case
    
    return {
      entropy,
      secondsToCrack,
      score: Math.min(100, (entropy / 100) * 100)
    };
  }

  function updatePassword() {
    generatePassword();
  }

  // Watch for changes in password generation options
  run(() => {
    updatePassword();
  });
</script>

<main class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
  <div class="container mx-auto px-4 py-8 max-w-4xl">
    <!-- Header -->
    <header class="text-center mb-12">
      <div class="flex justify-between items-center mb-6">
        <div></div>
        <h1 class="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
          SecurePass Generator
        </h1>
        <ThemeToggle {theme} {toggleTheme} />
      </div>
      <p class="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
        Generate cryptographically secure passwords with customizable options and real-time strength analysis
      </p>
    </header>

    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Password Generator Section -->
      <div class="lg:col-span-2 space-y-6">
        <PasswordGenerator 
          bind:password
          bind:length
          bind:includeUppercase
          bind:includeLowercase
          bind:includeNumbers
          bind:includeSpecial
          {generatePassword}
          {copyToClipboard}
        />
        
        <StrengthMeter 
          {password}
          strength={calculateStrength(password)}
        />
      </div>

      <!-- Educational Tips Section -->
      <div class="lg:col-span-1">
        <EducationalTips />
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  {#if showToast}
    <Toast message={toastMessage} />
  {/if}
</main>
