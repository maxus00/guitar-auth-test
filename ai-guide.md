# 31.0.12 TEST — wyłącznie fikcyjne dane

# Moja Gitara — instrukcja specyfikacji dla człowieka i AI

Moja Gitara jest narzędziem muzycznym i prywatną kartoteką instrumentów. Do pracy z kartoteką nie jest wymagany AI, klucz API ani płatna subskrypcja.

## Jak przygotować propozycję specyfikacji

1. Ustal producenta, model i wariant gitary. W pierwszej kolejności korzystaj z oficjalnego katalogu producenta; jeśli dostępna jest tylko dokumentacja sprzedawcy, podaj to w polu `source`.
2. Rozróżnij rok produkcji egzemplarza (`year`) i rok/wersję katalogu (`catalogueYear`). Nie zgaduj rocznika, materiału, przetwornika czy osprzętu. Jeśli niepewność jest ważna, opisz ją w `source`.
3. Zapisz plik specyfikacji instrumentu (format .json) z jednym obiektem instrumentu. Format opisuje statyczny [schemat pliku specyfikacji](guitar-ai-import.schema.json), a [przykład](guitar-ai-example.json) zawiera fikcyjne dane. Używaj dokładnie angielskich nazw kluczy, z polskimi lub oryginalnymi wartościami tekstowymi. Nie dodawaj identyfikatora; nada go aplikacja. Wartości maksymalnie 250 znaków z wyjątkiem `source`, `catalogueUrl` i `generalSpec` (1000 znaków).
4. **Nie podawaj** danych osobowych, numeru seryjnego, adresu właściciela, e-maila, ceny zakupu, faktury, prywatnych notatek, ścieżek lokalnych, nagrań ani dokumentów. Używaj tylko zwykłych publicznych adresów HTTPS bez danych logowania.
5. Otwórz „Moje AI” → „Przejdź do specyfikacji instrumentu” albo „Moje instrumenty” → „Uzupełnij specyfikację z pomocą AI (opcjonalnie)”. Możesz wybrać „Kopiuj polecenie dla AI” i samodzielnie wkleić polecenie do wybranego asystenta. Poproś o plik danych (.json), a otrzymany plik wybierz przez „Wczytaj plik specyfikacji”. Program sprawdzi format i pokaże dokładny podgląd tekstowych pól przed dodaniem nowej pozycji. Jeśli to instrument istniejący w kartotece, nie dodawaj duplikatu: uzupełnij jego dane ręcznie po porównaniu propozycji.
6. Sprawdź każdy parametr i dopiero wtedy wybierz „Wczytaj pokazane dane”. Sam import lokalnie weryfikuje plik, nie uruchamia kodu, nie przesyła automatycznie danych do asystenta AI, nie modyfikuje innych instrumentów i nie publikuje niczego publicznie. Stan gościa pozostaje na danym urządzeniu. Jeżeli osobno zdecydujesz się zalogować na zatwierdzone konto i korzystać z synchronizacji, dozwolone dane techniczne bieżącego konta mogą zostać zapisane w jego prywatnej bazie TEST. Przeniesienie wcześniejszych danych gościa lub migracja wymagają oddzielnej decyzji. Synchronizacja aplikacji nie jest wysyłką danych do AI.

## Pola

- `maker`, `model`, `type`, `variant`: identyfikacja.
- `year`, `catalogueYear`, `catalogueUrl`, `source`: dane katalogowe i pewność; URL musi być publicznym HTTPS.
- `body`, `top`, `back`, `sides`, `bracing`, `neck`, `fretboard`, `scaleLength`, `nutWidth`, `frets`, `finish`: budowa.
- `bridge`, `tuners`, `pickups`, `electronics`, `strings`, `tuning`: osprzęt i ustawienia katalogowe.
- `generalSpec`: krótkie techniczne uzupełnienie.
- Wymagane co najmniej jedno z `maker`, `model` lub `type`. Puste lub nieznane wartości pomiń.

## Gotowe polecenie dla asystenta AI

> Przeczytaj tę instrukcję oraz schemat guitar-ai-import.schema.json. Pomóż wypełnić specyfikację mojej gitary na podstawie oficjalnego katalogu producenta. Jeśli informacji nie można potwierdzić, pomiń pole albo opisz niepewność w source. Nie dodawaj danych prywatnych ani numeru seryjnego. Zwróć wyłącznie poprawny JSON zgodny ze schematem, bez wykonywalnego kodu.

Wersja schematu `guitar-ai-spec-v1`; plik maksymalnie 256 KiB. Aplikacja nie łączy się automatycznie z asystentem AI. Samodzielnie wybierasz, gdzie wkleisz polecenie i jakie publiczne dane podasz asystentowi. Asystent może odczytać publiczne pliki instrukcji i schematu wskazane w poleceniu, ale nie otrzymuje automatycznego dostępu do Twojego konta, kartoteki ani kontaktów.

## 31.0.12 TEST
Style: jazz, blues-rock, pop, rock, hard rock, metal i alternatywa. Schematy to ogólne ćwiczenia harmoniczne bez melodii utworów. Wybierz styl w panelu Style muzyczne lub Konfigurator podkładu, następnie tonikę i schemat. Konfigurator pozwala na lokalny, syntetyczny odsłuch ćwiczeniowego podkładu lub podgląd bez dźwięku. Nie odtwarza utworów. Tryb Pro włącza dodatkowe regulacje nagrywania i precyzyjnej korekty; wszystkie moduły pozostają dostępne. Włączone ustawienie zaawansowane pozostaje widoczne również po wyłączeniu Pro. Nie importuj prywatnych danych do TEST.

Tabulatura TEST: wklej lub wczytaj własny, legalnie posiadany tekst sześciu linii. Podgląd wybranego zakresu kolumn działa lokalnie i bez odtwarzania dźwięku; aplikacja nie pobiera utworów, nie przepisuje nut ani nie ustala automatycznie postępu gry. Oryginał pozostaje bez zmian.

## Instrukcja użytkowa dla asystenta AI – zakres 31.0.12 TEST

Jesteś przewodnikiem funkcji aplikacji, nie twórcą repertuaru. Najpierw zapytaj, co użytkownik chce zrobić, jaki widzi moduł i czy jest to tryb TEST. Używaj dokładnych nazw przycisków. Nie obiecuj funkcji niewidocznych w tej wersji, nie zalecaj odinstalowania aplikacji ani usuwania danych przeglądarki. Dane i nagrania użytkownika nie są automatycznie dostępne dla AI.

1. **Koło kwintowe:** wybierz tonację na kole lub w polu „Wybór z listy (również dotykiem)”. Wyjaśnij rodzinę akordów, tonikę, dominantę i względny moll. Wybierz akord i „Pokaż chwyt wybranego akordu”. Ręczny odsłuch zależy od przełącznika „Dźwięk: wł.” / „Dźwięk: wył.” w części „Odsłuch i nazewnictwo dźwięków”.
2. **Style muzyczne:** pole „Styl muzyczny” zawiera Jazz, Blues-rock, Pop, Rock, Hard rock, Metal i Alternatywa. Wybierz „Tonika ćwiczenia” oraz „Schemat harmoniczny”. Wybieraj pojedyncze akordy i porównuj skład, chwyty oraz materiał skali. Schematy są edukacyjnymi modelami ogólnymi, a nie kompozycjami, nagraniami lub transkrypcjami utworów.
3. **Słownik akordów:** wybierz prymę i typ, porównuj pozycje chwytów. Brak sprawdzonego chwytu nie jest równoznaczny z brakiem akordu. **Rozpoznaj akord:** wybierz dźwięki na strunach, porównaj możliwe nazwy; sam program nie identyfikuje utworu. **Gryf i skale:** wybierz skalę, tonikę, standardowy lub lustrzany widok i obszar 5 lub 10 progów bądź cały gryf.
4. **Tuner:** „Uruchom tuner” wymaga zezwolenia mikrofonowego; zagraj pojedynczą strunę. „Zatrzymaj tuner” zwalnia wejście. Nie zapisuje mikrofonu na serwer. Jeśli przeglądarka odmawia, sprawdź uprawnienia konkretnej aplikacji i połączenie HTTPS, nie wyłączaj zabezpieczeń.
5. **Rytmy i metronom:** ustaw rytm/technikę i BPM, „Uruchom metronom”, „Zatrzymaj metronom”. Włącz klik, jeśli potrzebujesz go słyszeć; przeglądarka może wymagać gestu użytkownika. Przy braku dźwięku „Przywróć klik”. Nie myl animacji taktów z nagraniem muzyki. 
6. **Konfigurator podkładu:** ustaw styl, tonikę, schemat, metrum i tempo; „Odtwórz podkład” uruchamia darmowy, lokalny odsłuch prostych akordów, basu i pulsu perkusyjnego; „Zatrzymaj podkład” kończy. Możesz także wybrać „Pokaż przebieg bez dźwięku”. „Ustaw looper i metronom” przenosi ustawienia do ćwiczenia. „Zapisz ustawienia podkładu”, „Udostępnij ustawienia podkładu” i „Wczytaj ustawienia podkładu” dotyczą tylko parametrów (format .json), nie utworu ani zapisu WAV.
7. **Looper:** ustaw tempo, metrum i długość cyklu, następnie „Nagraj własną grę” lub „Wczytaj nagranie”; najlepiej trzy własne powtórzenia. „Zakończ nagranie” zatrzymuje przechwytywanie. Po analizie użyj dużych „Odtwórz pętlę” i „Zatrzymaj pętlę”. „Wczytaj gotową pętlę (bez analizy)” służy do legalnie posiadanego, gotowego pliku. Zaznacz granice na wykresie lub wpisz czasy. Zapisz/udostępnij WAV pod własną nazwą; oryginał zachowaj. Tryb Pro pokazuje opcjonalną redukcję szumu, precyzyjne korekty i dodatkowe przełączniki nagrania. Po wyłączeniu Pro już aktywna nietypowa regulacja pozostaje widoczna, aby nie zmieniać ustawień ukrycie.
8. **Tabulatura TEST:** wklej sześć wyrównanych linii własnego tekstu lub wczytaj TXT. „Pokaż tabulaturę”, wybierz początkową/końcową kolumnę, „Pokaż fragment” lub „Całość”. „Wyczyść podgląd” nie usuwa oryginału z dysku. Czytnik nie potrafi pobierać piosenek, odczytywać obrazów nut, samodzielnie rekonstruować chronionych utworów, generować przebiegu dźwięku ani śledzić na żywo zagranych nut.
9. **Teoria / Sprawdzian:** ćwicz podstawy i odpowiedzi. **Moje instrumenty:** prywatna kartoteka lokalna, dodaj lub edytuj instrument, korzyść z AI polega na przygotowaniu pliku specyfikacji (.json) wg schematu powyżej. Zawsze zweryfikuj dane przed zapisem. Przed migracją wybierz „Pobierz kopię kartoteki” (format .json); zachowaj WAV osobno. Tryb TEST ma odrębną pamięć. Zatwierdzony użytkownik może otworzyć „Moje konto” i wybrać „Zaloguj się przez Google (TEST)”; rejestracja nowych użytkowników pozostaje zamknięta. Bez logowania program działa lokalnie. Po logowaniu prywatna synchronizacja dozwolonych danych konta TEST jest odrębnym mechanizmem od ręcznego użycia AI. Nadal używaj wyłącznie fikcyjnych danych.

### Tuner
Po zwykłym otwarciu domyślnie widoczny jest Tuner. W menu paneli stoi na pierwszym miejscu. Kliknij „Uruchom tuner”, aby świadomie włączyć mikrofon. Przejście do innego panelu kończy strojenie; jawne odnośniki do modułów nadal działają.

## Układ 31.0.12 TEST
Przycisk „Moje konto” jest w nagłówku i rozwija kartę poniżej. W zalogowanej karcie pod jej tytułem są najpierw aktualne dane konta, potem status synchronizacji. Panele są widoczne w nawigacji, Tuner jest pierwszy. Przyciski ustawień i potwierdzania synchronizacji zachowują dotychczasowe zasady.

Główne panele nawigacji mają wspólną wysokość minimum 56 px (równe wiersze z możliwością powiększenia przy dużym tekście), odstępy 8 px standardowo i 6 px kompaktowo. Pomoc „? Instrukcja” znajduje się w nagłówku; nie ma osobnego kafla w siatce.

Wersja 31.0.12 TEST: główna obudowa zajmuje pełną szerokość dostępną w oknie. Na ekranach od 821 px boczne odstępy 24 px (lub więcej, jeżeli wymaga tego bezpieczny obszar ekranu); na małych ekranach pozostają poprzednie ustawienia. Wysokość paneli 56 px bez zmian.
Przełącznik „Pro: wł.” / „Pro: wył.” znajduje się w nagłówku, a opis rzeczywistego trybu na pasku bezpośrednio pod nagłówkiem. To dotychczasowy przełącznik z niezmienioną funkcją.
Ostrzeżenie TEST jest w ramce na samej górze; szczegółowe zasady prywatności i synchronizacji pozostają pod kontem, bez powtórzenia tej ramki.
Ponowne sprawdzenie synchronizacji wykonuje się w Ustawienia konta → Sprawdź synchronizację; nie ma osobnego przycisku dla tego zwykłego działania. Kontekstowe rozwiązywanie rzeczywistego konfliktu nadal jest dostępne.
Moje instrumenty to drugi panel nawigacyjny, zaraz po Tunerze. Wybór panelu otwiera tę samą kartotekę instrumentów. Przechowywanie i synchronizacja bez zmian.
Nagłówek zawiera ikonę, tytuł, hasło, numer wersji i cztery osobne kontrolki: Pro, „? Instrukcja”, „Moje konto”, „Sprawdź aktualizację”. Instrukcja otwiera tę samą zawartość jak dotąd; nie zajmuje osobnego kafla w głównej siatce.
Odsłuch i nazewnictwo dźwięków są domyślnie rozwinięte. Na prawdziwie nowym urządzeniu odsłuch jest włączony, ale dźwięk lub mikrofon nie są uruchamiane samoczynnie. Odsłuch akordu wymaga działania użytkownika. Ustawienie wł./wył. jest lokalne dla tej przeglądarki; nie jest synchronizowane z kontem. Poprzednie wydania nie zapisywały tej decyzji, więc rozpoznana starsza instalacja bez zapisu pozostaje wyłączona do świadomego wyboru.
Moje konto znajduje się w nagłówku jako przycisk rozwijający istniejącą kartę poniżej. Normalnie karta jest zwinięta; prawdziwy błąd lub konflikt sygnalizowany jest przez rozwinięcie karty. Nie powoduje to logowania ani zapisu.
Prototyp Sprawdź w instrukcjach · TEST jest teraz opcjonalnym rozwinięciem wewnątrz pomocy; zwykła praca nie pokazuje tego panelu. Dotychczasowe zasady ręcznego podglądu i zgody na przekazywanie wyłącznie publicznych danych są bez zmian.
Karta Moje konto ma kolejność: tytuł, nazwa zalogowanego użytkownika (lub rzeczywisty login/e-mail) i mała etykieta TEST, jeden aktualny status synchronizacji, przyciski Ustawienia konta i Wyloguj. Ustawienia rozwijają się niżej jako obramowany panel, z odstępami między przyciskami; ponowne Sprawdź synchronizację pozostaje tylko w ustawieniach.

Jeden wybrany panel jest widoczny naraz. Dawna preferencja „pełny” nie uruchamia już wszystkich paneli; jej wartość zachowano jedynie dla kompatybilności danych.

Wersja 31.0.12 TEST: pełnoszeroki nagłówek z ikoną aplikacji, tytułem, hasłem i wersją, wspólne przyciski po prawej. Sprawdź aktualizację znajduje się na końcu prawej grupy nagłówka; komunikat pojawia się tylko po sprawdzeniu lub gdy wymaga uwagi. Pasek trybu standardowego/Pro bezpośrednio pod nagłówkiem odzwierciedla rzeczywisty stan. Jeśli nowa wersja oczekuje, zapisz nagrania i zmiany, poczekaj na informację o aktywacji; odśwież stronę w zwykły sposób lub wybierz „Odśwież po zapisaniu”. Nie kasuj danych ani pamięci witryny. Nowy kontroler nie przeładowuje otwartego okna. Przycisk odświeżenia wymaga potwierdzenia i sprawdzenia lokalnego stanu pracy; standardowe odświeżenie na desktopie może ostrzec o niezapisanej pracy. Nie polegaj na ostrzeżeniu systemowym na iOS. Zwykła zmiana panelu nie przewija strony; jawne odnośniki nadal prowadzą do celu.
Tuner: nad listą strun są zawsze widoczne „Uruchom tuner” (zielony, główna akcja) oraz „Zatrzymaj tuner” (drugorzędna, dostępna gdy tuner działa). Pod listą strun znajduje się „Automatyczny wybór struny”, domyślnie aktywny; ręczny wybór pozostaje w trakcie strojenia, aż użytkownik ponownie wybierze tryb automatyczny. Mikrofon wymaga świadomego uruchomienia.

Wersja 31.0.12 TEST zachowuje ujednolicony rozmiar tytułu (30 px / 24 px na małym ekranie), dekoracyjną żółtą kropkę oraz żółte hasło GITARA / TEORIA W PRAKTYCE pod tytułem. Pozostałe mechanizmy bez zmian.
Odstępy kontrolek: 8 px standard, 6 px kompakt; w kartotece instrumentów sekcja AI ma osobno pole polecenia, przycisk kopiowania i wybór pliku specyfikacji, z wyraźnym odstępem. Zasady stosują się również do grup edycji/importu, kontroli audio, tunera, metronomu, podkładów, loopera, instrukcji i konta; celowo nie zmieniają geometrii gryfu, diagramów ani uchwytów przebiegu.

Dla użytkownika: JSON to uporządkowany plik danych (.json), nie program ani nagranie dźwiękowe. AI może przygotować taki plik z publiczną specyfikacją instrumentu; aplikacja sprawdza jego format i pokazuje podgląd przed Twoim zatwierdzeniem. Nie przesyła informacji automatycznie do AI, nie dodawaj danych prywatnych. Ustawienia podkładu także można zachować w pliku .json (bez audio).
Metronom: bezpośrednio pod wyborem rytmu i tempa znajdują się główne przyciski „Uruchom metronom” (zielony) i „Zatrzymaj metronom” oraz bieżący status. Przywracanie kliku i pozostałe regulacje pozostają niżej. Metronom nie uruchamia się sam.

Od 31.0.7 TEST — Konfigurator ma lokalny generator ćwiczeniowy: wybierz styl, tonikę, ogólny schemat harmoniczny, rytm/metrum i BPM. Odtwórz podkład dopiero po kliknięciu; syntetyczne akordy, bas i puls perkusyjny zsynchronizowane z wybranymi parametrami. Zatrzymaj podkład kończy dźwięk. Zmiana panelu, parametrów lub konta, przejście aplikacji w tło lub utrata synchronizacji czasu zatrzymują odsłuch. Nie pobiera nagrań, nie odtwarza utworów, nie używa mikrofonu, nie zapisuje WAV ani nie wysyła danych do generatorów. Program nie miesza odsłuchu z innymi ćwiczeniami audio. Osobne Ustaw looper i metronom przenosi tylko parametry, bez automatycznego startu. Opisane brzmienie jest syntetyczne, nie gwarantuje imitacji rzeczywistego instrumentu.

Od 31.0.8 TEST — Tabulatura → Moje odnośniki do tabulatur: podaj pełny publiczny HTTPS oryginału, opcjonalną nazwę, a następnie „Zapisz odnośnik lokalnie”. „Otwórz oryginał” otwiera wskazaną, jawnie opisaną domenę w nowej karcie; nie ma pobierania, podglądu, kopiowania, odtwarzania ani rekonstrukcji treści serwisu przez aplikację. Usuń odnośnik usuwa wyłącznie lokalny wpis; lista jest odrębna dla gościa i kont na urządzeniu, bez synchronizacji lub kopii kartoteki. Nie zapisuj linków prywatnych ani zawierających tokeny. Własny materiał TXT nadal działa według dotychczasowych zasad.

Od 31.0.8 TEST — Odsłuch podkładu: dłuższe wybrzmiewanie wszystkich wybranych dźwięków akordu, bez zmiany basu i pulsu perkusyjnego, delikatny atak zależny od stylu i różne syntetyczne barwy akustyczna/klasyczna/clean/fortepian. Odsłuch nadal jest wyłącznie lokalnym ćwiczeniem syntetycznym, nie nagraniem znanego utworu.

31.0.12 TEST — Czytelne nazwy według przeznaczenia pliku: „Pobierz kopię kartoteki”, „Pobierz kopię kartoteki sprzed zastąpienia”, „Wczytaj kopię lub listę instrumentów”, „Wczytaj plik specyfikacji”, „Zapisz ustawienia podkładu”, „Udostępnij ustawienia podkładu”, „Wczytaj ustawienia podkładu”, „Pobierz zapytanie do instrukcji” oraz „Skopiuj zapytanie do instrukcji”. Format .json pozostaje w opisach obok przycisków; nie zmieniono zawartości ani nazwy zapisywanych plików, parserów ani zasad dostępu.
W „Prywatność i usuwanie danych” użyj „Pobierz kopię kartoteki i ustawień” (format .json; nie zawiera nagrań ani odnośników do tabulatur).

31.0.12 TEST — Lokalny generator używa trzech dotychczasowych fizycznych modeli gitar. Fortepian odtwarza krótkie rzeczywiste nagrania pojedynczych klawiszy Kawai z VCSL (CC0), zawarte w zweryfikowanym lokalnym banku. Nie pobiera utworów ani nie używa zewnętrznej usługi lub płatnego API. Rytm, bas, głośność i wybrzmiewanie akordów pozostają jak wcześniej; ocena barwy wymaga odsłuchu.

## Moje AI — panel pomocy i specyfikacji
Trzeci panel nawigacyjny, po Tunerze i Moich instrumentach. Nie jest chatbotem i nie wysyła danych do AI. „Przejdź do specyfikacji instrumentu” otwiera istniejący formularz i rozwija opcjonalną pomoc AI (ten sam import i podgląd). „Przejdź do instrukcji programu dla AI (nowa karta)” otwiera publiczną instrukcję; samodzielnie przekaż jej adres wybranemu asystentowi, jeśli chcesz uzyskać pomoc z konkretnym modułem. Nie ma bezpośredniego połączenia z usługą zewnętrzną ani API, generowania utworów lub automatycznego analizowania nagrań.
Pierwszą specyfikację instrumentu wygodnie uzupełnić na komputerze (klawiatura i większy ekran). Później otwieraj program na telefonie lub tablecie do strojenia, ćwiczeń i przeglądania kartoteki. Prywatną synchronizację włącz oddzielnie na zatwierdzonym koncie; synchronizuje tylko rzeczywiście dopuszczone dane techniczne i ustawienia. Prywatne pola, pliki, nagrania i lokalne odnośniki do tabulatur nie są automatycznie przesyłane. Nie używaj prawdziwych danych w TEST.

Wydanie 31.0.12 TEST: panel Moje AI, niezmienione trzy barwy gitar oraz nowy lokalny bank prawdziwych klawiszy fortepianu Kawai. Jeśli bank jest brakujący/niezgodny, odsłuch fortepianu nie uruchamia się i nie jest zastępowany syntezą.
