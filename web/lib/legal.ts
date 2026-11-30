/**
 * Dane usługodawcy i administratora – wspólne dla regulaminu i polityki prywatności.
 * Wymóg: art. 5 ust. 2 ustawy o świadczeniu usług drogą elektroniczną (adres elektroniczny, imię,
 * nazwisko, miejsce zamieszkania i adres) oraz art. 13 RODO (tożsamość i dane kontaktowe administratora).
 * Na stronie nie piszemy o formie działalności.
 */
export const PROVIDER = {
  name: "Krzysztof Pika",
  street: "ul. Szkolna 25/2",
  postalCity: "64-000 Kościan",
  email: "takzen.app@gmail.com",
  phone: "+48 453 087 529",
  phoneHref: "tel:+48453087529",
} as const;

/** Data wejścia w życie obecnych wersji regulaminu i polityki prywatności. */
export const LEGAL_UPDATED = "30 listopada 2026 r.";
