import assert from "node:assert/strict";
import { test } from "node:test";
import { generatePassword, getCharacterPoolSize } from "./password.js";

/**
 * @param {{ getRandomValues: (array: Uint32Array) => Uint32Array } | undefined} cryptoProvider
 * @param {() => void} callback
 */
function withCrypto(cryptoProvider, callback) {
  const originalDescriptor = Object.getOwnPropertyDescriptor(
    globalThis,
    "crypto",
  );
  if (!originalDescriptor)
    throw new Error("Global crypto descriptor is unavailable");

  Object.defineProperty(globalThis, "crypto", {
    configurable: true,
    value: cryptoProvider,
  });

  try {
    callback();
  } finally {
    Object.defineProperty(globalThis, "crypto", originalDescriptor);
  }
}

test("rejects out-of-range random samples instead of introducing modulo bias", () => {
  let calls = 0;
  withCrypto(
    {
      getRandomValues(array) {
        calls += 1;
        array[0] = calls === 1 ? 0xffffffff : 0;
        return array;
      },
    },
    () => {
      assert.equal(
        generatePassword(1, {
          includeUppercase: false,
          includeLowercase: true,
          includeNumbers: false,
          includeSpecial: false,
        }),
        "a",
      );
      assert.equal(calls, 2);
    },
  );
});

test("selects only from the enabled character sets", () => {
  withCrypto(
    {
      getRandomValues(array) {
        array[0] = 30;
        return array;
      },
    },
    () => {
      const password = generatePassword(12, {
        includeUppercase: false,
        includeLowercase: true,
        includeNumbers: false,
        includeSpecial: false,
      });
      assert.equal(password.length, 12);
      assert.match(password, /^[a-z]+$/);
    },
  );
});

test("fails closed when Web Crypto is unavailable", () => {
  withCrypto(undefined, () => {
    assert.throws(() => generatePassword(16), /Web Crypto is unavailable/);
  });
});

test("falls back to lowercase when no character sets are selected", () => {
  withCrypto(
    {
      getRandomValues(array) {
        array[0] = 0;
        return array;
      },
    },
    () => {
      const options = {
        includeUppercase: false,
        includeLowercase: false,
        includeNumbers: false,
        includeSpecial: false,
      };
      const password = generatePassword(8, options);
      assert.match(password, /^[a-z]{8}$/);
      assert.equal(getCharacterPoolSize(options), 26);
    },
  );
});

test("rejects invalid lengths", () => {
  assert.throws(() => generatePassword(0), RangeError);
  assert.throws(() => generatePassword(-1), RangeError);
});
