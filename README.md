# SecurePass Generator

A browser-based password generator built with SvelteKit. Passwords are generated locally with the Web Crypto API using unbiased random selection; the app does not send generated passwords to a server.

## Requirements

- Node.js 22.17 or newer
- pnpm

## Development

```sh
pnpm install
pnpm dev
```

## Checks and production build

```sh
pnpm test
pnpm check
pnpm lint
pnpm build
```

Run the deployed app over HTTPS so the browser can provide Web Crypto and clipboard access. If Web Crypto is unavailable, password generation fails visibly rather than using a weaker random source.

The strength panel is an estimate based on the configured character pool and uniform random selection. The crack-time figure assumes an attacker can make one billion guesses per second; real-world attack speeds, leaked passwords, and rate limits vary.
