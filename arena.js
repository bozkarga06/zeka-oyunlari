// arena.js - 5 Kişilik Canlı & Bot Destekli Hız + Doğruluk Bilgi Yarışması Arenası
(function () {
    const QUESTIONS = [
    // 🌍 COĞRAFYA
    { cat: "🌍 Coğrafya", q: "Türkiye'nin yüzölçümü bakımından en küçük ili hangisidir?", opts: ["Bayburt", "Bartın", "Yalova", "Kilis"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en yüksek şelalesi olan Angel Şelalesi hangi ülkededir?", opts: ["Brezilya", "Venezuela", "Arjantin", "Kolombiya"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de en fazla yağış alan ilimiz hangisidir?", opts: ["Trabzon", "Artvin", "Rize", "Zonguldak"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Hangi iki ülkenin sınırında dünyanın en yüksek zirvesi Everest Dağı yer alır?", opts: ["Hindistan - Çin", "Nepal - Çin", "Pakistan - Hindistan", "Nepal - Butan"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en uzun kara sınırına sahip olduğu komşu ülke hangisidir?", opts: ["İran", "Irak", "Suriye", "Yunanistan"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Akdeniz ile Kızıldeniz'i birbirine bağlayan yapay su yolu hangisidir?", opts: ["Panama Kanalı", "Süveyş Kanalı", "Kiel Kanalı", "Korint Kanalı"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en batı ucu olan İnceburun (Avlaka Burnu) hangi ilimizdedir?", opts: ["İzmir", "Edirne", "Çanakkale", "Balıkesir"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en büyük sıcak çölü olan Sahra Çölü hangi kıtadadır?", opts: ["Asya", "Avustralya", "Afrika", "Güney Amerika"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de hem Karadeniz'e hem de Marmara Denizi'ne kıyısı olan ilimiz hangisidir?", opts: ["Bursa", "Tekirdağ", "Kocaeli", "Yalova"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Hangi nehir Türkiye sınırları içinden doğup Basra Körfezi'ne dökülür?", opts: ["Kızılırmak", "Fırat", "Sakarya", "Meriç"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Ekvator çizgisi aşağıdaki kıtaların hangisinden geçmez?", opts: ["Güney Amerika", "Afrika", "Asya", "Avrupa"], a: 3 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en büyük volkanik krater gölü olan Nemrut Gölü hangi ilimizdedir?", opts: ["Adıyaman", "Bitlis", "Van", "Ağrı"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en kalabalık ada ülkesi hangisidir?", opts: ["Japonya", "Filipinler", "Endonezya", "İngiltere"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Karadeniz Bölgesi'nde yer almasına rağmen denize kıyısı olmayan ilimiz hangisidir?", opts: ["Ordu", "Giresun", "Gümüşhane", "Sinop"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Kuzey Amerika ile Güney Amerika'yı birbirine bağlayan ve Atlas ile Büyük Okyanus'u birleştiren kanal hangisidir?", opts: ["Süveyş Kanalı", "Panama Kanalı", "Erie Kanalı", "Cebelitarık"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en kuzey ucu olan İnceburun hangi ilimizdedir?", opts: ["Kastamonu", "Sinop", "Samsun", "Kırklareli"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın yüzölçümü bakımından en büyük ülkesi hangisidir?", opts: ["Kanada", "Çin", "ABD", "Rusya"], a: 3 },
    { cat: "🌍 Coğrafya", q: "Pamukkale travertenleri hangi ilimizin sınırları içinde yer alır?", opts: ["Aydın", "Muğla", "Denizli", "Burdur"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Asya ile Avrupa kıtalarını birbirinden ayıran dağ sırası hangisidir?", opts: ["Alp Dağları", "Ural Dağları", "And Dağları", "Himalayalar"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de bor minerallerinin en fazla çıkarıldığı ilimiz hangisidir?", opts: ["Zonguldak", "Balıkesir", "Batman", "Artvin"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi ülke hem Asya hem de Avrupa kıtasında toprağı bulunan ülkelerden biridir?", opts: ["Bulgaristan", "Kazakistan", "Ukrayna", "Gürcistan"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en güney ucu olan Beysun Köyü hangi ilimizdedir?", opts: ["Mersin", "Antalya", "Hatay", "Şanlıurfa"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en tuzlu denizlerinden biri olan Lut Gölü (Ölü Deniz) hangi iki ülke arasındadır?", opts: ["Mısır - Sudan", "Ürdün - İsrail", "İran - Irak", "Suudi Arabistan - Yemen"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye sınırları içinde doğup yine Türkiye sınırları içinde denize dökülen en uzun akarsu hangisidir?", opts: ["Yeşilırmak", "Sakarya", "Kızılırmak", "Büyük Menderes"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en uzun sıradağları olan And Dağları hangi kıtadadır?", opts: ["Kuzey Amerika", "Asya", "Güney Amerika", "Avrupa"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de 'Göller Yöresi' olarak bilinen bölge ağırlıklı olarak hangi coğrafi bölgemizdedir?", opts: ["Ege", "Akdeniz", "İç Anadolu", "Marmara"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi okyanus yüzölçümü bakımından dünyanın en büyük okyanusudur?", opts: ["Atlas Okyanusu", "Hint Okyanusu", "Büyük Okyanus (Pasifik)", "Kuzey Buz Denizi"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Peri Bacaları ile ünlü Kapadokya bölgesi ağırlıklı olarak hangi ilimizdedir?", opts: ["Konya", "Kayseri", "Nevşehir", "Aksaray"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Başlangıç meridyeni (0°) Londra'nın hangi semtinden geçer?", opts: ["Chelsea", "Greenwich", "Soho", "Westminster"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en yüksek gölü olan Balık Gölü hangi ilimizdedir?", opts: ["Van", "Ağrı", "Kars", "Hakkari"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi ülkenin başkenti 'Canberra' şehridir?", opts: ["Yeni Zelanda", "Avustralya", "Kanada", "Güney Afrika"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de taş kömürü yataklarının tamamına yakını hangi ilimizdedir?", opts: ["Manisa", "Zonguldak", "Kütahya", "Kahramanmaraş"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en derin gölü olan Baykal Gölü hangi ülkededir?", opts: ["Kanada", "Moğolistan", "Rusya", "Kazakistan"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Aşağıdaki illerimizden hangisinin Ege Denizi'ne kıyısı yoktur?", opts: ["Aydın", "Muğla", "Manisa", "İzmir"], a: 2 },
    { cat: "🌍 Coğrafya", q: "İskandinav Yarımadası'nda yer alan ülkelerden biri hangisidir?", opts: ["Danimarka", "Norveç", "Estonya", "İzlanda"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en büyük adası olan Gökçeada hangi ilimize bağlıdır?", opts: ["Balıkesir", "İzmir", "Çanakkale", "Muğla"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Hangi nehir Avrupa'nın en fazla ülkeden geçen nehridir?", opts: ["Ren", "Tuna", "Volga", "Sen"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de fındık üretiminin en fazla yapıldığı ilimiz hangisidir?", opts: ["Giresun", "Ordu", "Trabzon", "Sakarya"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en büyük mercan resifi sistemi olan Büyük Set Resifi hangi ülkenin kıyısındadır?", opts: ["Endonezya", "Avustralya", "Filipinler", "Meksika"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Yunanistan ile Türkiye arasındaki doğal sınırı oluşturan akarsu hangisidir?", opts: ["Ergene", "Meriç", "Gediz", "Susurluk"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Brezilya'nın resmi başkenti hangi şehirdir?", opts: ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Salvador"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de üç farklı coğrafi bölgede toprağı bulunan ilimiz hangisidir?", opts: ["Afyonkarahisar", "Bilecik", "Konya", "Eskişehir"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi boğaz Karadeniz'i Azak Denizi'ne bağlar?", opts: ["Kerç Boğazı", "Hürmüz Boğazı", "Malakka Boğazı", "Babülmendep"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin ilk milli parkı olan Yozgat Çamlığı hangi bölgemizdedir?", opts: ["Karadeniz", "İç Anadolu", "Doğu Anadolu", "Marmara"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Japonya'nın en yüksek dağı ve simgesi olan yanardağ hangisidir?", opts: ["Etna", "Vezüv", "Fuji Dağı", "Kilimanjaro"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de çay tarımının tamamına yakını hangi coğrafi bölgemizde yapılır?", opts: ["Marmara", "Doğu Karadeniz", "Ege", "Akdeniz"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en kuzeyindeki başkent olarak bilinen Reykjavik hangi ülkenin başkentidir?", opts: ["Norveç", "Finlandiya", "İzlanda", "İsveç"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Van Gölü üzerinde yer alan ve tarihi kilisesiyle ünlü ada hangisidir?", opts: ["Cunda Adası", "Akdamar Adası", "Sedir Adası", "Kekova"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Basra Körfezi'ni Umman Denizi'ne bağlayan ve dünya petrol taşımacılığı için kritik olan boğaz hangisidir?", opts: ["Cebelitarık", "Hürmüz Boğazı", "Bering Boğazı", "Dover Boğazı"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de güneşlenme süresinin en uzun olduğu coğrafi bölge hangisidir?", opts: ["Akdeniz", "Güneydoğu Anadolu", "Ege", "İç Anadolu"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en doğu ucu olan Dilucu hangi ilimizin sınırları içindedir?", opts: ["Kars", "Ardahan", "Iğdır", "Ağrı"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en büyük kapalı su kütlesi (gölü) hangisidir?", opts: ["Superior Gölü", "Hazar Denizi", "Victoria Gölü", "Aral Gölü"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Kızıldeniz ile Hint Okyanusu'nu (Aden Körfezi) birbirine bağlayan boğaz hangisidir?", opts: ["Hürmüz Boğazı", "Babülmendep Boğazı", "Malakka Boğazı", "Torres Boğazı"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de 'Kuş Cenneti Milli Parkı' hangi gölümüzün kıyısında yer alır?", opts: ["Ulubat Gölü", "Manyas (Kuş) Gölü", "İznik Gölü", "Sapanca Gölü"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi ülkenin hem Atlas Okyanusu'na hem de Büyük Okyanus'a kıyısı vardır?", opts: ["Brezilya", "Arjantin", "Kolombiya", "Peru"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en büyük barajı olan Atatürk Barajı hangi akarsu üzerindedir?", opts: ["Dicle", "Fırat", "Kızılırmak", "Ceyhan"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Afrika kıtasının en yüksek zirvesi olan Kilimanjaro Dağı hangi ülkededir?", opts: ["Kenya", "Tanzanya", "Etiyopya", "Uganda"], a: 1 },
    { cat: "🌍 Coğrafya", q: "İtalya'nın Sicilya Adası'nda bulunan ve Avrupa'nın en yüksek aktif yanardağı olan dağ hangisidir?", opts: ["Vezüv", "Stromboli", "Etna", "Hekla"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de kayısı üretiminin büyük bölümünün yapıldığı ilimiz hangisidir?", opts: ["Elazığ", "Malatya", "Kahramanmaraş", "Erzincan"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en büyük yağmur ormanları olan Amazon Ormanları hangi kıtadadır?", opts: ["Afrika", "Asya", "Güney Amerika", "Avustralya"], a: 2 },
    { cat: "🌍 Coğrafya", q: "İngiltere ile Fransa arasındaki Manş Denizi'ni Kuzey Denizi'ne bağlayan boğaz hangisidir?", opts: ["Dover Boğazı", "Messina Boğazı", "Otranto Boğazı", "Kiel Boğazı"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en fazla nüfusa sahip ilçesi hangisidir?", opts: ["Çankaya", "Esenyurt", "Keçiören", "Osmangazi"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Kanada'nın başkenti hangi şehirdir?", opts: ["Toronto", "Vancouver", "Montreal", "Ottawa"], a: 3 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de linyit kömürünün en yoğun çıkarıldığı havzalardan biri olan Afşin-Elbistan hangi ilimizdedir?", opts: ["Sivas", "Kahramanmaraş", "Kütahya", "Manisa"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Gobi Çölü ağırlıklı olarak hangi iki ülkenin sınırları içinde yer alır?", opts: ["Çin - Moğolistan", "Hindistan - Pakistan", "İran - Afganistan", "Kazakistan - Özbekistan"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Karadeniz'in tek doğal adası olan Giresun Adası hangi ilimizin açıklarındadır?", opts: ["Ordu", "Giresun", "Sinop", "Trabzon"], a: 1 },
    { cat: "🌍 Coğrafya", q: "İsviçre, Avusturya, Fransa ve İtalya sınırları boyunca uzanan ünlü sıradağlar hangisidir?", opts: ["Pireneler", "Alp Dağları", "Karpatlar", "Apeninler"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de zeytin ve incir üretiminin en yoğun olduğu coğrafi bölge hangisidir?", opts: ["Akdeniz", "Marmara", "Ege", "Karadeniz"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en güneyindeki yerleşim bölgelerinden biri olan Ateş Toprakları (Tierra del Fuego) hangi kıtanın güney ucundadır?", opts: ["Afrika", "Avustralya", "Güney Amerika", "Asya"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en uzun karayolu tüneli olan Yeni Zigana Tüneli hangi iki ili birbirine bağlar?", opts: ["Rize - Erzurum", "Trabzon - Gümüşhane", "Artvin - Kars", "Bolu - Düzce"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Malakka Boğazı hangi iki su kütlesini birbirine bağlar?", opts: ["Hint Okyanusu - Güney Çin Denizi", "Karadeniz - Ege Denizi", "Kızıldeniz - Akdeniz", "Japon Denizi - Sarı Deniz"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de 'Kızılçam' ormanlarının en yaygın olduğu coğrafi bölge hangisidir?", opts: ["Karadeniz", "Akdeniz", "Doğu Anadolu", "İç Anadolu"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Fas, Cezayir ve Tunus boyunca uzanan ünlü dağ silsilesi hangisidir?", opts: ["Atlas Dağları", "Drakensberg", "Tibesti", "Ruwenzori"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de maden çeşitliliğinin ve rezervinin en fazla olduğu coğrafi bölge hangisidir?", opts: ["Ege", "Doğu Anadolu", "İç Anadolu", "Karadeniz"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en büyük yarımadası hangisidir?", opts: ["İskandinav Yarımadası", "Arap Yarımadası", "Hindistan Yarımadası", "İber Yarımadası"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Mısır'ın başkenti Kahire hangi nehrin kıyısında kurulmuştur?", opts: ["Fırat", "Nil", "Kongo", "Nijer"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de en son il statüsü kazanan (81. ilimiz) il hangisidir?", opts: ["Yalova", "Osmaniye", "Düzce", "Karabük"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Hangi ülkenin sınırları içinde hiç akarsu bulunmaz?", opts: ["Ürdün", "Suudi Arabistan", "Fas", "Irak"], a: 1 },
    { cat: "🌍 Coğrafya", q: "İstanbul Boğazı ile Çanakkale Boğazı arasında yer alan iç denizimiz hangisidir?", opts: ["Ege Denizi", "Marmara Denizi", "Karadeniz", "Akdeniz"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Atacama Çölü (dünyanın en kurak çölü) hangi ülkededir?", opts: ["Meksika", "Şili", "Namibya", "Avustralya"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de bakır yataklarıyla ünlü Murgul ilçesi hangi ilimizdedir?", opts: ["Kastamonu", "Elazığ", "Artvin", "Rize"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Yeni Zelanda hangi okyanusun güneybatısında yer alan bir ada ülkesidir?", opts: ["Atlas Okyanusu", "Hint Okyanusu", "Büyük Okyanus (Pasifik)", "Kuzey Buz Denizi"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin ilk jeoparkı olan Kula Volkanik Jeoparkı hangi ilimizdedir?", opts: ["İzmir", "Manisa", "Uşak", "Aydın"], a: 1 },
    { cat: "🌍 Coğrafya", q: "İspanya ve Portekiz ülkelerinin üzerinde bulunduğu yarımadanın adı nedir?", opts: ["Balkan Yarımadası", "İber Yarımadası", "Apenin Yarımadası", "Jütland Yarımadası"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en büyük ikinci gölü olan Tuz Gölü hangi üç ilimizin sınırları içindedir?", opts: ["Ankara - Konya - Aksaray", "Konya - Karaman - Niğde", "Ankara - Kırşehir - Nevşehir", "Eskişehir - Afyon - Konya"], a: 0 },
    { cat: "🌍 Coğrafya", q: "ABD ile Meksika arasındaki doğal sınırın büyük bölümünü oluşturan nehir hangisidir?", opts: ["Colorado", "Rio Grande", "Missouri", "Hudson"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Sümela Manastırı hangi ilimizin Maçka ilçesi sınırlarında yer alır?", opts: ["Rize", "Gümüşhane", "Trabzon", "Artvin"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Güney Afrika Cumhuriyeti'nin idari başkenti olan şehir hangisidir?", opts: ["Johannesburg", "Pretoria", "Durban", "Port Elizabeth"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de pamuk üretiminin en fazla yapıldığı ilimiz hangisidir?", opts: ["Adana", "Aydın", "Şanlıurfa", "Hatay"], a: 2 },
    { cat: "🌍 Coğrafya", q: "İskandinavya ile kıta Avrupası'nı birbirine bağlayan Öresund Köprüsü hangi iki ülkeyi birleştirir?", opts: ["Norveç - İsveç", "Danimarka - İsveç", "Finlandiya - İsveç", "Almanya - Danimarka"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Ihlara Vadisi hangi ilimizin sınırları içinde yer alır?", opts: ["Nevşehir", "Aksaray", "Niğde", "Kayseri"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Hangi ülke topraklarının tamamı deniz seviyesine çok yakın olduğu için 'Alçak Ülkeler' anlamına gelen adıyla bilinir?", opts: ["Belçika", "Hollanda", "Danimarka", "Lüksemburg"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin dört mevsimi belirgin yaşaması hangi konum özelliğiyle ilgilidir?", opts: ["Özel Konum", "Matematik (Mutlak) Konum", "Yükselti", "Denizellik"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Madagaskar Adası hangi okyanusta yer almaktadır?", opts: ["Atlas Okyanusu", "Büyük Okyanus", "Hint Okyanusu", "Arktik Okyanus"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en yüksek şelalelerinden biri olan Tortum Şelalesi hangi ilimizdedir?", opts: ["Artvin", "Erzurum", "Rize", "Bayburt"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Kazakistan ve Özbekistan arasında yer alan, kurumaya yüz tutmuş ünlü göl hangisidir?", opts: ["Balkaş Gölü", "Aral Gölü", "Issık Gölü", "Baykal Gölü"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Çukurova Deltası'nı oluşturan iki büyük akarsu hangileridir?", opts: ["Büyük ve Küçük Menderes", "Seyhan ve Ceyhan", "Kızılırmak ve Yeşilırmak", "Fırat ve Dicle"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Kuzey Kutbu'na en yakın bağımsız ada ülkesi hangisidir?", opts: ["İrlanda", "İzlanda", "İngiltere", "Japonya"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de 'Sakin Şehir' (Cittaslow) unvanını alan ilk ilçemiz hangisidir?", opts: ["Foça", "Seferihisar", "Akyaka", "Halfeti"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Dünyanın en fazla adaya sahip ülkesi hangisidir?", opts: ["Endonezya", "Filipinler", "İsveç", "Japonya"], a: 2 },

    // 🏛️ TARİH
    { cat: "🏛️ Tarih", q: "Türk tarihinin bilinen ilk yazılı belgeleri olan Orhun Abideleri hangi devlet dönemine aittir?", opts: ["Asya Hun Devleti", "II. Göktürk (Kutluk) Devleti", "Uygur Devleti", "Avrupa Hun Devleti"], a: 1 },
    { cat: "🏛️ Tarih", q: "Anadolu'nun kapılarını Türklere açan 1071 Malazgirt Meydan Muharebesi hangi hükümdar komutasında kazanılmıştır?", opts: ["Tuğrul Bey", "Sultan Alparslan", "Melikşah", "Kılıçarslan"], a: 1 },
    { cat: "🏛️ Tarih", q: "Tarihte bilinen ilk madeni parayı icat ederek takas usulüne son veren Anadolu uygarlığı hangisidir?", opts: ["Frigler", "Lidyalılar", "Urartular", "İyonlar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'İstanbul'un Fatihi' unvanını alan padişah kimdir?", opts: ["Yıldırım Bayezid", "II. Murad", "II. Mehmed", "Yavuz Sultan Selim"], a: 2 },
    { cat: "🏛️ Tarih", q: "Mustafa Kemal Atatürk'ün 'Ben size taarruzu değil, ölmeyi emrediyorum' sözünü söylediği cephe hangisidir?", opts: ["Kafkas Cephesi", "Çanakkale Cephesi", "Sina-Filistin Cephesi", "Irak Cephesi"], a: 1 },
    { cat: "🏛️ Tarih", q: "Yerleşik hayata geçerek tarım yapan ve matbaayı kullanan ilk Türk devleti hangisidir?", opts: ["Göktürkler", "Uygurlar", "Kırgızlar", "Karahanlılar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Halifelik' makamını Osmanlı hanedanına getiren padişah kimdir?", opts: ["Fatih Sultan Mehmet", "Yavuz Sultan Selim", "Kanuni Sultan Süleyman", "II. Bayezid"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye Büyük Millet Meclisi (TBMM) hangi tarihte açılmıştır?", opts: ["19 Mayıs 1919", "23 Nisan 1920", "29 Ekim 1923", "30 Ağustos 1922"], a: 1 },
    { cat: "🏛️ Tarih", q: "Tarihin en ünlü hukuk metinlerinden biri olan 'Hammurabi Kanunları' hangi uygarlığa aittir?", opts: ["Asurlar", "Babiller", "Sümerler", "Mısırlılar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin en uzun süre tahtta kalan padişahı kimdir?", opts: ["Fatih Sultan Mehmet", "Kanuni Sultan Süleyman", "II. Abdülhamid", "IV. Mehmed"], a: 1 },
    { cat: "🏛️ Tarih", q: "Kurtuluş Savaşı'nın hazırlık döneminde 'Manda ve himaye kabul edilemez' kararı ilk kez nerede alınmıştır?", opts: ["Amasya Genelgesi", "Erzurum Kongresi", "Sivas Kongresi", "Havza Genelgesi"], a: 1 },
    { cat: "🏛️ Tarih", q: "İslamiyet'i resmi din olarak kabul eden ilk Türk-İslam devleti hangisidir?", opts: ["Gazneliler", "Karahanlılar", "Büyük Selçuklu", "Tolunoğulları"], a: 1 },
    { cat: "🏛️ Tarih", q: "1492 yılında Amerika kıtasına ulaşan ünlü denizci kimdir?", opts: ["Vasco da Gama", "Kristof Kolomb", "Ferdinand Macellan", "Amerigo Vespucci"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde Tanzimat Fermanı hangi yıl ilan edilmiştir?", opts: ["1826", "1839", "1856", "1876"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türk tarihinin ilk düzenli ordusunu kuran Asya Hun hükümdarı kimdir?", opts: ["Teoman", "Mete Han", "Attila", "Bumin Kağan"], a: 1 },
    { cat: "🏛️ Tarih", q: "1789 yılında gerçekleşen ve dünyaya milliyetçilik, eşitlik ve insan hakları fikirlerini yayan olay nedir?", opts: ["Sanayi Devrimi", "Fransız İhtilali", "Amerikan İç Savaşı", "Viyana Kongresi"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin Balkanlar'daki hakimiyetini kesinleştiren 1448 II. Kosova Savaşı hangi padişah döneminde kazanılmıştır?", opts: ["I. Murad", "II. Murad", "Çelebi Mehmed", "Yıldırım Bayezid"], a: 1 },
    { cat: "🏛️ Tarih", q: "Mustafa Kemal Atatürk'ün Samsun'a çıkarak Milli Mücadele'yi başlattığı tarih hangisidir?", opts: ["23 Nisan 1919", "19 Mayıs 1919", "4 Eylül 1919", "29 Ekim 1919"], a: 1 },
    { cat: "🏛️ Tarih", q: "Avrupa'da 'Tanrı'nın Kırbacı' olarak anılan ünlü Avrupa Hun hükümdarı kimdir?", opts: ["Balamir", "Attila", "Uldız", "Rua"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde Yeniçeri Ocağı'nı kaldırarak (Vaka-i Hayriye) modern orduyu kuran padişah kimdir?", opts: ["III. Selim", "II. Mahmud", "Abdülmecid", "Abdülaziz"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkçe'nin ilk sözlüğü olan 'Divanü Lügati't-Türk' kimin tarafından yazılmıştır?", opts: ["Yusuf Has Hacib", "Kaşgarlı Mahmud", "Edip Ahmet Yükneki", "Hoca Ahmet Yesevi"], a: 1 },
    { cat: "🏛️ Tarih", q: "I. Dünya Savaşı'nı başlatan kıvılcım olarak kabul edilen suikast hangi şehirde gerçekleşmiştir?", opts: ["Viyana", "Saraybosna", "Belgrad", "Budapeşte"], a: 1 },
    { cat: "🏛️ Tarih", q: "Preveze Deniz Zaferi ile Akdeniz'i Türk gölü haline getiren ünlü Osmanlı kaptan-ı deryası kimdir?", opts: ["Piri Reis", "Barbaros Hayreddin Paşa", "Turgut Reis", "Kılıç Ali Paşa"], a: 1 },
    { cat: "🏛️ Tarih", q: "Cumhuriyet'in ilanından sonra seçilen ilk Türkiye Başbakanı kimdir?", opts: ["Fethi Okyar", "İsmet İnönü", "Celal Bayar", "Refik Saydam"], a: 1 },
    { cat: "🏛️ Tarih", q: "Dünyanın çevresini gemiyle dolaşarak dünyanın yuvarlak olduğunu pratik olarak kanıtlayan sefer kimin liderliğinde başlamıştır?", opts: ["Kristof Kolomb", "Ferdinand Macellan", "Bartolomeu Dias", "James Cook"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde ilk Türk matbaasını kuran ve işleten isimler kimlerdir?", opts: ["Katip Çelebi - Evliya Çelebi", "İbrahim Müteferrika - Said Efendi", "Hezarfen - Lagari", "Ali Kuşçu - Takiyüddin"], a: 1 },
    { cat: "🏛️ Tarih", q: "Büyük Taarruz ve Başkomutanlık Meydan Muharebesi hangi tarihte zaferle sonuçlanmıştır?", opts: ["26 Ağustos 1922", "30 Ağustos 1922", "9 Eylül 1922", "11 Ekim 1922"], a: 1 },
    { cat: "🏛️ Tarih", q: "Anadolu'da kurulan ve başkenti Hattuşaş (Çorum) olan ilk büyük imparatorluk hangisidir?", opts: ["Frigler", "Hititler", "Urartular", "Lidyalılar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Lale Devri' hangi antlaşma ile başlayıp hangi isyan ile sona ermiştir?", opts: ["Karlofça - Kabakçı Mustafa", "Pasarofça - Patrona Halil", "Belgrad - 31 Mart", "Küçük Kaynarca - Kuleli"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye'de kadınlara seçme ve seçilme hakkı (milletvekili seçimi dahil) hangi yıl tanınmıştır?", opts: ["1926", "1934", "1930", "1938"], a: 1 },
    { cat: "🏛️ Tarih", q: "Mısır piramitleri hangi medeniyet döneminde firavunlar için anıt mezar olarak inşa edilmiştir?", opts: ["Sümer Medeniyeti", "Antik Mısır Medeniyeti", "Roma İmparatorluğu", "Pers İmparatorluğu"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin I. Dünya Savaşı'nda savaştığı ve tek başarılı olduğu cephe hangisidir?", opts: ["Kafkas Cephesi", "Çanakkale Cephesi", "Kanal Cephesi", "Hicaz-Yemen Cephesi"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türk adını devlet adında kullanan ilk Türk devleti hangisidir?", opts: ["Asya Hun Devleti", "Göktürk Devleti", "Uygur Devleti", "Avar Kağanlığı"], a: 1 },
    { cat: "🏛️ Tarih", q: "1215 yılında İngiltere'de kralın yetkilerini ilk kez sınırlandıran tarihi belge hangisidir?", opts: ["İnsan Hakları Bildirgesi", "Magna Carta", "Habeas Corpus", "Westphalia Antlaşması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Cihan Padişahı' ve Avrupa'da 'Muhteşem' (Magnificent) olarak bilinen hükümdar kimdir?", opts: ["Fatih Sultan Mehmet", "Kanuni Sultan Süleyman", "Yavuz Sultan Selim", "IV. Murad"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye Cumhuriyeti'nde Latin alfabesine geçiş (Harf İnkılabı) hangi yıl gerçekleşmiştir?", opts: ["1924", "1928", "1932", "1926"], a: 1 },
    { cat: "🏛️ Tarih", q: "Mimar Sinan'ın 'Ustalık eserim' olarak nitelendirdiği Edirne'deki ünlü cami hangisidir?", opts: ["Süleymaniye Camii", "Selimiye Camii", "Şehzade Camii", "Mihrimah Sultan Camii"], a: 1 },
    { cat: "🏛️ Tarih", q: "İkinci Dünya Savaşı hangi yıllar arasında gerçekleşmiştir?", opts: ["1914 - 1918", "1939 - 1945", "1936 - 1942", "1940 - 1946"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin ilk anayasası olan 'Kanun-i Esasi' hangi yıl ilan edilmiştir?", opts: ["1839", "1876", "1908", "1921"], a: 1 },
    { cat: "🏛️ Tarih", q: "Ankara'nın Türkiye Cumhuriyeti'nin başkenti ilan edildiği tarih hangisidir?", opts: ["23 Nisan 1920", "13 Ekim 1923", "29 Ekim 1923", "3 Mart 1924"], a: 1 },
    { cat: "🏛️ Tarih", q: "Tarihte 'İpek Yolu' hangi ülkeden başlayıp Akdeniz ve Karadeniz limanlarına kadar uzanmaktaydı?", opts: ["Hindistan", "Çin", "Japonya", "İran"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 1517 Ridaniye Savaşı ile hangi devlet yıkılarak Mısır Osmanlı topraklarına katılmıştır?", opts: ["Safevi Devleti", "Memlük Devleti", "Akkoyunlular", "Eyyubiler"], a: 1 },
    { cat: "🏛️ Tarih", q: "Mustafa Kemal Atatürk'e 'Mareşal' rütbesi ve 'Gazi' unvanı hangi savaştan sonra verilmiştir?", opts: ["II. İnönü Savaşı", "Sakarya Meydan Muharebesi", "Büyük Taarruz", "Çanakkale Savaşı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Soğuk Savaş döneminin sembolü olan Berlin Duvarı hangi yıl yıkılmıştır?", opts: ["1985", "1989", "1991", "1979"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Rumeli'ye geçiş' ilk kez hangi padişah döneminde Çimpe Kalesi'nin alınmasıyla gerçekleşmiştir?", opts: ["Osman Bey", "Orhan Bey", "I. Murad", "Yıldırım Bayezid"], a: 1 },
    { cat: "🏛️ Tarih", q: "17 Şubat 1926 tarihinde kabul edilen Türk Medeni Kanunu hangi ülkenin kanunu örnek alınarak hazırlanmıştır?", opts: ["Fransa", "İsviçre", "Almanya", "İtalya"], a: 1 },
    { cat: "🏛️ Tarih", q: "Ünlü seyyah Evliya Çelebi'nin gezdiği yerleri anlattığı 10 ciltlik dev eserinin adı nedir?", opts: ["Cihannüma", "Seyahatname", "Kitab-ı Bahriye", "Keşfü'z-Zünun"], a: 1 },
    { cat: "🏛️ Tarih", q: "Sanayi Devrimi ilk olarak hangi ülkede ve hangi sektörde başlamıştır?", opts: ["Almanya - Demir Çelik", "İngiltere - Dokuma (Tekstil)", "Fransa - Otomotiv", "ABD - Petrol"], a: 1 },
    { cat: "🏛️ Tarih", q: "Kurtuluş Savaşı'nın silahlı mücadele dönemini sona erdiren ateşkes antlaşması hangisidir?", opts: ["Mondros Ateşkesi", "Mudanya Ateşkes Antlaşması", "Ankara Antlaşması", "Gümrü Antlaşması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Büyük Selçuklu Devleti'nde ünlü vezir Nizamülmülk tarafından Bağdat'ta açılan dönemin en büyük üniversitelerine ne ad verilmiştir?", opts: ["Sahn-ı Seman", "Nizamiye Medreseleri", "Enderun Mektebi", "Darülfünun"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde I. Kosova Savaşı'nda şehit düşen ilk ve tek Osmanlı padişahı kimdir?", opts: ["Orhan Bey", "I. Murad", "Yıldırım Bayezid", "II. Murad"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türk edebiyatında siyasetname türünün ilk örneği olan 'Kutadgu Bilig' kimin tarafından yazılmıştır?", opts: ["Kaşgarlı Mahmud", "Yusuf Has Hacib", "Ali Şir Nevai", "Ahmet Yesevi"], a: 1 },
    { cat: "🏛️ Tarih", q: "1896 yılında modern Olimpiyat Oyunları'nın ilki hangi şehirde düzenlenmiştir?", opts: ["Paris", "Atina", "Londra", "Roma"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Devşirme Sistemi' ile yetiştirilen seçkin piyade askeri birliğinin adı nedir?", opts: ["Tımarlı Sipahiler", "Yeniçeriler", "Akıncılar", "Lağımcılar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye Cumhuriyeti'nde Soyadı Kanunu hangi yıl kabul edilmiştir?", opts: ["1928", "1934", "1930", "1936"], a: 1 },
    { cat: "🏛️ Tarih", q: "Antik Yunan'da filozofların yetiştirildiği ve Platon tarafından kurulan ünlü okulun adı nedir?", opts: ["Lise (Lykeion)", "Akademi (Akademia)", "Stoa", "Agora"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Kafes Usulü'nü getirerek ekber ve erşed (en yaşlı ve olgun şehzade) sistemini başlatan padişah kimdir?", opts: ["III. Murad", "I. Ahmed", "Genç Osman", "IV. Murad"], a: 1 },
    { cat: "🏛️ Tarih", q: "Kurtuluş Savaşı sırasında Doğu Cephesi'nde Ermenilere karşı kazanılan zaferden sonra imzalanan ve TBMM'nin ilk siyasi başarısı olan antlaşma hangisidir?", opts: ["Moskova Antlaşması", "Gümrü Antlaşması", "Kars Antlaşması", "Ankara Antlaşması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Rönesans hareketi ilk olarak hangi Avrupa ülkesinde ortaya çıkmıştır?", opts: ["Fransa", "İtalya", "İngiltere", "Almanya"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde ünlü denizci Piri Reis'in dünya haritasını da içeren denizcilik kitabının adı nedir?", opts: ["Mir'atü'l-Memalik", "Kitab-ı Bahriye", "Cihannüma", "Tuhfetü'l-Kibar"], a: 1 },
    { cat: "🏛️ Tarih", q: "1919 yılında toplanan ve yurdun her yerinden gelen delegelerle 'ulusal kongre' niteliği taşıyan kongre hangisidir?", opts: ["Erzurum Kongresi", "Sivas Kongresi", "Balıkesir Kongresi", "Alaşehir Kongresi"], a: 1 },
    { cat: "🏛️ Tarih", q: "Roma İmparatorluğu'nun 395 yılında ikiye ayrılmasından sonra merkezi İstanbul (Konstantinopolis) olan devlet hangisidir?", opts: ["Batı Roma İmparatorluğu", "Doğu Roma (Bizans) İmparatorluğu", "Kutsal Roma Germen", "Latin İmparatorluğu"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde ilk resmi gazete olan 'Takvim-i Vekayi' hangi padişah döneminde çıkarılmıştır?", opts: ["III. Selim", "II. Mahmud", "Abdülmecid", "II. Abdülhamid"], a: 1 },
    { cat: "🏛️ Tarih", q: "1969 yılında Apollo 11 göreviyle Ay'a ilk ayak basan astronot kimdir?", opts: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "Michael Collins"], a: 1 },
    { cat: "🏛️ Tarih", q: "Anadolu'da kurulan ve başkentleri Tuşpa (Van) olan, su kanalları ve kaleleriyle ünlü uygarlık hangisidir?", opts: ["Hititler", "Urartular", "Frigler", "Lidyalılar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin Kırım'ı kaybettiği ve Karadeniz'in Türk gölü olma özelliğini yitirdiği 1774 antlaşması hangisidir?", opts: ["Yaş Antlaşması", "Küçük Kaynarca Antlaşması", "Prut Antlaşması", "Belgrad Antlaşması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye Cumhuriyeti'nin ilk muhalefet partisi hangisidir?", opts: ["Serbest Cumhuriyet Fırkası", "Terakkiperver Cumhuriyet Fırkası", "Demokrat Parti", "Millet Partisi"], a: 1 },
    { cat: "🏛️ Tarih", q: "Tarihte 'Kavimler Göçü'nü başlatarak Avrupa'nın etnik yapısını değiştiren Türk topluluğu hangisidir?", opts: ["Avarlar", "Hunlar", "Kıpçaklar", "Peçenekler"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde II. Viyana Kuşatması hangi yıl gerçekleşmiştir?", opts: ["1529", "1683", "1699", "1718"], a: 1 },
    { cat: "🏛️ Tarih", q: "1929 yılında ABD'de başlayıp tüm dünyayı etkileyen büyük ekonomik krize tarihte ne ad verilir?", opts: ["Kara Pazartesi", "Büyük Buhran (Kara Perşembe)", "Petrol Krizi", "Lale Çılgınlığı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türk tarihinde 'Sultan' unvanını kullanan ilk hükümdar kimdir?", opts: ["Tuğrul Bey", "Gazneli Mahmud", "Sultan Alparslan", "Satuk Buğra Han"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde Islahat Fermanı hangi yıl ilan edilmiştir?", opts: ["1839", "1856", "1876", "1908"], a: 1 },
    { cat: "🏛️ Tarih", q: "Sovyetler Birliği'nin 1957 yılında uzaya fırlattığı dünyanın ilk yapay uydusunun adı nedir?", opts: ["Vostok 1", "Sputnik 1", "Soyuz 1", "Mir"], a: 1 },
    { cat: "🏛️ Tarih", q: "Kurtuluş Savaşı'nda Batı Cephesi'nde kazanılan ilk askeri zafer hangisidir?", opts: ["Sakarya Savaşı", "I. İnönü Muharebesi", "II. İnönü Muharebesi", "Kütahya-Eskişehir"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde devlet işlerinin görüşüldüğü en yüksek yönetim organına ne ad verilirdi?", opts: ["Enderun", "Divan-ı Hümayun", "Bab-ı Ali", "Şura-yı Devlet"], a: 1 },
    { cat: "🏛️ Tarih", q: "Antik Çağ'da dünyanın yedi harikasından biri olan İskenderiye Feneri hangi ülkedeydi?", opts: ["Yunanistan", "Mısır", "Türkiye", "Irak"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye Cumhuriyeti'nde Halifelik makamı hangi tarihte kaldırılmıştır?", opts: ["29 Ekim 1923", "3 Mart 1924", "1 Kasım 1922", "20 Nisan 1924"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin ilk kez dış borç aldığı savaş hangisidir?", opts: ["93 Harbi", "Kırım Savaşı", "Balkan Savaşları", "Trablusgarp Savaşı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Çin'i kuzeyden gelen akınlara karşı korumak amacıyla inşa edilen dev savunma yapısının adı nedir?", opts: ["Babil Asma Bahçeleri", "Çin Seddi", "Yasak Şehir", "Terrakotta Ordusu"], a: 1 },
    { cat: "🏛️ Tarih", q: "1936 yılında imzalanan ve İstanbul ile Çanakkale boğazlarının tam egemenliğini Türkiye'ye veren sözleşme hangisidir?", opts: ["Lozan Antlaşması", "Montrö Boğazlar Sözleşmesi", "Sadabat Paktı", "Balkan Antantı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde Fatih Sultan Mehmet tarafından İstanbul'da yaptırılan ve günümüzde müze olarak kullanılan ünlü saray hangisidir?", opts: ["Dolmabahçe Sarayı", "Topkapı Sarayı", "Yıldız Sarayı", "Beylerbeyi Sarayı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Birleşmiş Milletler (BM) hangi yıl kurulmuştur?", opts: ["1919", "1945", "1950", "1939"], a: 1 },
    { cat: "🏛️ Tarih", q: "Anadolu Selçuklu Devleti'nin en parlak dönemini yaşatan ve Alanya'yı fetheden hükümdar kimdir?", opts: ["I. Kılıçarslan", "I. Alaeddin Keykubad", "II. Gıyaseddin Keyhüsrev", "Süleyman Şah"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 'Fetret Devri'ne son vererek devleti yeniden toparladığı için 'İkinci Kurucu' sayılan padişah kimdir?", opts: ["II. Murad", "Çelebi Mehmed (I. Mehmed)", "Yıldırım Bayezid", "Orhan Bey"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye'de 'Kabotaj Kanunu'nun kabul edilmesiyle birlikte kazanılan temel hak nedir?", opts: ["Gümrük vergisi muafiyeti", "Türk karasularında yolcu ve yük taşıma hakkı", "Yabancı bankaların millileştirilmesi", "Demiryollarının devletleştirilmesi"], a: 1 },
    { cat: "🏛️ Tarih", q: "1517 yılında Osmanlı İmparatorluğu'na katılan kutsal emanetler İstanbul'da hangi saraya getirilmiştir?", opts: ["Çırağan Sarayı", "Topkapı Sarayı", "İshak Paşa Sarayı", "Edirne Sarayı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Reform hareketlerini Almanya'da başlatan din adamı kimdir?", opts: ["Jean Calvin", "Martin Luther", "Erasmus", "Thomas More"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde ilk telgraf hattı hangi savaş sırasında İstanbul-Edirne-Şumnu arasında çekilmiştir?", opts: ["93 Harbi", "Kırım Savaşı", "Yunan Savaşı", "Balkan Savaşı"], a: 1 },
    { cat: "🏛️ Tarih", q: "Mustafa Kemal Atatürk'ün 'Yurtta sulh, cihanda sulh' ilkesi Türkiye'nin hangi alanındaki temel politikasıdır?", opts: ["Ekonomi Politikası", "Dış Politikası", "Eğitim Politikası", "Tarım Politikası"], a: 1 },
    { cat: "🏛️ Tarih", q: "Tarihte bilinen ilk kütüphane olan Ninova Kütüphanesi hangi Mezopotamya uygarlığı tarafından kurulmuştur?", opts: ["Sümerler", "Asurlar", "Babiller", "Elamlar"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde 1908 yılında II. Meşrutiyet'in ilan edilmesinde etkili olan cemiyet hangisidir?", opts: ["Hürriyet ve İtilaf Fırkası", "İttihat ve Terakki Cemiyeti", "Ahrar Fırkası", "Karakol Cemiyeti"], a: 1 },
    { cat: "🏛️ Tarih", q: "1921 yılında kabul edilen Teşkilat-ı Esasiye Kanunu'nun tarihteki önemi nedir?", opts: ["İlk medeni kanun olması", "Yeni Türk Devleti'nin ilk anayasası olması", "Saltanatı kaldırması", "Harf devrimini yapması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Ünlü Türk-İslam bilgini İbn-i Sina'nın yüzyıllarca Avrupa üniversitelerinde ders kitabı olarak okutulan tıp eserinin adı nedir?", opts: ["Kitabü'l-Menazır", "El-Kanun fi't-Tıb", "El-Cebr ve'l-Mukabele", "Zic-i İlhani"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nin Kuzey Afrika'daki son toprak parçası olan Trablusgarp'ı kaybettiği 1912 antlaşması hangisidir?", opts: ["Bükreş Antlaşması", "Uşi (Ouchy) Antlaşması", "Atina Antlaşması", "Londra Antlaşması"], a: 1 },
    { cat: "🏛️ Tarih", q: "Hatay Devleti'nin kendi meclis kararıyla Türkiye Cumhuriyeti'ne katıldığı yıl hangisidir?", opts: ["1936", "1939", "1938", "1941"], a: 1 },
    { cat: "🏛️ Tarih", q: "Antik Yunan'da her dört yılda bir Zeus onuruna düzenlenen ve savaşların durdurulduğu şenliklerin adı nedir?", opts: ["Dionysia", "Olimpiyat Oyunları", "Panathenaia", "Eleusis"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde denizcilik alanında altın çağını yaşatan ve Hint Deniz Seferleri'ne katılan ünlü denizci kimdir?", opts: ["Çaka Bey", "Seydi Ali Reis", "Umur Bey", "Karamürsel Alp"], a: 1 },
    { cat: "🏛️ Tarih", q: "Türkiye'nin NATO'ya (Kuzey Atlantik Antlaşması Örgütü) üye olduğu yıl hangisidir?", opts: ["1949", "1952", "1955", "1960"], a: 1 },
    { cat: "🏛️ Tarih", q: "1040 yılında Gazneliler ile Büyük Selçuklular arasında yapılan ve Büyük Selçuklu Devleti'nin resmen kuruluşunu sağlayan savaş hangisidir?", opts: ["Pasinler Savaşı", "Dandanakan Savaşı", "Katvan Savaşı", "Yassıçemen Savaşı"], a: 1 },
    { cat: "🏛️ Tarih", q: "İstanbul'un fethinden sonra şehrin imarı ve bilimsel gelişimi için Fatih Sultan Mehmet'in kurduğu dönemin en yüksek eğitim kurumu hangisidir?", opts: ["Enderun Mektebi", "Sahn-ı Seman Medreseleri", "Mekteb-i Sultani", "Hendese-i Mülkiye"], a: 1 },

    // 📰 GÜNCEL
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli insanlı savaş uçağı (5. nesil) projesinin adı nedir?", opts: ["Hürkuş", "KAAN", "Kızılelma", "Anka-3"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Uzay Ajansı (ESA) ile NASA'nın ortak geliştirdiği ve evrenin derinliklerini görüntüleyen en gelişmiş uzay teleskobu hangisidir?", opts: ["Hubble", "James Webb", "Spitzer", "Kepler"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli gözlem uydusu olan ve metre altı çözünürlükte görüntü sağlayan uydunun adı nedir?", opts: ["Rasat", "İMECE", "Göktürk-1", "Bilsat"], a: 1 },
    { cat: "📰 Güncel", q: "Birleşmiş Milletler (BM) mevcut Genel Sekreteri kimdir?", opts: ["Ban Ki-mun", "António Guterres", "Kofi Annan", "Jens Stoltenberg"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli insansız savaş uçağı projesinin adı nedir?", opts: ["Bayraktar TB2", "Bayraktar Kızılelma", "Aksungur", "Karayel"], a: 1 },
    { cat: "📰 Güncel", q: "2028 Yaz Olimpiyat Oyunları hangi şehirde düzenlenecektir?", opts: ["Paris", "Los Angeles", "Brisbane", "Tokyo"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en değerli çip üreticilerinden biri olan ve yapay zeka işlemcileriyle öne çıkan şirket hangisidir?", opts: ["Intel", "NVIDIA", "Qualcomm", "IBM"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de doğal gaz keşfi yapılan Karadeniz'deki en büyük sahanın adı nedir?", opts: ["Tuna-1", "Sakarya Gaz Sahası", "Amasra-1", "Çaycuma-1"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Birliği'nin yürütme organı olan Avrupa Komisyonu'nun başkanı kimdir?", opts: ["Christine Lagarde", "Ursula von der Leyen", "Roberta Metsola", "Charles Michel"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli otomobili TOGG'un sedan (fastback) modelinin adı nedir?", opts: ["T10X", "T10F", "T8X", "S10X"], a: 1 },
    { cat: "📰 Güncel", q: "2026 FIFA Dünya Kupası hangi üç ülkenin ortak ev sahipliğinde düzenlenmiştir?", opts: ["İspanya - Portekiz - Fas", "ABD - Kanada - Meksika", "İngiltere - İrlanda - İskoçya", "Arjantin - Uruguay - Şili"], a: 1 },
    { cat: "📰 Güncel", q: "Yapay zeka alanında Google tarafından geliştirilen çok modlu yapay zeka model ailesinin adı nedir?", opts: ["Claude", "Gemini", "Llama", "Copilot"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk nükleer güç santrali olan Akkuyu Nükleer Güç Santrali hangi ilimizdedir?", opts: ["Sinop", "Mersin", "Antalya", "Adana"], a: 1 },
    { cat: "📰 Güncel", q: "İskandinav ülkelerinden İsveç ve Finlandiya'nın son yıllarda katıldığı uluslararası savunma ittifakı hangisidir?", opts: ["Avrupa Birliği", "NATO", "AGİT", "G7"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin en büyük teknoloji, havacılık ve uzay festivalinin adı nedir?", opts: ["İDEF", "TEKNOFEST", "SAHA EXPO", "Bilişim Zirvesi"], a: 1 },
    { cat: "📰 Güncel", q: "Elon Musk'ın kurucusu olduğu ve yeniden kullanılabilir roketleriyle uzay taşımacılığı yapan şirket hangisidir?", opts: ["Blue Origin", "SpaceX", "Virgin Galactic", "Rocket Lab"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ikinci astronotu olarak yörünge altı araştırma uçuşu gerçekleştiren isim kimdir?", opts: ["Alper Gezeravcı", "Tuva Cihangir Atasever", "Haluk Bayraktar", "Mehmet Fatih Kacır"], a: 1 },
    { cat: "📰 Güncel", q: "Güneş enerjisiyle çalışan ve dünyada en büyük kurulu güce sahip kurumlardan biri haline gelen Konya'daki dev santralin adı nedir?", opts: ["Afşin Güneş Santrali", "Karapınar Güneş Enerjisi Santrali", "İzmir Güneş Parkı", "Bozcaada Enerji Üssü"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli elektrikli ana hat lokomotifinin adı nedir?", opts: ["E1000", "E5000", "Milli Tren", "YHT-1"], a: 1 },
    { cat: "📰 Güncel", q: "BRICS topluluğuna son dönemde katılan Orta Doğu ülkelerinden biri hangisidir?", opts: ["Katar", "Birleşik Arap Emirlikleri", "Ürdün", "Kuveyt"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Kültür Yolu Festivalleri' hangi bakanlık tarafından düzenlenmektedir?", opts: ["Milli Eğitim Bakanlığı", "Kültür ve Turizm Bakanlığı", "Gençlik ve Spor Bakanlığı", "Dışişleri Bakanlığı"], a: 1 },
    { cat: "📰 Güncel", q: "Küresel iklim değişikliğiyle mücadele kapsamında imzalanan ve küresel sıcaklık artışını 1,5 °C ile sınırlamayı hedefleyen anlaşma hangisidir?", opts: ["Kyoto Protokolü", "Paris İklim Anlaşması", "Montreal Protokolü", "Cenevre Sözleşmesi"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk çok maksatlı amfibi hücum gemisi ve SİHA gemisinin adı nedir?", opts: ["TCG Heybeliada", "TCG Anadolu", "TCG İstanbul", "TCG Burgazada"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya Sağlık Örgütü'nün (WHO) merkezi hangi İsviçre şehrindedir?", opts: ["Zürih", "Cenevre", "Bern", "Basel"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de dijital bankacılık ve anında para transferi için Merkez Bankası tarafından geliştirilen sistemin adı nedir?", opts: ["EFT", "FAST", "SWIFT", "BKM Express"], a: 1 },
    { cat: "📰 Güncel", q: "Mars yüzeyinde araştırmalar yapan ve yanında Ingenuity adlı küçük helikopteri taşıyan NASA uzay aracının adı nedir?", opts: ["Curiosity", "Perseverance", "Opportunity", "Spirit"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin en uzun çift tüplü karayolu tüneli olan ve Ovit Tüneli'ni geride bırakan tünel hangisidir?", opts: ["Ilgaz 15 Temmuz İstiklal Tüneli", "Yeni Zigana Tüneli", "Sabuncubeli Tüneli", "Cankurtaran Tüneli"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Merkez Bankası (ECB) başkanı kimdir?", opts: ["Mario Draghi", "Christine Lagarde", "Jerome Powell", "Janet Yellen"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli hava savunma sistemi projesi olan katmanlı yapının genel adı nedir?", opts: ["Demir Kubbe", "Çelik Kubbe", "Altın Kalkan", "Gök Vatan"], a: 1 },
    { cat: "📰 Güncel", q: "UNESCO tarafından 'Yaratıcı Şehirler Ağı'na gastronomi alanında Türkiye'den ilk dahil edilen ilimiz hangisidir?", opts: ["Hatay", "Gaziantep", "Afyonkarahisar", "Şanlıurfa"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya genelinde elektrikli otomobil satışlarında Tesla ile zirve yarışı yapan Çinli dev üretici hangisidir?", opts: ["NIO", "BYD", "Geely", "Chery"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli eğitim uçağının adı nedir?", opts: ["Hürjet", "Hürkuş", "Gökbey", "Atak"], a: 1 },
    { cat: "📰 Güncel", q: "G20 Zirvesi'nin 2024 yılı ev sahipliğini yapan Güney Amerika ülkesi hangisidir?", opts: ["Arjantin", "Brezilya", "Şili", "Kolombiya"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli genel maksat helikopterinin adı nedir?", opts: ["T129 Atak", "T625 Gökbey", "Atak-2", "Anka"], a: 1 },
    { cat: "📰 Güncel", q: "Uluslararası Uzay İstasyonu'nun (ISS) yerini alması planlanan ve NASA öncülüğünde Ay yörüngesinde kurulacak istasyonun adı nedir?", opts: ["Orion", "Lunar Gateway", "Artemis Base", "Starlab"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de e-Devlet Kapısı üzerinden sunulan hizmetleri koordine eden kurum hangisidir?", opts: ["TÜBİTAK", "Cumhurbaşkanlığı Dijital Dönüşüm Ofisi", "BTK", "Ulaştırma Bakanlığı"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük açık ansiklopedisi olan Wikipedia hangi vakıf tarafından yürütülmektedir?", opts: ["Mozilla Vakfı", "Wikimedia Vakfı", "Linux Vakfı", "Internet Archive"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli süpersonik jet eğitim ve hafif taarruz uçağının adı nedir?", opts: ["Hürkuş", "Hürjet", "KAAN", "Kızılelma"], a: 1 },
    { cat: "📰 Güncel", q: "2030 FIFA Dünya Kupası'nın açılış maçlarına Güney Amerika ülkeleri ev sahipliği yaparken ana ev sahipliğini üstlenen üç ülke hangisidir?", opts: ["İtalya - Yunanistan - Türkiye", "İspanya - Portekiz - Fas", "Fransa - Belçika - Hollanda", "Almanya - Avusturya - İsviçre"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli denizaltı projesi olan ve MİLDEN adıyla bilinen projenin anlamı nedir?", opts: ["Milli Deniz Feneri", "Milli Denizaltı", "Milli Deniz Üssü", "Milli Deniz Yıldızı"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Birliği'nin yapay zeka sistemlerini düzenleyen ve dünyada bir ilk olan kapsamlı yasasının adı nedir?", opts: ["GDPR", "EU AI Act (AB Yapay Zeka Yasası)", "Digital Markets Act", "Digital Services Act"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de Şanlıurfa'da yürütülen ve Göbeklitepe ile aynı döneme tarihlenen arkeolojik kazı bölgesinin adı nedir?", opts: ["Çatalhöyük", "Karahantepe", "Aşıklı Höyük", "Alacahöyük"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük yenilenebilir enerji üreticisi konumunda olan ülke hangisidir?", opts: ["ABD", "Çin", "Almanya", "Hindistan"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli uzun menzilli bölge hava ve füze savunma sisteminin adı nedir?", opts: ["Hisar-A", "SİPER", "Korkut", "Sungur"], a: 1 },
    { cat: "📰 Güncel", q: "Nobel Ödülleri her yıl hangi tarihte (Alfred Nobel'in ölüm yıl dönümünde) törenle sahiplerine takdim edilir?", opts: ["10 Ekim", "10 Aralık", "10 Kasım", "10 Eylül"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin en yüksek gövdeli barajı olan ve Yusufeli ilçesinde inşa edilen baraj hangisidir?", opts: ["Deriner Barajı", "Yusufeli Barajı", "Ilısu Barajı", "Keban Barajı"], a: 1 },
    { cat: "📰 Güncel", q: "Kuzey Kutbu'ndaki eriyen buzullar nedeniyle gemi taşımacılığı için önem kazanan ve Asya ile Avrupa'yı kısaltan yeni deniz yolunun adı nedir?", opts: ["Güney Deniz Rotası", "Kuzey Deniz Rotası (Arktik Rota)", "Batı Geçidi", "Bering Hattı"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Yeşil Vatan' kavramı hangi alanla ilgili çalışmaları ifade eder?", opts: ["Deniz temizliği", "Ormancılık ve ağaçlandırma", "Güneş enerjisi", "Organik tarım"], a: 1 },
    { cat: "📰 Güncel", q: "Beyin-bilgisayar arayüzü geliştirerek felçli hastaların düşünceleriyle bilgisayar kullanmasını sağlayan ve ilk insanlı deneylerini başlatan şirket hangisidir?", opts: ["Kernel", "Neuralink", "Synchron", "Braingate"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli gemisavar füzesinin adı nedir?", opts: ["Bora", "Atmaca", "Tayfun", "Cirit"], a: 1 },
    { cat: "📰 Güncel", q: "UNESCO Dünya Mirası Listesi'ne 2023 yılında eklenen ve Eskişehir'in Sivrihisar ilçesindeki ahşap direkli tarihi cami hangisidir?", opts: ["Eşrefoğlu Camii", "Sivrihisar Ulu Camii", "Mahmut Bey Camii", "Arslanhane Camii"], a: 1 },
    { cat: "📰 Güncel", q: "Güneş sistemindeki Jüpiter'in buzlu uydularında yaşam izi aramak üzere NASA tarafından fırlatılan uzay aracının adı nedir?", opts: ["Juno", "Europa Clipper", "Cassini", "Voyager 3"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin 1915 Çanakkale Köprüsü hangi özelliği ile dünyanın en uzunu unvanına sahiptir?", opts: ["En yüksek kuleli", "En uzun orta açıklığa sahip asma köprü", "En geniş şeritli", "En derin temelli"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya Bankası'nın mevcut başkanı kimdir?", opts: ["David Malpass", "Ajay Banga", "Kristalina Georgieva", "Jim Yong Kim"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli turbofan uçak motoru projesinin (KAAN için geliştirilen) adı nedir?", opts: ["TS1400", "TF35000", "PD170", "TJ90"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa'da sınır kontrollerinin kaldırıldığı serbest dolaşım bölgesine son katılan (hava ve deniz sınırlarıyla) iki ülke hangisidir?", opts: ["Sırbistan - Karadağ", "Bulgaristan - Romanya", "Arnavutluk - Kuzey Makedonya", "Bosna Hersek - Moldova"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin en büyük kütüphanesi olan Cumhurbaşkanlığı Millet Kütüphanesi hangi ilimizdedir?", opts: ["İstanbul", "Ankara", "Konya", "İzmir"], a: 1 },
    { cat: "📰 Güncel", q: "Uluslararası Para Fonu'nun (IMF) mevcut başkanı kimdir?", opts: ["Christine Lagarde", "Kristalina Georgieva", "Dominique Strauss-Kahn", "Gita Gopinath"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli torpidosunun adı nedir?", opts: ["Orka", "Akya", "Mızrak", "Kalkan"], a: 1 },
    { cat: "📰 Güncel", q: "2032 Yaz Olimpiyat Oyunları'na ev sahipliği yapacak olan Avustralya şehri hangisidir?", opts: ["Sidney", "Brisbane", "Melbourne", "Perth"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Mavi Vatan' kavramı neyi ifade etmektedir?", opts: ["Göllerin korunmasını", "Türkiye'nin deniz yetki alanlarını", "İçme suyu havzalarını", "Balıkçılık kooperatiflerini"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya genelinde karbon salımını azaltmak için uçaklarda kullanılmaya başlanan sürdürülebilir havacılık yakıtının kısa adı nedir?", opts: ["LNG", "SAF", "LPG", "CNG"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli yüksek çözünürlüklü keşif uydusu Göktürk-1 hangi kurum tarafından işletilmektedir?", opts: ["TÜBİTAK", "Türk Silahlı Kuvvetleri (Hava Kuvvetleri)", "TÜRKSAT", "AFAD"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük nükleer füzyon araştırma projesi olan ITER hangi ülkede inşa edilmektedir?", opts: ["Almanya", "Fransa", "İsviçre", "Japonya"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de yenilenebilir enerji kurulu gücünün toplam elektrik kurulu gücü içindeki payı yaklaşık hangi seviyeyi aşmıştır?", opts: ["%25", "%55", "%15", "%80"], a: 1 },
    { cat: "📰 Güncel", q: "NASA'nın insanları yeniden Ay'a göndermeyi ve Ay'da kalıcı üs kurmayı hedefleyen uzay programının adı nedir?", opts: ["Apollo", "Artemis", "Gemini", "Mercury"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Sıfır Atık' projesi hangi alanda küresel çapta ödül almıştır?", opts: ["Turizm", "Çevre ve Sürdürülebilirlik (BM Ödülü)", "Sanayi", "Ulaşım"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya Ticaret Örgütü'nün (WTO) ilk kadın ve ilk Afrikalı Genel Direktörü kimdir?", opts: ["Amina Mohammed", "Ngozi Okonjo-Iweala", "Ellen Johnson Sirleaf", "Sahle-Work Zewde"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli elektrikli hızlı tren seti hangi hız sınıfında tasarlanmıştır?", opts: ["160 km/s", "225 km/s", "350 km/s", "120 km/s"], a: 1 },
    { cat: "📰 Güncel", q: "UNESCO Dünya Mirası Listesi'ne 2023 yılında dahil edilen ve Ankara'nın Polatlı ilçesinde bulunan antik kent hangisidir?", opts: ["Hattuşaş", "Gordion", "Çatalhöyük", "Efes"], a: 1 },
    { cat: "📰 Güncel", q: "Küresel ölçekte yapay zeka çiplerinin üretiminde dünyanın en büyük dökümhanesi (foundry) olan Tayvanlı şirket hangisidir?", opts: ["Foxconn", "TSMC", "ASUS", "MediaTek"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin Antarktika'da kurduğu geçici bilim üssü hangi adada yer almaktadır?", opts: ["King George Adası", "Horseshoe Adası", "Ross Adası", "Deception Adası"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Birliği'nin sınırda karbon düzenleme mekanizması (SKDM / CBAM) temel olarak neyi amaçlamaktadır?", opts: ["Vize kolaylığı", "Karbon yoğun ithal ürünlere vergi uygulanmasını", "Ortak tarım sübvansiyonu", "Dijital euro geçişi"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli lazer silah sistemi projesinin adı nedir?", opts: ["Korkut", "ALKA", "Sungur", "Bora"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya genelinde 5G teknolojisinden sonra geliştirilmekte olan yeni nesil kablosuz iletişim standardı hangisidir?", opts: ["4.5G", "6G", "Wi-Fi 4", "Bluetooth 4"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de deprem bölgesinde inşa edilen konutların ve afet yönetiminin koordinasyonundan sorumlu ana kurum hangisidir?", opts: ["Kızılay", "AFAD", "DSİ", "TOKİ"], a: 1 },
    { cat: "📰 Güncel", q: "Güneş enerjili ve elektrikli araçlarda kullanılan lityum-iyon bataryaların en önemli hammaddelerinden biri olan element hangisidir?", opts: ["Çinko", "Lityum", "Magnezyum", "Kurşun"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli helikopter motorunun adı nedir?", opts: ["PD170", "TS1400", "TJ300", "PG50"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük parçacık fiziği laboratuvarı olan CERN hangi iki ülkenin sınırında yer almaktadır?", opts: ["Almanya - Avusturya", "İsviçre - Fransa", "İtalya - İsviçre", "Belçika - Hollanda"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Kızılelma' insansız savaş uçağını geliştiren savunma sanayii şirketi hangisidir?", opts: ["TUSAŞ", "Baykar", "ASELSAN", "ROKETSAN"], a: 1 },
    { cat: "📰 Güncel", q: "Birleşmiş Milletler İklim Değişikliği Çerçeve Sözleşmesi Taraflar Konferansı kısaca hangi adla anılır?", opts: ["G7", "COP", "OECD", "APEC"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli deniz topunun adı nedir?", opts: ["Fırtına", "MKE 76/62 mm Milli Deniz Topu", "Panter", "Boran"], a: 1 },
    { cat: "📰 Güncel", q: "Dünya genelinde kuantum bilgisayarların klasik şifreleme yöntemlerini çözme riskine karşı geliştirilen yeni güvenlik alanına ne ad verilir?", opts: ["Bulut Yedekleme", "Kuantum Sonrası Kriptografi (PQC)", "VPN Tünelleme", "İki Faktörlü Doğrulama"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de milli teknoloji hamlesi kapsamında kurulan ve yapay zeka ekosistemini geliştiren enstitünün adı nedir?", opts: ["TÜİK", "TÜBİTAK Yapay Zeka Enstitüsü", "TSE", "TÜBA"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük açık deniz (offshore) rüzgar enerjisi kapasitesine sahip kıta hangisidir?", opts: ["Afrika", "Avrupa ve Asya", "Güney Amerika", "Antarktika"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli hava-hava füzeleri olan ve görüş içi/ötesi menzile sahip iki füzenin adı nedir?", opts: ["Cirit ve UMTAS", "Bozdoğan ve Gökdoğan", "Hisar ve Siper", "Bora ve Tayfun"], a: 1 },
    { cat: "📰 Güncel", q: "Dijital dünyada varlıkların benzersizliğini blokzincir üzerinde kanıtlayan dijital sertifikalara ne ad verilir?", opts: ["PDF", "NFT", "GIF", "URL"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin en büyük savunma sanayii elektronik sistemler üreticisi hangisidir?", opts: ["MKE", "ASELSAN", "HAVELSAN", "STM"], a: 1 },
    { cat: "📰 Güncel", q: "Uluslararası Uzay İstasyonu'nda (ISS) görev yapan astronotların dünyaya dönüşte okyanusa iniş yaptığı SpaceX kapsülünün adı nedir?", opts: ["Soyuz", "Crew Dragon", "Starliner", "Orion"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin 2053 yılı için açıkladığı en önemli çevre ve kalkınma hedefi nedir?", opts: ["Sıfır İthalat", "Net Sıfır Emisyon Hedefi", "Tek Para Birimi", "Nüfus Sabitleme"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyada 'Yeşil Hidrojen' enerjisinin temiz kabul edilmesinin temel sebebi nedir?", opts: ["Kömürden üretilmesi", "Yenilenebilir enerjiyle suyun elektrolizinden üretilmesi", "Doğal gazdan ayrıştırılması", "Nükleer atıktan elde edilmesi"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli balistik füze projelerinden biri olan ve uzun menziliyle öne çıkan füzenin adı nedir?", opts: ["Kasırga", "Tayfun", "Yıldırım", "Sakarya"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Birliği'nin tüketici elektroniğinde şarj kablosu kirliliğini önlemek için tüm telefonlarda zorunlu hale getirdiği ortak giriş standardı hangisidir?", opts: ["Lightning", "USB Type-C", "Micro-USB", "Mini-USB"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de yüksek hızlı tren (YHT) hatlarının yapım ve işletmesinden sorumlu ana kurum hangisidir?", opts: ["Karayolları Genel Müdürlüğü", "TCDD Taşımacılık / TCDD", "DHMİ", "Kıyı Emniyeti"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın en büyük teleskop projesi olan ve Şili'de inşa edilen Aşırı Büyük Teleskop'un kısaltması nedir?", opts: ["VLT", "ELT (Extremely Large Telescope)", "ALMA", "FAST"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli ve milli elektronik harp sistemlerinden biri olan ve düşman radarlarını körelten sistemin adı nedir?", opts: ["Kalkan", "KORAL", "Serhat", "İhtar"], a: 1 },
    { cat: "📰 Güncel", q: "Küresel ticarette Süveyş Kanalı'na alternatif olarak Türkiye üzerinden Avrupa'ya uzanması planlanan Basra Körfezi çıkışlı projenin adı nedir?", opts: ["Marmaray", "Kalkınma Yolu Projesi", "TANAP", "TürkAkım"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'de 'Bilişim Vadisi' ana kampüsü hangi ilimizin sınırları içinde yer almaktadır?", opts: ["Ankara", "Kocaeli (Gebze)", "İzmir", "Bursa"], a: 1 },
    { cat: "📰 Güncel", q: "Dünyanın ilk yapay zeka güvenlik zirvesine (AI Safety Summit) ev sahipliği yapan ülke hangisidir?", opts: ["ABD", "Birleşik Krallık (İngiltere)", "Japonya", "Almanya"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin kendi kaynaklarıyla tasarlayıp inşa ettiği ilk milli fırkateyn olan 'MİLGEM 5. Gemisi'nin adı nedir?", opts: ["TCG Heybeliada", "TCG İstanbul", "TCG Kınalıada", "TCG Büyükada"], a: 1 },

    // 💰 EKONOMİ
    { cat: "💰 Ekonomi", q: "Bir ülkede mal ve hizmet fiyatlarının genel düzeyinin sürekli düşmesine ve paranın alım gücünün artmasına ne ad verilir?", opts: ["Enflasyon", "Deflasyon", "Stagflasyon", "Devalüasyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomide hem durgunluğun (işsizliğin) hem de yüksek enflasyonun aynı anda yaşanması durumuna ne denir?", opts: ["Resesyon", "Stagflasyon", "Devalüasyon", "Deflasyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkenin ulusal para biriminin yabancı paralar karşısında devlet kararıyla değerinin düşürülmesine ne ad verilir?", opts: ["Revalüasyon", "Devalüasyon", "Enflasyon", "Sübvansiyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Sabit kur rejiminde ulusal paranın yabancı paralar karşısında değerinin artırılmasına ne ad verilir?", opts: ["Devalüasyon", "Revalüasyon", "Deflasyon", "Likidite"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomik büyümenin üst üste iki çeyrek (6 ay) boyunca negatif gerçekleşmesine ne ad verilir?", opts: ["Depresyon", "Resesyon (Durgunluk)", "Enflasyon", "Boom"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir malın veya hizmetin tek bir satıcı tarafından kontrol edildiği piyasa türüne ne denir?", opts: ["Oligopol", "Monopol (Tekel)", "Tam Rekabet", "Monopson"], a: 1 },
    { cat: "💰 Ekonomi", q: "Az sayıda büyük firmanın hakim olduğu piyasa yapısına (örneğin GSM operatörleri) ne ad verilir?", opts: ["Monopol", "Oligopol", "Tam Rekabet", "Kartel"], a: 1 },
    { cat: "💰 Ekonomi", q: "Devletin belirli sektörleri veya üreticileri desteklemek amacıyla yaptığı karşılıksız mali yardımlara ne denir?", opts: ["Vergi", "Sübvansiyon", "Harç", "Tarife"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir varlığın değer kaybetmeden ve hızla nakde çevrilebilme özelliğine ne ad verilir?", opts: ["Solvabilite", "Likidite", "Amortisman", "Kaldıraç"], a: 1 },
    { cat: "💰 Ekonomi", q: "Türkiye Cumhuriyeti Merkez Bankası'nın (TCMB) temel amacı nedir?", opts: ["Vergi toplamak", "Fiyat istikrarını sağlamak", "İhracatı denetlemek", "Bütçe hazırlamak"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir şirketin hisselerinin ilk kez halka arz edilerek borsada işlem görmeye başlamasına kısaca ne ad verilir?", opts: ["CEO", "IPO (Halka Arz)", "ETF", "ROI"], a: 1 },
    { cat: "💰 Ekonomi", q: "Şirketlerin yıl sonunda elde ettikleri kardan ortaklarına dağıttıkları kar payına ne denir?", opts: ["Kupon", "Temettü", "Tahvil", "Repo"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir menkul kıymetin belirli bir vade sonunda geri alınması taahhüdüyle satılması işlemine ne ad verilir?", opts: ["Arbitraj", "Repo", "Swap", "Hedge"], a: 1 },
    { cat: "💰 Ekonomi", q: "Farklı piyasalardaki fiyat farklarından yararlanarak risksiz kar elde etme işlemine ne denir?", opts: ["Spekülasyon", "Arbitraj", "Manipülasyon", "Likidasyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Kişinin gelirinden tüketim harcamaları çıkarıldıktan sonra geriye kalan kısmına ne ad verilir?", opts: ["Yatırım", "Tasarruf", "Sermaye", "Maliyet"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkede belirli bir dönemde üretilen tüm nihai mal ve hizmetlerin toplam parasal değerine ne denir?", opts: ["Cari Denge", "GSYİH (Gayri Safi Yurt İçi Hasıla)", "Ödemeler Dengesi", "Dış Ticaret Hacmi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Devletin bir yıllık gelir ve gider tahminlerini gösteren temel mali belgeye ne ad verilir?", opts: ["Bilanço", "Bütçe", "Mizan", "Envanter"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir işletmenin belirli bir tarihteki varlıklarını ve kaynaklarını gösteren mali tabloya ne denir?", opts: ["Gelir Tablosu", "Bilanço", "Nakit Akış Tablosu", "Yevmiye Defteri"], a: 1 },
    { cat: "💰 Ekonomi", q: "İthal edilen mallar üzerinden gümrük kapılarında alınan vergiye ne ad verilir?", opts: ["KDV", "Gümrük Vergisi (Tarife)", "ÖTV", "Stopaj"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkeye yabancı ülkelerden mal ve hizmet satın alınmasına ne ad verilir?", opts: ["İhracat", "İthalat", "Transit Ticaret", "Reeksport"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ülke içinde üretilen mal ve hizmetlerin yabancı ülkelere satılmasına ne ad verilir?", opts: ["İthalat", "İhracat", "Konsinye", "Fason"], a: 1 },
    { cat: "💰 Ekonomi", q: "Nominal faiz oranından enflasyon oranının arındırılmasıyla elde edilen gerçek getiri oranına ne denir?", opts: ["Bileşik Faiz", "Reel Faiz", "Basit Faiz", "Gecikme Faizi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ana paraya eklenen faizin de sonraki dönemlerde faiz kazanması esasına dayanan hesaplama türü hangisidir?", opts: ["Basit Faiz", "Bileşik Faiz", "İskonto", "Reeskont"], a: 1 },
    { cat: "💰 Ekonomi", q: "Borsa piyasalarında fiyatların uzun süre yükseliş trendinde olmasını ifade eden terim hangisidir?", opts: ["Ayı Piyasası", "Boğa Piyasası", "Yatay Piyasa", "Kırılgan Piyasa"], a: 1 },
    { cat: "💰 Ekonomi", q: "Borsa piyasalarında fiyatların genel olarak düşüş eğiliminde olduğu döneme ne ad verilir?", opts: ["Boğa Piyasası", "Ayı Piyasası", "Boşluk Piyasası", "Ralli"], a: 1 },
    { cat: "💰 Ekonomi", q: "ABD Merkez Bankası'nın kısa adı nedir?", opts: ["ECB", "FED", "BOE", "BOJ"], a: 1 },
    { cat: "💰 Ekonomi", q: "Devletin veya büyük şirketlerin borç para bulmak amacıyla çıkardıkları uzun vadeli (1 yıldan uzun) borçlanma senedine ne denir?", opts: ["Hisse Senedi", "Tahvil", "Çek", "Poliçe"], a: 1 },
    { cat: "💰 Ekonomi", q: "Vadesi 1 yıldan kısa olan devlet borçlanma senetlerine ne ad verilir?", opts: ["Tahvil", "Hazine Bonosu", "Eurobond", "Sukuk"], a: 1 },
    { cat: "💰 Ekonomi", q: "Duran varlıkların (makine, bina, araç vb.) zamanla yıpranma ve eskime payına muhasebede ne ad verilir?", opts: ["İskonto", "Amortisman", "Reeskont", "Provizyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir yatırımın maliyetine kıyasla ne kadar kar veya zarar getirdiğini ölçen orana kısaca ne denir?", opts: ["ROE", "ROI (Yatırım Getirisi)", "EBITDA", "P/E"], a: 1 },
    { cat: "💰 Ekonomi", q: "Tüketicilerin satın aldığı belirli mal ve hizmet sepetindeki fiyat değişimini ölçen endeksin kısa adı nedir?", opts: ["ÜFE", "TÜFE", "BIST", "GSYİH"], a: 1 },
    { cat: "💰 Ekonomi", q: "Üreticilerin ürettiği malların fabrika çıkış fiyatlarındaki değişimi ölçen endeksin kısa adı nedir?", opts: ["TÜFE", "ÜFE (Yİ-ÜFE)", "CDS", "VİOP"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ülkelerin veya şirketlerin borçlarını ödeyememe riskini gösteren kredi risk priminin kısa adı nedir?", opts: ["IBAN", "CDS", "SWIFT", "KYC"], a: 1 },
    { cat: "💰 Ekonomi", q: "İki tarafın belirli bir varlığı veya nakit akışını önceden anlaşılan şartlarla değiştirmesine dayanan finansal sözleşmeye ne denir?", opts: ["Factoring", "Swap (Takas)", "Leasing", "Forfaiting"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir yatırım aracının gelecekteki fiyat dalgalanmalarına karşı korunma amacıyla yapılan işlemlere ne ad verilir?", opts: ["Spekülasyon", "Hedging (Riskten Korunma)", "Arbitraj", "Kaldıraç"], a: 1 },
    { cat: "💰 Ekonomi", q: "Altın, gümüş, petrol, buğday gibi ticarete konu olan temel hammaddelere ekonomide genel olarak ne ad verilir?", opts: ["Menkul Kıymet", "Emtia", "Türev Ürün", "Döviz"], a: 1 },
    { cat: "💰 Ekonomi", q: "Küçük yatırımcıların paralarını bir havuzda toplayarak profesyonel yöneticiler aracılığıyla farklı varlıklara yatıran araca ne denir?", opts: ["Vadeli Mevduat", "Yatırım Fonu", "Kredi Kartı", "Teminat Mektubu"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkede gelir dağılımındaki eşitsizliği ölçmek için kullanılan ve 0 ile 1 arasında değer alan katsayı hangisidir?", opts: ["Engel Yasası", "Gini Katsayısı", "Phillips Eğrisi", "Laffer Eğrisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "İngiltere'nin resmi para birimi nedir?", opts: ["Euro", "İngiliz Sterlini", "İsviçre Frangı", "Kron"], a: 1 },
    { cat: "💰 Ekonomi", q: "Japonya'nın resmi para birimi nedir?", opts: ["Yuan", "Japon Yeni", "Won", "Baht"], a: 1 },
    { cat: "💰 Ekonomi", q: "Çin'in resmi para birimi nedir?", opts: ["Yen", "Yuan (Renminbi)", "Won", "Rupi"], a: 1 },
    { cat: "💰 Ekonomi", q: "İsviçre'nin resmi para birimi nedir?", opts: ["Euro", "İsviçre Frangı", "Mark", "Kron"], a: 1 },
    { cat: "💰 Ekonomi", q: "Modern iktisadın kurucusu sayılan ve 'Ulusların Zenginliği' kitabının yazarı olan düşünür kimdir?", opts: ["Karl Marx", "Adam Smith", "John Maynard Keynes", "David Ricardo"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir malın fiyatındaki değişime tüketicilerin talep miktarıyla verdiği tepkinin ölçüsüne ne denir?", opts: ["Marjinal Fayda", "Talep Esnekliği", "Fırsat Maliyeti", "Ölçek Ekonomisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir tercihte bulunurken vazgeçilen en iyi ikinci alternatifin değerine ekonomide ne ad verilir?", opts: ["Batık Maliyet", "Fırsat (Alternatif) Maliyeti", "Sabit Maliyet", "Değişken Maliyet"], a: 1 },
    { cat: "💰 Ekonomi", q: "Üretim miktarı hiç değişmese bile katlanılması gereken (kira, sigorta vb.) giderlere ne denir?", opts: ["Değişken Maliyet", "Sabit Maliyet", "Marjinal Maliyet", "Birim Maliyet"], a: 1 },
    { cat: "💰 Ekonomi", q: "İlave bir birim daha mal üretmenin toplam maliyete eklediği tutara ne ad verilir?", opts: ["Ortalama Maliyet", "Marjinal Maliyet", "Sabit Maliyet", "Batık Maliyet"], a: 1 },
    { cat: "💰 Ekonomi", q: "Şirketlerin kısa vadeli ticari alacaklarını bir finans kuruluşuna devrederek hemen nakde çevirmesine ne ad verilir?", opts: ["Leasing", "Factoring", "Franchising", "Outsourcing"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir yatırım malının mülkiyeti finansal kiralama şirketinde kalmak üzere belirli bir kira karşılığında kullandırılmasına ne denir?", opts: ["Factoring", "Leasing (Finansal Kiralama)", "Barter", "Sponsorluk"], a: 1 },
    { cat: "💰 Ekonomi", q: "Para kullanılmadan mal ve hizmetlerin doğrudan birbirleriyle değiştirilmesi yöntemine ne ad verilir?", opts: ["Kredi", "Takas (Barter)", "Akreditif", "Konsinye"], a: 1 },
    { cat: "💰 Ekonomi", q: "Dış ticarette ithalatçının bankasının ihracatçıya ödeme garantisi verdiği güvenli ödeme yöntemine ne denir?", opts: ["Havale", "Akreditif", "Poliçe", "Senet"], a: 1 },
    { cat: "💰 Ekonomi", q: "Uluslararası banka hesap numarasının kısaltması nedir?", opts: ["SWIFT", "IBAN", "BIC", "PIN"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bankalar arası uluslararası para transferi ve mesajlaşma ağının kısa adı nedir?", opts: ["IBAN", "SWIFT", "EFT", "POS"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir şirketin toplam piyasa değerini hesaplamak için hisse fiyatı ile hangi veri çarpılır?", opts: ["Yıllık ciro", "Toplam hisse senedi sayısı", "Toplam borç", "Çalışan sayısı"], a: 1 },
    { cat: "💰 Ekonomi", q: "Piyasa değeri 1 milyar doları aşan teknoloji girişimlerine girişimcilik ekosisteminde ne ad verilir?", opts: ["Start-up", "Unicorn", "Melek Yatırımcı", "Kuluçka Merkezi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Henüz yolun başındaki girişimlere kendi sermayesiyle yatırım yapan ve tecrübesini paylaşan kişilere ne denir?", opts: ["Spekülatör", "Melek Yatırımcı", "Broker", "Aracı Kurum"], a: 1 },
    { cat: "💰 Ekonomi", q: "Vergilerin gelir arttıkça artan oranlı olarak tahsil edildiği vergi türüne örnek hangisidir?", opts: ["KDV", "Gelir Vergisi", "ÖTV", "Motorlu Taşıtlar Vergisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Gelir düzeyi ne olursa olsun herkesten aynı oranda alınan (örneğin ekmek alırken ödenen) vergilere ne ad verilir?", opts: ["Doğrudan Vergi", "Dolaylı Vergi", "Servet Vergisi", "Kurumlar Vergisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir işletmenin gelirlerinin giderlerinden fazla olması durumunda ortaya çıkan pozitif farka ne denir?", opts: ["Ciro", "Kar", "Amortisman", "Sermaye"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir şirketin belirli bir dönemde yaptığı toplam satışların parasal tutarına (masraflar düşülmeden) ne ad verilir?", opts: ["Net Kar", "Ciro (Hasılat)", "Öz Sermaye", "Temettü"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bankaların topladıkları mevduatın belirli bir oranını Merkez Bankası'nda tutma zorunluluğuna ne denir?", opts: ["Politika Faizi", "Zorunlu Karşılık", "Reeskont", "Teminat"], a: 1 },
    { cat: "💰 Ekonomi", q: "Merkez Bankası'nın piyasadan tahvil satın alarak para arzını artırması politikasına ne ad verilir?", opts: ["Parasal Sıkılaşma", "Parasal Genişleme (QE)", "Mali Disiplin", "Kemere Sıkma"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomide üretim faktörlerinden 'Emek' karşılığında elde edilen gelire ne ad verilir?", opts: ["Rant", "Ücret", "Faiz", "Kar"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomide üretim faktörlerinden 'Doğal Kaynaklar / Toprak' karşılığında elde edilen gelire ne ad verilir?", opts: ["Faiz", "Rant (Kira)", "Ücret", "Temettü"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomide üretim faktörlerinden 'Sermaye' karşılığında elde edilen gelire ne ad verilir?", opts: ["Ücret", "Faiz", "Rant", "Sübvansiyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Hisse senedi piyasasında yatırımcılar adına alım-satım emirlerini ileten yetkili kuruluşlara ne ad verilir?", opts: ["Darphane", "Aracı Kurum", "Noter", "Sayıştay"], a: 1 },
    { cat: "💰 Ekonomi", q: "Dünyada petrol fiyatlarının belirlenmesinde referans alınan Kuzey Denizi kaynaklı ham petrol türü hangisidir?", opts: ["WTI", "Brent Petrol", "Urals", "OPEC Sepeti"], a: 1 },
    { cat: "💰 Ekonomi", q: "Petrol İhraç Eden Ülkeler Örgütü'nün kısa adı nedir?", opts: ["OECD", "OPEC", "NATO", "ASEAN"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomik İşbirliği ve Kalkınma Örgütü'nün kısa adı nedir?", opts: ["OPEC", "OECD", "IMF", "WTO"], a: 1 },
    { cat: "💰 Ekonomi", q: "Türkiye'de sermaye piyasalarını düzenleyen ve denetleyen kurum hangisidir?", opts: ["BDDK", "SPK (Sermaye Piyasası Kurulu)", "TMSF", "TÜİK"], a: 1 },
    { cat: "💰 Ekonomi", q: "Türkiye'de bankacılık sektörünü düzenleyen ve denetleyen kurum hangisidir?", opts: ["SPK", "BDDK", "TCMB", "TÜİK"], a: 1 },
    { cat: "💰 Ekonomi", q: "Türkiye'de enflasyon ve işsizlik gibi resmi istatistikleri açıklayan kurum hangisidir?", opts: ["TCMB", "TÜİK", "Maliye Bakanlığı", "Ticaret Odası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Tasarruf sahiplerinin bankalardaki mevduatlarını belirli bir tutara kadar sigortalayan kurum hangisidir?", opts: ["SPK", "TMSF", "BDDK", "Borsa İstanbul"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkede işsizlik oranı ile enflasyon oranı arasındaki ters yönlü ilişkiyi gösteren iktisadi eğri hangisidir?", opts: ["Laffer Eğrisi", "Phillips Eğrisi", "Lorenz Eğrisi", "Kuznets Eğrisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Vergi oranları ile devletin topladığı vergi gelirleri arasındaki ilişkiyi açıklayan eğri hangisidir?", opts: ["Phillips Eğrisi", "Laffer Eğrisi", "Engel Eğrisi", "Talep Eğrisi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Hane halkı geliri arttıkça gıda harcamalarının toplam bütçe içindeki payının azaldığını belirten iktisat yasası hangisidir?", opts: ["Gresham Yasası", "Engel Yasası", "Say Yasası", "Okun Yasası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Piyasada 'Kötü para iyi parayı kovar' şeklinde özetlenen iktisat kuralı hangisidir?", opts: ["Engel Yasası", "Gresham Yasası", "Moore Yasası", "Pareto İlkesi"], a: 1 },
    { cat: "💰 Ekonomi", q: "Sonuçların %80'inin nedenlerin %20'sinden kaynaklandığını ifade eden ilke hangisidir?", opts: ["Gresham Yasası", "Pareto İlkesi (80/20 Kuralı)", "Nash Dengesi", "Görünmez El"], a: 1 },
    { cat: "💰 Ekonomi", q: "Kendi çıkarını düşünen bireylerin serbest piyasada farkında olmadan toplumsal faydaya da hizmet etmesini Adam Smith hangi kavramla açıklamıştır?", opts: ["Maliye Politikası", "Görünmez El", "Tam İstihdam", "Mutlak Üstünlük"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir firmanın ölçeği büyüdükçe birim başına üretim maliyetinin düşmesine ne ad verilir?", opts: ["Azalan Verimler", "Ölçek Ekonomisi", "Fırsat Maliyeti", "Dışsallık"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ekonomik faaliyetin üçüncü kişilere sağladığı olumlu veya olumsuz yan etkilere (örneğin fabrika dumanı) ne ad verilir?", opts: ["Sübvansiyon", "Dışsallık", "Tekel", "Enflasyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Tüketici kredisinde veya konut kredisinde aylık taksitlerin tüm vade boyunca sabit kaldığı ödeme planı hangisidir?", opts: ["Değişken Faizli", "Sabit Faizli (Eşit Taksitli)", "Balon Ödemeli", "Esnek Ödemeli"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkenin döviz gelirleri ile döviz giderleri arasındaki farkı gösteren temel hesap hangisidir?", opts: ["Bütçe Dengesi", "Cari İşlemler Dengesi", "Vergi Gelirleri", "İç Borç Stoku"], a: 1 },
    { cat: "💰 Ekonomi", q: "Yabancı yatırımcıların bir ülkede fabrika kurması veya şirket satın alması şeklinde yaptığı yatırımlara ne denir?", opts: ["Portföy Yatırımı", "Doğrudan Yabancı Yatırım (FDI)", "Sıcak Para", "Arbitraj"], a: 1 },
    { cat: "💰 Ekonomi", q: "Yabancı yatırımcıların kısa vadeli getiri amacıyla hisse senedi veya devlet tahvili almasına ne ad verilir?", opts: ["Doğrudan Yatırım", "Portföy Yatırımı (Sıcak Para)", "Sabit Sermaye", "Altyapı Yatırımı"], a: 1 },
    { cat: "💰 Ekonomi", q: "Altının saflık derecesini ifade eden '24 Ayar' altın yüzde kaç saf altın içerir?", opts: ["%75", "%99,5 - %100", "%91,6", "%58,5"], a: 1 },
    { cat: "💰 Ekonomi", q: "Altında '22 Ayar' (örneğin bilezik ve cumhuriyet altını) binde kaç saflıktadır?", opts: ["750 milyem", "916 milyem", "585 milyem", "995 milyem"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir şirketin toplam varlıklarından toplam borçları çıkarıldığında geriye kalan net değere ne ad verilir?", opts: ["Ciro", "Öz Sermaye (Öz Kaynak)", "Dönen Varlık", "Kısa Vadeli Borç"], a: 1 },
    { cat: "💰 Ekonomi", q: "Kripto para dünyasında merkezi bir otoriteye bağlı olmadan çalışan dağıtık kayıt defteri teknolojisinin adı nedir?", opts: ["Bulut Bilişim", "Blokzincir (Blockchain)", "Yapay Sinir Ağı", "Büyük Veri"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkenin ithalatını karşılayabilecek düzeyde sahip olduğu altın ve döviz varlıklarına ne ad verilir?", opts: ["Cari Açık", "Uluslararası Rezervler", "Dış Borç", "Vergi Matrahı"], a: 1 },
    { cat: "💰 Ekonomi", q: "Verginin üzerinden hesaplandığı tutara veya miktara maliyede ne ad verilir?", opts: ["Tarife", "Matrah", "İstisna", "Muafiyet"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir malın fiyatının artmasıyla birlikte o mala olan talebin azalmasını ifade eden temel iktisat kuralı hangisidir?", opts: ["Arz Yasası", "Talep Yasası", "Say Yasası", "Walras Yasası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Fiyat yükseldiğinde üreticilerin piyasaya daha fazla mal sunma eğilimini açıklayan iktisat kuralı hangisidir?", opts: ["Talep Yasası", "Arz Yasası", "Engel Yasası", "Gresham Yasası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Bir ülkede çalışma çağındaki nüfus içinde iş arayıp da bulamayanların oranına ne ad verilir?", opts: ["İstihdam Oranı", "İşsizlik Oranı", "İşgücüne Katılım", "Kayıt Dışı Oran"], a: 1 },
    { cat: "💰 Ekonomi", q: "Devletin ekonomiyi canlandırmak veya enflasyonu düşürmek için vergi ve kamu harcamalarını kullanmasına ne ad verilir?", opts: ["Para Politikası", "Maliye Politikası", "Kur Politikası", "Dış Ticaret Politikası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Merkez Bankası'nın faiz oranları ve para arzı yoluyla ekonomiyi yönlendirmesine ne ad verilir?", opts: ["Maliye Politikası", "Para Politikası", "Gelirler Politikası", "Sanayi Politikası"], a: 1 },
    { cat: "💰 Ekonomi", q: "Küresel ticarette deniz yoluyla taşınan konteyner ve kuru yük navlun fiyatlarını takip eden ünlü endeks hangisidir?", opts: ["Dow Jones", "Baltık Kuru Yük Endeksi (BDI)", "Nikkei 225", "DAX"], a: 1 },
    { cat: "💰 Ekonomi", q: "Almanya'nın en büyük 40 şirketini kapsayan borsa endeksinin kısa adı nedir?", opts: ["FTSE 100", "DAX", "CAC 40", "S&P 500"], a: 1 },
    { cat: "💰 Ekonomi", q: "ABD borsalarında işlem gören en büyük 500 şirketi takip eden ünlü endeks hangisidir?", opts: ["NASDAQ 100", "S&P 500", "Dow Jones 30", "Russell 2000"], a: 1 },
    { cat: "💰 Ekonomi", q: "Aynı markanın isim hakkını ve iş modelini belirli bir bedel karşılığında başka girişimcilere kullandırması sistemine ne ad verilir?", opts: ["Leasing", "Franchising", "Factoring", "Konsorsiyum"], a: 1 },

    // 🧠 GENEL KÜLTÜR
    { cat: "🧠 Genel Kültür", q: "İnce Memed serisiyle dünya edebiyatında tanınan ve Nobel Edebiyat Ödülü'ne aday gösterilen ilk Türk yazar kimdir?", opts: ["Orhan Kemal", "Yaşar Kemal", "Kemal Tahir", "Fakir Baykurt"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İspanyol ressam Pablo Picasso'nun savaşın yıkıcılığını anlattığı en ünlü tablosunun adı nedir?", opts: ["Çığlık", "Guernica", "Yıldızlı Gece", "Belleğin Azmi"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İstiklal Marşı'nın şairi Mehmet Akif Ersoy'un tüm şiirlerini topladığı ünlü kitabının adı nedir?", opts: ["Çile", "Safahat", "Memleketimden İnsan Manzaraları", "Rubaiyat"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Sinema dünyasının en prestijli ödülü olan Akademi Ödülleri (Oscar) hangi şehirde düzenlenmektedir?", opts: ["New York", "Los Angeles", "Cannes", "Londra"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyaca ünlü 'Yüzüklerin Efendisi' serisinin yazarı kimdir?", opts: ["C.S. Lewis", "J.R.R. Tolkien", "George R.R. Martin", "J.K. Rowling"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk sinemasında 'Hababam Sınıfı' romanının yazarı kimdir?", opts: ["Aziz Nesin", "Rıfat Ilgaz", "Muzaffer İzgü", "Haldun Taner"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Hollandalı ressam Vincent van Gogh'un en ünlü eserlerinden biri olan gece manzarası tablosunun adı nedir?", opts: ["İnci Küpeli Kız", "Yıldızlı Gece", "Nilüferler", "Son Akşam Yemeği"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Nobel Edebiyat Ödülü'nü kazanan ilk ve tek Türk yazar kimdir?", opts: ["Yaşar Kemal", "Orhan Pamuk", "Elif Şafak", "Ahmet Hamdi Tanpınar"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir orkestrada en kalın sese sahip olan yaylı çalgı hangisidir?", opts: ["Viyola", "Kontrbas", "Çello (Viyolonsel)", "Keman"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Antik Yunan mitolojisinde 'Bilgelik ve Savaş Tanrıçası' olarak bilinen ve Atina şehrine adını veren tanrıça kimdir?", opts: ["Afrodit", "Athena", "Hera", "Artemis"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk halk müziğinin efsanevi ozanı Aşık Veysel'in memleketi neresidir?", opts: ["Kırşehir", "Sivas (Şarkışla)", "Erzurum", "Kars"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Sefiller (Les Misérables) ve Notre Dame'ın Kamburu romanlarının ünlü Fransız yazarı kimdir?", opts: ["Alexandre Dumas", "Victor Hugo", "Honoré de Balzac", "Émile Zola"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "UNESCO Dünya Mirası Listesi'nde yer alan ve 'Sarı Evler' ile tarihi konaklarıyla ünlü ilçemiz hangisidir?", opts: ["Beypazarı", "Safranbolu", "Şirince", "Odunpazarı"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Osman Hamdi Bey'in 1906 yılında yaptığı ve Türk resim sanatının en ikonik eserlerinden biri olan tablosu hangisidir?", opts: ["Silah Taciri", "Kaplumbağa Terbiyecisi", "Arzuhalci", "Gebze Manzara"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Satranç oyununda oyun başında rakibin ilk hamlesi olarak piyonların dışında hareket ettirilebilen tek taş hangisidir?", opts: ["Fil", "At", "Kale", "Vezir"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en ünlü dedektif karakteri 'Sherlock Holmes' hangi yazar tarafından yaratılmıştır?", opts: ["Agatha Christie", "Arthur Conan Doyle", "Edgar Allan Poe", "Jules Verne"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Cannes Film Festivali'nde 'Kış Uykusu' filmiyle Altın Palmiye ödülünü kazanan Türk yönetmen kimdir?", opts: ["Ferzan Özpetek", "Nuri Bilge Ceylan", "Fatih Akın", "Zeki Demirkubuz"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Eriyen saatlerin resmedildiği 'Belleğin Azmi' tablosu hangi sürrealist ressama aittir?", opts: ["René Magritte", "Salvador Dalí", "Joan Miró", "Frida Kahlo"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Çalıkuşu' romanının yazarı kimdir?", opts: ["Halide Edib Adıvar", "Reşat Nuri Güntekin", "Yakup Kadri Karaosmanoğlu", "Peyami Safa"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik müzikte 'Dört Mevsim' (The Four Seasons) konçertosunun bestecisi kimdir?", opts: ["Johann Sebastian Bach", "Antonio Vivaldi", "Wolfgang Amadeus Mozart", "Franz Schubert"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Mors alfabesinde uluslararası acil yardım çağrısı olan 'SOS' sinyali nasıl kodlanır?", opts: ["--- ... ---", "... --- ...", ".- .- .-", "-.- -.- -.-"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İspanyol yazar Miguel de Cervantes'in yel değirmenlerine karşı savaşan ünlü roman kahramanı kimdir?", opts: ["Gulliver", "Don Kişot", "Robinson Crusoe", "Monte Kristo"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Geleneksel Türk tiyatrosunda 'Kavuklu' ile 'Pişekar' hangi oyunun iki ana karakteridir?", opts: ["Karagöz", "Orta Oyunu", "Meddah", "Köy Seyirlik"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en büyük müzelerinden biri olan ve Mona Lisa tablosuna ev sahipliği yapan Louvre Müzesi hangi şehirdedir?", opts: ["Londra", "Paris", "Madrid", "Roma"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir küpün toplam kaç köşesi vardır?", opts: ["6", "8", "12", "10"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Saatleri Ayarlama Enstitüsü' ve 'Huzur' romanlarının yazarı kimdir?", opts: ["Oğuz Atay", "Ahmet Hamdi Tanpınar", "Yusuf Atılgan", "Tarık Buğra"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik bir piyano klavyesinde toplam kaç adet tuş bulunur?", opts: ["76", "88", "64", "92"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Antik Yunan'da 'Tıbbın Babası' olarak kabul edilen ve hekimlerin ettiği yemine adını veren bilgin kimdir?", opts: ["Galen", "Hipokrat", "Aristo", "Sokrates"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'de 'Bozkırın Tezenesi' lakabıyla tanınan ünlü halk ozanı kimdir?", opts: ["Aşık Mahzuni Şerif", "Neşet Ertaş", "Musa Eroğlu", "Muharrem Ertaş"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Siyah ve beyaz renklerin karışımından oluşan 'Gri' rengi dışında ana renkler (ışıkta RGB) hangileridir?", opts: ["Kırmızı - Sarı - Mavi", "Kırmızı - Yeşil - Mavi", "Turuncu - Mor - Yeşil", "Sarı - Mor - Turkuaz"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "William Shakespeare'in 'Olmak ya da olmamak, işte bütün mesele bu' repliği hangi tiyatro oyununda geçer?", opts: ["Macbeth", "Hamlet", "Othello", "Kral Lear"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk sinemasında 'Susuz Yaz' filmiyle Berlin Film Festivali'nde Altın Ayı ödülünü kazanan yönetmen kimdir?", opts: ["Yılmaz Güney", "Metin Erksan", "Atıf Yılmaz", "Lütfü Akad"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en kalabalık dili (ana dil olarak en çok konuşulan dil) hangisidir?", opts: ["İngilizce", "Mandarin Çincesi", "İspanyolca", "Hintçe"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Tutunamayanlar' romanıyla postmodern edebiyatın öncüsü kabul edilen yazar kimdir?", opts: ["Orhan Pamuk", "Oğuz Atay", "İhsan Oktay Anar", "Adalet Ağaoğlu"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Norveçli ressam Edvard Munch'un dünyaca ünlü dışavurumcu tablosunun adı nedir?", opts: ["Öpücük", "Çığlık", "Gece Kuşları", "Venüs'ün Doğuşu"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir düzine kaç adetten oluşur?", opts: ["10", "12", "20", "15"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İtalyan şair Dante Alighieri'nin Cehennem, Araf ve Cennet bölümlerinden oluşan ünlü eserinin adı nedir?", opts: ["Decameron", "İlahi Komedya", "Prens", "Orlando Furioso"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'nin ilk kadın tiyatro oyuncusu kimdir?", opts: ["Bedia Muvahhit", "Afife Jale", "Cahide Sonku", "Yıldız Kenter"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Meşhur 'Düşünen Adam' heykeli hangi Fransız heykeltıraşa aittir?", opts: ["Michelangelo", "Auguste Rodin", "Donatello", "Bernini"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Rus yazar Lev Tolstoy'un Napolyon savaşlarını konu alan dev romanının adı nedir?", opts: ["Anna Karenina", "Savaş ve Barış", "Karamazov Kardeşler", "Ölü Canlar"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Mevlana Celaleddin Rumi'nin Farsça olarak kaleme aldığı 6 ciltlik ünlü tasavvuf eserinin adı nedir?", opts: ["Divan-ı Kebir", "Mesnevi", "Fihi Ma Fih", "Mektubat"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik müzikte 'Sihirli Flüt' ve 'Türk Marşı' eserleriyle tanınan Avusturyalı dahi besteci kimdir?", opts: ["Ludwig van Beethoven", "Wolfgang Amadeus Mozart", "Joseph Haydn", "Johannes Brahms"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk halk kültüründe 'Nasreddin Hoca'nın türbesi hangi ilimizin Akşehir ilçesindedir?", opts: ["Eskişehir", "Konya", "Afyonkarahisar", "Karaman"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Küçük Prens (Le Petit Prince) kitabının hem yazarı hem de çizeri olan Fransız pilot kimdir?", opts: ["Jules Verne", "Antoine de Saint-Exupéry", "Albert Camus", "Jean-Paul Sartre"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Geleneksel Türk el sanatlarından olan ve su üzerine özel boyalarla desen çizilerek kağıda aktarılan sanatın adı nedir?", opts: ["Tezhip", "Ebru", "Hat", "Minyatür"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en ünlü bale eserlerinden 'Kuğu Gölü' ve 'Fındıkkıran'ın bestecisi kimdir?", opts: ["Igor Stravinsky", "Pyotr İlyiç Çaykovski", "Sergey Rahmaninov", "Nikolay Rimski-Korsakov"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İngiliz yazar George Orwell'ın 'Büyük Birader Seni İzliyor' sözüyle ünlü distopik romanı hangisidir?", opts: ["Hayvan Çiftliği", "1984", "Cesur Yeni Dünya", "Fahrenheit 451"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Ateşten Gömlek' ve 'Sinekli Bakkal' romanlarının yazarı olan kadın yazarımız kimdir?", opts: ["Suat Derviş", "Halide Edib Adıvar", "Sevgi Soysal", "Tomris Uyar"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Hollanda'nın başkenti Amsterdam'da müzesi bulunan ve 'İnci Küpeli Kız' tablosuyla tanınan barok ressam kimdir?", opts: ["Rembrandt", "Johannes Vermeer", "Frans Hals", "Jan van Eyck"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir yılda 31 gün çeken toplam kaç ay vardır?", opts: ["6", "7", "5", "8"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Antik Yunan'da 'İlyada' ve 'Odysseia' destanlarının derleyicisi kabul edilen ozan kimdir?", opts: ["Hesiodos", "Homeros", "Sofokles", "Euripides"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'de 'Yeşilçam' denildiğinde akla gelen sinema sokağı İstanbul'un hangi ilçesindedir?", opts: ["Kadıköy", "Beyoğlu", "Beşiktaş", "Şişli"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Altın oran (Phi) matematikte yaklaşık olarak hangi sayıya eşittir?", opts: ["3,14", "1,618", "2,718", "1,414"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Nobel Ödülleri hangi dallarda verilmektedir (Fizik, Kimya, Tıp, Edebiyat, Barış ve ...)?", opts: ["Matematik", "Ekonomi", "Astronomi", "Mimarlık"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk tasavvuf edebiyatının öncüsü olan ve 'Sevelim sevilelim' dizeleriyle tanınan halk şairi kimdir?", opts: ["Pir Sultan Abdal", "Yunus Emre", "Karacaoğlan", "Hacı Bektaş-ı Veli"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Vatikan'daki Sistina Şapeli'nin tavan fresklerini yapan ünlü Rönesans sanatçısı kimdir?", opts: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Denizler Altında Yirmi Bin Fersah ve Seksen Günde Devriâlem kitaplarının yazarı olan bilim kurgu öncüsü kimdir?", opts: ["H.G. Wells", "Jules Verne", "Isaac Asimov", "Arthur C. Clarke"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk müziğinde 'Keman' ve 'Ud' gibi perdesiz çalgılarda ses sistemini oluşturan aralıklara ne ad verilir?", opts: ["Oktav", "Koma", "Akor", "Armoni"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en yüksek edebiyat ödülü kabul edilen Nobel Edebiyat Ödülü'nü reddeden ünlü Fransız düşünür kimdir?", opts: ["Albert Camus", "Jean-Paul Sartre", "André Gide", "Marcel Proust"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Roma rakamlarında 'L' harfi hangi sayıyı ifade eder?", opts: ["100", "50", "500", "1000"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Roma rakamlarında 'D' harfi hangi sayıyı ifade eder?", opts: ["100", "500", "50", "1000"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Geleneksel Türk mimarisinde cami avlusunda abdest almak için yapılan üstü kubbeli şadırvanlı yapıya ne denir?", opts: ["Külliyе", "Şadırvan", "Mihrap", "Minber"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyaca ünlü 'Harry Potter' serisinin yazarı kimdir?", opts: ["Suzanne Collins", "J.K. Rowling", "Stephenie Meyer", "Roald Dahl"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk sinemasının ilk sesli filmi olan 'İstanbul Sokaklarında' hangi yönetmen tarafından çekilmiştir?", opts: ["Metin Erksan", "Muhsin Ertuğrul", "Halit Refiğ", "Memduh Ün"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Satranç oyununda bir oyunun berabere bitmesini sağlayan ve şahın tehdit altında olmadığı halde hamle yapamaması durumuna ne denir?", opts: ["Mat", "Pat", "Rok", "Gambito"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Avusturyalı ressam Gustav Klimt'in altın varaklarla süslediği en ünlü tablosunun adı nedir?", opts: ["Dans", "Öpücük (The Kiss)", "Bahar", "Doğuş"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Vatan Şairi' olarak bilinen ve 'İntibah' romanının yazarı olan sanatçı kimdir?", opts: ["Şinasi", "Namık Kemal", "Ziya Paşa", "Tevfik Fikret"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik Batı müziğinde yaylı çalgılar ailesinin en küçük ve en tiz sesli üyesi hangisidir?", opts: ["Viyola", "Keman", "Çello", "Kontrbas"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İngiliz oyun yazarı Agatha Christie'nin en ünlü Belçikalı dedektif karakterinin adı nedir?", opts: ["Miss Marple", "Hercule Poirot", "Sherlock Holmes", "Inspector Morse"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'de 'Mavi Yolculuk' kavramını edebiyata ve turizme kazandıran 'Halikarnas Balıkçısı' mahlaslı yazar kimdir?", opts: ["Azra Erhat", "Cevat Şakir Kabaağaçlı", "Sait Faik Abasıyanık", "Sabahattin Eyüboğlu"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir satranç tahtasında başlangıç diziliminde vezir hangi renk kareye yerleştirilir?", opts: ["Her zaman beyaz kareye", "Kendi rengindeki kareye (Beyaz vezir beyaza, siyah siyaha)", "Her zaman siyah kareye", "Şahın sağındaki kareye"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Amerikalı yazar Ernest Hemingway'in yaşlı bir balıkçının dev bir kılıç balığıyla mücadelesini anlattığı Nobel ödüllü eseri hangisidir?", opts: ["Çanlar Kimin İçin Çalıyor", "İhtiyar Adam ve Deniz", "Silahlara Veda", "Güneş de Doğar"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Geleneksel Türk süsleme sanatlarında kitap sayfalarının kenarlarını altın tozu ve boyalarla süsleme sanatına ne ad verilir?", opts: ["Hat", "Tezhip", "Çini", "Katı'"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en büyük kütüphanesi olan Kongre Kütüphanesi (Library of Congress) hangi ülkededir?", opts: ["İngiltere", "ABD (Washington)", "Fransa", "Rusya"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk öykücülüğünün en önemli isimlerinden olan ve Burgazada ile özdeşleşen 'Semaver' kitabının yazarı kimdir?", opts: ["Memduh Şevket Esendal", "Sait Faik Abasıyanık", "Ömer Seyfettin", "Refik Halit Karay"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İtalya'nın Pisa şehrinde bulunan ünlü eğik kule hangi yapı topluluğunun çan kulesidir?", opts: ["Pisa Sarayı", "Pisa Katedrali", "Pisa Belediyesi", "Pisa Kalesi"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Yunan mitolojisinde ateşi tanrılardan çalıp insanlara verdiği için cezalandırılan titan kimdir?", opts: ["Atlas", "Prometheus", "Kronos", "İkarus"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir iskambil destesinde (jokerler hariç) toplam kaç kart bulunur?", opts: ["48", "52", "54", "56"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Beyaz Gemi' ve 'Gün Olur Asra Bedel' romanlarıyla tanınan dünyaca ünlü Kırgız yazar kimdir?", opts: ["Olcas Süleymanov", "Cengiz Aytmatov", "Muhtar Avezov", "Cengiz Dağcı"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik müzikte 'Bolero' adlı ünlü orkestra eserinin Fransız bestecisi kimdir?", opts: ["Claude Debussy", "Maurice Ravel", "Georges Bizet", "Camille Saint-Saëns"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İslami mimaride camilerde imamın namaz kıldırırken durduğu kıble yönündeki oyuk bölüme ne ad verilir?", opts: ["Minber", "Mihrap", "Vaaz Kürsüsü", "Mahfil"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İrlandalı yazar Jonathan Swift'in devler ve cüceler ülkesine yapılan yolculukları anlattığı ünlü eseri hangisidir?", opts: ["Define Adası", "Gulliver'in Gezileri", "Oliver Twist", "Tom Sawyer"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'de ilk kadın opera sanatçısı kimdir?", opts: ["Leyla Gencer", "Semiha Berksoy", "Suna Korad", "Yıldız Kenter"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en prestijli mimarlık ödülü olarak kabul edilen ve 'Mimarlığın Nobeli' sayılan ödül hangisidir?", opts: ["Pulitzer Ödülü", "Pritzker Mimarlık Ödülü", "Booker Ödülü", "Grammy Ödülü"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik Türk müziğinde 'Itri' mahlasıyla bilinen ve 'Tekbir' ile 'Segah Bayram Tekbiri'ni besteleyen büyük bestekar kimdir?", opts: ["Dede Efendi", "Buhurizade Mustafa Efendi", "Hacı Arif Bey", "Tanburi Cemil Bey"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Antik Dünyanın Yedi Harikası'ndan günümüze kadar ayakta kalmayı başaran tek yapı hangisidir?", opts: ["Babil'in Asma Bahçeleri", "Keops Piramidi (Gize Piramitleri)", "Rodos Heykeli", "Artemis Tapınağı"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Kolombiyalı Nobel ödüllü yazar Gabriel García Márquez'in büyülü gerçekçilik akımının zirvesi sayılan romanı hangisidir?", opts: ["Kırmızı Pazartesi", "Yüzyıllık Yalnızlık", "Kolera Günlerinde Aşk", "Albaya Mektup Yok"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Müzikte bir sesin frekansının iki katına çıkmasıyla oluşan aralığa ne ad verilir?", opts: ["Tersiyer", "Oktav", "Kuart", "Kuant"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk sinemasında 'Selvi Boylum Al Yazmalım' filminin müziklerini besteleyen unutulmaz sanatçı kimdir?", opts: ["Zülfü Livaneli", "Cahit Berkay", "Münir Nurettin Selçuk", "Fahir Atakoğlu"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir üçgenin iç açılarının toplamı her zaman kaç derecedir?", opts: ["90°", "180°", "270°", "360°"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Japonya'nın geleneksel kağıt katlama sanatına ne ad verilir?", opts: ["Ikebana", "Origami", "Bonsai", "Kabuki"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Japonya'nın minyatür ağaç yetiştirme sanatına ne ad verilir?", opts: ["Origami", "Bonsai", "Sumo", "Haiku"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Memleket Hikayeleri' ve 'Gurbet Hikayeleri' eserlerinin yazarı kimdir?", opts: ["Yakup Kadri", "Refik Halit Karay", "Reşat Nuri", "Sait Faik"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Dünyanın en ünlü tiyatro ödülleri olan 'Tony Ödülleri' hangi şehirdeki Broadway oyunları için verilir?", opts: ["Londra", "New York", "Chicago", "Los Angeles"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Siyah beyaz tuşları ve körüğüyle bilinen, özellikle tango müziğinin vazgeçilmezi olan çalgı hangisidir?", opts: ["Org", "Akordeon / Bandoneon", "Klavsen", "Arp"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İngiliz yazar Charles Dickens'ın Fransız İhtilali dönemini konu alan ünlü romanının adı nedir?", opts: ["Büyük Umutlar", "İki Şehrin Hikayesi", "David Copperfield", "Antikacı Dükkanı"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türkiye'de 'Çoban Yıldızı' veya 'Zühre' olarak da bilinen gezegen hangisidir?", opts: ["Mars", "Venüs", "Merkür", "Jüpiter"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Geleneksel Türk gölge oyununda perdenin arkasındaki tasvirleri oynatan sanatçıya ne ad verilir?", opts: ["Meddah", "Hayali (Hayalbaz)", "Pişekar", "Zenne"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "İtalyan besteci Giuseppe Verdi'nin Mısır'da geçen ve zafer marşıyla ünlü operası hangisidir?", opts: ["Carmen", "Aida", "La Traviata", "Rigoletto"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Türk edebiyatında 'Dokuzuncu Hariciye Koğuşu' romanının yazarı kimdir?", opts: ["Ahmet Hamdi Tanpınar", "Peyami Safa", "Tarık Buğra", "Sabahattin Ali"], a: 1 },

    // ⚽ SPOR
    { cat: "⚽ Spor", q: "UEFA Şampiyonlar Ligi tarihinde en fazla şampiyonluk yaşayan futbol kulübü hangisidir?", opts: ["AC Milan", "Real Madrid", "Bayern Münih", "Liverpool"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye A Milli Kadın Voleybol Takımı'nın (Filenin Sultanları) Avrupa Şampiyonu olduğu yıl hangisidir?", opts: ["2021", "2023", "2019", "2022"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste toprak kortta oynanan ve yılın ikinci Grand Slam turnuvası olan organizasyon hangisidir?", opts: ["Wimbledon", "Roland Garros (Fransa Açık)", "ABD Açık", "Avustralya Açık"], a: 1 },
    { cat: "⚽ Spor", q: "Olimpiyat Oyunları tarihinde en fazla altın madalya kazanan sporcu kimdir?", opts: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Larisa Latynina"], a: 1 },
    { cat: "⚽ Spor", q: "2000 yılında UEFA Kupası ve UEFA Süper Kupa'yı kazanarak Türk futbol tarihinde ilke imza atan kulübümüz hangisidir?", opts: ["Fenerbahçe", "Galatasaray", "Beşiktaş", "Trabzonspor"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda bir takımın hücum süresi (şut saati) kaç saniyedir?", opts: ["20 saniye", "24 saniye", "30 saniye", "18 saniye"], a: 1 },
    { cat: "⚽ Spor", q: "Dünya atletizm tarihinde 100 metre ve 200 metre dünya rekorlarının sahibi olan Jamaikalı sprinter kimdir?", opts: ["Tyson Gay", "Usain Bolt", "Asafa Powell", "Yohan Blake"], a: 1 },
    { cat: "⚽ Spor", q: "Türk halter tarihinde 3 kez Olimpiyat Şampiyonu olan ve 'Cep Herkülü' lakabıyla tanınan efsane sporcumuz kimdir?", opts: ["Halil Mutlu", "Naim Süleymanoğlu", "Taner Sağır", "Nurcan Taylan"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda bir oyuncunun aynı maçta 3 gol atmasına ne ad verilir?", opts: ["Duble", "Hat-trick", "Asist", "Rövaşata"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste çim kortta oynanan en eski ve en prestijli Grand Slam turnuvası hangisidir?", opts: ["Avustralya Açık", "Wimbledon", "Fransa Açık", "ABD Açık"], a: 1 },
    { cat: "⚽ Spor", q: "Formula 1 tarihinde 7 kez dünya şampiyonu olarak Michael Schumacher'in rekoruna ortak olan Britanyalı pilot kimdir?", opts: ["Sebastian Vettel", "Lewis Hamilton", "Max Verstappen", "Fernando Alonso"], a: 1 },
    { cat: "⚽ Spor", q: "2020 Tokyo Olimpiyatları'nda okçuluk branşında Türkiye'ye tarihindeki ilk olimpiyat altın madalyasını kazandıran milli sporcumuz kimdir?", opts: ["Yasemin Ecem Anagöz", "Mete Gazoz", "Busenaz Sürmeneli", "Taha Akgül"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Ballon d'Or' (Altın Top) ödülünü tarihinde en fazla kazanan futbolcu kimdir?", opts: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda çemberin yerden yüksekliği standart olarak kaç metredir?", opts: ["2,95 metre", "3,05 metre", "3,15 metre", "3,20 metre"], a: 1 },
    { cat: "⚽ Spor", q: "2017 yılında EuroLeague şampiyonu olarak Türk basketbol tarihinde ilk kez Avrupa'nın en büyük kupasını kazanan takımımız hangisidir?", opts: ["Anadolu Efes", "Fenerbahçe", "Galatasaray", "Darüşşafaka"], a: 1 },
    { cat: "⚽ Spor", q: "Maraton koşusunun resmi mesafesi kaç kilometredir?", opts: ["40,195 km", "42,195 km", "45,000 km", "38,500 km"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda sadece savunma yapabilen, farklı renkte forma giyen ve servis atamayan özel oyuncuya ne ad verilir?", opts: ["Pasör", "Libero", "Smaçör", "Orta Oyuncu"], a: 1 },
    { cat: "⚽ Spor", q: "Dünya Kupası tarihinde tek bir turnuvada en fazla gol atan (13 gol) Fransız futbolcu kimdir?", opts: ["Michel Platini", "Just Fontaine", "Thierry Henry", "Kylian Mbappé"], a: 1 },
    { cat: "⚽ Spor", q: "Güreşte 2016 Rio Olimpiyatları'nda altın madalya kazanan ve birçok kez Avrupa ile Dünya şampiyonu olan milli ağır sıklet güreşçimiz kimdir?", opts: ["Rıza Kayaalp", "Taha Akgül", "Hamza Yerlikaya", "Mahmut Demir"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste bir oyunda 40-40 beraberlik durumuna uluslararası literatürde ne ad verilir?", opts: ["Tie-break", "Deuce", "Ace", "Let"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda penaltı noktası ile kale çizgisi arasındaki resmi mesafe kaç metredir?", opts: ["9,15 metre", "11 metre", "12 metre", "10 metre"], a: 1 },
    { cat: "⚽ Spor", q: "NBA'de 'Majesteleri' (His Airness) lakabıyla tanınan ve Chicago Bulls ile 6 şampiyonluk yaşayan efsane basketbolcu kimdir?", opts: ["Magic Johnson", "Michael Jordan", "Larry Bird", "Shaquille O'Neal"], a: 1 },
    { cat: "⚽ Spor", q: "Boks tarihinde 'Kelebek gibi uçarım, arı gibi sokarım' sözüyle tanınan efsane ağır sıklet şampiyonu kimdir?", opts: ["Mike Tyson", "Muhammed Ali", "George Foreman", "Joe Frazier"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye Süper Lig tarihinde İstanbul dışından şampiyonluk yaşayan ilk Anadolu kulübü hangisidir?", opts: ["Bursaspor", "Trabzonspor", "Başakşehir", "Sivasspor"], a: 1 },
    { cat: "⚽ Spor", q: "Yüzmede kelebek, sırtüstü, kurbağalama ve serbest stillerin hepsinin aynı yarışta yüzüldüğü disipline ne ad verilir?", opts: ["Bayrak Yarışı", "Karışık (Medley)", "Açık Su", "Senkronize"], a: 1 },
    { cat: "⚽ Spor", q: "Tenis tarihinde en fazla Grand Slam tek erkekler şampiyonluğu bulunan tenisçi kimdir?", opts: ["Roger Federer", "Novak Djokovic", "Rafael Nadal", "Pete Sampras"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda serbest vuruş sırasında rakip oyuncuların topa en fazla yaklaşabileceği mesafe kaç metredir?", opts: ["7,50 metre", "9,15 metre", "10,50 metre", "11 metre"], a: 1 },
    { cat: "⚽ Spor", q: "Hentbol oyununda bir takım sahada (kaleci dahil) kaç oyuncu ile mücadele eder?", opts: ["6", "7", "8", "5"], a: 1 },
    { cat: "⚽ Spor", q: "2020 Tokyo Olimpiyatları'nda kadınlar boks 69 kg kategorisinde altın madalya kazanan milli boksörümüz kimdir?", opts: ["Buse Naz Çakıroğlu", "Busenaz Sürmeneli", "Hatice Akbaş", "Esra Yıldız"], a: 1 },
    { cat: "⚽ Spor", q: "Bisiklet dünyasının en prestijli yarışı olan Fransa Bisiklet Turu'nda (Tour de France) genel klasman liderinin giydiği mayonun rengi nedir?", opts: ["Yeşil Mayo", "Sarı Mayo", "Kırmızı Benekli Mayo", "Beyaz Mayo"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda bir oyuncu maç içinde kaç faul yaptığında oyun dışı kalır (FIBA kurallarına göre)?", opts: ["4 faul", "5 faul", "6 faul", "3 faul"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Ofsayt' kuralı hangi durumlarda uygulanmaz?", opts: ["Serbest vuruşta", "Taç atışı, korner ve aut atışında", "Orta sahadan yapılan paslarda", "Hızlı hücumlarda"], a: 1 },
    { cat: "⚽ Spor", q: "Masa tenisinde bir seti kazanmak için (10-10 beraberlik olmadıkça) kaç sayıya ulaşmak gerekir?", opts: ["21 sayı", "11 sayı", "15 sayı", "25 sayı"], a: 1 },
    { cat: "⚽ Spor", q: "2021 ve 2022 yıllarında üst üste iki kez EuroLeague şampiyonu olan Türk basketbol takımı hangisidir?", opts: ["Fenerbahçe Beko", "Anadolu Efes", "Darüşşafaka", "Pınar Karşıyaka"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda FIFA Dünya Kupası tarihinin ilk şampiyonu olan ülke hangisidir (1930)?", opts: ["Brezilya", "Uruguay", "Arjantin", "İtalya"], a: 1 },
    { cat: "⚽ Spor", q: "Atletizmde sırıkla atlama branşında 6,20 metrenin üzerine çıkarak dünya rekorlarını altüst eden İsveçli sporcu kimdir?", opts: ["Renaud Lavillenie", "Armand Duplantis", "Sergey Bubka", "Sam Kendricks"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda file yüksekliği erkekler maçlarında standart olarak kaç metredir?", opts: ["2,24 metre", "2,43 metre", "2,50 metre", "2,35 metre"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'El Clasico' olarak adlandırılan derbi hangi iki İspanyol kulübü arasında oynanır?", opts: ["Real Madrid - Atletico Madrid", "Real Madrid - Barcelona", "Barcelona - Valencia", "Sevilla - Real Betis"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye'de her yıl düzenlenen ve Asya'dan Avrupa'ya yüzülerek geçilen ünlü organizasyonun adı nedir?", opts: ["Çanakkale Yüzme Maratonu", "Boğaziçi Kıtalararası Yüzme Yarışı", "Ege Açık Su Yarışı", "Marmara Kupası"], a: 1 },
    { cat: "⚽ Spor", q: "Golf sporunda bir deliği standart vuruş sayısının (Par) bir altında tamamlamaya ne ad verilir?", opts: ["Eagle", "Birdie", "Bogey", "Albatross"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda kalecinin ceza sahası içinde topu elinde tutabileceği maksimum süre kural olarak kaç saniyedir?", opts: ["4 saniye", "6 saniye", "8 saniye", "10 saniye"], a: 1 },
    { cat: "⚽ Spor", q: "Olimpiyat Oyunları kaç yılda bir düzenlenmektedir?", opts: ["2 yılda bir", "4 yılda bir", "5 yılda bir", "3 yılda bir"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste rakibin servisini karşılarken topa hiç dokunamadan sayı kaybetmeye sebep olan servis vuruşuna ne denir?", opts: ["Smash", "Ace", "Volley", "Lob"], a: 1 },
    { cat: "⚽ Spor", q: "Türk futbolunda 'Taçsız Kral' lakabıyla anılan efsane golcü kimdir?", opts: ["Lefter Küçükandonyadis", "Metin Oktay", "Can Bartu", "Hakan Şükür"], a: 1 },
    { cat: "⚽ Spor", q: "Türk futbolunda 'Ordinaryüs' lakabıyla tanınan efsane futbolcu kimdir?", opts: ["Metin Oktay", "Lefter Küçükandonyadis", "Baba Hakkı", "Turgay Şeren"], a: 1 },
    { cat: "⚽ Spor", q: "Curling sporunda buz üzerinde taşların önünü süpürerek sürtünmeyi azaltan oyuncuların kullandığı ekipman nedir?", opts: ["Sopa", "Fırça (Süpürge)", "Raket", "Kürekle"], a: 1 },
    { cat: "⚽ Spor", q: "Amerikan Futbolu'nun (NFL) final maçına verilen ve dünyanın en çok izlenen spor etkinliklerinden biri olan organizasyonun adı nedir?", opts: ["World Series", "Super Bowl", "Stanley Cup", "NBA Finals"], a: 1 },
    { cat: "⚽ Spor", q: "Buz hokeyinde NHL şampiyonuna verilen tarihi kupanın adı nedir?", opts: ["Davis Kupası", "Stanley Kupası", "Ryder Kupası", "Webb Ellis Kupası"], a: 1 },
    { cat: "⚽ Spor", q: "Triatlon sporunu oluşturan üç temel branş sırasıyla hangileridir?", opts: ["Koşu - Kürek - Bisiklet", "Yüzme - Bisiklet - Koşu", "Bisiklet - Yüzme - Atıcılık", "Yüzme - Koşu - Eskrim"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 2022 FIFA Dünya Kupası'nı penaltı atışları sonucunda Fransa'yı yenerek kazanan ülke hangisidir?", opts: ["Brezilya", "Arjantin", "Hırvatistan", "İspanya"], a: 1 },
    { cat: "⚽ Spor", q: "Kırkpınar Yağlı Güreşleri geleneksel olarak hangi ilimizde düzenlenmektedir?", opts: ["Bursa", "Edirne", "Balıkesir", "Kırklareli"], a: 1 },
    { cat: "⚽ Spor", q: "Badminton sporunda raketle vurulan tüylü topa ne ad verilir?", opts: ["Pinpon topu", "Tüytop (Shuttlecock)", "Pelota", "Puck"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda sarı kart görmeden doğrudan oyundan ihraç edilmeyi sağlayan kartın rengi nedir?", opts: ["Turuncu Kart", "Kırmızı Kart", "Mavi Kart", "Siyah Kart"], a: 1 },
    { cat: "⚽ Spor", q: "Eskrim sporunda kullanılan üç temel silah türü flöre, epe ve hangisidir?", opts: ["Mızrak", "Kılıç (Sabre)", "Hançer", "Meç"], a: 1 },
    { cat: "⚽ Spor", q: "NBA'de 'Kara Mamba' (Black Mamba) lakabıyla tanınan ve tüm kariyerini Los Angeles Lakers'ta geçiren efsane basketbolcu kimdir?", opts: ["Shaquille O'Neal", "Kobe Bryant", "Tim Duncan", "Stephen Curry"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'VAR' sisteminin açılımı nedir?", opts: ["Video Assistant Referee (Video Yardımcı Hakem)", "Virtual Attack Replay", "Visual Arena Radar", "Verified Action Rule"], a: 0 },
    { cat: "⚽ Spor", q: "Atletizmde 'Dekatlon' branşı kaç farklı disiplinden oluşur?", opts: ["7 disiplin", "10 disiplin", "5 disiplin", "12 disiplin"], a: 1 },
    { cat: "⚽ Spor", q: "Atletizmde kadınların yarıştığı 'Heptatlon' branşı kaç farklı disiplinden oluşur?", opts: ["5 disiplin", "7 disiplin", "10 disiplin", "8 disiplin"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste toprak kortun kralı olarak bilinen ve Roland Garros'u 14 kez kazanan İspanyol tenisçi kimdir?", opts: ["Carlos Alcaraz", "Rafael Nadal", "David Ferrer", "Juan Carlos Ferrero"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda 3 sayı çizgisinin dışından atılan başarılı şut kaç puan değerindedir?", opts: ["2 puan", "3 puan", "4 puan", "1 puan"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda karar seti (5. set) kaç sayı üzerinden oynanır?", opts: ["25 sayı", "15 sayı", "21 sayı", "11 sayı"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda kaleci hariç hiçbir oyuncunun topa elle dokunamadığı kural ihlaline ne ad verilir?", opts: ["Ofsayt", "Elle Oynama (Handball)", "Şarj", "Blokaj"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye Milli Olimpiyat Komitesi (TMOK) hangi yıl kurulmuştur?", opts: ["1923", "1908", "1919", "1924"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda UEFA Avrupa Ligi kupasını tarihinde en fazla kazanan İspanyol kulübü hangisidir?", opts: ["Atletico Madrid", "Sevilla", "Valencia", "Villarreal"], a: 1 },
    { cat: "⚽ Spor", q: "Satrançta dünya şampiyonluğu unvanını en genç yaşta kazanan (22 yaşında) efsane büyükusta kimdir?", opts: ["Magnus Carlsen", "Garry Kasparov", "Bobby Fischer", "Anatoly Karpov"], a: 1 },
    { cat: "⚽ Spor", q: "Buz pateninde buz üzerinde artistik figürler ve atlayışlar yapılan olimpik spor dalının adı nedir?", opts: ["Sürat Pateni", "Artistik Buz Pateni", "Kısa Kulvar", "Buz Dansı"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda bir devre uzatmalar hariç standart olarak kaç dakika oynanır?", opts: ["40 dakika", "45 dakika", "50 dakika", "35 dakika"], a: 1 },
    { cat: "⚽ Spor", q: "Judo ve Karate gibi uzak doğu dövüş sporlarında en yüksek ustalık seviyesini simgeleyen kemer rengi hangisidir?", opts: ["Kahverengi Kemer", "Siyah Kemer", "Kırmızı Kemer", "Mavi Kemer"], a: 1 },
    { cat: "⚽ Spor", q: "Formula 1'de yarış sırasında araçların lastik değiştirmek ve ayar yapmak için girdikleri alana ne ad verilir?", opts: ["Padok", "Pit Alanı (Pit Stop)", "Grid", "Şikan"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Panenka' terimi hangi vuruş tekniğini ifade eder?", opts: ["Sert frikik vuruşu", "Kalecinin sağına/soluna atlamasını bekleyip ortaya yumuşak aşırtma penaltı", "Rövaşata golü", "Kornerden doğrudan gol"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste yıl içindeki 4 Grand Slam turnuvasının tamamını aynı takvim yılında kazanmaya ne ad verilir?", opts: ["Masters", "Takvim Grand Slam'i (Golden Slam)", "Tie-Break", "Challenger"], a: 1 },
    { cat: "⚽ Spor", q: "Su topu (Water Polo) maçında bir takım havuzda kaleci dahil kaç oyuncuyla oynar?", opts: ["6", "7", "8", "9"], a: 1 },
    { cat: "⚽ Spor", q: "Türk atletizm tarihinde 2004 Atina Olimpiyatları'nda gümüş madalya kazanarak çekiç atmada tarih yazan sporcumuz kimdir?", opts: ["Süreyya Ayhan", "Eşref Apak", "Ramil Guliyev", "Yasmani Copello"], a: 1 },
    { cat: "⚽ Spor", q: "2017 Dünya Atletizm Şampiyonası'nda 200 metrede altın madalya kazanarak Türkiye'ye dünya şampiyonluğu getiren sprinter kimdir?", opts: ["Jak Ali Harvey", "Ramil Guliyev", "Emre Zafer Barnes", "Kayhan Özer"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Derbi' kelimesi genel olarak hangi tür maçları tanımlamak için kullanılır?", opts: ["Kupa finallerini", "Aynı şehrin veya bölgenin iki büyük rakip takımı arasındaki maçları", "Milli maçları", "Hazırlık maçlarını"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda hücum eden oyuncunun topu sektirmeden 2 adımdan fazla atması hangi kural ihlalidir?", opts: ["Çift Sürme", "Hatalı Yürüme (Steps)", "3 Saniye Kuralı", "Geri Saha İhlali"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda servis atışı sırasında topun fileye değip rakip sahaya geçmesi durumunda oyun nasıl devam eder?", opts: ["Servis tekrarlanır", "Oyun devam eder (Geçerlidir)", "Rakibe sayı verilir", "Hata düdüğü çalınır"], a: 1 },
    { cat: "⚽ Spor", q: "Snooker (Bilardo) oyununda masadaki en yüksek puan değerine sahip olan topun rengi nedir?", opts: ["Pembe Top", "Siyah Top (7 Puan)", "Mavi Top", "Kahverengi Top"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda FIFA Dünya Kupası'nda 'Altın Ayakkabı' ödülü hangi başarıya verilir?", opts: ["En iyi kaleciye", "Turnuvanın gol kralına", "En genç oyuncuya", "En centilmen takıma"], a: 1 },
    { cat: "⚽ Spor", q: "Olimpiyat meşalesi geleneksel olarak hangi ülkedeki antik Olimpia kentinde güneş ışınlarıyla yakılır?", opts: ["İtalya", "Yunanistan", "Fransa", "İsviçre"], a: 1 },
    { cat: "⚽ Spor", q: "Kürek sporunda teknede oturmayan ancak sporculara komut verip dümeni yöneten kişiye ne ad verilir?", opts: ["Kaptan", "Dümenci (Coxswain)", "Antrenör", "Hakem"], a: 1 },
    { cat: "⚽ Spor", q: "Basketbolda NBA tarihinde en fazla 3 sayılık basket atan oyuncu rekorunun sahibi kimdir?", opts: ["Ray Allen", "Stephen Curry", "Reggie Miller", "James Harden"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Hat-trick' yapan bir oyuncuya maç sonunda geleneksel olarak ne hediye edilir?", opts: ["Altın madalya", "Maç topu", "Kaptanlık pazubandı", "Özel forma"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye'de hem futbol hem de basketbol milli takımlarında forma giymiş olan efsane sporcumuz kimdir?", opts: ["Lefter Küçükandonyadis", "Can Bartu", "Turgay Şeren", "Metin Oktay"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste hakemin topun çizgiye değdiğini veya dışarı çıktığını kontrol etmek için kullandığı elektronik kamera sisteminin adı nedir?", opts: ["VAR", "Hawk-Eye (Şahin Gözü)", "Photo-Finish", "Goal-Line"], a: 1 },
    { cat: "⚽ Spor", q: "Buz hokeyinde oyuncuların sopalarıyla vurdukları sert kauçuk diske ne ad verilir?", opts: ["Shuttle", "Puck (Pak)", "Cue", "Baton"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 1958 Dünya Kupası'nda henüz 17 yaşındayken finalde gol atarak dünya şampiyonluğu yaşayan Brezilyalı efsane kimdir?", opts: ["Garrincha", "Pelé", "Zico", "Ronaldo"], a: 1 },
    { cat: "⚽ Spor", q: "Atletizmde 4×100 metre bayrak yarışında koşucuların birbirlerine devrettikleri çubuğa ne ad verilir?", opts: ["Meşale", "Bayrak (Baton)", "Flama", "Çıta"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda bir takım topu rakip sahaya göndermeden önce en fazla kaç kez dokunabilir (blok hariç)?", opts: ["2 kez", "3 kez", "4 kez", "Sınırsız"], a: 1 },
    { cat: "⚽ Spor", q: "Olimpiyat Oyunları'nda 2024 Paris'te ilk kez olimpik branş olarak yer alan dans sporu hangisidir?", opts: ["Tango", "Breakdans (Breaking)", "Salsa", "Vals"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda bir maçta en fazla oyuncu değişikliği hakkı (uzatmalar hariç normal sürede) kaçtır?", opts: ["3 oyuncu", "5 oyuncu", "4 oyuncu", "6 oyuncu"], a: 1 },
    { cat: "⚽ Spor", q: "Okçuluk sporunda hedef tahtasının tam ortasındaki sarı bölgenin puan değeri kaçtır?", opts: ["9 puan", "10 puan", "12 puan", "8 puan"], a: 1 },
    { cat: "⚽ Spor", q: "Boks maçlarında bir raundun standart süresi (erkekler profesyonel boksta) kaç dakikadır?", opts: ["2 dakika", "3 dakika", "4 dakika", "5 dakika"], a: 1 },
    { cat: "⚽ Spor", q: "Yelken sporunda rüzgara karşı zikzak çizerek ilerleme tekniğine ne ad verilir?", opts: ["Pupa", "Oorsa / Tramola", "Apaz", "Karina"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste maçın son setinde beraberlik bozulmadığında oynanan ve genellikle 7 veya 10 puana kadar süren özel oyuna ne denir?", opts: ["Deuce", "Tie-break", "Advantage", "Match Point"], a: 1 },
    { cat: "⚽ Spor", q: "Futbolda 'Tiki-taka' oyun tarzıyla özdeşleşen ve 2008-2012 yılları arasında iki Avrupa Şampiyonası ile bir Dünya Kupası kazanan milli takım hangisidir?", opts: ["Almanya", "İspanya", "İtalya", "Hollanda"], a: 1 },
    { cat: "⚽ Spor", q: "Cimnastikte 2020 Tokyo Olimpiyatları'nda paralel barda bronz madalya kazanarak Türkiye'ye cimnastik tarihindeki ilk olimpiyat madalyasını getiren sporcumuz kimdir?", opts: ["İbrahim Çolak", "Ferhat Arıcan", "Ahmet Önder", "Adem Asil"], a: 1 },
    { cat: "⚽ Spor", q: "Halter sporunda sporcuların ağırlığı tek seferde yerden başlarının üzerine kaldırdıkları disiplinin adı nedir?", opts: ["Silkme", "Koparma", "Squat", "Deadlift"], a: 1 },
    { cat: "⚽ Spor", q: "Halter sporunda ağırlığı önce omuzlara alıp ardından başın üzerine iterek kaldırma disiplinine ne ad verilir?", opts: ["Koparma", "Silkme", "Press", "Bench"], a: 1 },
    { cat: "⚽ Spor", q: "Türkiye A Milli Futbol Takımı'nın tarihinde ilk kez katıldığı FIFA Dünya Kupası hangi yıl düzenlenmiştir?", opts: ["1950", "1954 (İsviçre)", "1962", "1974"], a: 1 },

    // 🔬 BİLİM
    { cat: "🔬 Bilim", q: "İnsan vücudundaki en sert madde (dişlerin dış yüzeyini kaplayan tabaka) hangisidir?", opts: ["Kemik dokusu", "Diş minesi", "Kıkırdak", "Tırnak"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş sisteminde halkaları en belirgin ve geniş olan gaz devi gezegen hangisidir?", opts: ["Jüpiter", "Satürn", "Uranüs", "Neptün"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'Fe' simgesi hangi elemente aittir?", opts: ["Flor", "Demir", "Fosfor", "Fermiyum"], a: 1 },
    { cat: "🔬 Bilim", q: "Bitki hücrelerinde bulunup hayvan hücrelerinde bulunmayan ve fotosentez yapılmasını sağlayan organel hangisidir?", opts: ["Mitokondri", "Kloroplast", "Ribozom", "Lizozom"], a: 1 },
    { cat: "🔬 Bilim", q: "Ses dalgalarının frekansını ölçmek için kullanılan uluslararası birim hangisidir?", opts: ["Desibel", "Hertz (Hz)", "Newton", "Joule"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan genomunda sağlıklı bir bireyde toplam kaç adet kromozom bulunur?", opts: ["44", "46", "48", "42"], a: 1 },
    { cat: "🔬 Bilim", q: "Evrende en bol bulunan ve periyodik tablonun ilk sırasında yer alan element hangisidir?", opts: ["Helyum", "Hidrojen", "Oksijen", "Karbon"], a: 1 },
    { cat: "🔬 Bilim", q: "Yer çekimi kanununu ve hareket yasalarını formüle eden ünlü İngiliz bilim insanı kimdir?", opts: ["Galileo Galilei", "Isaac Newton", "Albert Einstein", "Michael Faraday"], a: 1 },
    { cat: "🔬 Bilim", q: "Hücrenin enerji santrali olarak bilinen ve ATP üretiminin gerçekleştiği organel hangisidir?", opts: ["Golgi aygıtı", "Mitokondri", "Koful", "Sentrozom"], a: 1 },
    { cat: "🔬 Bilim", q: "Suyun kimyasal formülü nedir?", opts: ["CO2", "H2O", "NaCl", "H2SO4"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş'e en yakın olan ve Güneş sistemindeki en küçük gezegen hangisidir?", opts: ["Mars", "Merkür", "Venüs", "Plüton"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan kanında pıhtılaşmayı sağlayan kan hücrelerine ne ad verilir?", opts: ["Alyuvarlar", "Trombositler (Kan pulcukları)", "Akyuvarlar", "Plazma"], a: 1 },
    { cat: "🔬 Bilim", q: "Maddenin katı halden sıvı hale geçmeden doğrudan gaz haline geçmesine ne ad verilir?", opts: ["Yoğuşma", "Süblimleşme", "Kırağılaşma", "Buharlaşma"], a: 1 },
    { cat: "🔬 Bilim", q: "Penisilini keşfederek modern antibiyotik çağını başlatan bilim insanı kimdir?", opts: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Edward Jenner"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş sistemindeki en büyük uydu olan Ganymede hangi gezegenin yörüngesinde döner?", opts: ["Satürn", "Jüpiter", "Neptün", "Uranüs"], a: 1 },
    { cat: "🔬 Bilim", q: "Asit ve bazların tepkimeye girerek tuz ve su oluşturması olayına kimyada ne ad verilir?", opts: ["Oksidasyon", "Nötralleşme", "Hidroliz", "Elektroliz"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan gözünde ışığa duyarlı hücrelerin bulunduğu ve görüntünün oluştuğu ağ tabakaya ne ad verilir?", opts: ["Kornea", "Retina", "İris", "Göz merceği"], a: 1 },
    { cat: "🔬 Bilim", q: "Mutlak sıfır noktası olarak kabul edilen ve molekül hareketlerinin durduğu teorik sıcaklık kaç santigrat derecedir?", opts: ["-100 °C", "-273,15 °C", "-196 °C", "-373 °C"], a: 1 },
    { cat: "🔬 Bilim", q: "Radyoaktivite üzerine yaptığı çalışmalarla hem Fizik hem de Kimya alanında Nobel Ödülü kazanan tek bilim insanı kimdir?", opts: ["Rosalind Franklin", "Marie Curie", "Lise Meitner", "Irène Joliot-Curie"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda kanı süzerek idrar oluşturan ve asit-baz dengesini koruyan organ çifti hangisidir?", opts: ["Akciğerler", "Böbrekler", "Dalak", "Pankreas"], a: 1 },
    { cat: "🔬 Bilim", q: "Gökkuşağının oluşmasında güneş ışığının yağmur damlaları içinden geçerken uğradığı temel fiziksel olay nedir?", opts: ["Yansıma ve Kırılma (Dispersion)", "Kırınım ve Girişim", "Soğurulma", "Polarizasyon"], a: 0 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'Na' simgesi hangi elemente aittir?", opts: ["Azot", "Sodyum", "Neon", "Nikel"], a: 1 },
    { cat: "🔬 Bilim", q: "Kuduz ve şarbon aşılarını geliştiren, pastörizasyon yöntemini bulan ünlü Fransız bilim insanı kimdir?", opts: ["Antoine Lavoisier", "Louis Pasteur", "Blaise Pascal", "Pierre Curie"], a: 1 },
    { cat: "🔬 Bilim", q: "Dünya'nın kendi ekseni etrafındaki dönüşünü tamamlama süresi yaklaşık ne kadardır?", opts: ["12 saat", "24 saat (23 saat 56 dakika)", "365 gün", "30 gün"], a: 1 },
    { cat: "🔬 Bilim", q: "Pankreas tarafından salgılanan ve kandaki şeker (glikoz) düzeyini düşüren hormon hangisidir?", opts: ["Adrenalin", "İnsülin", "Tiroksin", "Kortizol"], a: 1 },
    { cat: "🔬 Bilim", q: "Saf suyun pH değeri oda sıcaklığında kaçtır?", opts: ["5", "7", "9", "0"], a: 1 },
    { cat: "🔬 Bilim", q: "Görelilik (İzafiyet) teorisini ve E=mc² formülünü ortaya koyan fizikçi kimdir?", opts: ["Niels Bohr", "Albert Einstein", "Max Planck", "Werner Heisenberg"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudundaki en uzun ve en güçlü kemik hangisidir?", opts: ["Kaval kemiği", "Uyluk kemiği (Femur)", "Pazı kemiği", "Köprücük kemiği"], a: 1 },
    { cat: "🔬 Bilim", q: "Elmas ve grafit maddelerinin her ikisi de hangi elementin farklı kristal yapılarıdır (allotroplarıdır)?", opts: ["Silisyum", "Karbon", "Kükürt", "Bor"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş tutulması hangi gök olayının sonucunda gerçekleşir?", opts: ["Dünya'nın Ay ile Güneş arasına girmesi", "Ay'ın Dünya ile Güneş arasına girmesi", "Mars'ın Dünya önünden geçmesi", "Güneş lekelerinin artması"], a: 1 },
    { cat: "🔬 Bilim", q: "Kuvvetin uluslararası standart (SI) birimi hangisidir?", opts: ["Watt", "Newton", "Pascal", "Bar"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda bağışıklık sisteminin temel savunma hücreleri olan beyaz kan hücrelerine ne ad verilir?", opts: ["Eritrosit (Alyuvar)", "Lökosit (Akyuvar)", "Trombosit", "Hemoglobin"], a: 1 },
    { cat: "🔬 Bilim", q: "Bilgisayarların temel işlem mantığını oluşturan ikili sayı sisteminde (Binary) hangi iki rakam kullanılır?", opts: ["1 ve 2", "0 ve 1", "0 ve 9", "1 ve 10"], a: 1 },
    { cat: "🔬 Bilim", q: "Sofra tuzunun kimyasal adı ve formülü nedir?", opts: ["Potasyum Klorür (KCl)", "Sodyum Klorür (NaCl)", "Kalsiyum Karbonat (CaCO3)", "Sodyum Bikarbonat (NaHCO3)"], a: 1 },
    { cat: "🔬 Bilim", q: "Samanyolu Galaksisi'ne en yakın büyük sarmal galaksi hangisidir?", opts: ["Triangulum Galaksisi", "Andromeda Galaksisi", "Sombrero Galaksisi", "Fırıldak Galaksisi"], a: 1 },
    { cat: "🔬 Bilim", q: "Kalıtım biliminin (genetiğin) kurucusu sayılan ve bezelyeler üzerinde yaptığı deneylerle tanınan bilim insanı kimdir?", opts: ["Charles Darwin", "Gregor Mendel", "Louis Pasteur", "Thomas Morgan"], a: 1 },
    { cat: "🔬 Bilim", q: "Sesin deniz seviyesinde ve 20 °C havadaki yayılma hızı saniyede yaklaşık kaç metredir?", opts: ["150 m/s", "343 m/s", "1500 m/s", "3000 m/s"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda safrayı üreten ve zehirli maddeleri etkisiz hale getiren en büyük iç organ hangisidir?", opts: ["Mide", "Karaciğer", "Dalak", "Safra kesesi"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'Ag' simgesi hangi kıymetli metale aittir?", opts: ["Altın", "Gümüş", "Platin", "Paladyum"], a: 1 },
    { cat: "🔬 Bilim", q: "Hücre bölünmesi sırasında DNA'nın kendini eşlemesi evresine ne ad verilir?", opts: ["Mutasyon", "Replikasyon", "Transkripsiyon", "Translasyon"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş'ten gelen zararlı morötesi (UV) ışınlarının büyük bölümünü süzen atmosfer tabakası hangisidir?", opts: ["Troposfer", "Ozon tabakası (Stratosfer)", "Mezosfer", "Ekzosfer"], a: 1 },
    { cat: "🔬 Bilim", q: "Kan grupları sistemini (A, B, AB, 0) keşfederek modern kan naklinin önünü açan bilim insanı kimdir?", opts: ["William Harvey", "Karl Landsteiner", "Alexander Fleming", "Robert Koch"], a: 1 },
    { cat: "🔬 Bilim", q: "Elektrik devresinde akıma karşı gösterilen direncin birimi nedir?", opts: ["Amper", "Ohm", "Volt", "Farad"], a: 1 },
    { cat: "🔬 Bilim", q: "Büyük Patlama (Big Bang) teorisine göre evrenin yaşı yaklaşık olarak kaç milyar yıldır?", opts: ["4,5 milyar yıl", "13,8 milyar yıl", "25 milyar yıl", "1,2 milyar yıl"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda denge merkezinin bulunduğu organ hangisidir?", opts: ["Burun", "İç kulak (Yarım daire kanalları)", "Göz", "Omurilik"], a: 1 },
    { cat: "🔬 Bilim", q: "Kuru buz olarak adlandırılan soğutucu madde hangi gazın katı halidir?", opts: ["Azot", "Karbondioksit (CO2)", "Oksijen", "Metan"], a: 1 },
    { cat: "🔬 Bilim", q: "Hücrede protein sentezinin gerçekleştiği zarsız organel hangisidir?", opts: ["Lizozom", "Ribozom", "Peroksizom", "Koful"], a: 1 },
    { cat: "🔬 Bilim", q: "Işığın boşluktaki hızı (c) yaklaşık olarak saniyede kaç kilometredir?", opts: ["150.000 km/s", "299.792 km/s (yaklaşık 300.000 km/s)", "340.000 km/s", "100.000 km/s"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'K' simgesi hangi elemente aittir?", opts: ["Kalsiyum", "Potasyum", "Kripton", "Kobalt"], a: 1 },
    { cat: "🔬 Bilim", q: "Depremlerin büyüklüğünü ve şiddetini ölçmek için kullanılan sismik kayıt cihazına ne ad verilir?", opts: ["Barometre", "Sismograf", "Anemometre", "Higrometre"], a: 1 },
    { cat: "🔬 Bilim", q: "Atmosfer basıncını ölçmek için kullanılan aletin adı nedir?", opts: ["Termometre", "Barometre", "Manometre", "Kalorimetre"], a: 1 },
    { cat: "🔬 Bilim", q: "Evrim teorisini 'Türlerin Kökeni' adlı eseriyle bilim dünyasına sunan doğa tarihçisi kimdir?", opts: ["Jean-Baptiste Lamarck", "Charles Darwin", "Alfred Russel Wallace", "Carl Linnaeus"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda kanın vücuda pompalanmasını sağlayan kalbin kaç odacığı vardır?", opts: ["2 odacık", "4 odacık (2 kulakçık, 2 karıncık)", "3 odacık", "5 odacık"], a: 1 },
    { cat: "🔬 Bilim", q: "Bir atomun çekirdeğinde bulunan pozitif yüklü parçacıklara ne ad verilir?", opts: ["Nötron", "Proton", "Elektron", "Foton"], a: 1 },
    { cat: "🔬 Bilim", q: "Atom çekirdeğinin etrafında yörüngelerde dönen negatif yüklü temel parçacık hangisidir?", opts: ["Proton", "Elektron", "Nötron", "Pozitron"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş sisteminde yan yatmış bir varil gibi dönen ve mavi-yeşil rengiyle bilinen gezegen hangisidir?", opts: ["Neptün", "Uranüs", "Satürn", "Jüpiter"], a: 1 },
    { cat: "🔬 Bilim", q: "Kızılötesi ışınları ve gece görüş sistemlerini mümkün kılan elektromanyetik dalga türü hangisidir?", opts: ["Gama ışınları", "Kızılötesi (İnfrared) ışınlar", "X-ışınları", "Morötesi ışınlar"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan beyninde hafıza oluşumu ve öğrenmeden sorumlu olan denizatı şeklindeki bölge hangisidir?", opts: ["Amigdala", "Hipokampus", "Beyincik", "Talamus"], a: 1 },
    { cat: "🔬 Bilim", q: "Sıvıların kaldırma kuvvetini keşfeden Antik Yunan matematikçi ve fizikçisi kimdir?", opts: ["Pisagor", "Arşimet", "Öklid", "Thales"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'He' simgesi hangi asal gaza aittir?", opts: ["Hidrojen", "Helyum", "Neon", "Argon"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş enerjisini doğrudan elektrik enerjisine dönüştüren yarı iletken cihazlara ne ad verilir?", opts: ["Türbin", "Fotovoltaik (Güneş) Piller", "Jeneratör", "Transformatör"], a: 1 },
    { cat: "🔬 Bilim", q: "Mantarlar alemi canlıları biyolojik olarak hangi gruba dahildir?", opts: ["Bitkiler", "Kendine özgü ayrı bir alem (Fungi)", "Hayvanlar", "Bakteriler"], a: 1 },
    { cat: "🔬 Bilim", q: "Rüzgarın hızını ölçmek için kullanılan meteorolojik aletin adı nedir?", opts: ["Higrometre", "Anemometre", "Plüviyometre", "Barometre"], a: 1 },
    { cat: "🔬 Bilim", q: "Havadaki nem oranını ölçmek için kullanılan alete ne ad verilir?", opts: ["Barometre", "Higrometre", "Termometre", "Altimetre"], a: 1 },
    { cat: "🔬 Bilim", q: "Deniz seviyesinden yüksekliği (irtifayı) ölçmek için uçaklarda ve dağcılıkta kullanılan cihaz hangisidir?", opts: ["Hız ölçer", "Altimetre", "Batimetre", "Takometre"], a: 1 },
    { cat: "🔬 Bilim", q: "Işığın bir prizmadan geçerek renklerine ayrılmasını ilk kez bilimsel olarak açıklayan bilim insanı kimdir?", opts: ["Thomas Young", "Isaac Newton", "James Clerk Maxwell", "Christian Huygens"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda tiroid bezinin sağlıklı çalışması ve hormon üretmesi için mutlaka ihtiyaç duyduğu mineral hangisidir?", opts: ["Demir", "İyot", "Çinko", "Magnezyum"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş'in enerjisini üretmesini sağlayan ve hidrojen çekirdeklerinin birleşerek helyuma dönüştüğü nükleer tepkime hangisidir?", opts: ["Nükleer Fisyon", "Nükleer Füzyon", "Radyoaktif Bozunma", "Kimyasal Yanma"], a: 1 },
    { cat: "🔬 Bilim", q: "Kutup ışıklarının (Aurora Borealis) oluşmasındaki temel fiziksel sebep nedir?", opts: ["Buzulların ışığı yansıtması", "Güneş rüzgarlarındaki yüklü parçacıkların Dünya atmosferindeki gazlarla çarpışması", "Ay ışığının kırılması", "Volkanik gazların parlaması"], a: 1 },
    { cat: "🔬 Bilim", q: "Sıcaklık birimi olan 'Kelvin' ölçeğinde suyun donma noktası kaç Kelvin'dir?", opts: ["0 K", "273,15 K", "100 K", "373,15 K"], a: 1 },
    { cat: "🔬 Bilim", q: "Biyolojide iki farklı türün karşılıklı yarar sağladığı ortak yaşam biçimine (örneğin arı ve çiçek) ne ad verilir?", opts: ["Parazitizm", "Mutualizm", "Kommensalizm", "Rekabet"], a: 1 },
    { cat: "🔬 Bilim", q: "Bilgisayar bilimlerinin kurucularından kabul edilen ve yapay zeka testiyle (Turing Testi) tanınan İngiliz matematikçi kimdir?", opts: ["John von Neumann", "Alan Turing", "Charles Babbage", "Tim Berners-Lee"], a: 1 },
    { cat: "🔬 Bilim", q: "World Wide Web (WWW) sistemini 1989 yılında CERN'de icat eden bilgisayar bilimcisi kimdir?", opts: ["Bill Gates", "Tim Berners-Lee", "Vint Cerf", "Linus Torvalds"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudundaki en küçük kemik olan 'Üzengi kemiği' (Stapes) hangi organımızda yer alır?", opts: ["Burun", "Orta kulak", "El parmağı", "Ayak bileği"], a: 1 },
    { cat: "🔬 Bilim", q: "Bir ışık yılı hangi fiziksel büyüklüğün ölçüm birimidir?", opts: ["Zaman", "Mesafe (Uzaklık)", "Işık şiddeti", "Hız"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'O' simgesi hangi elemente aittir?", opts: ["Osmiyum", "Oksijen", "Altın", "Oganesson"], a: 1 },
    { cat: "🔬 Bilim", q: "Mide öz suyunda bulunan ve besinlerin sindirimine yardımcı olan kuvvetli asit hangisidir?", opts: ["Sülfürik asit", "Hidroklorik asit (HCl)", "Nitrik asit", "Asetik asit"], a: 1 },
    { cat: "🔬 Bilim", q: "Kendi ışığını üretemeyen ancak Güneş'ten aldığı ışığı yansıtan gök cisimlerine ne ad verilir?", opts: ["Yıldız", "Gezegen ve Uydu", "Bulutsu (Nebula)", "Kuasar"], a: 1 },
    { cat: "🔬 Bilim", q: "Bilimsel yöntemde bir soruna yönelik geliştirilen ve deneylerle test edilebilir geçici çözüm önerisine ne denir?", opts: ["Kanun", "Hipotez", "Teori", "Aksiyom"], a: 1 },
    { cat: "🔬 Bilim", q: "Elektrik akımını çok iyi ileten metallerin başında gelen ve elektrik kablolarında en yaygın kullanılan element hangisidir?", opts: ["Demir", "Bakır", "Kurşun", "Çinko"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda A, D, E ve K vitaminlerinin ortak özelliği nedir?", opts: ["Suda çözünmeleri", "Yağda çözünmeleri", "Vücutta hiç depolanmamaları", "Sadece bitkilerde bulunmaları"], a: 1 },
    { cat: "🔬 Bilim", q: "Kuşların göç ederken yönlerini bulmalarında Dünya'nın hangi özelliğinden yararlandıkları bilinmektedir?", opts: ["Sadece yıldızlardan", "Dünya'nın manyetik alanından", "Okyanus akıntılarından", "Ay'ın evrelerinden"], a: 1 },
    { cat: "🔬 Bilim", q: "Bir cismin birim hacminin kütlesine fizikte ne ad verilir?", opts: ["Ağırlık", "Özkütle (Yoğunluk)", "Basınç", "Momentum"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş sistemindeki asteroit kuşağı hangi iki gezegenin yörüngeleri arasında yer alır?", opts: ["Dünya ve Mars", "Mars ve Jüpiter", "Jüpiter ve Satürn", "Venüs ve Dünya"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan derisine rengini veren ve güneşin zararlı ışınlarına karşı koruma sağlayan pigment hangisidir?", opts: ["Keratin", "Melanin", "Klorofil", "Karoten"], a: 1 },
    { cat: "🔬 Bilim", q: "Ses dalgalarını kullanarak deniz tabanının haritasını çıkaran ve denizaltıların yön bulmasını sağlayan sistemin adı nedir?", opts: ["Radar", "Sonar", "Lidar", "GPS"], a: 1 },
    { cat: "🔬 Bilim", q: "Radyo dalgalarını kullanarak uzak cisimlerin yerini ve hızını tespit eden sistemin kısa adı nedir?", opts: ["Sonar", "Radar", "Lazer", "Fiber"], a: 1 },
    { cat: "🔬 Bilim", q: "Bitkilerin kökleriyle topraktan aldıkları suyu yapraklarına kadar taşımalarını sağlayan iletim dokusu hangisidir?", opts: ["Floem (Soymuk boruları)", "Ksilem (Odun boruları)", "Epidermis", "Stoma"], a: 1 },
    { cat: "🔬 Bilim", q: "Periyodik tabloda 'C' simgesi hangi elemente aittir?", opts: ["Kalsiyum", "Karbon", "Klor", "Bakır"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda kan şekeri düştüğünde pankreastan salgılanarak kan şekerini yükselten hormon hangisidir?", opts: ["İnsülin", "Glukagon", "Melatonin", "Oksitosin"], a: 1 },
    { cat: "🔬 Bilim", q: "Uyku düzenini ve biyolojik saati düzenleyen, karanlıkta epifiz bezinden salgılanan hormon hangisidir?", opts: ["Serotonin", "Melatonin", "Dopamin", "Adrenalin"], a: 1 },
    { cat: "🔬 Bilim", q: "Su moleküllerinin birbirini çekmesi sayesinde bazı böceklerin su yüzeyinde batmadan yürüyebilmesini sağlayan fiziksel olaya ne denir?", opts: ["Kılcallık", "Yüzey gerilimi", "Özkütle farkı", "Osmoz"], a: 1 },
    { cat: "🔬 Bilim", q: "Kuyruklu yıldızların Güneş'e yaklaştıkça arkalarında parlak bir kuyruk oluşturmasının temel sebebi nedir?", opts: ["Alev almaları", "Buz ve gazların güneş ısısıyla buharlaşarak güneş rüzgarıyla itilmesi", "Atmosfere girmeleri", "Elektrik akımı üretmeleri"], a: 1 },
    { cat: "🔬 Bilim", q: "İnsan vücudunda oksijen ve karbondioksit gaz değişiminin gerçekleştiği akciğer keseciklerine ne ad verilir?", opts: ["Bronş", "Alveol", "Nefron", "Villus"], a: 1 },
    { cat: "🔬 Bilim", q: "Böbreklerin en küçük süzme birimine biyolojide ne ad verilir?", opts: ["Nöron", "Nefron", "Alveol", "Osteon"], a: 1 },
    { cat: "🔬 Bilim", q: "Sinir sisteminin temel yapı ve görev birimi olan sinir hücrelerine ne ad verilir?", opts: ["Nefron", "Nöron", "Lökosit", "Kondrosit"], a: 1 },
    { cat: "🔬 Bilim", q: "Maddenin plazma haline doğada verilebilecek en yaygın örneklerden biri hangisidir?", opts: ["Buzullar", "Güneş ve yıldızlar (veya şimşek)", "Okyanus suyu", "Kayaçlar"], a: 1 },
    { cat: "🔬 Bilim", q: "Antibiyotikler aşağıdaki hastalık etkenlerinden hangisine karşı etkilidir?", opts: ["Virüsler (Grip, nezle)", "Bakteriler", "Mantarlar", "Genetik hastalıklar"], a: 1 },
    { cat: "🔬 Bilim", q: "Dünya'nın uydusu Ay'ın hep aynı yüzünü görmemizin temel nedeni nedir?", opts: ["Ay'ın hiç dönmemesi", "Ay'ın kendi ekseni etrafındaki dönüş süresi ile Dünya etrafındaki dolanma süresinin eşit olması", "Güneş ışığının açısı", "Dünya'nın çekim alanının sabit olması"], a: 1 },

        // 🎬 SİNEMA, MÜZİK & DOĞA
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kara Şövalye (The Dark Knight) filminde Joker karakterini canlandırarak ölümünden sonra Oscar ödülü kazanan oyuncu kimdir?", opts: ["Joaquin Phoenix", "Heath Ledger", "Jack Nicholson", "Jared Leto"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük memelisi ve gelmiş geçmiş en ağır hayvanı olan deniz canlısı hangisidir?", opts: ["İspermeçet Balinası", "Mavi Balina", "Katil Balina", "Balina Köpekbalığı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk sinemasında 'İnek Şaban' ve 'Vecihi' karakterleriyle hafızalara kazınan unutulmaz usta oyuncu kimdir?", opts: ["Şener Şen", "Kemal Sunal", "Münir Özkul", "Halit Akçatepe"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Pop müziğin kralı (King of Pop) olarak anılan ve 'Thriller' albümüyle tüm zamanların en çok satan albümüne imza atan sanatçı kimdir?", opts: ["Prince", "Michael Jackson", "Elvis Presley", "George Michael"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Karada yaşayan en hızlı kara hayvanı olan ve kısa mesafede saatte 110 km hıza ulaşabilen yırtıcı hangisidir?", opts: ["Aslan", "Çita", "Leopar", "Antilop"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yönetmenliğini Christopher Nolan'ın yaptığı ve rüya içinde rüya konusunu işleyen 2010 yapımı bilim kurgu filmi hangisidir?", opts: ["Interstellar", "Inception (Başlangıç)", "Tenet", "Memento"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk rock müziğinin efsane isimlerinden olan ve 'Gülpembe' ile 'Dağlar Dağlar' şarkılarıyla tanınan sanatçı kimdir?", opts: ["Cem Karaca", "Barış Manço", "Erkin Koray", "Fikret Kızılok"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Uçamayan ancak çok iyi yüzebilen ve Güney Yarımküre'de (özellikle Antarktika'da) yaşayan kuş türü hangisidir?", opts: ["Albatros", "Penguen", "Pelikan", "Martı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "1997 yapımı 'Titanic' filminde Jack ve Rose karakterlerine hayat veren iki başrol oyuncusu kimlerdir?", opts: ["Brad Pitt - Angelina Jolie", "Leonardo DiCaprio - Kate Winslet", "Tom Cruise - Nicole Kidman", "Matt Damon - Gwyneth Paltrow"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzik dünyasının en prestijli ödülleri olan 'Grammy Ödülleri'nde verilen ödül heykelciği neyi tasvir eder?", opts: ["Altın Mikrofon", "Gramofon", "Piyano", "Sol Anahtarı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bukalemunların renk değiştirmesindeki en önemli nedenlerden biri aşağıdakilerden hangisidir?", opts: ["Sadece avlanmak", "Vücut ısısını ayarlamak ve duygu durumunu/iletişimi göstermek", "Uykuya hazırlanmak", "Sadece su bulmak"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Baba (The Godfather) üçlemesinin yönetmeni olan ünlü Amerikalı sinemacı kimdir?", opts: ["Martin Scorsese", "Francis Ford Coppola", "Steven Spielberg", "Quentin Tarantino"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türkiye'ye 2003 yılında 'Everyway That I Can' şarkısıyla ilk Eurovision birinciliğini kazandıran sanatçı kimdir?", opts: ["Şebnem Paker", "Sertab Erener", "Hadise", "Kenan Doğulu"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bal arılarının birbirlerine çiçeklerin yönünü ve uzaklığını anlatmak için yaptıkları harekete ne ad verilir?", opts: ["Kovan Uçuşu", "Arı Dansı (Sallanma Dansı)", "Polen Toplama", "Oğul Verme"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam'ın unutulmaz filmi 'Tosun Paşa'da Tellioğulları ile Seferoğulları hangi vadi için mücadele eder?", opts: ["Ihlara Vadisi", "Yeşil Vadi", "Kızıl Vadi", "Gül Vadisi"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "İngiliz rock grubu Queen'in efsanevi solisti olan ve 'Bohemian Rhapsody' şarkısıyla ölümsüzleşen sanatçı kimdir?", opts: ["David Bowie", "Freddie Mercury", "Elton John", "Mick Jagger"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük kara hayvanı olan filin gebelik süresi yaklaşık kaç aydır?", opts: ["12 ay", "22 ay", "9 ay", "15 ay"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "11 Oscar ödülü kazanarak Akademi Ödülleri tarihinde rekor kıran üç filmden biri olan 'Yüzüklerin Efendisi: Kralın Dönüşü' hangi yıl vizyona girmiştir?", opts: ["2001", "2003", "2005", "1999"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Geleneksel Türk halk müziğinde uzun saplı ve kısa saplı türleri bulunan en yaygın telli çalgı hangisidir?", opts: ["Kanun", "Bağlama (Saz)", "Tambur", "Cümbüş"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Ahtapotların vücudunda toplam kaç adet kalp bulunur?", opts: ["1 kalp", "3 kalp", "2 kalp", "4 kalp"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Star Wars (Yıldız Savaşları) serisinde Jedi şövalyelerinin kullandığı ikonik silahın adı nedir?", opts: ["Plazma Kılıcı", "Işın Kılıcı (Lightsaber)", "Lazer Mızrağı", "Foton Kalkanı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk pop müziğinde 'Minik Serçe' lakabıyla tanınan ünlü şarkıcı ve söz yazarı kimdir?", opts: ["Ajda Pekkan", "Sezen Aksu", "Nazan Öncel", "Nilüfer"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Geriye doğru uçabilen tek kuş türü olan ve saniyede 80 defaya kadar kanat çırpabilen minik kuş hangisidir?", opts: ["Serçe", "Sinek Kuşu (Kolibri)", "Kırlangıç", "İspinoz"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "2019 yılında 'Parazit' (Parasite) filmiyle En İyi Film Oscar'ını kazanan ilk İngilizce dışı yapım hangi ülkeye aittir?", opts: ["Japonya", "Güney Kore", "Çin", "Tayvan"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Klasik gitarda standart olarak toplam kaç adet tel bulunur?", opts: ["4 tel", "6 tel", "8 tel", "12 tel"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kutup ayılarının derisinin gerçek rengi nedir?", opts: ["Beyaz", "Siyah", "Pembe", "Gri"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam sinemasında 'Mahmut Hoca' ve 'Yaşar Usta' karakterleriyle gönüllere taht kuran usta sanatçı kimdir?", opts: ["Hulusi Kentmen", "Münir Özkul", "Adile Naşit", "Erol Taş"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyaca ünlü 'The Beatles' müzik grubu İngiltere'nin hangi şehrinde kurulmuştur?", opts: ["Londra", "Liverpool", "Manchester", "Birmingham"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yunuslar ve yarasaların karanlıkta veya su altında yönlerini ve avlarını bulmak için ses dalgalarını kullanma yöntemine ne ad verilir?", opts: ["Fotosentez", "Ekolokasyon", "Kamuflaj", "Hibernasyon"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Matrix film serisinde Neo karakterini canlandıran ünlü aktör kimdir?", opts: ["Will Smith", "Keanu Reeves", "Tom Hanks", "Johnny Depp"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk sanat müziğinde 'Sanat Güneşi' unvanıyla anılan efsanevi ses sanatçısı kimdir?", opts: ["Müzeyyen Senar", "Zeki Müren", "Bülent Ersoy", "Emel Sayın"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en uzun yaşayan kara hayvanlarından olan dev kaplumbağalarıyla ünlü takımadalar hangisidir?", opts: ["Maldivler", "Galapagos Adaları", "Kanarya Adaları", "Azor Adaları"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Harry Potter filmlerinde Hogwarts Cadılık ve Büyücülük Okulu'nun müdürü olan bilge büyücü kimdir?", opts: ["Severus Snape", "Albus Dumbledore", "Sirius Black", "Rubeus Hagrid"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzikte bir eserin çalınma hızını (temposunu) ölçmek ve sabit tutmak için kullanılan aletin adı nedir?", opts: ["Diyapazon", "Metronom", "Akort cihazı", "Amfi"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en hızlı uçan kuşu olan ve dalış sırasında saatte 300 km hızın üzerine çıkabilen yırtıcı kuş hangisidir?", opts: ["Kaya Kartalı", "Gökdoğan (Alaca Doğan)", "Atmaca", "Şahin"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Sinema tarihinde ilk uzun metrajlı animasyon filmi olan 'Pamuk Prenses ve Yedi Cüceler' hangi stüdyo tarafından yapılmıştır?", opts: ["Pixar", "Walt Disney", "DreamWorks", "Warner Bros"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk rock müziğinin kurucu isimlerinden olan ve 'Tamirci Çırağı' ile 'Resimdeki Gözyaşları' şarkılarıyla tanınan sanatçı kimdir?", opts: ["Erkin Koray", "Cem Karaca", "Barış Manço", "Moğollar"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kanguru, koala ve vombat gibi yavrularını kesesinde büyüten memeliler ağırlıklı olarak hangi kıtada yaşar?", opts: ["Güney Amerika", "Avustralya", "Afrika", "Asya"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yönetmenliğini Steven Spielberg'in yaptığı ve tarih öncesi dinozorların yeniden canlandırıldığı ünlü macera filmi hangisidir?", opts: ["Jaws", "Jurassic Park", "E.T.", "Indiana Jones"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Rock and Roll'un Kralı (King of Rock and Roll) olarak anılan efsanevi Amerikalı müzisyen kimdir?", opts: ["Chuck Berry", "Elvis Presley", "Johnny Cash", "Frank Sinatra"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kış uykusuna yatan hayvanların vücut ısısını ve metabolizmasını yavaşlatarak enerji tasarrufu yapmasına bilimde ne ad verilir?", opts: ["Estivasyon", "Hibernasyon", "Migrasyon", "Metamorfoz"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam'ın unutulmaz filmi 'Süt Kardeşler'de konak halkını korkutan hayali canavarın adı nedir?", opts: [" Hortlak", "Gulyabani", "Karabasan", "Alkarısı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Orkestralarda şefin elinde tuttuğu ve müzisyenlere tempoyu gösterdiği ince beyaz çubuğa ne ad verilir?", opts: ["Arşe", "Baget", "Pena", "Mızrap"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük kertenkele türü olan ve Endonezya adalarında yaşayan sürüngen hangisidir?", opts: ["İguana", "Komodo Ejderi", "Gila Canavarı", "Bukalemun"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Game of Thrones (Taht Oyunları) dizisinde Demir Taht'ın bulunduğu ve Yedi Krallık'ın başkenti olan şehrin adı nedir?", opts: ["Winterfell", "Kral'ın Şehri (King's Landing)", "Braavos", "Ejderha Kayası"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk pop müziğinde 'Süperstar' lakabıyla tanınan sanatçı kimdir?", opts: ["Sezen Aksu", "Ajda Pekkan", "Nilüfer", "Nükhet Duru"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Denizatları ile ilgili olarak hayvanlar aleminde benzersiz olan biyolojik özellik nedir?", opts: ["Sadece tatlı suda yaşamaları", "Gebeliği ve doğumu erkek bireylerin gerçekleştirmesi", "Hiç uyumamaları", "Göz kapaklarının olması"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Forrest Gump filminde 'Hayat bir kutu çikolata gibidir, içinden ne çıkacağını asla bilemezsin' repliğiyle Oscar kazanan oyuncu kimdir?", opts: ["Robin Williams", "Tom Hanks", "Al Pacino", "Robert De Niro"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzik notalarında 'Do, Re, Mi, Fa, Sol, La, Si' sıralamasında 'La' notasının uluslararası harf karşılığı nedir?", opts: ["C", "A", "G", "E"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Flamingoların tüylerinin pembe renkte olmasının temel sebebi nedir?", opts: ["Güneş ışığı", "Beslendikleri karides ve alglerdeki karotenoid pigmentleri", "Genetik mutasyon", "Su sıcaklığı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "İtalyan yönetmen Sergio Leone'nin yönettiği ve başrolünde Clint Eastwood'un oynadığı efsanevi Western filmi hangisidir?", opts: ["Affedilmeyen", "İyi, Kötü ve Çirkin", "Bir Avuç Dolar", "Vahşi Batı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Tasavvuf müziğinin ve Mevlevi ayinlerinin en temel üflemeli çalgısı hangisidir?", opts: ["Kaval", "Ney", "Zurna", "Klarnet"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Tırtılın kelebeğe veya iribaşın kurbağaya dönüşmesi gibi canlıların geçirdiği yapısal değişime ne ad verilir?", opts: ["Fotosentez", "Metamorfoz (Başkalaşım)", "Adaptasyon", "Simbiyoz"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam'da 'Şener Şen'in 'Züğürt Ağa' filminde ağalık yaptığı köyün adı nedir?", opts: ["Çiçekli", "Haraptar", "Kuşlu", "Bozkır"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "İrlandalı rock grubu U2'nun dünyaca ünlü solistinin sahne adı nedir?", opts: ["Sting", "Bono", "Slash", "Prince"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük zehirli yılanı olan ve uzunluğu 5 metreyi aşabilen yılan türü hangisidir?", opts: ["Kara Mamba", "Kral Kobra", "Çıngıraklı Yılan", "Engerek"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Avatar (2009) ve Avatar: Suyun Yolu filmlerinin yönetmeni kimdir?", opts: ["Ridley Scott", "James Cameron", "Peter Jackson", "George Lucas"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Gitar, bağlama ve ud gibi telli çalgıları çalmak için parmakla veya mızrapla kullanılan küçük üçgen aparata ne ad verilir?", opts: ["Kapodaster", "Pena (Mızrap)", "Sordino", "Eşik"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Karıncaların kendi vücut ağırlıklarının yaklaşık kaç katına kadar yük taşıyabildikleri bilinmektedir?", opts: ["5 katı", "20 ila 50 katı", "2 katı", "500 katı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Breaking Bad dizisinde kimya öğretmeni Walter White'ın kullandığı takma ad nedir?", opts: ["Saul Goodman", "Heisenberg", "Gustavo Fring", "Jesse Pinkman"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Ünlü caz trompetçisi Louis Armstrong'un en bilinen ve dünyaca sevilen şarkısı hangisidir?", opts: ["Fly Me to the Moon", "What a Wonderful World", "My Way", "Summertime"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Baykuşların karanlıkta avlanabilmelerini sağlayan en belirgin fiziksel özelliklerinden biri nedir?", opts: ["Koku alma duyuları", "Başlarını yaklaşık 270 derece döndürebilmeleri ve keskin gece görüşleri", "Ultrasonik ses çıkarmaları", "Su altında nefes almaları"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam sinemasında 'Kibar Feyzo' filminde Feyzo'nun aşık olduğu Gülo karakterini canlandıran oyuncu kimdir?", opts: ["Filiz Akın", "Müjde Ar", "Türkan Şoray", "Fatma Girik"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzik terimlerinde bir parçanın giderek yavaşlamasını ifade eden İtalyanca terim hangisidir?", opts: ["Crescendo", "Ritardando", "Allegro", "Fortissimo"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kunduzların akarsuların önüne ağaç dalları ve çamurla baraj kurmalarının temel amacı nedir?", opts: ["Balık tutmak", "Yuvalarının girişini su altında tutarak yırtıcılardan korunmak", "Tarım yapmak", "Su değirmeni kurmak"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "2023 yılında vizyona giren ve atom bombasının geliştirilme sürecini anlatan, En İyi Film Oscar'ını kazanan yapım hangisidir?", opts: ["Barbie", "Oppenheimer", "Killers of the Flower Moon", "Dune"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Keman, viyola ve çello gibi yaylı çalgıların tellerine sürtülerek ses çıkarılmasını sağlayan at kılından yapılmış yaya ne denir?", opts: ["Baget", "Arşe", "Pena", "Diyapazon"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük ağacı türü olarak bilinen ve boyları 100 metreyi aşabilen dev ağaçlar hangileridir?", opts: ["Baobab Ağacı", "Sekoya (Redwood) Ağaçları", "Okaliptüs", "Sedir Ağacı"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Esaretin Bedeli (The Shawshank Redemption) filminde haksız yere hapse atılan bankacı Andy Dufresne karakterini kim canlandırmıştır?", opts: ["Morgan Freeman", "Tim Robbins", "Kevin Costner", "Mel Gibson"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk halk müziğinde uzun hava ve bozlak türünün en büyük ustalarından biri olan 'Kırşehirli' ozan kimdir?", opts: ["Aşık Veysel", "Muharrem Ertaş / Neşet Ertaş", "Aşık Daimi", "Ruhi Su"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Zürafaların boyunlarında toplam kaç adet boyun omuru bulunur?", opts: ["14 omur", "7 omur (İnsanlarla aynı sayıda)", "21 omur", "12 omur"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yönetmenliğini Quentin Tarantino'nun yaptığı ve 1994 yılında Cannes'da Altın Palmiye kazanan kült film hangisidir?", opts: ["Kill Bill", "Ucuz Roman (Pulp Fiction)", "Rezervuar Köpekleri", "Soysuzlar Çetesi"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzikte seslerin incelik ve kalınlık derecesini belirlemek için porte (dizek) başına konulan işarete ne ad verilir?", opts: ["Diyez", "Anahtar (Sol Anahtarı vb.)", "Bemol", "Es"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kelebeklerin tat alma duyuları vücutlarının hangi bölgesinde yer alır?", opts: ["Antenlerinde", "Ayaklarında", "Kanatlarında", "Gözlerinde"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk sinemasının 'Sultan' lakaplı efsanevi kadın oyuncusu kimdir?", opts: ["Filiz Akın", "Türkan Şoray", "Hülya Koçyiğit", "Fatma Girik"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "İngiliz şarkıcı Adele'in 2011 yılında yayımlanan ve dünya çapında satış rekorları kıran albümünün adı nedir?", opts: ["19", "21", "25", "30"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en zehirli kurbağaları olarak bilinen ve parlak renkleriyle uyarı veren kurbağa türü hangisidir?", opts: ["Ağaç Kurbağası", "Ok Kurbağası (Zehirli Ok Kurbağası)", "Boğa Kurbağası", "Su Kurbağası"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Toy Story (Oyuncak Hikayesi) animasyon serisinde kovboy oyuncak karakterinin adı nedir?", opts: ["Buzz Lightyear", "Woody", "Rex", "Slinky"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bir müzik topluluğunda dört müzisyenden oluşan gruba ne ad verilir?", opts: ["Trio", "Kuartet (Quartet)", "Kentet", "Duet"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Köpekbalıklarının iskelet yapısı hangi dokudan oluşmaktadır?", opts: ["Sert kemik", "Kıkırdak", "Kitin", "Kalsiyum kabuk"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Gladyatör (2000) filminde Romalı general Maximus Decimus Meridius rolüyle Oscar kazanan oyuncu kimdir?", opts: ["Joaquin Phoenix", "Russell Crowe", "Gerard Butler", "Eric Bana"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türkçe'de 'Ağırbaşlı ve yavaş' anlamına gelen klasik müzik tempo terimi hangisidir?", opts: ["Presto", "Adagio / Largo", "Vivace", "Allegro"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Develerin hörgüçlerinde su yerine aslında ne depolanır?", opts: ["Sadece su", "Yağ dokusu", "Tuz ve mineraller", "Hava"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Stranger Things dizisinde çocukların yaşadığı kurgusal kasabanın adı nedir?", opts: ["Springfield", "Hawkins", "Twin Peaks", "Derry"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bateride (davul setinde) ayak pedalıyla çalınan en büyük bas davula ne ad verilir?", opts: ["Trampet", "Kros (Kick Drum)", "Zil (Hi-Hat)", "Tom-Tom"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Kutup bölgelerinde yaşayan ve dünyanın en uzun göç yolculuğunu (kuzeyden güneye yılda ~70.000 km) yapan kuş türü hangisidir?", opts: ["Albatros", "Kutup Sumrusu", "Leylek", "Flamingo"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yeşilçam'ın unutulmaz filmi 'Neşeli Günler'de turşu suyunun sirke ile mi yoksa limon ile mi yapılacağı konusunda kavga eden çifti kimler canlandırmıştır?", opts: ["Kemal Sunal - Şener Şen", "Münir Özkul - Adile Naşit", "Hulusi Kentmen - Perran Kutman", "Zeki Alasya - Metin Akpınar"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müziğin 'Beş çizgi ve dört aralıktan' oluşan nota yazım sistemine ne ad verilir?", opts: ["Oktav", "Porte (Dizek)", "Akor", "Gam"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bitkilerin böcek yakalayarak azot ihtiyacını karşıladığı ünlü etçil bitki türü hangisidir?", opts: ["Orkide", "Venüs Sinekkapanı", "Kaktüs", "Eğrelti Otu"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Yüzüklerin Efendisi serisinde Tek Yüzük'ü yok etmek üzere Hüküm Dağı'na götüren hobbit kimdir?", opts: ["Samwise Gamgee", "Frodo Baggins", "Bilbo Baggins", "Peregrin Took"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en ünlü opera binalarından biri olan ve yelken şeklindeki çatısıyla tanınan Sydney Opera Binası hangi ülkededir?", opts: ["Yeni Zelanda", "Avustralya", "Kanada", "İngiltere"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Bambu yapraklarıyla beslenen ve nesli koruma altında olan siyah-beyaz ayılar hangi ülkeye özgüdür?", opts: ["Japonya", "Çin", "Hindistan", "Tayland"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Sherlock dizisinde modern Sherlock Holmes'u canlandıran ünlü İngiliz aktör kimdir?", opts: ["Martin Freeman", "Benedict Cumberbatch", "Tom Hiddleston", "Eddie Redmayne"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türkiye'de nesli tükenme tehlikesi altında olduğu için koruma altına alınan ve Şanlıurfa'nın Birecik ilçesiyle özdeşleşen kuş türü hangisidir?", opts: ["Flamingo", "Kelaynak", "Turaç", "Toy Kuşu"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzikte bir notayı yarım ses tizleştiren (incelten) işarete ne ad verilir?", opts: ["Bemol", "Diyez (#)", "Natürel", "Puan"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Müzikte bir notayı yarım ses pesleştiren (kalınlaştıran) işarete ne ad verilir?", opts: ["Diyez", "Bemol (b)", "Natürel", "Röpriz"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Aslan Kral (The Lion King) animasyon filminde Simba'nın bilge babası olan kral aslanın adı nedir?", opts: ["Scar", "Mufasa", "Timon", "Rafiki"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Çam, ladin ve köknar gibi kışın yapraklarını dökmeyen ağaçlara genel olarak ne ad verilir?", opts: ["Geniş yapraklı ağaçlar", "İğne yapraklı (herdem yeşil) ağaçlar", "Çalı grubu", "Sarmaşıklar"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Dünyanın en büyük kemirgeni olan ve Güney Amerika'da yaşayan sevimli su hayvanı hangisidir?", opts: ["Kunduz", "Kapibara", "Sincap", "Marmot"], a: 1 },
    { cat: "🎬 Sinema, Müzik & Doğa", q: "Türk sinemasında 'Babam ve Oğlum' filminin senaristi ve yönetmeni kimdir?", opts: ["Nuri Bilge Ceylan", "Çağan Irmak", "Yavuz Turgul", "Ezel Akay"], a: 1 },
           
];


  const BOT_NAMES = ["Kaan_TR", "Zeynep99", "BilgeKuş", "AtlasPro", "Ege_35", "DehaMert", "SelinY"];

  let db = null, firestoreFns = null;
  let roomId = null, roomUnsub = null, isHost = false;
  let myUid = 'ar_' + Math.random().toString(36).slice(2, 10);
  let players = []; // [{ uid, name, score, isBot, lastGain }]
  let quizList = [];
  let qIndex = 0;
  let qStartTime = 0;
  let qTimer = null;
  let answeredThisQ = false;

  async function ensureFirebase() {
    if (db && firestoreFns) return true;
    try {
      const proto = 'https' + '://';
      const host = 'www.' + 'gstatic.com';
      const base = proto + host + '/firebasejs/10.12.2/';
      const { getApps } = await import(base + 'firebase-app.js');
      const fs = await import(base + 'firebase-firestore.js');
      const apps = getApps();
      if (apps.length > 0) {
        db = fs.getFirestore(apps[0]);
        firestoreFns = fs;
        return true;
      }
    } catch (e) {}
    return false;
  }

  function getMyName() {
    return localStorage.getItem('zeka_oyuncu_adi') || 'Sen';
  }

   function pick10Questions() {
    // 7 kategorinin her birinden en az 1 soru alıp kalan 3 soruyu karışıktan tamamla
    const cats = Array.from(new Set(QUESTIONS.map(q => q.cat)));
    const picked = [];
    cats.forEach(c => {
      const pool = QUESTIONS.filter(q => q.cat === c).sort(() => Math.random() - 0.5);
      if (pool.length > 0) picked.push(pool[0]);
    });
    const remaining = QUESTIONS.filter(q => !picked.includes(q)).sort(() => Math.random() - 0.5);
    while (picked.length < 10 && remaining.length > 0) {
      picked.push(remaining.shift());
    }
    return picked.sort(() => Math.random() - 0.5);
  }

  function initArenaGame(containerId = 'panel-arena') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="text-align:center;">
        <h2 style="font-size:1.25rem; font-weight:900; color:#fb7185; margin-bottom:4px;">🏆 BİLGİ YARIŞMASI ARENASI</h2>
        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">10 Soru • Hızlı ve Doğru Cevap Kazanır!</p>

        <!-- Lobi Ekranı -->
        <div id="arena-lobby">
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
            <button id="arena-quick-btn" type="button" style="width:100%; background:linear-gradient(135deg,#6366f1,#4f46e5); color:#fff; border:none; padding:11px; border-radius:12px; font-weight:900; font-size:0.94rem; cursor:pointer; box-shadow:0 6px 16px rgba(99,102,241,0.35);">🤖 Hızlı Arena Başlat (5 Kişilik Botlarla)</button>
            <button id="arena-random-btn" type="button" style="width:100%; background:linear-gradient(135deg,#e11d48,#f59e0b); color:#fff; border:none; padding:12px; border-radius:12px; font-weight:900; font-size:0.96rem; cursor:pointer; box-shadow:0 6px 18px rgba(225,29,72,0.4);">⚡ Rastgele Online Eşleşme (2–5 Kişi)</button>

            <div style="display:flex; gap:6px; justify-content:center; margin-top:2px;">
              <button id="arena-create-btn" type="button" style="flex:1; background:#0284c7; color:#fff; border:none; padding:9px; border-radius:10px; font-weight:800; cursor:pointer;">➕ Özel Oda Kur</button>
              <input id="arena-code-input" type="text" maxlength="4" placeholder="Oda Kodu" style="width:105px; padding:9px; border-radius:10px; border:1px solid #475569; background:#0f172a; color:#fff; text-align:center; font-weight:800;">
              <button id="arena-join-btn" type="button" style="flex:1; background:#10b981; color:#fff; border:none; padding:9px; border-radius:10px; font-weight:800; cursor:pointer;">🚪 Katıl</button>
            </div>
          </div>

          <div id="arena-room-box" style="display:none; background:rgba(15,23,42,0.92); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:11px; margin-bottom:10px;">
            <div id="arena-room-info" style="font-weight:800; color:#38bdf8; font-size:0.9rem; margin-bottom:8px;"></div>
            <div id="arena-lobby-players" style="display:flex; flex-direction:column; gap:5px; margin-bottom:10px;"></div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button id="arena-start-online-btn" type="button" style="display:none; width:100%; background:linear-gradient(135deg,#22c55e,#16a34a); color:#fff; border:none; padding:11px; border-radius:10px; font-weight:900; font-size:0.94rem; cursor:pointer;">🚀 Yarışmayı Başlat (2/5 Kişi)</button>
              <button id="arena-force-start" type="button" style="display:none; width:100%; background:#334155; color:#cbd5e1; border:1px solid rgba(255,255,255,0.18); padding:8px; border-radius:9px; font-weight:800; font-size:0.82rem; cursor:pointer;">🤖 Eksikleri Botla Doldur & Başlat</button>
            </div>
          </div>
        </div>

        <!-- Yarışma Ekranı -->
        <div id="arena-stage" style="display:none;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(15,23,42,0.9); padding:8px 12px; border-radius:11px; margin-bottom:8px; font-weight:800; font-size:0.86rem;">
            <span id="arena-q-count" style="color:#38bdf8;">Soru 1 / 10</span>
            <span id="arena-timer" style="color:#facc15; font-size:1rem;">⏱️ 12s</span>
            <span id="arena-my-score" style="color:#4ade80;">Puan: 0</span>
          </div>

          <div id="arena-live-scoreboard" style="display:grid; gap:4px; margin-bottom:10px;"></div>

          <div id="arena-question-box" style="background:linear-gradient(145deg,#1e293b,#0f172a); border:1.5px solid rgba(255,255,255,0.15); border-radius:14px; padding:16px 12px; font-size:1.02rem; font-weight:800; line-height:1.45; margin-bottom:10px; min-height:78px; display:flex; align-items:center; justify-content:center;"></div>

          <div id="arena-options" style="display:grid; grid-template-columns:1fr; gap:8px;"></div>
          <div id="arena-feedback" style="margin-top:8px; font-weight:800; font-size:0.9rem; min-height:22px;"></div>
        </div>
      </div>
    `;

    document.getElementById('arena-quick-btn').onclick = startQuickBotArena;
    document.getElementById('arena-random-btn').onclick = findRandomArenaMatch;
    document.getElementById('arena-create-btn').onclick = () => createOnlineArenaRoom(false);
    document.getElementById('arena-join-btn').onclick = () => {
      const c = (document.getElementById('arena-code-input').value || '').trim().toUpperCase();
      if (c.length === 4) joinOnlineArenaRoom(c);
    };
    document.getElementById('arena-start-online-btn').onclick = () => startOnlineArenaMatch(false);
    document.getElementById('arena-force-start').onclick = () => startOnlineArenaMatch(true);
  }

  function renderLiveScoreboard() {
    const sb = document.getElementById('arena-live-scoreboard');
    if (!sb) return;
    const count = Math.max(2, players.length);
    sb.style.gridTemplateColumns = `repeat(${count}, 1fr)`;
    const sorted = players.slice().sort((a, b) => b.score - a.score);
    sb.innerHTML = sorted.map((p, idx) => {
      const isMe = p.uid === myUid;
      return `
        <div style="background:${isMe ? 'rgba(16,185,129,0.25)' : 'rgba(15,23,42,0.85)'}; border:1px solid ${isMe ? '#34d399' : 'rgba(255,255,255,0.1)'}; border-radius:8px; padding:4px 2px; font-size:0.7rem;">
          <div style="font-weight:900; color:#fde047;">#${idx + 1}</div>
          <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:700; color:#f8fafc;">${p.name}</div>
          <div style="font-weight:800; color:#38bdf8;">${p.score}</div>
        </div>
      `;
    }).join('');
  }

  function startQuickBotArena() {
    if (roomUnsub) { roomUnsub(); roomUnsub = null; }
    roomId = null;
    isHost = true;
    quizList = pick10Questions();
    players = [{ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 }];

    const shuffledBots = BOT_NAMES.slice().sort(() => Math.random() - 0.5);
    for (let i = 0; i < 4; i++) {
      players.push({
        uid: 'bot_' + i,
        name: shuffledBots[i],
        score: 0,
        isBot: true,
        lastGain: 0
      });
    }

    document.getElementById('arena-lobby').style.display = 'none';
    document.getElementById('arena-stage').style.display = 'block';
    qIndex = 0;
    runArenaQuestion();
  }

  async function findRandomArenaMatch() {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) {
      alert('Online bağlantı kurulamadı, botlarla başlatılıyor.');
      startQuickBotArena();
      return;
    }

    box.style.display = 'block';
    info.textContent = '🔍 Açık Arena odası aranıyor...';

    const { collection, query, where, getDocs } = firestoreFns;
    try {
      const q = query(collection(db, 'arena_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let foundCode = null;
      snap.forEach(d => {
        const data = d.data();
        const pList = Array.isArray(data.players) ? data.players : [];
        if (!foundCode && pList.length < 5 && !pList.some(p => p.uid === myUid) && (Date.now() - (data.createdAt || 0) < 180000)) {
          foundCode = d.id;
        }
      });

      if (foundCode) {
        await joinOnlineArenaRoom(foundCode);
      } else {
        await createOnlineArenaRoom(true);
      }
    } catch (e) {
      await createOnlineArenaRoom(true);
    }
  }
  async function createOnlineArenaRoom(isPublic) {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) { startQuickBotArena(); return; }
    if (roomUnsub) roomUnsub();

    const code = (isPublic ? 'R' : '') + String(Math.floor(isPublic ? 100 + Math.random() * 900 : 1000 + Math.random() * 9000));
    roomId = code;
    isHost = true;
    quizList = pick10Questions();
    players = [{ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 }];

    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'arena_rooms', code), {
      status: 'waiting',
      isPublic: Boolean(isPublic),
      qIndex: 0,
      questionsJson: JSON.stringify(quizList),
      players: players,
      createdAt: Date.now()
    });

    box.style.display = 'block';
    info.innerHTML = isPublic
      ? '⚡ Açık Eşleşme Lobisi Kuruldu! Rakipler bekleniyor (En az 2 kişi)...'
      : `🔑 Özel Oda Kodu: <span style="font-size:1.15rem;color:#4ade80;">${code}</span> (En az 2 kişi)`;
    listenArenaRoom(code);
  }

  async function joinOnlineArenaRoom(code) {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) return;

    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'arena_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { alert('Oda bulunamadı!'); return; }

    const data = snap.data();
    if (data.status !== 'waiting') { alert('Bu yarışma zaten başlamış!'); return; }
    const list = Array.isArray(data.players) ? data.players : [];
    if (list.length >= 5) { alert('Bu oda dolu (5/5)!'); return; }

    if (roomUnsub) roomUnsub();
    roomId = code;
    isHost = false;
    if (!list.some(p => p.uid === myUid)) {
      list.push({ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 });
      await updateDoc(ref, { players: list });
    }

    box.style.display = 'block';
    document.getElementById('arena-start-online-btn').style.display = 'none';
    document.getElementById('arena-force-start').style.display = 'none';
    info.textContent = `🟢 Lobiye Katıldınız! (${list.length}/5) — Kurucunun başlatması bekleniyor...`;
    listenArenaRoom(code);
  }

    function listenArenaRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    let lastRenderedQ = -1;

    roomUnsub = onSnapshot(doc(db, 'arena_rooms', code), (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      players = Array.isArray(data.players) ? data.players : [];

      if (data.status === 'waiting') {
        const listEl = document.getElementById('arena-lobby-players');
        if (listEl) {
          listEl.innerHTML = players.map((p, i) => `
            <div style="background:rgba(30,41,59,0.9);padding:6px 10px;border-radius:8px;font-size:0.84rem;font-weight:700;display:flex;justify-content:space-between;">
              <span>${i + 1}. ${p.name}</span>
              <span style="color:#4ade80;">Hazır ✓</span>
            </div>
          `).join('');
        }

        const startBtn = document.getElementById('arena-start-online-btn');
        const botFillBtn = document.getElementById('arena-force-start');
        if (isHost) {
          if (botFillBtn) botFillBtn.style.display = 'block';
          if (startBtn) {
            if (players.length >= 2) {
              startBtn.style.display = 'block';
              startBtn.textContent = `🚀 Yarışmayı Başlat (${players.length}/5 Kişi)`;
            } else {
              startBtn.style.display = 'none';
            }
          }
          if (players.length >= 5) {
            startOnlineArenaMatch(false);
          }
        }
      } else if (data.status === 'playing') {
        document.getElementById('arena-lobby').style.display = 'none';
        document.getElementById('arena-stage').style.display = 'block';
        if (data.questionsJson && quizList.length === 0) {
          quizList = JSON.parse(data.questionsJson);
        }
        renderLiveScoreboard();

        const srvQ = typeof data.qIndex === 'number' ? data.qIndex : 0;
        if (srvQ !== lastRenderedQ) {
          lastRenderedQ = srvQ;
          qIndex = srvQ;
          runArenaQuestion();
        }
      } else if (data.status === 'finished') {
        clearInterval(qTimer);
        showArenaPodiumModal();
      }
    });
  }


  async function startOnlineArenaMatch(fillWithBots) {
    if (fillWithBots) {
      const shuffledBots = BOT_NAMES.slice().sort(() => Math.random() - 0.5);
      let bIdx = 0;
      while (players.length < 5) {
        players.push({
          uid: 'bot_' + bIdx,
          name: shuffledBots[bIdx++ % shuffledBots.length],
          score: 0,
          isBot: true,
          lastGain: 0
        });
      }
    }
    if (db && firestoreFns && roomId) {
      const { doc, updateDoc } = firestoreFns;
      await updateDoc(doc(db, 'arena_rooms', roomId), {
        status: 'playing',
        qIndex: 0,
        players: players
      });
    } else {
      document.getElementById('arena-lobby').style.display = 'none';
      document.getElementById('arena-stage').style.display = 'block';
      runArenaQuestion();
    }
  }
  function runArenaQuestion() {
    clearInterval(qTimer);
    if (qIndex >= quizList.length) {
      showArenaPodiumModal();
      return;
    }

    answeredThisQ = false;
    qStartTime = Date.now();
    const item = quizList[qIndex];

    document.getElementById('arena-q-count').textContent = `Soru ${qIndex + 1} / 10`;
    const me = players.find(p => p.uid === myUid);
    document.getElementById('arena-my-score').textContent = `Puan: ${me ? me.score : 0}`;
    document.getElementById('arena-feedback').textContent = '';

    const qBox = document.getElementById('arena-question-box');
    qBox.style.flexDirection = 'column';
    qBox.style.gap = '8px';
    qBox.innerHTML = `
      <span style="background:rgba(56,189,248,0.18); border:1px solid rgba(56,189,248,0.45); color:#7dd3fc; padding:3px 10px; border-radius:999px; font-size:0.76rem; font-weight:800;">
        ${item.cat || '🧠 Genel Kültür'}
      </span>
      <div>${item.q}</div>
    `;

    renderLiveScoreboard();

    const optsBox = document.getElementById('arena-options');
    optsBox.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    item.opts.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.idx = String(idx);
      btn.style.cssText = 'width:100%; text-align:left; padding:11px 14px; border-radius:11px; border:1.5px solid rgba(148,163,184,0.3); background:rgba(30,41,59,0.92); color:#f8fafc; font-weight:700; font-size:0.92rem; cursor:pointer; transition:all 0.15s;';
      btn.innerHTML = `<span style="color:#38bdf8;font-weight:900;margin-right:8px;">${letters[idx]})</span> ${optText}`;
      btn.onclick = () => submitArenaAnswer(idx);
      optsBox.appendChild(btn);
    });

    if (isHost) {
      players.forEach(p => {
        if (!p.isBot) return;
        const delayMs = 1800 + Math.floor(Math.random() * 6800);
        const botCorrect = Math.random() < 0.68;
        setTimeout(() => {
          if (qIndex >= quizList.length || quizList[qIndex] !== item) return;
          if (botCorrect) {
            const speedBonus = Math.max(450, Math.round(1000 - (delayMs / 12000) * 520));
            p.score += speedBonus;
            p.lastGain = speedBonus;
          } else {
            p.lastGain = 0;
          }
          renderLiveScoreboard();
        }, delayMs);
      });
    }

    let left = 12;
    const timerEl = document.getElementById('arena-timer');
    timerEl.textContent = `⏱️ ${left}s`;

        qTimer = setInterval(async () => {
      left--;
      timerEl.textContent = `⏱️ ${Math.max(0, left)}s`;
      if (left <= 0) {
        clearInterval(qTimer);
        revealCorrectOption(item.a);
        setTimeout(async () => {
          if (isHost) {
            const nextIdx = qIndex + 1;
            if (db && firestoreFns && roomId) {
              const { doc, getDoc, updateDoc } = firestoreFns;
              const ref = doc(db, 'arena_rooms', roomId);
              const snap = await getDoc(ref);
              const latestPlayers = snap.exists() ? (snap.data().players || players) : players;
              if (nextIdx >= quizList.length) {
                await updateDoc(ref, { status: 'finished', players: latestPlayers });
              } else {
                await updateDoc(ref, { qIndex: nextIdx, players: latestPlayers });
              }
            } else {
              qIndex = nextIdx;
              runArenaQuestion();
            }
          }
        }, 1600);
      }
    }, 1000);
  }

  function revealCorrectOption(correctIdx) {
    document.querySelectorAll('#arena-options button').forEach(b => {
      b.disabled = true;
      const idx = parseInt(b.dataset.idx, 10);
      if (idx === correctIdx) {
        b.style.background = '#16a34a';
        b.style.borderColor = '#4ade80';
      }
    });
  }

  async function submitArenaAnswer(chosenIdx) {
    if (answeredThisQ) return;
    answeredThisQ = true;
    const item = quizList[qIndex];
    const elapsed = Date.now() - qStartTime;
    const fb = document.getElementById('arena-feedback');

    document.querySelectorAll('#arena-options button').forEach(b => {
      b.disabled = true;
      const idx = parseInt(b.dataset.idx, 10);
      if (idx === item.a) {
        b.style.background = '#16a34a';
        b.style.borderColor = '#4ade80';
      } else if (idx === chosenIdx) {
        b.style.background = '#dc2626';
        b.style.borderColor = '#f87171';
      }
    });

    const me = players.find(p => p.uid === myUid);
    if (chosenIdx === item.a) {
      const gained = Math.max(450, Math.round(1000 - (elapsed / 12000) * 520));
      if (me) {
        me.score += gained;
        me.lastGain = gained;
        document.getElementById('arena-my-score').textContent = `Puan: ${me.score}`;
      }
      fb.style.color = '#4ade80';
      fb.textContent = `⚡ Doğru! Hız Puanı: +${gained}`;
      if (window.OyunEfekt) window.OyunEfekt.basari();
    } else {
      if (me) me.lastGain = 0;
      fb.style.color = '#f87171';
      fb.textContent = '❌ Yanlış Cevap! (0 Puan)';
      if (window.OyunEfekt) window.OyunEfekt.hata();
    }

    renderLiveScoreboard();

    if (db && firestoreFns && roomId) {
      const { doc, getDoc, updateDoc } = firestoreFns;
      const ref = doc(db, 'arena_rooms', roomId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const srvPlayers = snap.data().players || [];
        const target = srvPlayers.find(p => p.uid === myUid);
        if (target && me) target.score = me.score;
        await updateDoc(ref, { players: srvPlayers });
      }
    }
  }

  function showArenaPodiumModal() {
    const old = document.getElementById('arena-podium-modal');
    if (old) old.remove();

    const sorted = players.slice().sort((a, b) => b.score - a.score);
    const myRank = sorted.findIndex(p => p.uid === myUid) + 1;
    const reward = myRank === 1 ? 150 : (myRank === 2 ? 100 : (myRank === 3 ? 60 : 25));

    if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(reward);
    if (myRank <= 3 && window.OyunEfekt) window.OyunEfekt.basari();

    const medals = ['🥇', '🥈', '🥉', '4.', '5.'];
    const rowsHtml = sorted.map((p, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:${p.uid === myUid ? 'rgba(16,185,129,0.25)' : 'rgba(30,41,59,0.85)'};border:1px solid ${p.uid === myUid ? '#34d399' : 'rgba(255,255,255,0.1)'};margin-bottom:5px;font-size:0.88rem;">
        <span><strong style="color:#fde047;margin-right:6px;">${medals[i] || (i + 1) + '.'}</strong>${p.name}</span>
        <strong style="color:#38bdf8;">${p.score} P</strong>
      </div>
    `).join('');

    const modal = document.createElement('div');
    modal.id = 'arena-podium-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #f43f5e;border-radius:22px;padding:22px 18px;max-width:360px;width:100%;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.75);">
        <div style="font-size:3rem;margin-bottom:6px;">${myRank === 1 ? '🏆' : (myRank <= 3 ? '🎖️' : '🎯')}</div>
        <h2 style="color:#fb7185;font-size:1.4rem;font-weight:900;margin-bottom:4px;">Arena Sıralaması (${myRank}. Oldunuz!)</h2>
        <p style="color:#4ade80;font-size:0.86rem;font-weight:700;margin-bottom:12px;">+${reward} Genel Puan Kazandınız!</p>
        <div style="text-align:left;margin-bottom:16px;">${rowsHtml}</div>
        <div style="display:flex;gap:10px;">
          <button id="arena-again-btn" type="button" style="flex:1;padding:11px;border-radius:11px;border:none;background:#e11d48;color:#fff;font-weight:800;cursor:pointer;">🔄 Tekrar Yarış</button>
          <button id="arena-close-btn" type="button" style="flex:1;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,0.2);background:#334155;color:#e2e8f0;font-weight:800;cursor:pointer;">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('arena-close-btn').onclick = () => {
      modal.remove();
      document.getElementById('arena-stage').style.display = 'none';
      document.getElementById('arena-lobby').style.display = 'block';
    };
    document.getElementById('arena-again-btn').onclick = () => {
      modal.remove();
      startQuickBotArena();
    };
  }

  window.initArenaGame = initArenaGame;
})();


    
  
