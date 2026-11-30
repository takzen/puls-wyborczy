import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalCard, LegalList, LegalShell, ProviderBox } from "@/components/Legal";
import { PROVIDER } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Regulamin | Puls Wyborczy",
  description: "Zasady korzystania z serwisu Puls Wyborczy (pulswyborczy.pl): usługodawca, zakres usług, reklamacje.",
};

// Regulamin z art. 8 ustawy o świadczeniu usług drogą elektroniczną. Zmieniając, popraw datę w `lib/legal.ts`.
export default function Terms() {
  return (
    <LegalShell title="Regulamin">
      <LegalCard title="§ 1. Usługodawca">
        <p>
          Regulamin określa zasady korzystania z serwisu <strong className="text-white">pulswyborczy.pl</strong> („Serwis”)
          i jest regulaminem, o którym mowa w art. 8 ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą
          elektroniczną. Usługodawcą („Usługodawca”) jest:
        </p>
        <ProviderBox />
        <p>Regulamin jest dostępny bezpłatnie na tej stronie w formie, która pozwala go pobrać, wydrukować i zapisać.</p>
      </LegalCard>

      <LegalCard title="§ 2. Rodzaje i zakres usług">
        <p>Usługodawca nieodpłatnie udostępnia w Serwisie:</p>
        <LegalList>
          <li>uśrednione poparcie partii z opublikowanych sondaży, z pasmem niepewności i prognozą;</li>
          <li>listę sondaży z odnośnikami do publikacji źródłowych oraz oszacowane efekty pracowni;</li>
          <li>szacunek podziału mandatów i symulator koalicji;</li>
          <li>generator obrazka do udostępnienia, działający w przeglądarce.</li>
        </LegalList>
        <p>Korzystanie z Serwisu nie wymaga konta ani podawania danych. Serwis nie pozwala użytkownikom publikować treści.</p>
      </LegalCard>

      <LegalCard title="§ 3. Wymagania techniczne">
        <p>
          Potrzebne jest urządzenie z dostępem do internetu i aktualna przeglądarka (np. Chrome, Firefox, Safari, Edge) z
          włączoną obsługą JavaScript. Kopiowanie obrazka do schowka zależy od uprawnień przeglądarki.
        </p>
      </LegalCard>

      <LegalCard title="§ 4. Zawarcie i rozwiązanie umowy">
        <p>
          Umowa o korzystanie z Serwisu zostaje zawarta z chwilą jego otwarcia w przeglądarce i rozwiązuje się, gdy
          przestajesz z niego korzystać. Usługodawca może zmieniać funkcje Serwisu lub zakończyć jego udostępnianie.
        </p>
      </LegalCard>

      <LegalCard title="§ 5. Zasady korzystania">
        <p>
          Zakazane jest dostarczanie treści o charakterze bezprawnym, w tym w wiadomościach do Usługodawcy, oraz
          korzystanie z Serwisu w sposób zakłócający jego działanie, w szczególności masowe, automatyczne pobieranie jego
          zasobów.
        </p>
      </LegalCard>

      <LegalCard title="§ 6. Charakter treści">
        <p>
          Wyniki w Serwisie są obliczeniami statystycznymi na opublikowanych sondażach, a nie sondażem ani gwarancją wyniku
          wyborów. Szczegóły, źródła danych i ograniczenia modelu opisuje{" "}
          <Link href="/polityka-prywatnosci" className="underline hover:text-white">
            nota prawna
          </Link>
          . Zestawienie sondaży pochodzi z Wikipedii (licencja CC BY-SA 4.0); kod modelu jest otwarty na licencji MIT.
        </p>
      </LegalCard>

      <LegalCard title="§ 7. Sztuczna inteligencja (AI Act)">
        <p>
          Serwis nie używa modeli generatywnych, czatu ani modeli językowych i nie tworzy treści syntetycznych. Wyniki liczy
          klasyczny model statystyczny, który w ocenie Usługodawcy nie jest systemem sztucznej inteligencji w rozumieniu
          rozporządzenia (UE) 2024/1689 – opis w{" "}
          <Link href="/polityka-prywatnosci" className="underline hover:text-white">
            punkcie 7 polityki prywatności
          </Link>
          .
        </p>
      </LegalCard>

      <LegalCard title="§ 8. Reklamy">
        <p>
          Serwis może wyświetlać reklamy. Obecnie są to statyczne materiały własne, bez sieci reklamowych i narzędzi
          śledzących. Usługodawca nie odpowiada za oferty reklamodawców; umowy z nimi zawierasz bezpośrednio.
        </p>
      </LegalCard>

      <LegalCard title="§ 9. Reklamacje">
        <p>
          Reklamacje dotyczące działania Serwisu możesz składać e-mailem na adres{" "}
          <a href={`mailto:${PROVIDER.email}`} className="underline hover:text-white">
            {PROVIDER.email}
          </a>{" "}
          albo listownie na adres: {PROVIDER.name}, {PROVIDER.street}, {PROVIDER.postalCity}. Opisz problem i podaj adres do
          odpowiedzi. Usługodawca odpowiada w ciągu 14 dni od otrzymania reklamacji. Konsument może też skorzystać z
          bezpłatnej pomocy miejskiego lub powiatowego rzecznika konsumentów.
        </p>
      </LegalCard>

      <LegalCard title="§ 10. Szczególne zagrożenia">
        <p>
          Korzystanie z internetu wiąże się z typowymi zagrożeniami, takimi jak złośliwe oprogramowanie, wyłudzanie danych
          (phishing) czy spam. Usługodawca nigdy nie prosi o hasła ani dane płatnicze. Serwis nie zapisuje niczego na Twoim
          urządzeniu.
        </p>
      </LegalCard>

      <LegalCard title="§ 11. Postanowienia końcowe">
        <p>
          Usługodawca może zmienić Regulamin z ważnych przyczyn, np. zmiany przepisów lub funkcji Serwisu. Nowa wersja
          obowiązuje od daty podanej na górze strony. W sprawach nieuregulowanych stosuje się prawo polskie. Regulamin nie
          ogranicza praw konsumentów wynikających z bezwzględnie obowiązujących przepisów.
        </p>
      </LegalCard>
    </LegalShell>
  );
}
