const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  special: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

const UINT32_RANGE = 0x1_0000_0000;

const DEFAULT_OPTIONS = {
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSpecial: true,
};

/**
 * @typedef {object} PasswordOptions
 * @property {boolean} [includeUppercase]
 * @property {boolean} [includeLowercase]
 * @property {boolean} [includeNumbers]
 * @property {boolean} [includeSpecial]
 */

/** @param {PasswordOptions} [options] */
function getEnabledCharacterSets(options = DEFAULT_OPTIONS) {
  const sets = [];

  if (options.includeUppercase) sets.push(characterSets.uppercase);
  if (options.includeLowercase) sets.push(characterSets.lowercase);
  if (options.includeNumbers) sets.push(characterSets.numbers);
  if (options.includeSpecial) sets.push(characterSets.special);

  return sets.length === 0 ? [characterSets.lowercase] : sets;
}

/** @param {number} max */
function randomIndex(max) {
  const cryptoProvider = globalThis.crypto;
  if (!cryptoProvider || typeof cryptoProvider.getRandomValues !== "function") {
    throw new Error("Web Crypto is unavailable");
  }

  const limit = Math.floor(UINT32_RANGE / max) * max;
  const sample = new Uint32Array(1);

  do {
    cryptoProvider.getRandomValues(sample);
  } while (sample[0] >= limit);

  return sample[0] % max;
}

/** @param {PasswordOptions} [options] */
export function getCharacterPoolSize(options = DEFAULT_OPTIONS) {
  return getEnabledCharacterSets(options).join("").length;
}

/**
 * @param {number} length
 * @param {PasswordOptions} [options]
 */
export function generatePassword(length, options = DEFAULT_OPTIONS) {
  if (!Number.isInteger(length) || length < 1) {
    throw new RangeError("Password length must be a positive integer");
  }

  const sets = getEnabledCharacterSets(options);
  const pool = sets.join("");
  let password = "";
  for (let index = 0; index < length; index += 1) {
    password += pool[randomIndex(pool.length)];
  }
  return password;
}
