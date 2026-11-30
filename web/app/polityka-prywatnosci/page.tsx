import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Server, Cookie, Scale, Mail } from "lucide-react";
import { LegalCard, LegalList, LegalShell, MailButton, ProviderBox } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Polityka prywatności i nota prawna | Puls Wyborczy",
  description: "Zasady prywatności, ochrony danych oraz nota prawna serwisu Puls Wyborczy (pulswyborczy.pl).",
  // Indexed on purpose: this page carries the GDPR notice and the AI Act disclosure.
  // Hiding a transparency notice from crawlers works against us.
  robots: {
    index: true,
    follow: true,
  },
};

// Treść opisuje stan faktyczny (sprawdzony 30.11.2026): brak ciasteczek i pamięci lokalnej, brak
// zasobów z obcych domen, czcionki systemowe, model liczony tylko z sondaży i wyników wyborów.
// Przy każdej funkcji, która przetwarza dane, zaktualizuj tę stronę i datę w `lib/legal.ts`.
export default function PrivacyPolicy() {
  return (
    <LegalShell title="Polityka prywatności i nota prawna">
      <LegalCard title="1. Administrator danych osobowych" icon={<ShieldCheck className="h-6 w-6 text-emerald-400 flex-shrink-0" />}>
        <p>
          Administratorem danych związanych z działaniem serwisu <strong>Puls Wyborczy</strong> (
          <strong className="text-white">pulswyborczy.pl</strong>) jest:
        </p>
        <ProviderBox />
        <p>
          W sprawach dotyczących danych osobowych, działania serwisu lub pytań technicznych napisz e-mailem albo
          listownie na adres powyżej. Administrator nie wyznaczył inspektora ochrony danych.
        </p>
        <div className="pt-2">
          <MailButton />
        </div>
      </LegalCard>

      <LegalCard title="2. Brak ciasteczek i narzędzi śledzących" icon={<Cookie className="h-6 w-6 text-[#d97706] flex-shrink-0" />}>
        <LegalList>
          <li>
            Serwis <strong className="text-white">nie zapisuje</strong> w przeglądarce żadnych plików cookies ani danych w
            pamięci lokalnej (localStorage, sessionStorage).
          </li>
          <li>
            Serwis <strong className="text-white">nie instaluje</strong> pikseli marketingowych (Meta Pixel, TikTok Pixel,
            Google Ads) ani statystyk odwiedzin.
          </li>
          <li>
            Serwis <strong className="text-white">nie korzysta</strong> z narzędzi rejestrujących zachowanie czy ruch
            kursora (takich jak Hotjar czy Clarity).
          </li>
          <li>
            Serwis <strong className="text-white">nie profiluje</strong> użytkowników i nie targetuje reklam.
          </li>
          <li>Ponieważ nic nie jest zapisywane na Twoim urządzeniu, nie ma tu banera zgody na ciasteczka.</li>
          <li>
            Obrazek do udostępnienia powstaje w Twojej przeglądarce i nie jest wysyłany na serwer. Czcionki są
            systemowe – strona nie łączy się z Google Fonts ani innymi dostawcami.
          </li>
        </LegalList>
        <div className="mt-4 rounded-xl border border-slate-700 bg-slate-800/50 p-5 text-base sm:text-lg">
          <p>
            <strong className="text-white">Reklamy.</strong> Serwis może wyświetlać reklamy i treści sponsorowane. Obecnie
            są to <strong className="text-white">statyczne materiały własne</strong> – nie korzystamy z zewnętrznej sieci
            reklamowej, więc powyższe punkty obowiązują bez wyjątku.
          </p>
          <p className="mt-3">
            Gdyby to się zmieniło, <strong className="text-white">zaktualizujemy tę politykę przed uruchomieniem takich
            reklam</strong> i – jeśli będą wymagać cookies lub profilowania – wdrożymy mechanizm zgody zgodny z RODO i
            ustawą Prawo komunikacji elektronicznej (art. 399).
          </p>
        </div>
      </LegalCard>

      <LegalCard title="3. Hosting i logi serwera" icon={<Server className="h-6 w-6 text-blue-400 flex-shrink-0" />}>
        <p>
          Stronę dostarcza Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA) przez sieć serwerów, z których
          odpowiada ten najbliższy odwiedzającemu (dla Polski zwykle serwer w Sztokholmie). Przy każdym wejściu Vercel
          automatycznie zapisuje dane techniczne: adres IP, datę i godzinę, adres otwieranej podstrony i informacje o
          przeglądarce.
        </p>
        <p>
          Dane służą wyłącznie do dostarczenia strony, jej zabezpieczenia (m.in. przed atakami DDoS) i wykrywania błędów.
          Podstawą prawną jest prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO). Logi są
          przechowywane przez okres ustalony przez Vercel; administrator ich nie pobiera, nie łączy z innymi danymi i nie
          przekazuje nikomu w celach komercyjnych.
        </p>
        <p>
          Vercel przetwarza dane także w Stanach Zjednoczonych. Podstawą tego przekazania jest decyzja Komisji
          Europejskiej z 10 lipca 2023 r. stwierdzająca odpowiedni stopień ochrony w ramach EU-U.S. Data Privacy
          Framework – Vercel Inc. ma certyfikat tego programu (
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            polityka prywatności Vercel
          </a>
          ).
        </p>
      </LegalCard>

      <LegalCard title="4. Kontakt e-mailowy i linki zewnętrzne" icon={<Mail className="h-6 w-6 text-emerald-400 flex-shrink-0" />}>
        <p>
          Jeśli do nas napiszesz, przetwarzamy Twój adres e-mail i treść wiadomości, żeby odpowiedzieć i rozpatrzyć
          sprawę – na podstawie prawnie uzasadnionego interesu administratora (art. 6 ust. 1 lit. f RODO), a przy
          reklamacji także obowiązku prawnego (lit. c). Dane przechowujemy do zakończenia sprawy, a potem do upływu
          terminu przedawnienia ewentualnych roszczeń. Poczta działa w usłudze Gmail firmy Google LLC (USA), która ma
          certyfikat EU-U.S. Data Privacy Framework.
        </p>
        <p>
          Przy sondażach są linki do publikacji źródłowych, a w stopce i panelu bocznym – do innych stron. Dopóki w nie
          nie klikniesz, nic nie jest im przekazywane; po przejściu obowiązują polityki prywatności tych stron. To samo
          dotyczy przycisku udostępniania w serwisie X.
        </p>
      </LegalCard>

      <LegalCard title="5. Prawa użytkownika (RODO)" icon={<ShieldCheck className="h-6 w-6 text-emerald-400 flex-shrink-0" />}>
        <p>
          Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia i ograniczenia przetwarzania, a także prawo
          sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie (art. 15–18 i 21 RODO). Bez dodatkowych
          informacji od Ciebie administrator nie jest w stanie powiązać wpisów w logach serwera z konkretną osobą (art. 11
          RODO).
        </p>
        <p>
          Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa,{" "}
          <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            uodo.gov.pl
          </a>
          ). Zasady korzystania z serwisu opisuje{" "}
          <Link href="/regulamin" className="underline hover:text-white">
            regulamin
          </Link>
          .
        </p>
      </LegalCard>

      <LegalCard title="6. Nota prawna" icon={<Scale className="h-6 w-6 text-purple-400 flex-shrink-0" />}>
        <p>
          Wszystkie wykresy, estymacje poparcia, pasma kwantylowe (p10–p90) oraz szacunki mandatów prezentowane w serwisie{" "}
          <strong>Puls Wyborczy</strong> mają charakter <strong className="text-white">wyłącznie analityczno-badawczy i
          edukacyjny</strong>:
        </p>
        <LegalList>
          <li>
            <strong>Źródła danych:</strong> Serwis agreguje <strong className="text-white">opublikowane sondaże</strong>{" "}
            polskich pracowni badawczych (m.in. CBOS, IBRiS, United Surveys, Pollster, Opinia24, OGB, Research Partner,
            Social Changes, IPSOS) oraz oficjalne wyniki wyborów. Zestawienie sondaży pobieramy z artykułu{" "}
            <em>„Opinion polling for the next Polish parliamentary election”</em> w Wikipedii (licencja CC BY-SA 4.0).
            Przy każdym sondażu na stronie głównej podajemy pracownię, liczebność próby i odnośnik do publikacji źródłowej.
          </li>
          <li>
            <strong>Czym serwis nie jest:</strong> Puls Wyborczy <strong className="text-white">nie prowadzi własnych
            badań opinii</strong> i nie zleca ich pracowniom. Prezentowane wartości są wynikiem obliczeń statystycznych na
            cudzych, opublikowanych sondażach – nie są sondażem, badaniem socjologicznym w rozumieniu prawa prasowego ani
            gwarancją przyszłego wyniku wyborów.
          </li>
          <li>
            <strong>Odchylenia pracowni:</strong> Publikowane „efekty pracowni” to <strong className="text-white">wyniki
            estymacji statystycznej</strong>, mierzące odchylenie danej pracowni względem średniej z pozostałych. Nie są
            zarzutem błędu metodologicznego ani oceną rzetelności którejkolwiek pracowni – różnice w wynikach wynikają z
            odmiennych, legalnych i jawnych metodologii (sposób zadawania pytań, ważenie, traktowanie osób
            niezdecydowanych).
          </li>
          <li>
            <strong>Brak skutków prawnych:</strong> Model nie podejmuje żadnych zautomatyzowanych decyzji wywołujących
            skutki prawne wobec osób fizycznych.
          </li>
          <li>
            <strong>Wyłączenie odpowiedzialności:</strong> Administrator nie odpowiada za decyzje polityczne, inwestycyjne
            czy społeczne podejmowane na podstawie prezentowanych wyliczeń.
          </li>
        </LegalList>
      </LegalCard>

      <LegalCard
        title="7. Przejrzystość modelu i AI Act (rozporządzenie UE 2024/1689)"
        icon={<Scale className="h-6 w-6 text-emerald-400 flex-shrink-0" />}
      >
        <p>
          Serwis <strong className="text-white">nie używa modelu generatywnego</strong> ani modelu językowego i nie tworzy
          treści syntetycznych – liczby powstają z jawnego modelu statystycznego opisanego poniżej.
        </p>
        <LegalList>
          <li>
            <strong>Nazwa i rodzaj modelu:</strong> Agregator sondaży – model przestrzeni stanów (transformata additive
            log-ratio, filtr i wygładzanie Kalmana). Efekty pracowni, zmienność poparcia i skala błędu pomiaru są
            estymowane metodą największej wiarygodności z danych sondażowych.
          </li>
          <li>
            <strong>Status w AI Act:</strong> W ocenie usługodawcy model nie jest systemem sztucznej inteligencji w
            rozumieniu art. 3 pkt 1 AI Act. To klasyczna metoda statystyczna (filtr Kalmana i estymacja największej
            wiarygodności), a prognoza jest ekstrapolacją błądzenia losowego – wytyczne Komisji Europejskiej w sprawie
            definicji systemu AI wyłączają z niej metody optymalizacji matematycznej i proste systemy predykcyjne.
          </li>
          <li>
            <strong>Wybory a wysokie ryzyko:</strong> Serwis nie jest przeznaczony do wywierania wpływu na wynik wyborów
            ani na zachowania wyborców (załącznik III pkt 8 lit. b AI Act): publikuje jednakowy dla wszystkich obraz
            opublikowanych sondaży, nie kieruje treści do wybranych osób, nie zbiera danych o odwiedzających i nikogo nie
            profiluje.
          </li>
          <li>
            <strong>Kod źródłowy:</strong> Otwarty, na licencji MIT – metodę można niezależnie sprawdzić i odtworzyć.
          </li>
          <li>
            <strong>Prowadzący serwis:</strong> Krzysztof Pika (dane w punkcie 1).
          </li>
          <li>
            <strong>Przeznaczenie:</strong> Szacowanie poparcia partii politycznych i jego niepewności na podstawie
            opublikowanych sondaży i oficjalnych wyników wyborów. Wyniki mają charakter wyłącznie analityczno-badawczy i
            edukacyjny.
          </li>
          <li>
            <strong>Dane wejściowe:</strong> Wyłącznie publicznie opublikowane sondaże pracowni badawczych oraz oficjalne
            wyniki wyborów. Model <strong className="text-white">nie przetwarza żadnych danych osobowych</strong> – ani
            użytkowników serwisu, ani respondentów sondaży, do których nie mamy dostępu (otrzymujemy jedynie zagregowane,
            opublikowane odsetki).
          </li>
          <li>
            <strong>Jak podajemy procenty:</strong> Jako odsetek głosów ważnych, czyli wśród osób deklarujących
            zdecydowany wybór – tak jak media. Udział osób niezdecydowanych podajemy osobno, bo dotyczy odsetka
            ankietowanych, a nie głosów.
          </li>
          <li>
            <strong>Ograniczenia – czego model nie potrafi:</strong> Prognoza to ekstrapolacja obecnego stanu (proces
            błądzenia losowego), więc nie przewiduje zwrotów akcji: nie uwzględnia kampanii, debat, skandali ani wydarzeń
            bez precedensu w danych. Im dalszy horyzont, tym szersze pasmo niepewności – i to pasmo, nie pojedyncza
            liczba, jest właściwym wynikiem. Szacunki dla ugrupowań o najniższym poparciu są najmniej precyzyjne. Rozkład
            mandatów to <strong className="text-white">uproszczenie ogólnokrajowe</strong>; realny podział zależy od 41
            okręgów i może się istotnie różnić.
          </li>
          <li>
            <strong>Weryfikowalność:</strong> Trafność modelu sprawdzamy na sondażach, których nie widział (walidacja
            krocząca), i publikujemy zmierzone wyniki w stopce strony głównej – również wtedy, gdy model nie okazuje się
            lepszy od prostszych metod.
          </li>
        </LegalList>
      </LegalCard>
    </LegalShell>
  );
}
