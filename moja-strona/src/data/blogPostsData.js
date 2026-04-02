import wordpress from "../assets/blog/kokpit_wordpress.jpg";
import zmianahasla from "../assets/blog/zmianahasla1.jpg";
import zmianahasla3 from "../assets/blog/zmianahasla3.jpg";
import adresurl from "../assets/blog/adres-url.jpg";
import typowastrona from "../assets/blog/typowa-strona.jpg";
import poprawnefoldery from "../assets/blog/poprawne-foldery.jpg";
import zmianalinkow from "../assets/blog/zmiana-linkow-do-podstron.jpg";
import htacess from "../assets/blog/plik-htaccess.jpg";
import kwiaciarenka2 from "../assets/blog/kwiaciarenka2.jpg";
import kwiaciarenka3 from "../assets/blog/kwiaciarenka3.jpg";
import kwiaciarenka4 from "../assets/blog/kwiaciarenka4.jpg";
import kwiaciarenka5 from "../assets/blog/kwiaciarenka5.jpg"
import kwiaciarenka6 from "../assets/blog/kwiaciarenka6.jpg"
import kwiaciarenka7 from "../assets/blog/kwiaciarenka7.jpg";
import kwiaciarenka8 from "../assets/blog/kwiaciarenka8.jpg";
import aktualizacjawordpress from "../assets/blog/aktualizacja_wordpress.jpg";
import aktualizacjawtyczek from "../assets/blog/aktualizacja_wtyczek.jpg";
import aktualizacjamotywu from "../assets/blog/aktualizacja-motywu.jpg";
import grupowaaktualizacja from "../assets/blog/grupowa_aktualizacja.jpg"
import kodstrony from "../assets/blog/kodstrony.jpg"
import kokpitbackend from "../assets/blog/kokpit_backend_wordpress.jpg";
import pobieraniekopiizapasowej from "../assets/blog/pobieranie_kopii_zapasowej.jpg";
import powrotdopanelu from "../assets/blog/powrotdopanelu.jpg"
import stronadologowania from "../assets/blog/strona-do-logowania.jpg";
import tworzeniekopizapasowej from "../assets/blog/tworzenie_kopi_zapasowej.jpg";
import dodawaniewtyczki from "../assets/blog/dodawanie_wtyczki.jpg"
import dodawaniewtyczki2 from "../assets/blog/dodawanie_wtyczki2.jpg";
import dodawaniewtyczki3 from "../assets/blog/dodawanie_wtyczki3.jpg";
import dodawaniewtyczki4 from "../assets/blog/dodawanie_wtyczki4.jpg"
import dodawaniewtyczki6 from "../assets/blog/dodawanie_wtyczki6.jpg";
import serwer from "../assets/blog/serwer.jpg";
import reklamacja from "../assets/blog/reklamacja.jpg";
import stanprzed from "../assets/blog/stanprzed.jpg"
import backlinkistanpo from "../assets/blog/backlinkistanpo.jpg";
import koszyklinkow from "../assets/blog/koszyklinkow.jpg";
import hasloiloginphp from "../assets/blog/hasloiloginphp.jpg";
import logowaniedophpmyadmin from "../assets/blog/logowanie-do-phpmyadmin.jpg";
import mojalistabazdanych from "../assets/blog/mojalistabazdanych.jpg"
import phpmyadmin from "../assets/blog/phpmyadmin.jpg";
import pobieraniebazdanychmysql from "../assets/blog/pobieraniebazdanychmysql.jpg";
import pobranebazydanych from "../assets/blog/pobranebazydanych.jpg";
import widokbazydanychvisual from "../assets/blog/widokbazydanychvisual.jpg";
import mysql from "../assets/blog/mysql.jpg";
import rodzajzamowienia from "../assets/blog/rodzajzamowienia.jpg";
import stanprzed1 from "../assets/blog/stanprzed-1.jpg";
import stanprzed2 from "../assets/blog/stanprzed2.jpg";
import statuspo from "../assets/blog/statuspo.jpg";
import przedpo from "../assets/blog/przedpo.jpg"
import ads from "../assets/blog/ads.jpg"
import ads1 from "../assets/blog/ads1.jpg"
import ads2 from "../assets/blog/ads2.jpg"
import ads3 from "../assets/blog/ads3.jpg"
import ads4 from "../assets/blog/ads4.jpg"


export const BLOG_POSTS = [
  {
    id: 1,
    slug: "zmiana-hasla-wordpress",
    title: "Zmiana hasła WordPress - kompletny poradnik do awaryjnego logowania się do strony",
    excerpt: "Dowiedz się jak przywrócić dostęp do swojej strony na WordPressie, gdy zapomnisz hasła. Proste kroki do odzyskania kontroli nad Twoją witryną.",
    category: "Wordpress",
    date: "19 Lut 2026",
    readTime: "5 min",
    image: wordpress,
    content: `
      <p>
W dzisiejszym poradniku przedstawię jak zmienić hasło do strony na Wordpress w przypadku gdy nie znamy hasła do strony ani nawet loginu. Potrzebne nam będzie do tego dostęp do bazy danych mySQL.</p>
      
      <blockquote>Każdemu może zdarzyć się sytuacja, w której strata hasła do WordPress może być problemem. W takim przypadku nie musisz panikować - istnieje kilka sposobów na przywrócenie dostępu do swojej strony.</blockquote>
      <h3>Spis treści:</h3>    
      <ul>
        <li><strong>Krok 1  </strong>Logowanie do panelu PHP my admin</strong> </li>
        <li><strong>Krok 2  </strong>znalezienie rekordu wp_users</li>
        <li><strong>Krok 3 </strong> Zmiana hasła Wordpress</li>
      </ul>
      <h3>Krok 1: Zaloguj się do php my Admin</h3>
      <p>O logowaniu się do bazdy danych php my admin mówiłem w tym poście w nagłówku o logowaniu się do bazy danych i o tym jak wygląda ten panel. 
<a href="https://www.arcadioss.pl/jak-pobrac-kopie-bazy-danych-mysql-kompletny-poradnik/">Pobieranie kopii bazy danych</a>
W tym poradniku zakładam, że masz już wiedzę na temat poruszania się po panelu php my admin</p>
      
      <h3>Krok 2: Wybierz rekord wp_users</h3>
           <img src="${zmianahasla}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />

      <p>Po zalogowaniu się i wybraniu bazy danych wordpress ukazuje nam się widok rekordów naszej strony na Wordpressie. W celu zmiany hasła wybieramy rekord WP_users</p>
     
      
      <h3>Zmiana rekordu wp users</h3>
                 <img src="${zmianahasla3}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />

      <blockquote>Wybieramy zakładke MD5 i  przy polu user__pass wpisujemy nowe hasło. Na koniec klikamy ok. Następnie po wejściu do panelu naszej strony -> W moim przypadku test.hurtowniarochu.pl/wp-admin ukazuje nam się panel do logowania do Wordpressa. Nasze nowe hasło powinno już działać</blockquote>
      
    `
  },
  {
    id: 2,
    slug: "trendy-w-web-designie-na-rok-2026",
    title: "Trendy w Web Designie na rok 2026",
    excerpt: "Minimalizm, dark mode i micro-interactions. Sprawdź, co sprawi, że Twoja strona będzie wyglądać nowocześnie w nadchodzącym sezonie.",
    category: "Design",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=800",
    content: `
      <h2>Trendy designerskie na 2026 rok</h2>
      <p>Web design szybko się zmienia, a bycie na bieżeżeści z trendami jest kluczowe dla utrzymania konkurencyjności. Oto największe trendy, które będą dominować w 2026 roku i będą definiować nowoczesny internet.</p>
      
      <h3>1. Minimalizm z Purpose</h3>
      <p>Minimalizm przestał być tylko estetycznym wyborem - teraz chodzi o cel. <strong>Każdy element na stronie musi mieć powód do bycia tam.</strong> Użytkownicy doceniają czyste, niezagracone interfejsy, które są łatwe w nawigacji.</p>
      <p>To nie jest pusty ekran - to inteligentnie rozmieszczone elementy, które prowadzą użytkownika do celu.</p>
      
      <h3>2. Dark Mode - Nie tylko trend, a standard</h3>
      <blockquote>Dark mode już nie jest dodatkiem - staje się standardem wśród nowoczesnych stron.</blockquote>
      <p>Dark mode zmniejsza zmęczenie oczu, zużywa mniej energii na urządzeniach OLED, a co najważniejsze - wygląda elegancko i nowoczesnie. Ponad 80% użytkowników woli ciemne interfejsy.</p>
      
      <h3>3. Micro-interactions</h3>
      <p>Małe animacje i interakcje robią <strong>ogromną różnicę</strong> w doświadczeniu użytkownika. Poniżej kilka przykładów:</p>
      <ul>
        <li>Hover efekty na przyciskach i linkach</li>
        <li>Smooth scrolling i page transitions</li>
        <li>Feedback po kliknięciu (loading animations)</li>
        <li>Tooltips i animowane strzałki</li>
      </ul>
      <p>Te małe detale tworzą bardziej intuicyjny i satysfakcjonujący interfejs.</p>
      
      <h3>4. Typography jako Element Designu</h3>
      <p>Typografia przestała być jedynie czcionką - to teraz główny element designu strony. Duże, ekspresyjne fonty z zmienną grubością są wszędzie i przyciągają wzrok.</p>
      <p>Duże headery, kontrast pomiędzy grubościami czcionek, i prawidłowe line-height to klucz do nowoczesnego wyglądu.</p>
      
      <h3>5. Inkluzywny Design</h3>
      <p>Dostępność (a11y) nie jest opcjonalna - to <strong>obowiązkowy standard</strong>. Strony muszą być:</p>
      <ul>
        <li>Obsługiwane przez czytniki ekranu dla osób niewidzących</li>
        <li>Mieć odpowiedni kontrast kolorów</li>
        <li>Być nawigowalne za pomocą klawiatury</li>
        <li>Mieć responsywny design na wszystkich urządzeniach</li>
      </ul>
      
      <h3>Podsumowanie</h3>
      <p>2026 to rok, w którym design i funkcjonalność muszą pracować razem w doskonałej harmonii. Strona musi być nie tylko piękna, ale też intuicyjna, szybka i dostępna dla wszystkich.</p>
    `
  },
  {
    id: 3,
    slug: "react-vs-wordpress-co-wybrac-dla-twojej-firmy",
    title: "React vs WordPress – co wybrać dla Twojej firmy?",
    excerpt: "Analizujemy oba rozwiązania pod kątem SEO, bezpieczeństwa i możliwości skalowania biznesu w Internecie.",
    category: "Technologia",
    date: "28 Sty 2026",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    content: `
      <h2>React czy WordPress? Porównanie dla Twojej firmy</h2>
      <p>To pytanie zadają sobie wszyscy przedsiębiorcy chcący budować swoją obecność online. <strong>Obie technologie mają swoje zalety i wady.</strong> Oto szczegółowe porównanie, które pomoże Ci podjąć właściwą decyzję.</p>
      
      <h3>WordPress - Szybki Start i Niska Bariera Wejścia</h3>
      <p>WordPress to najpopularniejszy system zarządzania treścią na świecie. Łatwy w obsłudze, tanie hostingi, ogromna liczba gotowych rozwiązań.</p>
      
      <p><strong>✓ Zalety WordPress:</strong></p>
      <ul>
        <li>Łatwy w użytkowaniu nawet dla początkujących bez wiedzy technicznej</li>
        <li>Ogromna biblioteka gotowych szablonów i wtyczek</li>
        <li>Naturalnie przyjazny dla SEO (dzięki wtyczkom jak Yoast)</li>
        <li>Bardzo niskie koszty hostingu i domeny</li>
        <li>Duża społeczność i mnóstwo tutoriali online</li>
      </ul>
      
      <p><strong>✕ Wady WordPress:</strong></p>
      <ul>
        <li>Bezpieczeństwo - popularny cel ataków hakerów</li>
        <li>Wolniejszy niż aplikacje custom czy nowoczesne technologie</li>
        <li>Ograniczone możliwości skalowania dla dużych projektów</li>
        <li>Zależny od wtyczek osób trzecich - czasem problemy z kompatybilnością</li>
      </ul>
      
      <h3>React - Moc i Nieskończona Elastyczność</h3>
      <p>React to biblioteka JavaScript do budowania nowoczesnych interfejsów. Wymaga więcej wiedzy technicznej, ale oferuje nieograniczone możliwości.</p>
      
      <p><strong>✓ Zalety React:</strong></p>
      <ul>
        <li>Nieograniczona elastyczność i customizacja do Twoich potrzeb</li>
        <li>Wysoka wydajność i responsywność aplikacji</li>
        <li>Idealne dla zaawansowanych funkcjonalności i aplikacji webowych</li>
        <li>Pełna kontrola nad kodem i bezpieczeństwem</li>
        <li>Doskonałe dla startupsów i innowacyjnych projektów</li>
      </ul>
      
      <p><strong>✕ Wady React:</strong></p>
      <ul>
        <li>Wymaga doświadczonego developera/zespołu</li>
        <li>Wyższe koszty początkowe development + hosting</li>
        <li>SEO wymaga dodatkowych ustawień (SSR/SSG)</li>
        <li>Dłuższy czas na postawienie projektu</li>
      </ul>
      
      <h3>Kiedy wybrać WordPress?</h3>
      <blockquote>WordPress to świetny wybór dla blogów, prostych witryn firmowych i stron e-commerce z ograniczonym budżetem.</blockquote>
      <p>Idealne dla małych firm, freelancerów i osób, którym brakuje doświadczenia technicznego. Możesz być online już w ciągu kilku godzin.</p>
      
      <h3>Kiedy wybrać React?</h3>
      <blockquote>React to wybór dla ambitnych projektów, aplikacji webowych, SaaS-ów i platform innowacyjnych.</blockquote>
      <p>Gdy potrzebujesz zaawansowanych funkcjonalności, skalowania i profesjonalnego podejścia. Inwestycja wyższa, ale zwrot o wiele lepszy.</p>
      
      <h3>Moja rekomendacja</h3>
      <p><strong>Wybór zależy od trzech głównych czynników:</strong></p>
      <ul>
        <li><strong>Budżet:</strong> Mały budżet? WordPress. Większy budżet? React.</li>
        <li><strong>Skalowanie:</strong> Planujesz rośnięcie? React to bezpieczniejszy wybór.</li>
        <li><strong>Waszych umiejętności:</strong> Nie masz developera? WordPress. Masz dobry zespół? React.</li>
      </ul>
      <p>Dla lokalnego biznesu WordPress to super opcja. Dla nowoczesnej aplikacji czy platformy - React to droga przyszłości.</p>
    `
  },
    {
    id: 4,
    slug: "zmiana-adresu-url-dla-strony-internetowej-kompletny-poradnik",
    title: "Kompletny poradnik o zmiane adresu URL dla strony internetowej",
    excerpt: "Zmiana adresu url dla strony internetowej, kompletny poradnik",
    category: "Technologia",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: adresurl,
    content: `
      <h2>Wstęp</h2>
      <p>Na początku mojej przygody z tworzeniem stron internetowych zajmowałem się głównie stronami na Wordpress, tam zmiana adresu URL jest dość prosta, ale tworzenie stron na Wordpressie ma wiele ograniczeń, dlatego zacząłem pisać kod ręcznie. </p>
      <p>Stworzyłem stronę i postawiłem ją na serwerze, jednak coś mi nie pasowało. W adresie URL był sufiks pliku czyli.html. Nie jest to specjalnie przyjazna nazwa adresu URL, dlatego w tym poradniku omówię jak najprościej zmieniać adresy URL </p>
      <p>Ponadto pokażę również jak stworzyć plik htaccess, który przekieruje użytkowników z starego linku do nowego, bardziej przyjaznego użytkownikowi</p>

      <h3>Zmiana adresu URL zaczynamy od serwera</h3>
      <img src="${typowastrona}" alt="typowa strona" className="w-full rounded-lg my-6" />
      <blockquote>Na początku trochę bezmyślnie wrzuciłem do folderu public html wszystkie podstrony czyli index.html, polityke-prywatnosci.html oraz regulamin.html do jednego pliku, jest to błąd, który należy poprawić </blockquote>
      <p>Należy stworzyć skopiować te pliki i stworzyć osobne foldery dla każdej strony. Stworzyłem następnie folder strona-glowna,regulamin, polityka-prywatnosci i wkleilem tam kopie plikow nazywając je index.html </p>
      <p>W ten sposób, jeżeli ktoś wpisze adres hurtowniarochu.pl/regulamin przejdzie on do folderu regulamin, a jako, że znajduje się w nim plik o nazwie index, to ta strona zostanie uruchomiona z poprawnym adresem URL, stronę główną należy zostawić w folderze głównym publich html o nazwie index.html oraz stworzyć podfolder strona-glowna w którym zamieścimy powieloną stroną główną. Powinno to wyglądać jak na obrazku poniżej</p>
      <img src="${poprawnefoldery}" alt="poprawne foldery" className="w-full rounded-lg my-6" />

      <h3>Zmiana adresu URL - niedziałające pliki</h3>

      <p> W tej chwili tuż po takiej zmianie przestaną być dołączane do nowych stron zasoby, takie jak css, java script i grafiki. Powodem dla tego jest, złe zaznaczenie folderu źródłowego. Jeżeli do tej pory link prowadził do folderu <link rel="stylesheet" href="assets/css/swiper-bundle.min.css"> to prowadził on do folderu powyżej.</p>
      <p>Dlatego dla każdej takiej strony musimy pozmienić źródła plików na początu na ../</p>
      <p>Przykładowo</p>
      
      <blockquote>"link rel="stylesheet" href="../assets/css/swiper-bundle.min.css"</blockquote>
Dotyczy to zarówno linkowania zdjęć, plików javascript i innych plików lokalnych. Jeżeli zaciągamy biblioteki z sieci np  ze strony boxicons pobieramy ikony to nie ma potrzeby zmiany linku</p>
     
<h3>Adres URL - zmiana linków do podstron​</h3>
<p>Poprzednio w stopce moje linki prowadziły bezpośrednio do plików polityka-prywatnosci.html oraz regulamin.html. Teraz po przeniesieniu tych stron do odpowiednich folderów i nazwaniu ich index.html we wszystkich linkach zmieniamy link na adres folderu czyli w tym przypadku na /polityka-prywatnosci oraz /regulamin </p>
            <img src="${zmianalinkow}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
      <p>W ten sposób po kliknięciu w linki w stopce, użytkownik zostanie przeniesiony do odpowiednich folderów, a tam znajduje się plik index.html, który zostanie uruchomiony i strona będzie miała poprawny adres URL</p>
<p>Wtedy przekieruje to nas na odpowiedni folder i odpowiednią stronę. Proszę pamiętać również o tym w przypadku przekierowania kliknięcia w logo na folder strona-glowna. Jednak to nie jest wszystko, co w przypadku ,gdy ktos ma zapisaną naszą stronę z końcówką html a my już ją usuneliśmy? Chcielibyśmy przekierować go do strony z odpowiednim adresem URL</p>
<h3>Plik .htaccess  sposób na przekierowania 301​</h3>
<p>Należy utworzyć plik o nazwie .htaccess, jeżeli nie można tego zrobić to tworzymy dokument tekstowy o dowolnej nazwie i go zapisujemy. Następnie klikamy na nim plik --> Zapisz jako -->.htaccess</p>
<blockquote>Powinno to rozwiązać wszelkie problemy z tworzeniem pliku. Plik ten służy do konfiguracji serwera apache. Jego składnia jest zbudowana z dyrektyw, lecz na potrzeby dzisiejszego poradnika, nie potrzebujemy znać ich wszystkich. Skorzystamy z prostej dyrektywy redirect.</blockquote>
 <img src="${htacess}" alt="plik htacess" className="w-full rounded-lg my-6" />
 <p>Wystarczy po lewej stronie wpisac stara nazwe adresu url czyli /regulamin.html a po prawej link do którego ma ona prowadzić. W ten sposób uzyskamy przejrzysty adres URL strony internetowej i będziemy mieli pewność, że osoby, które znają tylko stary link zostaną przekierowane w odpowiednie miejsce..</p>
 <p>Oczywiście plik .htaccess ma wiele innych możliwości konfiguracji serwera, natomiast nie sądzę, żeby poświęcanie czasu na jego naukę było obecnie dobrym wyborem. W siecie dostępnych jest dużo gotowych generatorów tworzących kod do pliku .htaccess. W ten sposób czas poświęcony na naukę dyrektyw możemy poświęcić na co innego.</p>
 <p>Jedną ze stron do generowania gotowego kodu .htacces jest https://www.htaccessredirect.net/<p>

    `
  },
  {
   id: 5,
    slug: "fakty-o-pozycjonowaniu-stron-internetowych-o-ktorych-nie-mowia",
    title: "Fakty o pozycjonowaniu stron internetowych, o których się nie mówi​",
    excerpt: "Prawda o tym co naprawdę działa w SEO",
    category: "SEO",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: kwiaciarenka4,
    content: `
      <h2>Wstęp</h2>
      <p>Kończyłem wiele kursów SEO i przeczytałem dużo materiałów i artykułów na temat pozycjonowania strony internetowej a czułem się, że dalej nic nie wiem. Myślałem, że jak stworzyłem już swoją stronę na Wordpressie to od razu zacznie ona zarabiać na siebie i klienci będą walić drzwiami i oknami. </p>
      <p>Zabawne było to, że każdy  w pozycjonowaniu strony w google chciałby magicznej pigułki, tak jakby to jedno rozwiązanie nagle miało sprawić, że ruch na stronie będzie się pojawiać. Sam też należałem do jednej z tych osób. Teraz postrzegam sprawę zupełnie inaczej. Jeżeli chce się mieć dobrze wypozycjonowaną stronę, to trzeba naprawdę wykonać dużo pracy. Pracy przede wszystkim regularnej i być niesamowicie cierpliwym. </p>

      <h3>Dobrze wypozycjonowana strona to niekoniecznie zarabiająca strona</h3>
      <blockquote>Załóżmy, że twoja twoje marzenie o byciu na pierwszym miejscu w Googlu się spełniło, klient wyszukując frazę XYZ trafia od razu do Ciebie, jesteś już naprawdę spełniony. Ale pojawia się mały problem. Twoje przychody jak stały tak dalej stoją w miejscu. Sfrustrowany całą sytuacją nie wiesz o co chodzi, przecież masz pierwsze miejsce w Google! </blockquote>
      <p>Zgadza się, ale samo bycie wysoko nie wystarczy. Treść na którą trafi musi go przyciągnąć. Musi go zaangażować i dostarczać mu dużo wartości. Podstawowy proces zakupowy wygląda inaczej niż nam się zdaje. W naszych głowach klient wchodzi na stronę główną następnie ofertową i wypełnia formularz kontaktowy.</p>
      <p>Tak, kiedyś też tak myślałem. Co ciekawe mówi się, że klient musi mieć styczność z marką około 6 razy zanim dokona zakupu i nie inaczej jest w tym przypadku. Droga klienta nie jest taka bezpośrednia. Najpierw wejdzie na poradnik, potem ofertę, potem z powrotem do poradnika. Potem wyjdzie ze strony i zapomni o sprawie i wróci po paru dniach.</p>

      <h3>Pozycjonowanie strony w google wymaga cierpliwości i dużo pracy​</h3>

      <p> Często słyszę pytania od klientów na temat jak wysoko będzie moja strona w Googlu. Wyobraź sobie sytuację, w której musisz klientowi wytłumaczyć, że nie ma gwarancji że jego strona będzie na pierwszym miejscu? Ba może nie być nawet na trzeciej stronie!</p>
      <blockquote>NAJWAŻNIEJSZE JEST PISANIE TREŚCI, ale takich o wysokiej jakości i nie skopiowanych. Trzeba rozwiązywać problemy klientów, być dla nich pomocą. Wasza strona musi być miejsce w którym znajdą odpowiedzi na nurtujące ich pytania dotyczące strony.
Do pozycjonowania strony w Google potrzeba czasu, ale to nie jest tak, że czas musi po prostu upłynąć.</blockquote>
      <p>Trzeba przynajmniej raz w tygodniu zamieszczać wpis, artykuł, stworzyć nową podstronę. Znam przypadki w którym nawet pomimo takiej pracy, pierwsze wyniki przychodzą dopiero po dwóch, trzech latach...</p>
      <p>Na pewno jako przedsiębiorca masz dużą wiedzę na temat swojego biznesu. Dzieląc się z nią rozwiązujesz problemy internautów i zachęcasz ich do spędzania czasu na twojej stronie. Im więcej napiszesz treści poradnikowych, tym więcej czasu spędzą oni na twojej stronie i przełoży się to na większe przychody</p>
      
     
<h3>Trzeba dobrze pisać, albo zatrudniać copywriterów, aby strona była wypozycjonowana​</h3>
<p>Tak to fakt, natomiast tekst zawarty na stronie musi mieć merytoryczne treści. Problem polega na tym, że wiedzę na temat twojego biznesu masz ty. Ty i przede wszystkim ty. Żadna agencja seo nie zna nowinek technicznych i wiedzy potrzebnej w twojej dziedzinie.</p>
<p>Załóżmy, że zajmujesz się naprawą sprzętu elektronicznego. Jak agencja ma tworzyć treści na temat tranzystorów, prostowników i zasilaczy? Nie mają pojęcia co to jest! Dlatego te treści powinny być tworzone wspólnie z właścicielem. To on powinien dostarczać fachowej wiedzy.</p>
<p>Problem polega na tym, że przedsiębiorcy rzadko kiedy chcą się tym sami zajmować. Wytłumacz przeciętnemu biznesmenowi, że poza pracą 15h dziennie jeszcze musi napisać artykuł na 1000 słów! Nikt tego nie będzie robić! </p>
<h3>Agencje SEO są bardzo drogie​</h3>
<p>Stawki rzędu kilkunastu tysięcy złotych miesięcznie nikogo tutaj nie dziwią. Ponadto agencje SEO nieraz wymagają umowy długoterminowej. Osobie, która dopiero zaczyna swój biznes ciężko jest wyłożyć takie pieniądze na stół. To nie wszystko. Na efekty z SEO pod warunkiem, że robimy wszystko dobrze trzeba odczekać. Nawet sporo odczekać.</p>
<p>W takim przypadku uważam, że zamiast inwestować w agencje SEO dużo lepiej jest zainwestować te środki w reklamę Google Ads, bądź na innych platformach. Pozwoli to nam na dużo szybszy zwrot z inwestycji</p>
<p>Nie w każdej branży reklama Google Ads pomoże. Są branże dla których dużo bardziej polecam na reklamę na Facebooku, bądź na innych mediach społecznościowych</p>

<h3>Są branże, w których jest po prostu łatwiej​</h3>
<p>Wszystko zależy od tego jakiego rodzaju jest do produkt. W przypadku zakupu tanich przedmiotów nie zastanawiamy się zbytnio. Przypomnij sobie ile razy niepotrzebnie kupiłeś pod wpływem emocji rzecz, której nigdy potem nie użyłeś. Przykładowo w mojej branży gdzie usługi są droższe, klient naprawdę musi Ci zaufać</p>
<p>I tak dla elektryka, gdzie jest duża potrzeba fachowców, a popyt jest ogromny jest po prostu łatwiej. Rozwinę jeszczę te myśl. Strona internetowa to jest mnożnik twojego biznesu. Jeżeli on sam w sobie nie funkcjonuje, strona niekoniecznie Ci pomoże.</p>
<h3>Wszelkie audyty SEO nie mają sensu​</h3>
<p>Spójrz proszę na powyższe dwa audyty seo. Jedną z nich jest strona mojego konkurenta, który jest na pierwszym miejscu, a na drugim ja kiedy byłem daleko za nim!

Obydwaj mamy wynik 85, a nasze pozycje znacząco się różnią.</p>
            <img src="${kwiaciarenka2}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />

             <img src="${kwiaciarenka3}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
             <p>Zwróć uwagę, że w trakcie audytu wyszło na jaw, że mam dwa problemy ze stroną, a ktoś kto jest na pierwszym miejscu ma ich sześć! Czy dalej wierzysz, że audyty seo online mają sens?</p>
<h3>Nie wpadaj w pułapkę wtyczek do pozycjonowania​</h3>
<p>Gdy zaczynałem robić strony internetowe i odkryłem wtyczki do SEO to oniemiałem. Mysłałem, że znalazłem złotą pigułkę i teraz moja strona już będzie wysoko! Błąd

Zobacz na wynik SEO z wtyczki YOAST SEO mojej klientki:</p>
             <img src="${kwiaciarenka8}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
            <blockquote>A o to mój wynik SEO dla tej samej wtyczki </blockquote>
             <img src="${kwiaciarenka5}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
             <p>W teorii wychodziłoby na to, że skoro ona ma lepszy wynik w yoast SEO, to ona powinnna mieć lepiej wypozycjonowaną stronę internetową. Okazuje się, że jest również z goła inaczej. Spójrz na wykresy poniżej:</p>
             <img src="${kwiaciarenka6}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
             <img src="${kwiaciarenka7}" alt="zmiana hasła wordpress" className="w-full rounded-lg my-6" />
            <p>Pomimo tego, że mam lepsze wyniki w Yoast SEO to moja klientka ma 10x więcej wyświetleń i kliknięć! Oczywiście są pewne parametry w tych wtyczkach, które naprawdę są ważne, ale 90% z nich można pominąć. Nadmierne skupianie się aby ocena SEO i czytelności były na zielono to strata czasu.</p>
            <h3>W pozycjonowaniu stron internetowych 20% działań daje 80% rezultatów​</h3>
            <p>Wszystko zależy od tego na co poświęcamy uwagę. Nie widzę sensu w skupianiu się na działaniach, które nie podnoszą nas w górę w google, ani nie zwiększają obrotu sklepu bądź firmy. Niestety, wiele ludzi zastanawia się w SEO nad rzeczami totalnie nieistotnymi i to nim poświęca większość swojej uwagi. W tym wpisie natomiast nie będę szczegółowo omawiał rzeczy, które naprawdę działają. </p>




    `
  },
    {
   id: 6,
    slug: "samodzielne-administrowanie-stronami-internetowymi-kompletny-przewodnik",
    title: "Samodzielne administrowanie stronami internetowymi - kompletny przewodnik dla początkujących​",
    excerpt: "Administrowanie stronami internetowymi",
    category: "Wordpress",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: kodstrony,
    content: `
      <p>Powierzenie administrowania stroną agencji marketingowej ma swoje korzyści, ale i minusy. Co prawda mamy pewność, że wszystko jest zrobione dobrze, natomiast wiążę się to z miesięcznym abonamentem rzędu kilkuset złotych.</p>
      <p>Z tego względu coraz więcej właścicieli stron zamierza samodzielnie ją prowadzić. W przypadku stron na Wordpressie, nie jest to w szczególności skomplikowane. Uważam, że osoby z dobrą znajomością obsługi komputera spokojnie sobie z tym poradzą dzięki temu poradnikowi.</p>
      <h3>Dla kogo jest ten poradnik o administrowaniu stronami internetowymi?</h3>
      <blockqoute>Jest on dla osób, które samodzielnie chcą prowadzić swoją stronę na Wordpressie i zredukować koszty utrzymania. Aby zobaczyć czy mamy stronę na Wordpressie, wpiszmy adres swojej strony z ukośnikiem wp-admin np. arcadioss.pl/wp-admin jak na zdjęciu poniżej</blockqoute>
             <img src="${stronadologowania}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Może się okazać, że jest dodatkowe zabezpieczenie przed logowaniem się na takiej stronie i do logowania służy spersonalizowany link np arcadioss.pl/panel Jeżeli twój projektant strony na internetowej nie podawał specjalnego linku do logowania to na 90% będzie to adres z końcówką wp-admin</p>
<p>Po wpisaniu adresu powinno nam się pokazać okno do logowania do naszej strony internetowej. Wpisujemy tutaj dane podane przez twórcę strony w celu zalogowania się do kokpitu strony, którą chcemy administrować.</p>

             <img src="${wordpress}" alt="strona do logowania" className="w-full rounded-lg my-6" />

      <h3>Pierwsze kroki w administrowaniu stroną internetową</h3>
      <p>Jeżeli przeszedłeś przez powyższy punkt powinieneś widzieć kokpit swojej strony tak jak na zdjęciu poniżej:</p>
                   <img src="${kokpitbackend}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Jeżeli nie przeszedłeś do tego etapu, to prawdopodobnie strona nie jest postawiona na platformie WordPress, lecz na innym systemie. Może się okazać, że jest napisania kodem za pomocą HTML, CSS i JavaScript a zarządzanie taką stroną nie jest już według mnie dla osób początkujących.</p>
<p>Wtedy lepiej zostawić prowadzenie strony www agencji, gdyż trzeba będzie się zalogować do serwera i dokonywać zmian w kodzie. Osoba niedoświadczona mogłaby na tym etapie uszkodzić stronę i wstrzymać jej działanie. Jeżeli natomiast wszystko wygląda jak na zdjęciu powyżej to zapraszam do dalszego czytania.</p>
<p>Chciałbym tylko dodać, że gdy nie masz tego widoku i jesteś na stronie głównej, to wystarczy kliknąć logo W, aby przenieść się do widoku na poprzednim zdjęciu</p>
                   <img src="${powrotdopanelu}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>I analogicznie, żeby przenieść się do widoku strony głównej klikamy nazwę strony, w tym przypadku arcadioss.pl</p>
<h3>Co trzeba aktualizować na stronie www?</h3>
<blockquote>Do cyklicznych działań należą:</blockquote>
     <ul>
        <li>Aktualizacja wtyczek</li>
        <li>Aktualizacja wersji Wordpress</li>
        <li> Aktualizacja motywu.</li>
           </ul>
<p>W tym poradniku przeprowadzę Cię krok po kroku po każdym tym punkcie</p>
<h3>Aktualizacja wtyczek na stronie WordPress</h3>
<p>Aby zaktualizować wtyczki należy na kokpicie po lewej stronie kliknąć w zakładkę wtyczki.
Pojawi nam się wtedy lista zainstalowanych i używanych przez nas wtyczek. Warto ją zrewidować i zobaczyć czy na pewno wszystkie są nam potrzebne i czy nie możnaby jakiejś usunąć. Jeżeli nie czujesz się na tyle pewnie, żeby to zrobić to pomiń proszę ten krok. Warto w miejscu wtyczek trzymać porządek i mieć tylko te, których faktycznie używamy.</p>
                   <img src="${aktualizacjawtyczek}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Na tym zdjęciu masz przykład z mojej strony www. Nasza administracja będzie polegać na kliknięciu uruchom aktualizacje przy każdej wtyczce, ale jeżeli chcesz ten proces przyśpieszyć to jest jeszcze druga metoda:</p>
                   <img src="${grupowaaktualizacja}" alt="strona do logowania" className="w-full rounded-lg my-6" />

<p>Możesz zaznaczyć pole przy napisie wtyczka, i z wybieranej listy wybrać aktualizuj a następnie zastosuj. Tym samym jednym ruchem zaktualizują Ci się wszystkie wtyczki na stronie WordPress</p>
<h3>Aktualizacja WordPress</h3>
<p>Na dzień pisania tego wpisu najnowszą wersją WordPress jest wersja 6.8.2 i warto dbać o regularne aktualizacje. Aby przejść do tego kroku w zakładce po lewej wybieramy kokpit.
Jeżeli jest dostępna nowsza wersja, to powinien ukazać się nam poniższy komunikat:</p>
                   <img src="${aktualizacjawordpress}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Wystarczy wtedy kliknąć zaktualizuj teraz i tym samym kolejny punkt z listy mamy gotowy</p>
<h3>Aktualizacja motywu</h3>
<p>Kolejnym zadaniem w naszym administrowaniu strony internetowej jest aktualizacja motywu. W tym celu na kokpicie wybieramy wygląd, a następnie motywy
Powinien nam się pokazać widok jak poniżej:</p>

                   <img src="${aktualizacjamotywu}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>
Oczywiście u Ciebie widok może się różnić, ponieważ możesz mieć zainstalowany inny motyw. Ja korzystam z Hello Elementor, natomiast u Ciebie może być np. Astra.</p>
<p>W celu aktualizacji motywu wystarczy kliknąć uruchom aktualizacje, jeżeli nie pojawia nam się ten komunikat oznacza to, że mamy aktualną wersję motywu</p>
<h3>Tworzenie kopi zapasowej</h3>
<p>Dobrą praktyką w prowadzeniu strony internetowej jest regularne tworzenie kopii zapasowej. Dobrą praktyką jest comiesięczne tworzenie takiej kopii zapasowej, lub po każdej zmianie na stronie tj. zaktualizowaniu punktów podanych powyżej, bądź zmianie treści. Nie należy tylko ograniczać się na tworzeniu kopii zapasowej, ale trzeba też przemyśleć kwestię przechowywania plików z naszej strony</p>
<p>Jestem zdania, że dobrze jest mieć pliki strony w kilku miejscach. Można je trzymać lokalnie na dysku komputera, na zewnętrznym nośniku bądź w chmurze. Nikt nie chciałby znaleźć się w sytuacji w którym jego strona internetowa przestała działać i nie ma możliwości wgrania starej wersji strony</p>

<p>Istnieją dwie metody na tworzenie kopii zapasowej na Wordpressie. Jednym jest korzystanie z wtyczki takiej jak wpVivid, którą serdecznie polecam. Jest to w pełni darmowe narzędzie, które wystarcza dla podstawowych potrzeb. Drugą metodą jest logowanie się do serwera za pomocą programu FieZilla i zgrywanie danych strony lokalnie.</p>

                   <img src="${tworzeniekopizapasowej}" alt="strona do logowania" className="w-full rounded-lg my-6" />
                   <p>Dla osób początkujących polecam korzystanie z pierwszej opcji i trzymanie plików w kilku miejscach. Przedstawienie sposobu tworzenia kopii zapasowej jest trochę dłuższe, dlatego przedstawię to krok po kroku w kolejnym wpisie.</p>
                   <p>W celu stworzenia kopii zapasowej w podanej przeze mnie wtyczce wystarczy na kokpicie WordPress wybrać zakładkę Wp Vivid a następnie kliknąć Backup Now. Utworzy się nam wtedy kopia zapasowa, a na dolnym pasku możemy ją pobrać przyciskiem download</p>
                                     <img src="${pobieraniekopiizapasowej}" alt="strona do logowania" className="w-full rounded-lg my-6" />

 <h3>Podsumowanie</h3>
 <p>Wszelkie podane czynności takie jak aktualizacje i tworzenie kopii zapasowej nie należą do najtrudniejszych zadań. Myślę, że właściciele stron są w stanie wykonać takie zadanie samodzielnie i dzięki temu poradnikowi mają taką możliwość.</p>

 

<p>Sytuacja jest nieco inna gdy wystąpił nieoczekiwany błąd na stronie związany np. z kodem strony, która chcemy administrować. Wtedy potrzebna będzie już nam pomoc twórcy strony, gdyż samodzielna naprawa może się okazać niemożliwa.</p>

 

<p>Przy poruszaniu się po kokpicie należy zachować szczególną ostrożność, jeżeli nie jesteśmy pewni jakiejś czynności, lepiej oddać ją specjaliście. W innym wypadku moglibyśmy np. coś uszkodzić na stronie, usunąć przez pomyłkę wpis, stronę bądź jakąś wtyczkę.</p>
   




    `
  },
      {
   id: 7,
    slug: "jak-zrobic-kopie-zapasowa-strony-internetowej-kompletny-poradnik",
    title: "Jak zrobić kopię zapasową strony internetowej? Kompletny poradnik​",
    excerpt: "Administrowanie stronami internetowymi",
    category: "Technologia",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: serwer,
    content: `
      <p>W tym poradniku omówię dwie najpopularniejsze metody do utworzenia kopii zapasowej strony www, niezależnie od tego czy jest to strona na Wordpressie, czy też pisana ręcznie przez programistę.</p>
      <p>Pokażę krok po kroku jak wykonać kopie zapasową przy użyciu wtyczki bądź przy użyciu klienta FTP</p>
      <p>FTP – File Transfer Protocol jest to protokół transferu plików umożliwiający przesył danych między serwerem FTP a klientem FTP za pomocą połączenia TCP. Połączenie te działa dwukierunkowo. Do przesyłu danych za pomocą klienta FTP będzie nam potrzebny specjalny program, dlatego w dalszej części artykułu wylistuje programy FTP</p>
      <h2>Backup strony internetowej, jakie mamy dostępne programy?</h2>
      <h3>Za pomocą wtyczki</h3>
      <ul>
        <li>Updraft Plus</li>
        <li>Duplicator</li>
        <li>All in One WP</li>
        <li>WPVivid</li>
      </ul>
      <h3> Za pomocą klienta FTP</h3>
       <ul>
        <li>WinSCP</li>
        <li>Cyberduck</li>
        <li>Filezilla</li>
      </ul>
      <h3>Jakich program ja używam żeby przywrócić kopie zapasową?</h3>
      <p> Zachęcam do korzystania z dwóch bezpłatnych narzędzi jakimi są Wpvivid dla tworzenia kopii zapasowej przy pomocy wtyczki i Filezilla.</p>
      <p>Są to przyjazne użytkownikom w pełni darmowe oprogramowania, które nadają się dla osób początkujących. W dalszej części tego poradnik pokażę krok po kroku jak te programy zainstalować i jak wykonać za ich pomocą kopię zapasową</p>
      <h3>Przywrócenie kopii zapasowej przy użyciu wtyczki WordPress wpvivid</h3>
      <p>Po zalogowaniu się do kokpitu wordpressa przejdź do zakładki wtyczki i kliknij dodaj wtyczke</p>
                         <img src="${dodawaniewtyczki}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<blockquote>Następnie klikamy dodaj wtyczkę i wpisujemy wp vivid i instalujemy wtyczkę wpvivid. </blockquote>
<p>Wybieramy wtyczkę po lewej i ją instalujemy. Ja akurat mam już zainstalowaną tylko niezaktualizowaną, dlatego pojawia mi się komunikat o aktualizacji.</p>
                         <img src="${dodawaniewtyczki6}" alt="strona do logowania" className="w-full rounded-lg my-6" />
                         <img src="${dodawaniewtyczki4}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Po stronie kokpitu Wordrees po lewej stronie powinna nam się utworzyć zakładka WPvivid, klikamy na nią lewym przyciskiem myszy. Następne mamy panel do sterowania wtyczką. W zakładce Back &Restore zaznacczamy opcje tak jak na zdjęciu poniżej: Database+Files oraz Save Backups in local. Po zaznaczeniu tych opcji wciskamy przycisk Backup Now </p>
                         <img src="${tworzeniekopizapasowej}" alt="strona do logowania" className="w-full rounded-lg my-6" />

      <p>Spowoduje to utworzenie kopii zapasowej w oknie poniżej. Zalecam trzymanie tej kopii w kilku miejscach, np. na zewnętrznym dysku. Klikamy Download i pobieramy naszą kopię zapasową. W przypadku, gdy strona zajmuję trochę więcej miejsca, to nasza kopia zapasowa może być podzielona na parę plików</p>
                               <img src="${pobieraniekopiizapasowej}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<h3>Przywrócenie kopii zapasowej przy użyciu programu FileZilla</h3>
      <p>Dzięki tej metodzie możemy pobrać kopię zapasową dowolnej strony, nie musi ona być koniecznie na Wordpressie. Natomiast jeżeli chcemy skopiować stronę na Wordpressie, to ta metoda może zająć więcej czasu. Wynika to z tego, że bezpośrednie pobieranie z serwera trwa dłużej niż w przypadku pobierania plików poprzez wtyczkę wp vivid.</p>
      <p>Po pobraniu programu pokaże się nam następujące okno. Musimy się zalogować do serwera, dane do logowania powinien nam udostępnić hostingodawca. W zakładce serwer wpisujemy nazwę serwera, pamiętajmy aby tu wpisywać nazwę serwera z początkiem www a nie https</p>
                               <img src="${dodawaniewtyczki2}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<p>Po zalogowaniu się ujrzymy strony znajdujące się na naszym serwerze. Pliki powinny znajdować się w folderze public_html. Następnie kopiujemy je na nasz lokalny dysk. Zalecam być ostrożnym przy kliencie FTP. Nie chcielibyśmy przez pomyłkę usunąć potrzebnych nam plików.</p>
                               <img src="${dodawaniewtyczki3}" alt="strona do logowania" className="w-full rounded-lg my-6" />
<h3>Podsumowanie</h3>
<p>Tworzenie kopii zapasowej nie należy do najtrudniejszych zadań. Myślę, że właściciele stron są w stanie wykonać takie zadanie samodzielnie i dzięki temu poradnikowi mają taką możliwość. </p>
<p>Przy poruszaniu się po kliencie FTP Filezilla należy zachować szczególną ostrożność, jeżeli nie jesteśmy pewni jakiejś czynności, lepiej oddać ją specjaliście. W innym wypadku moglibyśmy np. coś uszkodzić na stronie, usunąć przez pomyłkę wpis, stronę bądź jakąś wtyczkę </p>
      
    




    `
  },
     {
   id: 8,
    slug: "moja-opinia-o-stronie-wypromowani-pl",
    title: "Moja opinia o wypromowani.pl​",
    excerpt: "Moja opinia o wypromowani.pl",
    category: "SEO",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: koszyklinkow,
    content: `
    <h2>Moja opinia o wypromowani.pl</h2>
    <p>W tym wpisie opisze moje doświadczenie z serwisem wypromowani.pl.</p>
<p>Zakupiłem w tym serwisie 200 backlinków do mojej strony internetowej www.arcadioss.pl dnia 05.09.2025. Zależało mi na poprawie swojej widoczności w internecie, dlatego chciałem wypróbować linki prowadzące do mojej strony internetowej</p>
<h3>Stan mojej witryny przed kupieniem backlinków w wypromowani.pl</h3>
<p>Przed wykupieniem backlinków posiadałem ich około 148 (stan na 9 września 2025). Do sprawdzania backlinków korzystam ze strony: https://ahrefs.com/backlink-checker </p>
       <img src="${stanprzed}" alt="stan przed" className="w-full rounded-lg my-6" />
                               <h3>Wypromowani.pl stan po wykupieniu backlinków</h3>
                               <p>Po 10 dniach od zakupu sprawdzam stan backlinków dla mojej witryny </p>
                                <img src="${backlinkistanpo}" alt="stan po" className="w-full rounded-lg my-6" />
<p>Po raportach ewidentnie widać, że usługa nie została zrealizowana </p>
<h3>Wypromowani.pl problem z obsługą klienta</h3>
<p>Zdjęcie z obsługi klienta na dzień 19.09.2025. Dwukrotnie zgłaszałem problem z zamówieniem jednak nie dostałem odpowiedzi.</p>
       <img src="${reklamacja}" alt="stan przed" className="w-full rounded-lg my-6" />
<h3>Podsumowanie</h3>
<p>Zdecydowanie nie polecam tego serwisu. Dopiero po paru tygodniach dostałem odpowiedź, że usługa została zrealizowana. Nie było to widoczne w wyżej wymienionym narzędziu do sprawdzania backlinków, tylko innym podanym przez wypromowanych. Pokazywała ona linki jedynie z pinteresta. Finalnie efekt był odwrotny do zamierzonego. Moje wyniki w Google Search Console po zakupie tych backlinków pogorszyły się znacząco

    `
  },
    {
   id: 9,
    slug: "jak-pobrac-kopie-bazy-danych-mysql-kompletny-poradnik",
    title: "Jak utworzyć kopię zapasową bazy danych MYSQL?",
    excerpt: "",
    category: "MySQL",
    date: "05 Lut 2026",
    readTime: "8 min",
    image: phpmyadmin,
    content: `
<blockquote>Bazy danych MySQL to po prostu zbiór danych informacji. Mogą być nimi loginy, hasła oraz wpisy strony internetowej. Są one zbudowane z tabel, w której mamy informacje do których chcemy się odnosić. Mogą to być np. imiona i nazwiska klientów, ich daty urodzenia i tym podobne.</blockquote>
<p>Bazy danych MySQL są zbudowane z tabel. Tabele te składają się z wierszy i kolumn.
Wiersze są nazywane rekordami, a pojedyncze pole w rekordzie nazywamy polem. Czyli rekordem może być imie i nazwisko klienta, jego adres zamieszkania, zamówiony produkt, godzina dostawy itd. a atrybutem jedynie jego imię</p>
<h3>Czy mogę usunąć bazy danych MySQL aby zaoszczędzić miejsce na serwerze?</h3>
<p>Stanowczo bym odradzal takie zachowanie, no chyba, że faktycznie wiemy co robimy i jesteśmy przekonani, że strona dalej będzie działać prawidłowo. Nie należy traktować bazy danych MySQL jako automatycznie tworzonej kopii zapasowej strony internetowej.</p>
<h3>Jak zalogować się do bazy danych MySQL?</h3>
<p>Pokażę to na przykładzie mojego dostawcy lh.pl
Po zalogowaniu się do strony, po lewej stronie zobaczymy zakładkę bazy danych MySQL</p>
         <img src="${mysql}" alt="mysql" className="w-full rounded-lg my-6" />
         <p>Pokaże się nam nasza lista baz danych MySQL. Tworząc strony na Wordpressie, tworzą się one automatycznie i przy przenoszeniu takiej strony, trzeba pamiętać o pobraniu kopii takiej bazy danych mySQL. Po prawej stronie ujawi nam się przycisk do zalogowania się do panelu phpmyadmin </p>
                  <img src="${mojalistabazdanych}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
                  <img src="${phpmyadmin}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
                <p>Po kliknięciu w phpmyadmin pokaże nam się okno do logowania do baz danych mySQL. Tylko co w sytuacji, w której mamy stronę na wordpressie, ale nie znamy do niej loginu i hasła do logowania do bazy danych mySQL?</p>
                <h3>Jak zalogować się do bazy danych MySQL na WordPressie?</h3>
<p>Jeżeli nie pamiętamy naszego loginu i hasła, możemy skorzystać z pliku wp-confing zainstalowanego na naszym serwerze. W tym celu logujemy się do klienta FTP, w moim przypadku filezilla i wchodzimy w plik wp-config. Szukamy pól database username i database password. Na zdjęciu poniżej z wiadomych względów nie podaje całości loginu, oraz dane te są zmienione</p> 
<img src="${hasloiloginphp}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<h3>Konto PHP my Admin po zalogowaniu</h3>
<p>Po zalogowaniu się do panelu php my admin przechodzimy do zakładki eksportuj. U mnie akurat jest to w wersji niemieckiej exportieren. W przypadku gdy mamy już pobrany plik bazy danych, możemy wejść na zakładkę import, żeby wrzucić naszą lokalną bazę danych</p>
<img src="${pobieraniebazdanychmysql}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<p>Następnie klikamy przycisk export lub tak jak u mnie exportieren i powinien nam się pobrać plik localhost. Możemy go otworzyć go za pomocą notatnika, natomiast polecam używania innego edytora. Ja używam visual studio code</p>
<img src="${pobranebazydanych}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<h3>Widok bazy danych mySQL w viusal studio</h3>
<img src="${widokbazydanychvisual}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<h3>Podsumowanie</h3>
<p>W tym artykule przedstawiliśmy czym są bazy danych MySQL oraz pokazaliśmy jak robić kopię zapasową tej bazy danych. Jednym z częstszych problemów właścicieli stron na Wordpressie jest problem z logowaniem się do tej bazy. Tutaj przedstawiliśmy z jakiego pliku należy skorzystać (wp-config), aby zalogować się do bazy danych.</p>

    `
  },

  {
   id: 10,
    slug: "kupilem-artykul-sponsorowany-moja-opinia-o-whitepress-pl",
    title: "Kupiłem artykuł sponsorowany na Whitepress.pl",
    excerpt: "",
    category: "SEO",
    date: "25 Wrz 2025",
    readTime: "8 min",
    image: stanprzed2,
    content: `
<h3> W dniu 23.09.2025 kupiłem artykuł sponsorowany na Whitepress.pl</h3>
<p>Ostatnio z zakupem backlinków do mojej strony jestem trochę zawiedziony. Próbowałem zwiększyć ruch na swojej stronie kupując linki na stronie wypromowani.pl. Link do artykułu i mojej opini na temat tego sklepu znajdziecie pod tym <a href="https://www.arcadioss.pl/moja-opinia-o-stronie-wypromowani-pl">linkiem</a> 
Usługa ta została zrealizowana ze sporym opóźnieniem i problemem z reklamacją. Finalnie zamiast pomóc to pogorszyła moje wyniki</p>
<h3> Jaki kupiłem artykuł sponsorowany? </h3>
<p>Wykupiłem artykuł na stronie dziennikopolski.pl w dniu 26 września. Nie chciałem zajmować pisaniem się artykułu, także na platformie Whitepress zleciłem również pisanie artykułu. Dodatkowo strona nalicza 10zł netto za wrzucenie zdjęcia do artykułu. Całkowity koszt artykułu wyniósł 203 zł brutto i zawiera jeden link do follow.</p>
<img src="${rodzajzamowienia}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" /> 
<h3>Rezultaty sprzed napisania artykułu sponsorowanego</h3>
<img src="${stanprzed}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<h3>Wyniki po dwóch tygodniach</h3>
<img src="${statuspo}" alt="mojalistabazdanych" className="w-full rounded-lg my-6" />
<h3>Podsumowanie</h3>
<p>Ruch na stronie nie zwiększył się, a na stronie google analytics nawet pokazuje, że ruch w ostatnim czasie się zmniejszył. Natomiast podejrzewam, że przyczyną tego stanu rzeczy jest wykupienie wcześniej linków ze strony wypromowani.pl co znacząco pogorszyło mój ruch oraz moją widoczność w internecie. Uważam, że aby backlinki przyniosły efekt, wykupienie jednego artykułu nie pozwoli nam na zauważenie zmiany w widoczności w internecie</p>






`
  },
    {
   id: 11,
    slug: "jak-przyszpieszyc-swoja-strone-o-50-procent",
    title: "Jak przyśpieszyć swoją stronę o 50%?",
    excerpt: "",
    category: "SEO",
    date: "24 Mar 2026",
    readTime: "8 min",
    image: przedpo,
    content: `
<h3> Przyśpiesz swoją stronę, dzieki nowym zdjęciom</h3>
<p>Na czas ładowania strony internetowej wpływa rozmiar zdjęć, które są na naszej witrynie. Polecanym przeze mnie formatem jest WebP. Zmiana formatu znacząco wpłynie na szybkość ładowania strony. Na mojej stronie znajdziesz bezpłatne narzędzie do konwersji zdjęć znajdziecie pod tym<a href="https://www.arcadioss.pl/bezplatny-kompresor-zdjec"> linkiem</a> 
</p>
<h3> Drugi sposób na szybkość strony www - priorytet zdjęć</h3>
<blockquote>
  "&lt;link rel="preload" as="image" href={ja} /&gt;"
</blockquote>
<p> Zazwyczaj kolejność ładowania strony jest następująca:</p>
<ul>
<li>Przeglądarka pobiera HTML</li>
<li>Czyta kod znajduje CSS</li> 
<li>Czyta CSS i znajduje ścieżkę zdjęcia</li> 
<li>Pobiera zdjęcie</li>  
</ul> 
<p>Z kodem podanym powyżej</p>
<ul>
<li>Przeglądarka pobiera HTML</li>
<li>Widzi preload i od razu zaczyna pobierać zdjęcie w tle i równocześnie analizuje resztę strony</li> 
</ul> 

<h3>Fetch priority - świetne narzędzie do przyśpieszania strony!</h3>
<blockquote>
  "&lt;img fetchpriority="high" src={ja} alt="Arkadiusz Kowalski strony www" /&gt;"
</blockquote>
<p>To atrybut, który pozwala Ci wskazać przeglądarce relatywny priorytet danego zasobu. Przeglądarki (np. Chrome) są dość inteligentne i same próbują zgadnąć, co jest ważne, ale czasami potrzebują Twojej podpowiedzi.</p>
<h3>Gdzie mogę sprawdzić szybkość działania mojej strony</h3>
<p>Narzędziem z którego ja korzystam jest page web dev. Znajdziecie je pod tym linkiem<a href="https://pagespeed.web.dev/"> linkiem</a> 
</p>







`
  },

{
  id: 12,
    slug: "google-ads-5-najwiekszych-bledow-w-reklamie-google",
    title: "Google Ads - 5 największych błędów w reklamie Google, które możesz poprawić",
    excerpt: "",
    category: "Google Ads",
    date: "01 Kw 2026",
    readTime: " 12 min",
    image: ads,
    content: `
    <p><b>Prowadzenie kampani w Google </b> nie jest łatwe i bardzo często łatwo idzie przepalić budżet i nie mieć żadnej konwersji. Niestety zanim zdobyłem odpowiednie doświadczenie spotkało to również mnie. Moja <b>reklama w Google </b> miała kliknięcia ale nic z nich nie wynikało. Zapraszam do przeczytania poniższego artykułu. Znajdziesz w nim <b>najczęstsze błędy w Google Ads </b></p>

<h2>Największe błędy podczas kampanii Google Ads</h2>
<ul>
<li> Brak ustawionej poprawnie konwersji - brak integracji z Google Analytics</li>
<li>Słowa kluczowe jako przybliżone</li> 
<li> Nie dodawanie wykluczających słów kluczowych</li> 
<li>Tylko jedna grupa reklam</li>
<li>Za mały budżet</li>
</ul>

<h2>Brak ustawionej poprawnie konwersji - brak integracji z Google Analytics</h3>
<img src="${ads1}" alt="google tag manager" className="w-full rounded-lg my-6" />

<p>Zastanawiałem się <b>jak zacząć z Google Ads</b> i czy faktycznie potrzebne poprawnie ustawione konwersje. Okazało się o dużym błędem, kampania nie przyniosła żadnej konwersji mimo wydania tysiąca złotych na reklamę.</p>
<p>Byłem sfrustrowany, dlatego przy kolejnej reklamie w końcu ustawiłem poprawnie Google Tag Managera. Teraz Google Ads, wykrywa konwersje takie jak formularz kontaktowy i telefon a ja mam większy zwrot z reklamy w Google</p>


<h2>Słowa kluczowe jako przybliżone</h2>
<p>W Google Ads wyróżniamy trzy rodzaje fraz kluczowych</p>
<ol>
<li>1.Słowa kluczowe przybliżone</li>
<li>2.Słowa kluczowe z dopasowniem do wyrażenia</li> 
<li>3.Słowa kluczowe z dopasowaniem ścisłym</li> 
</ol>
<img src="${ads2}" alt="słowa kluczowe" className="w-full rounded-lg my-6" />

<p>Jeżeli uzywasz tej pierwszej frazy to twoje słowa kluczowe są bardzo niedokładne i mogą trafiać do nieodpowiednich osób. Będziesz mieć co prawda dużo kliknięć, ale nie będą one zamieniać się w formularze kontakowe czy telefony.</p>

<p>Powinieneś praktycznie zawsze używać dopasowania do wyrażenia a do słów kluczowych wykluczających dopasowania ścisłego.

Dopasowanie do wyrażenia oznaczamy cudzysłowiem “” a ścisłe klamrami [] </p>
<h2>Nie dodawanie wykluczających słów kluczowych </h2>
<p><b>W reklamie Google Ads</b> twoi bardzo ważne jest, aby odpowiedni ludzie trafiali na odpowiednie reklamy, a następnie na odpowiednie strony. Jeżeli twoja reklama jest na temat B, a ktoś wyszukuje temat A to nie będzie chętny na nią wejść.</p>
<p>Tak samo strona na którą później wchodzi musi być zgodna z frazą na jaką wchodzi.
Podczas <b>kampani reklamowych </b>ważne jest kontrolowanie na jakie frazy wchodzą klienci i czy są one na pewno odpowiednie </p>

<blockquote>wejdziesz na nie przez lista odbiorców → Słowa kluczowe</blockquote>

<img src="${ads4}" alt="wykluczające słowa kluczowe" className="w-full rounded-lg my-6" />


<p>Upewnij się tutaj, że frazy na które są kliknięca są odpowiednie. Tutaj chcę kierować moich potencjalnych klientów na frazę Cennik i trafiają oni z frazy “tworzenie stron www cennik”.
Gdyby natomiast tutaj zobaczyłbyś, że trafiają na frazy “Ile zarobię na stronie docelowej”, o oznacza to, że trafia na reklamę nie ten odbiorca który chcemy i musimy go wykluczyć  wykluczającą frazą kluczową</p>

<h2>Tylko jedna grupa reklam</h2>
<p>W reklamie w google ważne jest to, żeby rozdzielić intecje użytkowników. W moim przypadku jedna osoba szuka sklepu inna strony internetowej, a jeszcze inna szuka modernizacji aktualnej strony internetowej.</p>
<p>Dla każdego przypadku powinieneś mieć osobną grupę reklam z osobnymi frazami kluczowymi. W przeciwynym wypadku jeżeli ktoś szuka sklepu internetowego, a trafi na reklame z modernizacją strony internetowej to szybko z tej reklamy wyjdzie, bo bedzie ona dla niego nieodpowiednia.</p>
<img src="${ads3}" alt="grupy reklam" className="w-full rounded-lg my-6" />

<h2>Za mały budżet</h2>
<p>Warto na początku sprawdzić ile kosztuje jedno kliknięcie i prowadzić kampanie za przynajmniej dziesięciokrotność jednego kliknięcia dziennie. Gdy budżet będzie za mały to kampania reklamowa w google nie będzie się w stanie dobrze nauczyć i dostarczać leadów.</p>
<p>Zanim jednak zwiększysz budżet upewnij się, że nie popełniasz żadnego z powyższych błędów. Inaczej jedynie przepalisz większą część pieniędzy</p>


`
  }
];
