<script>
  import { onMount } from "svelte";
  import PasswordGenerator from "./lib/PasswordGenerator.svelte";
  import ThemeToggle from "./lib/ThemeToggle.svelte";
  import StrengthMeter from "./lib/StrengthMeter.svelte";
  import EducationalTips from "./lib/EducationalTips.svelte";
  import Toast from "./lib/Toast.svelte";
  import {
    generatePassword as createPassword,
    getCharacterPoolSize,
  } from "../lib/password.js";

  let theme = $state("light");
  let showToast = $state(false);
  let toastMessage = $state("");
  let toastType = $state("success");

  // Password generation state
  let password = $state("");
  let length = $state(16);
  let includeUppercase = $state(true);
  let includeLowercase = $state(true);
  let includeNumbers = $state(true);
  let includeSpecial = $state(true);

  // Initialize theme from localStorage
  onMount(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    theme = savedTheme;

    // Apply dark class to html element for Tailwind
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  });

  function toggleTheme() {
    theme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", theme);

    // Apply dark class to html element for Tailwind
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }

  /**
   * @param {string} message
   * @param {"success" | "error"} [type]
   */
  function showToastMessage(message, type = "success") {
    toastMessage = message;
    toastType = type;
    showToast = true;
    setTimeout(() => {
      showToast = false;
    }, 3000);
  }

  function generatePassword() {
    try {
      password = createPassword(length, {
        includeUppercase,
        includeLowercase,
        includeNumbers,
        includeSpecial,
      });
    } catch (error) {
      password = "";
      console.error("Secure password generation failed:", error);
      showToastMessage(
        "Could not generate a secure password in this browser.",
        "error",
      );
    }
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(password);
      showToastMessage("Password copied to clipboard!");
    } catch (error) {
      console.error("Could not copy password to clipboard:", error);
      showToastMessage(
        "Could not copy the password. Check clipboard permissions.",
        "error",
      );
    }
  }

  // Calculate password strength
  /** @param {string} pwd */
  function calculateStrength(pwd) {
    const charsetSize = getCharacterPoolSize({
      includeUppercase,
      includeLowercase,
      includeNumbers,
      includeSpecial,
    });

    const entropy = pwd.length * Math.log2(charsetSize);

    // Estimate crack time (assuming 1 billion guesses per second)
    const possibleCombinations = Math.pow(charsetSize, pwd.length);
    const secondsToCrack = possibleCombinations / (2 * 1000000000); // Average case

    return {
      entropy,
      secondsToCrack,
      score: Math.min(100, entropy),
    };
  }

  $effect(() => {
    generatePassword();
  });

  let strength = $derived(calculateStrength(password));
</script>

<main
  class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 transition-colors duration-300 dark:from-gray-900 dark:to-gray-800"
>
  <div class="container mx-auto max-w-5xl px-4 py-8 sm:py-12">
    <!-- Header -->
    <header class="mb-10 text-center sm:mb-12">
      <div class="mb-6 flex items-center justify-between">
        <span class="hidden w-12 sm:block"></span>
        <h1
          class="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-3xl font-bold text-transparent sm:text-5xl dark:from-blue-400 dark:to-purple-400"
        >
          SecurePass Generator
        </h1>
        <ThemeToggle {theme} {toggleTheme} />
      </div>
      <p class="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
        Create strong, unique passwords with cryptographically secure
        randomness.
      </p>
      <p
        class="mt-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm text-gray-600 shadow-sm dark:bg-gray-800/70 dark:text-gray-300"
      >
        <span class="size-2 rounded-full bg-green-500" aria-hidden="true"
        ></span>
        Generated in your browser. Never sent to a server.
      </p>
    </header>

    <div class="grid gap-6 lg:grid-cols-3 lg:gap-8">
      <!-- Password Generator Section -->
      <div class="space-y-6 lg:col-span-2">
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

        {#if password}
          <StrengthMeter {strength} />
        {:else}
          <div
            class="rounded-2xl bg-white p-6 text-sm text-gray-600 shadow-xl dark:bg-gray-800 dark:text-gray-300"
          >
            A strength estimate will appear after a secure password is
            generated.
          </div>
        {/if}
      </div>

      <!-- Educational Tips Section -->
      <div class="lg:col-span-1">
        <EducationalTips />
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  {#if showToast}
    <Toast message={toastMessage} type={toastType} />
  {/if}
</main>
