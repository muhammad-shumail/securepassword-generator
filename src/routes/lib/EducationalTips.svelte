<script>
  import { BookOpen, AlertTriangle, Lightbulb, Shield } from "@lucide/svelte";

  const tips = [
    {
      icon: Shield,
      title: "Length adds search space",
      content:
        "With a fixed character pool, each additional random character multiplies the number of possible passwords by the size of that pool.",
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: AlertTriangle,
      title: "Keep passwords unique",
      content:
        "Use a different password for every account. Avoid personal details and predictable patterns, and let a password manager create and store them.",
      color: "text-orange-600 dark:text-orange-400",
    },
    {
      icon: Lightbulb,
      title: "Randomness matters",
      content:
        "This app uses your browser's Web Crypto API. It does not fall back to a weaker random source if secure randomness is unavailable.",
      color: "text-yellow-600 dark:text-yellow-400",
    },
    {
      icon: BookOpen,
      title: "Protect your accounts",
      content:
        "Turn on multi-factor authentication where available. Change a password if it may have been exposed or compromised; routine forced changes are not a substitute for a strong, unique password.",
      color: "text-green-600 dark:text-green-400",
    },
  ];
</script>

<div
  class="rounded-2xl bg-white p-6 shadow-xl transition-all duration-300 dark:bg-gray-800"
>
  <h2
    class="mb-6 flex items-center gap-2 text-2xl font-semibold text-gray-800 dark:text-white"
  >
    <BookOpen class="text-purple-600 dark:text-purple-400" size={24} />
    Security Tips
  </h2>

  <div class="space-y-6">
    {#each tips as tip}
      <div
        class="border-l-4 border-gray-200 pl-4 transition-colors duration-300 hover:border-blue-500 dark:border-gray-600 dark:hover:border-blue-400"
      >
        <div class="flex items-start gap-3">
          <tip.icon class="{tip.color} mt-1 flex-shrink-0" size={20} />
          <div>
            <h3 class="mb-2 font-semibold text-gray-800 dark:text-white">
              {tip.title}
            </h3>
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {tip.content}
            </p>
          </div>
        </div>
      </div>
    {/each}
  </div>

  <!-- Strength estimate caveat -->
  <div
    class="mt-8 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 p-4 dark:from-purple-900/30 dark:to-pink-900/30"
  >
    <h3
      class="mb-2 flex items-center gap-2 font-semibold text-gray-800 dark:text-white"
    >
      <Lightbulb class="text-purple-600 dark:text-purple-400" size={18} />
      About these estimates
    </h3>
    <p class="text-sm text-gray-600 dark:text-gray-300">
      Entropy assumes each character is chosen independently and uniformly from
      the selected pool. The rating is a heuristic, not a standardized grade.
      Crack time is an illustration, not a promise: attackers use different
      hardware and strategies, and breached passwords can be guessed far sooner.
    </p>
    <a
      class="mt-3 inline-block text-sm font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-100"
      href="https://pages.nist.gov/800-63-4/sp800-63b.html"
      target="_blank"
      rel="noopener noreferrer"
    >
      NIST Digital Identity Guidelines
    </a>
  </div>
</div>
