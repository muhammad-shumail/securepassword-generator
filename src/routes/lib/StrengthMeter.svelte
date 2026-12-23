<script>
  import { Shield, Clock, Zap } from "@lucide/svelte";

  let { strength } = $props();

  /** @param {number} seconds */
  function formatTime(seconds) {
    if (seconds < 1) return "Less than a second";
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    const years = seconds / 31536000;
    if (years < 1000) return `${Math.round(years)} years`;

    const exponent = Math.floor(Math.log10(years));
    const coefficient = years / 10 ** exponent;
    return `About ${coefficient.toFixed(1)} × 10^${exponent} years`;
  }

  /** @param {number} score */
  function getStrengthColor(score) {
    if (score < 25) return "from-red-500 to-red-600";
    if (score < 50) return "from-orange-500 to-orange-600";
    if (score < 75) return "from-yellow-500 to-yellow-600";
    return "from-green-500 to-green-600";
  }

  /** @param {number} score */
  function getStrengthLabel(score) {
    if (score < 25) return "Weak";
    if (score < 50) return "Fair";
    if (score < 75) return "Good";
    return "Strong";
  }
</script>

<div
  class="rounded-2xl bg-white p-6 shadow-xl transition-all duration-300 dark:bg-gray-800"
>
  <h2
    class="mb-6 flex items-center gap-2 text-2xl font-semibold text-gray-800 dark:text-white"
  >
    <Shield class="text-blue-600 dark:text-blue-400" size={24} />
    Password strength estimate
  </h2>

  <!-- Strength Meter -->
  <div class="mb-6">
    <div class="mb-2 flex items-center justify-between">
      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
        Estimated rating
      </span>
      <span
        class="text-sm font-semibold text-gray-800 dark:text-white"
        aria-live="polite"
      >
        {getStrengthLabel(strength.score)}
      </span>
    </div>
    <div
      class="h-3 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
    >
      <div
        class="h-full bg-gradient-to-r {getStrengthColor(
          strength.score,
        )} rounded-full transition-all duration-500 ease-out"
        style="width: {strength.score}%"
        role="progressbar"
        aria-label="Estimated password strength"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(strength.score)}
      ></div>
    </div>
  </div>

  <!-- Metrics -->
  <div class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
    <div class="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
      <div class="mb-2 flex items-center gap-2">
        <Zap class="text-yellow-500" size={20} />
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
          Estimated entropy
        </span>
      </div>
      <span class="text-lg font-semibold text-gray-800 dark:text-white">
        {Math.round(strength.entropy)} bits
      </span>
    </div>

    <div class="rounded-lg bg-gray-50 p-4 dark:bg-gray-700">
      <div class="mb-2 flex items-center gap-2">
        <Clock class="text-blue-500" size={20} />
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
          Estimated crack time
        </span>
      </div>
      <span class="text-lg font-semibold text-gray-800 dark:text-white">
        {formatTime(strength.secondsToCrack)}
      </span>
    </div>
  </div>

  <!-- Analysis Details -->
  <div
    class="rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 p-4 dark:from-gray-700 dark:to-gray-600"
  >
    <h3 class="mb-2 font-semibold text-gray-800 dark:text-white">Analysis</h3>
    <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
      Based on uniform random selection from the chosen character pool, this
      password has an estimated
      <strong>{Math.round(strength.entropy)} bits of entropy</strong>. The time
      estimate assumes 1 billion guesses per second and an average exhaustive
      search; actual attack speeds and strategies vary.
    </p>

    {#if strength.score < 50}
      <div
        class="mt-3 rounded border-l-4 border-orange-500 bg-orange-100 p-3 dark:bg-orange-900/30"
      >
        <p class="text-sm text-orange-800 dark:text-orange-200">
          <strong>Recommendation:</strong> Consider increasing the password length
          or including more character types for better security.
        </p>
      </div>
    {:else if strength.score >= 75}
      <div
        class="mt-3 rounded border-l-4 border-green-500 bg-green-100 p-3 dark:bg-green-900/30"
      >
        <p class="text-sm text-green-800 dark:text-green-200">
          <strong>High estimated strength.</strong> Keep it unique and store it in
          a password manager.
        </p>
      </div>
    {/if}
  </div>
</div>
