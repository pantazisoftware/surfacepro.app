import type { LegalDict } from "./en";

export const legalPl: LegalDict = {
  updated: "Ostatnia aktualizacja: {date}",
  note: "To jest tłumaczenie. Jeśli różni się od wersji angielskiej, obowiązuje wersja angielska:",
  privacy: {
    meta: {
      title: "Polityka prywatności",
      description: "SurfacePro przechowuje pomiary w telefonie. Bez konta, reklam i analityki. Sprawdź, do czego mają dostęp aplikacje na iPhone’a i Androida i dlaczego.",
    },
    title: "Prywatność.",
    tagline: "Pomiary zostają w\u00a0telefonie.",
    points: [
      { name: "Konto", value: "Brak" },
      { name: "Reklamy", value: "Brak" },
      { name: "Analityka i\u00a0śledzenie w\u00a0aplikacji", value: "Brak" },
      { name: "Nasze serwery", value: "Brak" },
    ],
    body: `
## Informacje ogólne
SurfacePro („my”, „nasz”, „aplikacja”) to narzędzie do pomiaru powierzchni na iPhone’a i Androida. Niniejsza polityka wyjaśnia, do czego aplikacja ma dostęp, jak z tego korzysta i jakie prawa przysługują użytkownikowi.

## Aparat
- **Cel:** pomiar powierzchni w rzeczywistości rozszerzonej, z użyciem ARKit na iPhonie i Usług Google Play dla AR na Androidzie.
- **Przechowywanie:** obraz z aparatu jest przetwarzany na urządzeniu w czasie rzeczywistym. Nie nagrywamy, nie przesyłamy ani nie przechowujemy wideo.
- **Opcjonalne zrzuty ekranu:** jeśli użytkownik włączy zapisywanie zrzutów ekranu w „Settings” (Ustawienia), z każdym pomiarem na urządzeniu zapisuje się jeden zrzut ekranu.

## Lokalizacja
- **Cel:** umieszczanie narożników we współrzędnych geograficznych w pomiarach GPS oraz, jeśli użytkownik tak wybierze, dodawanie lokalizacji do pomiarów AR.
- **Przechowywanie:** współrzędne są przechowywane na urządzeniu jako część zapisanych pomiarów.
- **Kontrola:** dodawanie lokalizacji do pomiarów AR można wyłączyć w „Settings” (Ustawienia). Pomiar przez obejście granicy wymaga dostępu do lokalizacji.
- **Nazwy miejsc:** gdy użytkownik zapisuje pomiar z lokalizacją, współrzędne pomiaru są wysyłane do usługi geokodowania systemu telefonu (Apple na iPhonie, Google na Androidzie), aby ustalić miejscowość i region.
- **Mapy:** mapy są wyświetlane za pomocą Map Apple na iPhonie i Map Google na Androidzie.

## Ruch i czujniki
Barometr, jeśli jest dostępny, służy do określania wysokości i nachylenia w pomiarach GPS. AR używa czujników ruchu do śledzenia powierzchni. Wartości wysokości są przechowywane na urządzeniu razem z pomiarem i nie są do nas wysyłane.

## Pomiary
- **Przechowywanie:** powierzchnie, obwody, punkty i adnotacje są przechowywane na urządzeniu. Nie mamy do nich wglądu.
- **Eksport:** pliki PDF, KML, GPX i CSV powstają na urządzeniu i są udostępniane tylko wtedy, gdy udostępni je użytkownik.
- **Linki do mapy:** gdy użytkownik wybierze „Share Map Link” (Udostępnij link do mapy), współrzędne kształtu są zapisywane w linku do geojson.io, zewnętrznej przeglądarki map. Są udostępniane tylko wtedy, gdy użytkownik wyśle lub otworzy ten link.
- **„Recently Deleted” (Ostatnio usunięte):** usunięte pomiary pozostają na urządzeniu przez {trashDays} dni, aby można było je przywrócić, a następnie są kasowane.
- **Kopie zapasowe urządzenia:** jeśli użytkownik tworzy kopię zapasową telefonu w usłudze Apple lub Google, dane aplikacji mogą być częścią tej kopii.

## Zakupy
Pro to jednorazowy zakup w aplikacji, obsługiwany przez Apple w App Store lub przez Google w Google Play. Nie otrzymujemy ani nie przechowujemy danych płatniczych. Aplikacja sprawdza zakup za pomocą usługi danego sklepu. Nie korzystamy z żadnej innej usługi do obsługi zakupów.

## Czego nie zbieramy
- Imienia i nazwiska, adresu e-mail ani innych identyfikatorów
- Danych analitycznych ani reklamowych
- Pomiarów, zdjęć ani lokalizacji. Nie prowadzimy serwerów, które mogłyby je odbierać.

## Usługi Apple i Google
AR na Androidzie działa dzięki Usługom Google Play dla AR (ARCore), które dostarcza Google LLC i które podlegają [Polityce prywatności Google](https://policies.google.com/privacy). Ta sama polityka obejmuje Mapy Google i Google Play. Usługi Apple są objęte [Polityką prywatności Apple](https://www.apple.com/legal/privacy/).

## Ta strona internetowa
Na surfacepro.app nie używamy reklamowych plików cookie. Wizyty liczymy za pomocą Repora (repora.ro). Usługa otrzymuje informacje o otwieranych stronach i stronie, z której użytkownik przyszedł, o tym, jak daleko przewija, o powtarzanych kliknięciach i błędach na stronie, o kliknięciach przycisków sklepów, o używanych darmowych narzędziach i szerokości ekranu oraz dane techniczne, takie jak adres IP i typ przeglądarki.

- **Przed odpowiedzią:** Repora działa od pierwszej strony i niczego nie zapisuje na urządzeniu. Do końca dnia rozpoznaje przeglądarkę po adresie IP i typie.
- **Po akceptacji:** przeglądarka zachowuje losowy identyfikator, dzięki któremu rozpoznajemy kolejne wizyty.
- **Po odmowie:** Repora jest blokowana, a identyfikator usuwany.
- **Zmiana odpowiedzi:** służy do tego przycisk „Ustawienia plików cookie” na dole każdej strony. Odpowiedź zapamiętuje tylko przeglądarka użytkownika.

Nazwy i zawartość plików otwieranych w narzędziach do map oraz dane wpisywane w kalkulatorach nie są częścią statystyk.

Stronę hostuje firma Cloudflare, która w celu dostarczania stron przetwarza dane techniczne, takie jak adresy IP. Przekazuje też stronie informację, do jakiego kraju należy adres IP użytkownika, aby strona mogła pokazać stopy lub metry i zaproponować odpowiedni język. Nie przechowujemy tej informacji. Wybrany język zapamiętuje tylko przeglądarka użytkownika. Odznaka w stopce jest wczytywana z webscore.now. Narzędzia do map otwierają pliki w przeglądarce i nigdy ich do nas nie wysyłają. Po otwarciu pliku lub wpisaniu współrzędnych w przeglądarce KML albo w eksporcie do Google Earth mapa w tle jest wczytywana z OpenStreetMap, który otrzymuje wtedy adres IP użytkownika i informację, która część mapy jest oglądana. Obowiązuje [polityka prywatności OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy).

## Dzieci
SurfacePro nie zbiera świadomie danych dzieci poniżej 13. roku życia. Aplikacja nie potrzebuje danych osobowych do działania.

## Prawa użytkownika
- **Dostęp:** wszystkie zapisane pomiary można przeglądać w aplikacji.
- **Usuwanie:** można usunąć pojedyncze pomiary albo całą aplikację, co kasuje wszystkie dane zapisane na urządzeniu.
- **Eksport:** w wersji Pro pomiary można wyeksportować w każdej chwili.

## Zmiany
Możemy aktualizować niniejszą politykę. Data na górze strony wskazuje najnowszą wersję.

## Kontakt
Pytania można kierować na adres [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Regulamin",
      description: "Regulamin aplikacji do mierzenia SurfacePro na iPhone’a i Androida: dokładność pomiarów, jednorazowy zakup Pro, zwroty pieniędzy i dozwolone użycie.",
    },
    title: "Regulamin.",
    tagline: "Wyniki to szacunki, nie pomiar geodezyjny.",
    points: [
      { name: "Pro", value: "Jedna płatność, bez subskrypcji" },
      { name: "Zwroty", value: "Przez Apple lub Google" },
      { name: "Prawo", value: "Rumuńskie" },
    ],
    body: `
## 1. Akceptacja
Pobierając, instalując lub używając SurfacePro („aplikacja”), użytkownik akceptuje niniejszy regulamin. Jeśli użytkownik nie zgadza się z regulaminem, nie powinien korzystać z aplikacji.

## 2. Usługa
SurfacePro to narzędzie do pomiaru powierzchni na iPhone’a i Androida. Mierzy na dwa sposoby:
- **AR:** używa aparatu i rzeczywistości rozszerzonej do umieszczania punktów pomiarowych.
- **GPS:** umieszcza punkty we współrzędnych geograficznych podczas obchodzenia granicy lub przez zaznaczanie ich na mapie.

## 3. Dokładność pomiarów
SurfacePro to praktyczna pomoc w mierzeniu, a nie certyfikowany przyrząd geodezyjny.
- Pomiary są **szacunkowe**. Zależą od sprzętu, warunków, oświetlenia, rodzaju powierzchni i sygnału GPS.
- Dokładność AR zależy od urządzenia. LiDAR i czujnik głębi mogą ją poprawić.
- Dokładność GPS zależy od sygnału satelitarnego i może się różnić o kilka metrów. Zdjęcia na mapach mogą być nieaktualne lub lekko przesunięte.
- **Nie należy polegać na SurfacePro przy pomiarach geodezyjnych o skutkach prawnych, wyznaczaniu granic nieruchomości, projektowaniu konstrukcji budowlanych ani w żadnym zastosowaniu, w którym błąd pomiaru mógłby spowodować stratę finansową, spór o nieruchomość lub zagrożenie bezpieczeństwa.**
- W celach zawodowych lub prawnych należy skonsultować się z uprawnionym geodetą.

## 4. Zakup w aplikacji

### Wersja darmowa
Wersja darmowa obejmuje do {freePoints} punktów na kształt i do {freeSaves} zapisanych pomiarów.

### Pro
- Jeden zakup odblokowuje wszystkie funkcje Pro, w tym do {proPoints} punktów na kształt, nieograniczoną liczbę zapisanych pomiarów, kilka kształtów w jednym pomiarze, foldery, eksport do PDF, KML, GPX i CSV, linki do mapy, odległości między kształtami i adnotacje na rysunku.
- Nie ma subskrypcji ani opłat cyklicznych.
- Cena jest widoczna w aplikacji przed zakupem.
- Płatność obciąża konto Apple lub Google użytkownika w chwili potwierdzenia.
- App Store i Google Play działają oddzielnie. Zakup w jednym sklepie nie odblokowuje Pro w drugim.

### Zwroty
Zakupy obsługuje sklep, w którym ich dokonano, i do niego należy kierować prośby o zwrot pieniędzy: [zwroty w Apple](https://support.apple.com/118223) lub [zwroty w Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Dozwolone użycie
SurfacePro można używać wyłącznie w celach zgodnych z prawem. Zabronione jest:
- Używanie aplikacji do wkraczania na cudzy teren lub do mierzenia nieruchomości bez pozwolenia na wstęp
- Odtwarzanie kodu źródłowego, dekompilowanie lub dezasemblowanie aplikacji
- Rozpowszechnianie, sublicencjonowanie lub odsprzedawanie aplikacji lub jej treści
- Używanie aplikacji w sposób naruszający obowiązujące przepisy prawa

## 6. Własność intelektualna
SurfacePro, w tym projekt, kod, grafika i treści, jest własnością twórcy i podlega ochronie na mocy prawa autorskiego i przepisów o własności intelektualnej. Użytkownik otrzymuje ograniczoną, niewyłączną i nieprzenoszalną licencję na używanie aplikacji do pomiarów osobistych lub zawodowych.

## 7. Prywatność
Korzystanie z SurfacePro podlega również naszej [Polityce prywatności](privacy). Używając aplikacji, użytkownik wyraża zgodę na opisane w niej zasady postępowania z danymi.

## 8. Ograniczenie odpowiedzialności
W maksymalnym zakresie dozwolonym przez prawo:
- SurfacePro jest dostarczane w stanie „takim, jaki jest”, bez jakichkolwiek gwarancji, wyraźnych lub dorozumianych.
- Nie gwarantujemy, że pomiary będą dokładne, kompletne lub wolne od błędów.
- Nie ponosimy odpowiedzialności za szkody wynikające z używania aplikacji lub z niemożności jej używania, w tym szkody bezpośrednie, pośrednie, uboczne i wynikowe.
- Nasza łączna odpowiedzialność nie przekroczy kwoty, którą użytkownik zapłacił za aplikację w ciągu 12 miesięcy przed zgłoszeniem roszczenia.

## 9. Ochrona przed roszczeniami
Użytkownik zobowiązuje się pokryć wszelkie roszczenia, straty i szkody wynikające z jego korzystania z SurfacePro, w tym z polegania na pomiarach z aplikacji, i zwolnić twórcę z odpowiedzialności z tego tytułu.

## 10. Zakończenie dostępu
Możemy w każdej chwili i bez uprzedzenia zakończyć lub zawiesić dostęp użytkownika do aplikacji z powodu działań, które naszym zdaniem naruszają regulamin albo szkodzą innym użytkownikom lub aplikacji.

## 11. Zmiany
Możemy co pewien czas aktualizować niniejszy regulamin. Dalsze korzystanie z aplikacji po zmianach oznacza akceptację nowych warunków. O istotnych zmianach poinformujemy w aktualizacjach aplikacji.

## 12. Prawo właściwe
Niniejszy regulamin podlega prawu Rumunii, z wyłączeniem norm kolizyjnych.

## 13. Warunki sklepów
Na iPhonie korzystanie z aplikacji podlega również [Standardowej umowie licencyjnej użytkownika końcowego Apple](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/). Na Androidzie obowiązują także [Warunki korzystania z usługi Google Play](https://play.google.com/about/play-terms/).

## 14. Kontakt
Pytania można kierować na adres [{email}](mailto:{email}).
`,
  },
};
