<script>
  import { Shield, Clock, Zap } from 'lucide-svelte';

  let { password, strength } = $props();

  function formatTime(seconds) {
    if (seconds < 1) return 'Less than a second';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} years`;
    if (seconds < 31536000000000) return `${Math.round(seconds / 31536000000)} thousand years`;
    if (seconds < 31536000000000000) return `${Math.round(seconds / 31536000000000)} million years`;
    return `${Math.round(seconds / 31536000000000000)} billion years`;
  }

  function getStrengthColor(score) {
    if (score < 25) return 'from-red-500 to-red-600';
    if (score < 50) return 'from-orange-500 to-orange-600';
    if (score < 75) return 'from-yellow-500 to-yellow-600';
    return 'from-green-500 to-green-600';
  }

  function getStrengthLabel(score) {
    if (score < 25) return 'Weak';
    if (score < 50) return 'Fair';
    if (score < 75) return 'Good';
    return 'Strong';
  }

  function getStrengthIcon(score) {
    if (score < 50) return Shield;
    if (score < 75) return Zap;
    return Shield;
  }
</script>

<div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 transition-all duration-300">
  <h2 class="text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
    <Shield class="text-blue-600 dark:text-blue-400" size={24} />
    Password Strength Analysis
  </h2>

  <!-- Strength Meter -->
  <div class="mb-6">
    <div class="flex justify-between items-center mb-2">
      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Strength</span>
      <span class="text-sm font-semibold text-gray-800 dark:text-white">
        {getStrengthLabel(strength.score)}
      </span>
    </div>
    <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
      <div 
        class="h-full bg-gradient-to-r {getStrengthColor(strength.score)} transition-all duration-500 ease-out rounded-full"
        style="width: {strength.score}%"
      ></div>
    </div>
  </div>

  <!-- Metrics -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <div class="flex items-center gap-2 mb-2">
        <Zap class="text-yellow-500" size={20} />
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Entropy</span>
      </div>
      <span class="text-lg font-semibold text-gray-800 dark:text-white">
        {Math.round(strength.entropy)} bits
      </span>
    </div>

    <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
      <div class="flex items-center gap-2 mb-2">
        <Clock class="text-blue-500" size={20} />
        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Crack Time</span>
      </div>
      <span class="text-lg font-semibold text-gray-800 dark:text-white">
        {formatTime(strength.secondsToCrack)}
      </span>
    </div>
  </div>

  <!-- Analysis Details -->
  <div class="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-4">
    <h3 class="font-semibold text-gray-800 dark:text-white mb-2">Analysis</h3>
    <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
      This password has <strong>{Math.round(strength.entropy)} bits of entropy</strong> and would take approximately 
      <strong>{formatTime(strength.secondsToCrack)}</strong> to crack using brute force attacks 
      (assuming 1 billion guesses per second).
    </p>
    
    {#if strength.score < 50}
      <div class="mt-3 p-3 bg-orange-100 dark:bg-orange-900/30 border-l-4 border-orange-500 rounded">
        <p class="text-sm text-orange-800 dark:text-orange-200">
          <strong>Recommendation:</strong> Consider increasing the password length or including more character types for better security.
        </p>
      </div>
    {:else if strength.score >= 75}
      <div class="mt-3 p-3 bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 rounded">
        <p class="text-sm text-green-800 dark:text-green-200">
          <strong>Excellent!</strong> This password provides strong protection against brute force attacks.
        </p>
      </div>
    {/if}
  </div>
</div>
