// ====== Higher-order functions ======
export function hasOutOfStock(items) {
  // return Boolean – true om någon produkt är slut i lager
  // använd some()
  return items.some((item) => !item.inStock);
}

export function allAffordable(items, max) {
  // return Boolean – true om alla produkter har pris <= max
  // använd every()
  return items.every((item) => item.price <= max);
}

export function findByTag(items, tag) {
  // return Object | undefined – den första produkt som innehåller taggen, annars undefined
  // använd find()
  return items.find((item) => item.tags.includes(tag));
}

export function totalPrice(items) {
  // return Number – summan av alla product.price
  // använd reduce()
  return items.reduce((sum, item) => sum + item.price, 0);
}

export function sortByName(items, direction = "asc") {
  // return Array – NY array av produkter sorterad på name (asc/desc)
  // använd sort() på en kopia
  return [...items].sort((a, b) => {
    if (a.name < b.name) return direction === "asc" ? -1 : 1;
    if (a.name > b.name) return direction === "asc" ? 1 : -1;
    return 0;
  });
}

// ====== Regex ======
export function extractHashtags(text) {
  // return Array – alla hashtags i texten, t.ex. ["#chas", "#frontend"]
  // använd regex för att hitta hashtags
  return text.match(/#[\p{L}0-9_]+/gu) || [];
}

export function isValidSwedishZip(code) {
  // return Boolean – true om koden är giltigt svenskt postnummer ("12345" eller "123 45")
  // använd regex
  return /^\d{3}\s?\d{2}$/.test(code);
}

export function maskEmails(text) {
  // return String – samma text men med maskerade e-postadresser
  // använd regex för att maskera användardelen (t.ex. u***@chas.se)
  return text.replace(
    /([a-zA-Z0-9._%+-])([a-zA-Z0-9._%+-]*)(@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
    (_, first, rest, domain) => first + "*".repeat(rest.length) + domain
  );
}

// ====== Rekursion ======
export function deepCountTags(items) {
  // return Number – antal taggar totalt, beräknat rekursivt
  if (!Array.isArray(items)) return 0;
  return items.reduce((count, item) => {
    let tagCount = Array.isArray(item.tags) ? item.tags.length : 0;
    return count + tagCount + deepCountTags(item.children || []);
  }, 0);
}

export function factorial(n) {
  // return Number – n! (fakultet av n), beräknat rekursivt
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

export function findByIdRecursive(items, id) {
  // return Object | undefined – produkten med matchande id, annars undefined
  // sök rekursivt
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children) {
      const found = findByIdRecursive(item.children, id);
      if (found) return found;
    }
  }
  return undefined;
}

// ====== Functional programming ======
export function setInStock(items, id, value) {
  // return Array – NY array med produkten uppdaterad (pure function)
  return items.map((item) =>
    item.id === id ? { ...item, inStock: value } : item
  );
}

export function curry(fn) {
  // return Function – curried version av en funktion
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    } else {
      return (...next) => curried(...args, ...next);
    }
  };
}

export const priceAtMost = (max) => (item) => item.price <= max;
// return Function – en predikatfunktion som kan användas i filter()
