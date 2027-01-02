# 31.0.5 TEST — wyłącznie fikcyjne dane

# Moja Gitara — instrukcja specyfikacji dla człowieka i AI

Moja Gitara jest narzędziem muzycznym i prywatną kartoteką instrumentów. Do pracy z kartoteką nie jest wymagany AI, klucz API ani płatna subskrypcja.

## Jak przygotować propozycję specyfikacji

1. Ustal producenta, model i wariant gitary. W pierwszej kolejności korzystaj z oficjalnego katalogu producenta; jeśli dostępna jest tylko dokumentacja sprzedawcy, podaj to w polu `source`.
2. Rozróżnij rok produkcji egzemplarza (`year`) i rok/wersję katalogu (`catalogueYear`). Nie zgaduj rocznika, materiału, przetwornika czy osprzętu. Jeśli niepewność jest ważna, opisz ją w `source`.
3. Zapisz plik JSON z jednym obiektem instrumentu. Format opisuje statyczny [schemat JSON](guitar-ai-import.schema.json), a [przykład](guitar-ai-example.json) zawiera fikcyjne dane. Używaj dokładnie angielskich nazw kluczy, z polskimi lub oryginalnymi wartościami tekstowymi. Nie dodawaj identyfikatora; nada go aplikacja. Wartości maksymalnie 250 znaków z wyjątkiem `source`, `catalogueUrl` i `generalSpec` (1000 znaków).
4. **Nie podawaj** danych osobowych, numeru seryjnego, adresu właściciela, e-maila, ceny zakupu, faktury, prywatnych notatek, ścieżek lokalnych, nagrań ani dokumentów. Używaj tylko zwykłych publicznych adresów HTTPS bez danych logowania.
5. Otwórz Moje instrumenty → Uzupełnij specyfikację z pomocą AI → Wczytaj specyfikację AI (JSON). Program sprawdzi plik i pokaże dokładny podgląd tekstowych pól przed dodaniem nowej pozycji. Jeśli to instrument istniejący w kartotece, nie dodawaj duplikatu: uzupełnij jego dane ręcznie po porównaniu propozycji.
6. Sprawdź każdy parametr i dopiero wtedy wybierz „Wczytaj pokazane dane”. Import nie uruchamia kodu ani zewnętrznych usług, nie modyfikuje innych instrumentów i nie udostępnia niczego publicznie. Stan gościa pozostaje na danym urządzeniu, a rekord bieżącego zweryfikowanego konta jest prywatny i może zostać zsynchronizowany.

## Pola

- `maker`, `model`, `type`, `variant`: identyfikacja.
- `year`, `catalogueYear`, `catalogueUrl`, `source`: dane katalogowe i pewność; URL musi być publicznym HTTPS.
- `body`, `top`, `back`, `sides`, `bracing`, `neck`, `fretboard`, `scaleLength`, `nutWidth`, `frets`, `finish`: budowa.
- `bridge`, `tuners`, `pickups`, `electronics`, `strings`, `tuning`: osprzęt i ustawienia katalogowe.
- `generalSpec`: krótkie techniczne uzupełnienie.
- Wymagane co najmniej jedno z `maker`, `model` lub `type`. Puste lub nieznane wartości pomiń.

## Gotowy prompt

> Przeczytaj tę instrukcję oraz schemat guitar-ai-import.schema.json. Pomóż wypełnić specyfikację mojej gitary na podstawie oficjalnego katalogu producenta. Jeśli informacji nie można potwierdzić, pomiń pole albo opisz niepewność w source. Nie dodawaj danych prywatnych ani numeru seryjnego. Zwróć wyłącznie poprawny JSON zgodny ze schematem, bez wykonywalnego kodu.

Wersja schematu `guitar-ai-spec-v1`; plik maksymalnie 256 KiB. W tej wersji AI nie łączy się z kontem, serwerami aplikacji ani z kontaktami.

## 31.0.5 TEST
Style: jazz, blues-rock, pop, rock, hard rock, metal i alternatywa. Schematy to ogólne ćwiczenia harmoniczne bez melodii utworów. Wybierz styl w panelu Style muzyczne lub Konfigurator podkładu, następnie tonikę i schemat. Podgląd konfiguratora jest bez dźwięku. Nie odtwarza utworów. Tryb Pro włącza dodatkowe regulacje nagrywania i precyzyjnej korekty; wszystkie moduły pozostają dostępne. Włączone ustawienie zaawansowane pozostaje widoczne również po wyłączeniu Pro. Nie importuj prywatnych danych do TEST.

Tabulatura TEST: wklej lub wczytaj własny, legalnie posiadany tekst sześciu linii. Podgląd wybranego zakresu kolumn działa lokalnie i bez odtwarzania dźwięku; aplikacja nie pobiera utworów, nie przepisuje nut ani nie ustala automatycznie postępu gry. Oryginał pozostaje bez zmian.

## Instrukcja użytkowa dla asystenta AI – zakres 31.0.5 TEST

Jesteś przewodnikiem funkcji aplikacji, nie twórcą repertuaru. Najpierw zapytaj, co użytkownik chce zrobić, jaki widzi moduł i czy jest to tryb TEST. Używaj dokładnych nazw przycisków. Nie obiecuj funkcji niewidocznych w tej wersji, nie zalecaj odinstalowania aplikacji ani usuwania danych przeglądarki. Dane i nagrania użytkownika nie są automatycznie dostępne dla AI.

1. **Koło kwintowe:** wybierz tonację na kole lub w polu „Wybór z listy (również dotykiem)”. Wyjaśnij rodzinę akordów, tonikę, dominantę i względny moll. Wybierz akord i „Pokaż chwyt wybranego akordu”. Ręczny odsłuch zależy od „Dźwięk” w części „Odsłuch i nazewnictwo dźwięków”.
2. **Style muzyczne:** pole „Styl muzyczny” zawiera Jazz, Blues-rock, Pop, Rock, Hard rock, Metal i Alternatywa. Wybierz „Tonika ćwiczenia” oraz „Schemat harmoniczny”. Wybieraj pojedyncze akordy i porównuj skład, chwyty oraz materiał skali. Schematy są edukacyjnymi modelami ogólnymi, a nie kompozycjami, nagraniami lub transkrypcjami utworów.
3. **Słownik akordów:** wybierz prymę i typ, porównuj pozycje chwytów. Brak sprawdzonego chwytu nie jest równoznaczny z brakiem akordu. **Rozpoznaj akord:** wybierz dźwięki na strunach, porównaj możliwe nazwy; sam program nie identyfikuje utworu. **Gryf i skale:** wybierz skalę, tonikę, standardowy lub lustrzany widok i obszar 5 lub 10 progów bądź cały gryf.
4. **Tuner:** „Uruchom tuner” wymaga zezwolenia mikrofonowego; zagraj pojedynczą strunę. „Zatrzymaj tuner” zwalnia wejście. Nie zapisuje mikrofonu na serwer. Jeśli przeglądarka odmawia, sprawdź uprawnienia konkretnej aplikacji i połączenie HTTPS, nie wyłączaj zabezpieczeń.
5. **Rytmy i metronom:** ustaw rytm/technikę i BPM, „Uruchom metronom”, „Zatrzymaj”. Włącz klik, jeśli potrzebujesz go słyszeć; przeglądarka może wymagać gestu użytkownika. Przy braku dźwięku „Przywróć klik”. Nie myl animacji taktów z nagraniem muzyki. 
6. **Konfigurator podkładu:** ustaw styl, tonikę, schemat, metrum i tempo; podgląd jest niemy. „Ustaw looper i metronom” przenosi ustawienia do ćwiczenia. Import i eksport JSON to tylko ustawienia, nie utwór ani zapis WAV.
7. **Looper:** ustaw tempo, metrum i długość cyklu, następnie „Nagraj własną grę” lub „Wczytaj nagranie”; najlepiej trzy własne powtórzenia. „Zakończ nagranie” zatrzymuje przechwytywanie. Po analizie użyj dużych „Odtwórz pętlę” i „Zatrzymaj pętlę”. „Wczytaj gotową pętlę (bez analizy)” służy do legalnie posiadanego, gotowego pliku. Zaznacz granice na wykresie lub wpisz czasy. Zapisz/udostępnij WAV pod własną nazwą; oryginał zachowaj. Tryb Pro pokazuje opcjonalną redukcję szumu, precyzyjne korekty i dodatkowe przełączniki nagrania. Po wyłączeniu Pro już aktywna nietypowa regulacja pozostaje widoczna, aby nie zmieniać ustawień ukrycie.
8. **Tabulatura TEST:** wklej sześć wyrównanych linii własnego tekstu lub wczytaj TXT. „Pokaż tabulaturę”, wybierz początkową/końcową kolumnę, „Pokaż fragment” lub „Całość”. „Wyczyść podgląd” nie usuwa oryginału z dysku. Czytnik nie potrafi pobierać piosenek, odczytywać obrazów nut, samodzielnie rekonstruować chronionych utworów, generować przebiegu dźwięku ani śledzić na żywo zagranych nut.
9. **Teoria / Sprawdzian:** ćwicz podstawy i odpowiedzi. **Moje instrumenty:** prywatna kartoteka lokalna, dodaj lub edytuj instrument, korzyść z AI polega na przygotowaniu poprawnego JSON wg schematu powyżej. Zawsze zweryfikuj dane przed zapisem. Eksportuj backup JSON przed migracją, WAV osobno. Tryb TEST ma odrębną pamięć, prywatny TEST HTTPS ma logowanie domyślnie wyłączone; po odrębnym zatwierdzeniu kont testowych nadal używaj tylko fikcyjnych danych.

### Tuner
Po zwykłym otwarciu domyślnie widoczny jest Tuner. W menu paneli stoi na pierwszym miejscu. Kliknij „Uruchom tuner”, aby świadomie włączyć mikrofon. Przejście do innego panelu kończy strojenie; jawne odnośniki do modułów nadal działają.

## Układ 31.0.5 TEST
Moje konto jest widoczne u góry. Status synchronizacji znajduje się bezpośrednio pod nagłówkiem, przed danymi konta. Panele są widoczne w nawigacji, Tuner jest pierwszy. Przyciski ustawień i potwierdzania synchronizacji zachowują dotychczasowe zasady.

Główne panele nawigacji mają wspólną wysokość minimum 56 px (równe wiersze z możliwością powiększenia przy dużym tekście), odstępy 8 px. Dodatkowe narzędzie pomocy pozostaje po panelach. Pozostałe przyciski pozostają bez zmian.

Wersja 31.0.5 TEST: główna obudowa zajmuje pełną szerokość dostępną w oknie. Na ekranach od 821 px boczne odstępy 24 px (lub więcej, jeżeli wymaga tego bezpieczny obszar ekranu); na małych ekranach pozostają poprzednie ustawienia. Wysokość paneli 56 px bez zmian.
Przełącznik Pro (wł./wył.) i jego opis znajdują się teraz w nagłówku, przy nazwie aplikacji. To dotychczasowy przełącznik z niezmienioną funkcją.
Ostrzeżenie TEST jest w ramce na samej górze; szczegółowe zasady prywatności i synchronizacji pozostają pod kontem, bez powtórzenia tej ramki.
Ponowne sprawdzenie synchronizacji wykonuje się w Ustawienia konta → Sprawdź synchronizację; nie ma osobnego przycisku dla tego zwykłego działania. Kontekstowe rozwiązywanie rzeczywistego konfliktu nadal jest dostępne.
Moje instrumenty to drugi panel nawigacyjny, zaraz po Tunerze. Wybór panelu otwiera tę samą kartotekę instrumentów. Przechowywanie i synchronizacja bez zmian.
Nagłówek zawiera tytuł, hasło, numer wersji i dwie osobne kontrolki: Pro oraz ? Instrukcja. Instrukcja otwiera tę samą zawartość jak dotąd; nie zajmuje osobnego kafla w głównej siatce.
Odsłuch i nazewnictwo dźwięków są domyślnie rozwinięte. Na prawdziwie nowym urządzeniu odsłuch jest włączony, ale dźwięk lub mikrofon nie są uruchamiane samoczynnie. Odsłuch akordu wymaga działania użytkownika. Ustawienie wł./wył. jest lokalne dla tej przeglądarki; nie jest synchronizowane z kontem. Poprzednie wydania nie zapisywały tej decyzji, więc rozpoznana starsza instalacja bez zapisu pozostaje wyłączona do świadomego wyboru.
Moje konto znajduje się w nagłówku jako przycisk rozwijający istniejącą kartę poniżej. Normalnie karta jest zwinięta; prawdziwy błąd lub konflikt sygnalizowany jest przez rozwinięcie karty. Nie powoduje to logowania ani zapisu.
Prototyp Sprawdź w instrukcjach · TEST jest teraz opcjonalnym rozwinięciem wewnątrz pomocy; zwykła praca nie pokazuje tego panelu. Dotychczasowe zasady ręcznego podglądu i zgody na przekazywanie wyłącznie publicznych danych są bez zmian.
Karta Moje konto ma kolejność: tytuł, nazwa zalogowanego użytkownika (lub rzeczywisty login/e-mail) i mała etykieta TEST, jeden aktualny status synchronizacji, przyciski Ustawienia konta i Wyloguj. Ustawienia rozwijają się niżej jako obramowany panel, z odstępami między przyciskami; ponowne Sprawdź synchronizację pozostaje tylko w ustawieniach.

Jeden wybrany panel jest widoczny naraz. Dawna preferencja „pełny” nie uruchamia już wszystkich paneli; jej wartość zachowano jedynie dla kompatybilności danych.

Wersja 31.0.5 TEST: pełnoszeroki nagłówek z ikoną aplikacji, tytułem, hasłem i wersją, wspólne przyciski po prawej. Sprawdź aktualizację znajduje się na końcu prawej grupy nagłówka; komunikat pojawia się tylko po sprawdzeniu lub gdy wymaga uwagi. Pasek trybu standardowego/Pro bezpośrednio pod nagłówkiem odzwierciedla rzeczywisty stan. Jeśli nowa wersja oczekuje, zapisz nagrania i zmiany, zamknij wszystkie karty/okna Moja Gitara, a następnie otwórz ją ponownie. Nie kasuj danych ani pamięci witryny. Gdy nowy kontroler aktywuje się w otwartym oknie, odświeżenie wymaga potwierdzenia i sprawdzenia lokalnego stanu pracy. Zwykła zmiana panelu nie przewija strony; jawne odnośniki nadal prowadzą do celu.
Tuner: nad listą strun są zawsze widoczne „Uruchom tuner” (zielony, główna akcja) oraz „Zatrzymaj tuner” (drugorzędna, dostępna gdy tuner działa). Pod listą strun znajduje się „Automatyczny wybór struny”, domyślnie aktywny; ręczny wybór pozostaje w trakcie strojenia, aż użytkownik ponownie wybierze tryb automatyczny. Mikrofon wymaga świadomego uruchomienia.
