<script>
  import { BookOpen, AlertTriangle, Lightbulb, Shield } from 'lucide-svelte';

  const tips = [
    {
      icon: Shield,
      title: "Password Length Matters",
      content: "Each additional character exponentially increases security. A 12-character password is vastly more secure than an 8-character one.",
      color: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: AlertTriangle,
      title: "Avoid Common Mistakes",
      content: "Don't use dictionary words, personal information, or predictable patterns. Avoid reusing passwords across multiple accounts.",
      color: "text-orange-600 dark:text-orange-400"
    },
    {
      icon: Lightbulb,
      title: "Randomness is Key",
      content: "Truly random passwords are much harder to crack than human-generated ones. Use a password manager to store complex passwords.",
      color: "text-yellow-600 dark:text-yellow-400"
    },
    {
      icon: BookOpen,
      title: "Best Practices",
      content: "Use unique passwords for each account, enable two-factor authentication, and regularly update passwords for sensitive accounts.",
      color: "text-green-600 dark:text-green-400"
    }
  ];
</script>

<div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 transition-all duration-300">
  <h2 class="text-2xl font-semibold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
    <BookOpen class="text-purple-600 dark:text-purple-400" size={24} />
    Security Tips
  </h2>

  <div class="space-y-6">
    {#each tips as tip}
      <div class="border-l-4 border-gray-200 dark:border-gray-600 pl-4 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-300">
        <div class="flex items-start gap-3">
          <tip.icon class="{tip.color} mt-1 flex-shrink-0" size={20} />
          <div>
            <h3 class="font-semibold text-gray-800 dark:text-white mb-2">{tip.title}</h3>
            <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{tip.content}</p>
          </div>
        </div>
      </div>
    {/each}
  </div>

  <!-- Fun Fact -->
  <div class="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg p-4">
    <h3 class="font-semibold text-gray-800 dark:text-white mb-2 flex items-center gap-2">
      <Lightbulb class="text-purple-600 dark:text-purple-400" size={18} />
      Did You Know?
    </h3>
    <p class="text-sm text-gray-600 dark:text-gray-300">
      A 16-character password with mixed case, numbers, and symbols has over 
      <strong>95^16 possible combinations</strong> - that's more than the number of atoms in the observable universe!
    </p>
  </div>
</div>
