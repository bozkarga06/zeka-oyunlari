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

        // 📚 📚 Türk Edebiyatı & Şairler
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Çalıkuşu' ve 'Yaprak Dökümü' romanlarının yazarı kimdir?", opts: ["Halide Edip Adıvar", "Reşat Nuri Güntekin", "Yakup Kadri Karaosmanoğlu", "Refik Halit Karay"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'İnce Memed' adlı eseriyle dünya çapında tanınan Çukurova yazarı kimdir?", opts: ["Orhan Kemal", "Yaşar Kemal", "Kemal Tahir", "Fakir Baykurt"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kürk Mantolu Madonna' romanının başkahramanı kimdir?", opts: ["Raif Efendi", "Ahmet Celal", "Ali Rıza Bey", "Mümtaz"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "İstiklal Marşı'mızın şairi Mehmet Akif Ersoy'un tüm şiirlerini topladığı eserin adı nedir?", opts: ["Çile", "Safahat", "Rubab-ı Şikeste", "Kendi Gök Kubbemiz"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Edebiyatımızda 'Garip Akımı'nın (Birinci Yeni) kurucusu kabul edilen şair kimdir?", opts: ["Cemal Süreya", "Orhan Veli Kanık", "Turgut Uyar", "Edip Cansever"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Saatleri Ayarlama Enstitüsü' ve 'Huzur' romanlarının yazarı kimdir?", opts: ["Ahmet Hamdi Tanpınar", "Oğuz Atay", "Peyami Safa", "Yusuf Atılgan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Tutunamayanlar' romanıyla postmodern Türk edebiyatının öncüsü sayılan yazar kimdir?", opts: ["Oğuz Atay", "Adalet Ağaoğlu", "Bilge Karasu", "Latife Tekin"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Dokuzuncu Hariciye Koğuşu' adlı otobiyografik roman kime aittir?", opts: ["Tarık Buğra", "Peyami Safa", "Sabahattin Ali", "Abdülhak Şinasi Hisar"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında ilk yerli roman olarak kabul edilen 'Taaşşuk-ı Talat ve Fitnat'ın yazarı kimdir?", opts: ["Namık Kemal", "Şemsettin Sami", "Ahmet Mithat Efendi", "Recaizade Mahmut Ekrem"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Vatan Şairi' unvanıyla tanınan ve 'İntibah' romanını yazan edebiyatçımız kimdir?", opts: ["Ziya Paşa", "Şinasi", "Namık Kemal", "Tevfik Fikret"], a: 2 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Yaban' ve 'Kiralık Konak' romanlarının yazarı kimdir?", opts: ["Yakup Kadri Karaosmanoğlu", "Halit Ziya Uşaklıgil", "Memduh Şevket Esendal", "Sait Faik Abasıyanık"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında 'Durum Hikayeciliği'nin (Çehov tarzı) en önemli temsilcisi kimdir?", opts: ["Ömer Seyfettin", "Sait Faik Abasıyanık", "Haldun Taner", "Refik Halit Karay"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Aşk-ı Memnu' ve 'Mai ve Siyah' romanlarının yazarı kimdir?", opts: ["Mehmet Rauf", "Halit Ziya Uşaklıgil", "Hüseyin Rahmi Gürpınar", "Samipaşazade Sezai"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Nobel Edebiyat Ödülü'nü kazanan ilk Türk yazar kimdir?", opts: ["Yaşar Kemal", "Orhan Pamuk", "Aziz Nesin", "Elif Şafak"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sinekli Bakkal' ve 'Ateşten Gömlek' romanlarının yazarı kimdir?", opts: ["Halide Edip Adıvar", "Nezihe Meriç", "Sevgi Soysal", "Tomris Uyar"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'35 Yaş' ve 'Desem Ki' şiirleriyle tanınan şairimiz kimdir?", opts: ["Ahmet Muhip Dıranas", "Cahit Sıtkı Tarancı", "Ziya Osman Saba", "Behçet Necatigil"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Monna Rosa' şiirinin şairi ve 'İkinci Yeni' akımının önemli ismi kimdir?", opts: ["Sezai Karakoç", "İlhan Berk", "Ece Ayhan", "Ülkü Tamer"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Hababam Sınıfı' eserinin yaratıcısı olan ünlü mizah ve toplumcu yazarımız kimdir?", opts: ["Aziz Nesin", "Rıfat Ilgaz", "Muzaffer İzgü", "Haldun Taner"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Divan edebiyatında 'Şairler Sultanı' (Sultanu'ş-Şuara) unvanıyla anılan şair kimdir?", opts: ["Fuzuli", "Baki", "Nedim", "Nefi"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kaldırımlar' ve 'Çile' şiirleriyle bilinen ünlü şair kimdir?", opts: ["Necip Fazıl Kısakürek", "Nazım Hikmet", "Yahya Kemal Beyatlı", "Faruk Nafiz Çamlıbel"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Han Duvarları' şiiriyle tanınan Beş Hececiler şairi kimdir?", opts: ["Orhan Seyfi Orhon", "Enis Behiç Koryürek", "Faruk Nafiz Çamlıbel", "Yusuf Ziya Ortaç"], a: 2 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında ilk psikolojik roman kabul edilen 'Eylül'ün yazarı kimdir?", opts: ["Mehmet Rauf", "Nabizade Nazım", "Recaizade Mahmut Ekrem", "Ahmet Rasim"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Memleketimden İnsan Manzaraları' ve 'Kuvayi Milliye Destanı' eserlerinin şairi kimdir?", opts: ["Attila İlhan", "Nazım Hikmet", "Can Yücel", "Ahmed Arif"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Hasretinden Prangalar Eskittim' adlı tek şiir kitabıyla efsaneleşen şair kimdir?", opts: ["Ahmed Arif", "Hasan Hüseyin Korkmazgil", "Enver Gökçe", "Metin Altıok"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kaşağı', 'Pembe İncili Kaftan' ve 'Bomba' hikayelerinin yazarı kimdir?", opts: ["Ömer Seyfettin", "Memduh Şevket Esendal", "Sabahattin Ali", "Tarık Buğra"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Üvercinka' ve 'Sevda Sözleri' kitaplarıyla tanınan İkinci Yeni şairi kimdir?", opts: ["Cemal Süreya", "Edip Cansever", "Turgut Uyar", "İlhan Berk"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Göğe Bakma Durağı' şiirinin şairi kimdir?", opts: ["Ece Ayhan", "Turgut Uyar", "Sezai Karakoç", "Ülkü Tamer"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Yerçekimli Karanfil' ve 'Mendilimde Kan Sesleri' şiirleriyle bilinen şair kimdir?", opts: ["Edip Cansever", "Cemal Süreya", "Oktay Rifat", "Melih Cevdet Anday"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sessiz Gemi' ve 'Süleymaniye'de Bayram Sabahı' şiirlerinin şairi kimdir?", opts: ["Ahmet Haşim", "Yahya Kemal Beyatlı", "Tevfik Fikret", "Ziya Gökalp"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Merdiven' ve 'O Belde' şiirlerinin sahibi, 'Akşam Şairi' olarak bilinen edebiyatçı kimdir?", opts: ["Ahmet Haşim", "Cenap Şahabettin", "Recaizade Mahmut Ekrem", "Abdülhak Hamit Tarhan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Anayurt Oteli' ve 'Aylak Adam' romanlarının yazarı kimdir?", opts: ["Oğuz Atay", "Yusuf Atılgan", "Ferit Edgü", "Vüs'at O. Bener"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Puslu Kıtalar Atlası' romanının yazarı kimdir?", opts: ["İhsan Oktay Anar", "Orhan Pamuk", "Hasan Ali Toptaş", "Murathan Mungan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kar', 'Benim Adım Kırmızı' ve 'Masumiyet Müzesi' romanlarının yazarı kimdir?", opts: ["Ahmet Ümit", "Orhan Pamuk", "Zülfü Livaneli", "Nedim Gürsel"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Serenad', 'Kardeşimin Hikayesi' ve 'Huzursuzluk' romanlarının yazarı kimdir?", opts: ["Zülfü Livaneli", "Can Dündar", "Sunay Akın", "Yılmaz Özdil"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Devlet Ana' ve 'Yorgun Savaşçı' romanlarının yazarı kimdir?", opts: ["Yaşar Kemal", "Kemal Tahir", "Orhan Kemal", "Tarık Buğra"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bereketli Topraklar Üzerinde' ve 'Murtaza' romanlarının yazarı kimdir?", opts: ["Orhan Kemal", "Yaşar Kemal", "Fakir Baykurt", "Talip Apaydın"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Küçük Ağa' ve 'Osmancık' adlı tarihi romanların yazarı kimdir?", opts: ["Nihal Atsız", "Tarık Buğra", "Mustafa Necati Sepetçioğlu", "Yavuz Bülent Bakiler"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bozkurtların Ölümü' ve 'Ruh Adam' romanlarının yazarı kimdir?", opts: ["Peyami Safa", "Hüseyin Nihal Atsız", "Ziya Gökalp", "Ömer Seyfettin"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Ölmeye Yatmak' ve 'Fikrimin İnce Gülü' romanlarının yazarı kimdir?", opts: ["Adalet Ağaoğlu", "Sevgi Soysal", "Füruzan", "Pınar Kür"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sevgili Arsız Ölüm' ve 'Berci Kristin Çöp Masalları' romanlarının yazarı kimdir?", opts: ["Latife Tekin", "Buket Uzuner", "Ayşe Kulin", "Elif Şafak"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Araba Sevdası' adlı ilk realist Türk romanının yazarı kimdir?", opts: ["Recaizade Mahmut Ekrem", "Samipaşazade Sezai", "Nabizade Nazım", "Şemsettin Sami"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Felatun Bey ile Rakım Efendi' romanının yazarı, 'Yazı Makinesi' lakaplı edebiyatçı kimdir?", opts: ["Ahmet Mithat Efendi", "Namık Kemal", "Şinasi", "Ziya Paşa"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında ilk yerli tiyatro eseri olan 'Şair Evlenmesi'ni kim yazmıştır?", opts: ["İbrahim Şinasi", "Namık Kemal", "Ahmet Vefik Paşa", "Ali Bey"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Divan edebiyatında 'Leyla vü Mecnun' mesnevisi ve 'Su Kasidesi' ile tanınan şair kimdir?", opts: ["Baki", "Fuzuli", "Şeyh Galip", "Nabi"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Lale Devri'nin ünlü şairi ve 'Şarkı' nazım biçiminin en büyük ustası kimdir?", opts: ["Nedim", "Nefi", "Baki", "Nabi"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Hiciv (eleştiri) şiirleriyle tanınan ve 'Siham-ı Kaza' adlı eseri yazan Divan şairi kimdir?", opts: ["Nefi", "Fuzuli", "Baki", "Şeyhi"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Divan edebiyatının son büyük temsilcisi kabul edilen ve 'Hüsn ü Aşk' mesnevisini yazan şair kimdir?", opts: ["Şeyh Galip", "Nabi", "Nedim", "Enderunlu Vasıf"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Şikayetname' adlı meşhur hiciv mektubunu ('Selam verdim rüşvet değildir diye almadılar') kim yazmıştır?", opts: ["Fuzuli", "Nefi", "Baki", "Bağdatlı Ruhi"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "13. yüzyılda yaşamış, 'Risaletü'n-Nushiyye' ve 'Divan' eserleriyle tanınan halk şairi kimdir?", opts: ["Yunus Emre", "Karacaoğlan", "Pir Sultan Abdal", "Aşık Veysel"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Dostlar Beni Hatırlasın' ve 'Uzun İnce Bir Yoldayım' dizelerinin sahibi halk ozanı kimdir?", opts: ["Aşık Veysel", "Neşet Ertaş", "Aşık Mahzuni Şerif", "Dadaloğlu"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Ferman padişahınsa dağlar bizimdir' dizeleriyle tanınan Avşar halk ozanı kimdir?", opts: ["Karacaoğlan", "Dadaloğlu", "Köroğlu", "Kaygusuz Abdal"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "17. yüzyılda Çukurova ve Toroslar'da yaşamış, güzelleme şiirleriyle ünlü aşık kimdir?", opts: ["Karacaoğlan", "Pir Sultan Abdal", "Aşık Ömer", "Erzurumlu Emrah"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Cevdet Bey ve Oğulları' ve 'Sessiz Ev' romanlarının yazarı kimdir?", opts: ["Orhan Pamuk", "Ahmet Altan", "Selim İleri", "Tahsin Yücel"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sisler Bulvarı' ve 'Ben Sana Mecburum' şiir kitaplarının yazarı kimdir?", opts: ["Attila İlhan", "Can Yücel", "Sunay Akın", "Haydar Ergülen"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sevgi Duvarı' ve 'Rengahenk' kitaplarıyla tanınan, eski Milli Eğitim Bakanı Hasan Ali Yücel'in oğlu olan şair kimdir?", opts: ["Can Yücel", "Ataol Behramoğlu", "Nihat Behram", "Refik Durbaş"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Yaşadıklarımdan Öğrendiğim Bir Şey Var' şiirinin şairi kimdir?", opts: ["Ataol Behramoğlu", "İsmet Özel", "Hilmi Yavuz", "Küçük İskender"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Erbain' ve 'Celladıma Gülümserken' kitaplarının sahibi şair kimdir?", opts: ["İsmet Özel", "Sezai Karakoç", "Cahit Zarifoğlu", "Erdem Bayazıt"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'İşaret Çocukları' ve 'Yedi Güzel Adam' eserleriyle tanınan şair kimdir?", opts: ["Cahit Zarifoğlu", "Rasim Özdenören", "Alaeddin Özdenören", "Nuri Pakdil"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Gül Yetiştiren Adam' romanının yazarı olan edebiyatçı kimdir?", opts: ["Rasim Özdenören", "Mustafa Kutlu", "Tarık Buğra", "Cemil Meriç"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bu Ülke' ve 'Mağaradakiler' adlı deneme kitaplarıyla tanınan düşünür ve yazar kimdir?", opts: ["Cemil Meriç", "Nurettin Topçu", "Peyami Safa", "Salah Birsel"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Uzun Hikaye' ve 'Yoksulluk İçimizde' eserleriyle tanınan modern hikaye ustası kimdir?", opts: ["Mustafa Kutlu", "Memduh Şevket Esendal", "Sait Faik Abasıyanık", "Haldun Taner"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında ilk epik tiyatro örneği sayılan 'Keşanlı Ali Destanı'nın yazarı kimdir?", opts: ["Haldun Taner", "Turgut Özakman", "Güngör Dilmen", "Orhan Asena"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Şu Çılgın Türkler' ve 'Diriliş: Çanakkale 1915' belgesel romanlarının yazarı kimdir?", opts: ["Turgut Özakman", "Sinan Meydan", "İlber Ortaylı", "Falih Rıfkı Atay"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Atatürk'ün yakın çevresinde bulunmuş, 'Çankaya' ve 'Zeytindağı' anı kitaplarının yazarı kimdir?", opts: ["Falih Rıfkı Atay", "Ruşen Eşref Ünaydın", "Yakup Kadri Karaosmanoğlu", "Halide Edip Adıvar"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sis' ve 'Rubab-ı Şikeste' şiirleriyle tanınan Servet-i Fünun şairi kimdir?", opts: ["Tevfik Fikret", "Cenap Şahabettin", "Süleyman Nazif", "Ali Ekrem Bolayır"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Elhan-ı Şita' (Kış Nağmeleri) adlı şiiriyle ünlü Servet-i Fünun şairi kimdir?", opts: ["Cenap Şahabettin", "Tevfik Fikret", "Ahmet Haşim", "Yahya Kemal Beyatlı"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sergüzeşt' adlı kölelik karşıtı romanın yazarı kimdir?", opts: ["Samipaşazade Sezai", "Nabizade Nazım", "Namık Kemal", "Ahmet Mithat Efendi"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Türk edebiyatında ilk köy romanı kabul edilen 'Karabibik'in yazarı kimdir?", opts: ["Nabizade Nazım", "Yakup Kadri Karaosmanoğlu", "Fakir Baykurt", "Kemal Bilbaşar"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Yılanların Öcü' ve 'Tırpan' romanlarıyla tanınan toplumcu gerçekçi yazar kimdir?", opts: ["Fakir Baykurt", "Mahmut Makal", "Talip Apaydın", "Dursun Akçam"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bizim Köy' adlı eseriyle köy edebiyatı akımını başlatan yazar kimdir?", opts: ["Mahmut Makal", "Fakir Baykurt", "Yaşar Kemal", "Orhan Kemal"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kuyucaklı Yusuf', 'İçimizdeki Şeytan' ve 'Değirmen' eserlerinin yazarı kimdir?", opts: ["Sabahattin Ali", "Refik Halit Karay", "Reşat Nuri Güntekin", "Sait Faik Abasıyanık"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Memleket Hikayeleri' ve 'Gurbet Hikayeleri' kitaplarının yazarı, 'Kirpi' takma adlı yazar kimdir?", opts: ["Refik Halit Karay", "Ömer Seyfettin", "Hüseyin Rahmi Gürpınar", "Ahmet Rasim"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Şıpsevdi', 'Gulyabani' ve 'Kuyruklu Yıldız Altında Bir İzdivaç' romanlarının yazarı kimdir?", opts: ["Hüseyin Rahmi Gürpınar", "Halit Ziya Uşaklıgil", "Ahmet Mithat Efendi", "Mehmet Rauf"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Ayaşlı ve Kiracıları' romanının yazarı olan modern durum hikayecisi kimdir?", opts: ["Memduh Şevket Esendal", "Sait Faik Abasıyanık", "Tarık Buğra", "Octay Akbal"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Fahim Bey ve Biz' ve 'Çamlıca'daki Eniştemiz' romanlarının yazarı kimdir?", opts: ["Abdülhak Şinasi Hisar", "Ahmet Hamdi Tanpınar", "Peyami Safa", "Yakup Kadri Karaosmanoğlu"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Pertev Bey'in Üç Kızı' ve 'Efsuncu Baba' eserleriyle tanınan yazar kimdir?", opts: ["Müfide Ferit Tek", "Hüseyin Rahmi Gürpınar", "Halide Nusret Zorlutuna", "Şükufe Nihal Başar"], a: 1 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Git Bahar' şiiriyle tanınan ve 'Ümmü'l-Muharrirat' (Kadın Yazarların Annesi) unvanıyla anılan şair kimdir?", opts: ["Halide Nusret Zorlutuna", "Nigâr Hanım", "Gülten Akın", "Tezer Özlü"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kestim Kara Saçlarımı' ve 'Deli Kızın Türküsü' kitaplarıyla tanınan kadın şairimiz kimdir?", opts: ["Gülten Akın", "Didem Madak", "Birhan Keskin", "Lale Müldür"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Çocukluğun Soğuk Geceleri' ve 'Yaşamın Ucuna Yolculuk' kitaplarının yazarı kimdir?", opts: ["Tezer Özlü", "Sevgi Soysal", "Tomris Uyar", "Füruzan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Parasız Yatılı' ve '47'liler' eserleriyle tanınan ünlü kadın yazarımız kimdir?", opts: ["Füruzan", "Adalet Ağaoğlu", "Nezihe Meriç", "Leyla Erbil"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Tante Rosa' ve 'Yenişehir'de Bir Öğle Vakti' romanlarının yazarı kimdir?", opts: ["Sevgi Soysal", "Pınar Kür", "Buket Uzuner", "Ayşe Kulin"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Adı: Aylin', 'Sevdalinka' ve 'Köprü' biyografik romanlarının yazarı kimdir?", opts: ["Ayşe Kulin", "Elif Şafak", "İclal Aydın", "Nermin Bezmen"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kurt Seyit ve Shura' romanının yazarı kimdir?", opts: ["Nermin Bezmen", "Ayşe Kulin", "Canan Tan", "İpek Çalışlar"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Sis ve Gece', 'Beyoğlu'nun En Güzel Abisi' ve 'Patasana' polisiye romanlarının yazarı kimdir?", opts: ["Ahmet Ümit", "Alper Canıgüz", "Emrah Serbes", "Celil Oker"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Oğullar ve Rencide Ruhlar' romanının yazarı olan çağdaş Türk edebiyatçısı kimdir?", opts: ["Alper Canıgüz", "Hakan Günday", "Murat Uyurkulak", "Barış Bıçakçı"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Kinyas ve Kayra' ve 'Daha' romanlarının yazarı kimdir?", opts: ["Hakan Günday", "Emrah Serbes", "Zülfü Livaneli", "İhsan Oktay Anar"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Gölgesizler' ve 'Bin Hüzünlü Haz' romanlarının yazarı kimdir?", opts: ["Hasan Ali Toptaş", "İhsan Oktay Anar", "Bilge Karasu", "Orhan Pamuk"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Gece' ve 'Troya'da Ölüm Vardı' eserlerinin yazarı olan modernist edebiyatçı kimdir?", opts: ["Bilge Karasu", "Ferit Edgü", "Yusuf Atılgan", "Vüs'at O. Bener"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Hakkari'de Bir Mevsim' romanının yazarı kimdir?", opts: ["Ferit Edgü", "Yaşar Kemal", "Fakir Baykurt", "Bekir Yıldız"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Zübük' ve 'Yaşar Ne Yaşar Ne Yaşamaz' eserlerinin sahibi ünlü mizah ustası kimdir?", opts: ["Aziz Nesin", "Rıfat Ilgaz", "Muzaffer İzgü", "Haldun Taner"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Zıkkımın Kökü' ve 'Ekmek Parası' kitaplarıyla tanınan mizah ve çocuk edebiyatı yazarı kimdir?", opts: ["Muzaffer İzgü", "Aziz Nesin", "Rıfat Ilgaz", "Gülten Dayıoğlu"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Garip akımının Orhan Veli ve Oktay Rifat ile birlikte üçüncü kurucu şairi kimdir?", opts: ["Melih Cevdet Anday", "Behçet Necatigil", "Cahit Külebi", "Sabahattin Kudret Aksal"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "Edebiyatımızda 'Evler Şairi' olarak bilinen ve 'Kapalı Çarşı' kitabıyla tanınan şair kimdir?", opts: ["Behçet Necatigil", "Ziya Osman Saba", "Fazıl Hüsnü Dağlarca", "Özdemir Asaf"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Lavinia' şiiriyle hafızalara kazınan ve 'Yalnızlık Paylaşılmaz' kitabının sahibi şair kimdir?", opts: ["Özdemir Asaf", "Cemal Süreya", "Ümit Yaşar Oğuzcan", "Attila İlhan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Çocuk ve Allah' ve 'Üç Şehitler Destanı' eserlerinin sahibi, 'Türkçem Benim Ses Bayrağım' diyen şair kimdir?", opts: ["Fazıl Hüsnü Dağlarca", "Cahit Külebi", "Arif Nihat Asya", "Orhan Şaik Gökyay"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bayrak' şiirinin şairi ve 'Bayrak Şairi' unvanıyla tanınan edebiyatçımız kimdir?", opts: ["Arif Nihat Asya", "Orhan Şaik Gökyay", "Ziya Gökalp", "Mehmet Emin Yurdakul"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bu Vatan Kimin?' şiiriyle tanınan şair ve edebiyat araştırmacısı kimdir?", opts: ["Orhan Şaik Gökyay", "Faruk Nafiz Çamlıbel", "Kemalettin Kamu", "Ömer Bedrettin Uşaklı"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Bingöl Çobanları' şiiriyle tanınan 'Gurbet Şairi' kimdir?", opts: ["Kemalettin Kamu", "Ömer Bedrettin Uşaklı", "Ahmet Kutsi Tecer", "Necmettin Halil Onan"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Orda Bir Köy Var Uzakta' şiirinin yazarı ve Aşık Veysel'i edebiyat dünyasına tanıtan şair kimdir?", opts: ["Ahmet Kutsi Tecer", "Behçet Kemal Çağlar", "İbrahim Alaettin Gövsa", "Halit Fahri Ozansoy"], a: 0 },
    { cat: "📚 Türk Edebiyatı & Şairler", q: "'Fahriye Abla' ve 'Olvido' şiirleriyle tanınan Cumhuriyet dönemi şairi kimdir?", opts: ["Ahmet Muhip Dıranas", "Cahit Sıtkı Tarancı", "Ziya Osman Saba", "Bedri Rahmi Eyüboğlu"], a: 0 },

        //🏳️ Dünya Başkentleri & Bayraklar
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Avustralya'nın başkenti neresidir?", opts: ["Sidney", "Melbourne", "Kanberra", "Perth"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kanada'nın başkenti neresidir?", opts: ["Toronto", "Vancouver", "Montreal", "Ottava"], a: 3 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Brezilya'nın başkenti neresidir?", opts: ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Salvador"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "İsviçre'nin fiili başkenti (federal şehri) neresidir?", opts: ["Zürih", "Cenevre", "Bern", "Basel"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Yeni Zelanda'nın başkenti neresidir?", opts: ["Auckland", "Wellington", "Christchurch", "Hamilton"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Fas'ın başkenti neresidir?", opts: ["Kazablanka", "Marakeş", "Rabat", "Fes"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Güney Afrika Cumhuriyeti'nin idari (yürütme) başkenti neresidir?", opts: ["Cape Town", "Johannesburg", "Pretoria", "Durban"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kazakistan'ın başkenti neresidir?", opts: ["Almatı", "Astana", "Çimkent", "Aktau"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Pakistan'ın başkenti neresidir?", opts: ["Karaçi", "Lahor", "İslamabad", "Peşaver"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Nijerya'nın başkenti neresidir?", opts: ["Lagos", "Abuja", "Kano", "Ibadan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağı dikdörtgen veya kare olmayıp iki üçgenden oluşan tek ülke hangisidir?", opts: ["Bhutan", "Nepal", "Sri Lanka", "Maldivler"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağının ön ve arka yüzü birbirinden farklı olan tek ülke hangisidir?", opts: ["Paraguay", "Uruguay", "Bolivya", "Ekvador"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında sedir ağacı figürü bulunan Orta Doğu ülkesi hangisidir?", opts: ["Ürdün", "Lübnan", "Suriye", "Umman"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında dünyanın en büyük dini anıtlarından biri olan Angkor Wat tapınağı bulunan ülke hangisidir?", opts: ["Tayland", "Laos", "Kamboçya", "Vietnam"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kare şeklinde bayrağa sahip iki ülkeden biri Vatikan, diğeri hangisidir?", opts: ["Monako", "İsviçre", "Lihtenştayn", "San Marino"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında beyaz zemin üzerinde kırmızı bir daire (güneş diski) bulunan ülke hangisidir?", opts: ["Güney Kore", "Japonya", "Laos", "Bangladeş"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında yeşil zemin üzerinde kırmızı bir daire bulunan ülke hangisidir?", opts: ["Bangladeş", "Palau", "Moritanya", "Cezayir"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında akçaağaç yaprağı sembolü bulunan ülke hangisidir?", opts: ["Avusturya", "Kanada", "Danimarka", "Polonya"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Arjantin'in başkenti neresidir?", opts: ["Santiago", "Montevideo", "Buenos Aires", "Lima"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Şili'nin başkenti neresidir?", opts: ["Santiago", "Bogota", "Quito", "Asuncion"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kolombiya'nın başkenti neresidir?", opts: ["Caracas", "Bogota", "Medellin", "Cali"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Peru'nun başkenti neresidir?", opts: ["Cusco", "Lima", "La Paz", "Quito"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "İzlanda'nın başkenti neresidir?", opts: ["Oslo", "Helsinki", "Reykjavik", "Tallinn"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Estonya'nın başkenti neresidir?", opts: ["Riga", "Vilnius", "Tallinn", "Minsk"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Letonya'nın başkenti neresidir?", opts: ["Riga", "Tallinn", "Vilnius", "Kişinev"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Litvanya'nın başkenti neresidir?", opts: ["Vilnius", "Riga", "Varşova", "Bratislava"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Slovakya'nın başkenti neresidir?", opts: ["Ljubljana", "Bratislava", "Zagreb", "Belgrad"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Slovenya'nın başkenti neresidir?", opts: ["Zagreb", "Saraybosna", "Ljubljana", "Üsküp"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağının ortasında kaktüs üzerinde yılan yiyen bir kartal tasviri bulunan ülke hangisidir?", opts: ["İspanya", "Meksika", "Arjantin", "Kolombiya"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Dünyanın en eski ulusal bayrağı (Dannebrog) olarak bilinen beyaz haçlı kırmızı bayrak hangi ülkeye aittir?", opts: ["İsveç", "Norveç", "Danimarka", "Finlandiya"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kuzey Makedonya'nın başkenti neresidir?", opts: ["Tiran", "Podgorica", "Üsküp", "Priştine"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Arnavutluk'un başkenti neresidir?", opts: ["Tiran", "Üsküp", "Sofya", "Bükreş"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Karadağ'ın başkenti neresidir?", opts: ["Podgorica", "Saraybosna", "Belgrad", "Zagreb"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Moldova'nın başkenti neresidir?", opts: ["Bükreş", "Kişinev", "Kiev", "Minsk"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında mavi zemin üzerinde sarı haç bulunan İskandinav ülkesi hangisidir?", opts: ["Norveç", "İsveç", "Finlandiya", "İzlanda"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında beyaz zemin üzerinde mavi haç bulunan ülke hangisidir?", opts: ["Estonya", "İskoçya", "Finlandiya", "Yunanistan"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Hangi ülkenin bayrağında 50 adet beyaz yıldız ve 13 adet kırmızı-beyaz şerit bulunur?", opts: ["Liberya", "ABD", "Malezya", "Şili"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında bir ateşli silah (AK-47) figürü bulunan tek ülke hangisidir?", opts: ["Angola", "Mozambik", "Zimbabve", "Somali"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında antik bir usturlap (gökbilim aleti) figürü bulunan ülke hangisidir?", opts: ["Portekiz", "İspanya", "Brezilya", "Arjantin"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında sarı renkte bir ejderha figürü bulunan Asya ülkesi hangisidir?", opts: ["Nepal", "Bhutan", "Moğolistan", "Laos"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında kılıç tutan sarı bir aslan figürü bulunan ada ülkesi hangisidir?", opts: ["Singapur", "Sri Lanka", "Maldivler", "Tayvan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağının merkezinde 'Yin-Yang' (Taegeuk) sembolü ve köşelerinde dört siyah trigram bulunan ülke hangisidir?", opts: ["Kuzey Kore", "Güney Kore", "Japonya", "Moğolistan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında turkuaz (gök mavisi) zemin üzerinde güneş ve süzülen bir bozkır kartalı bulunan Türk devleti hangisidir?", opts: ["Özbekistan", "Kazakistan", "Kırgızistan", "Türkmenistan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında kırmızı zemin üzerinde geleneksel çadır tepesi (tündük) ve 40 güneş ışını bulunan ülke hangisidir?", opts: ["Kırgızistan", "Tacikistan", "Azerbaycan", "Moğolistan"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında yeşil şerit üzerinde beş adet geleneksel halı motifi (göl) bulunan ülke hangisidir?", opts: ["Özbekistan", "Türkmenistan", "Kazakistan", "İran"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında sekiz köşeli yıldız ve hilal ile mavi, kırmızı, yeşil yatay şeritler bulunan ülke hangisidir?", opts: ["Azerbaycan", "Pakistan", "Tunus", "Cezayir"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında Güney Haçı takımyıldızını oluşturan yıldızlar ve sol üstte Birleşik Krallık bayrağı bulunan okyanus ülkesi hangisidir?", opts: ["Avustralya", "Fiji", "Tonga", "Tuvalu"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında mavi zemin üzerinde ülke haritasının altın sarısı silüeti ve zeytin dalları bulunan Akdeniz ülkesi hangisidir?", opts: ["Malta", "Kıbrıs Cumhuriyeti", "Yunanistan", "Karadağ"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Vietnam'ın başkenti neresidir?", opts: ["Ho Chi Minh", "Hanoi", "Da Nang", "Phnom Penh"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Tayland'ın başkenti neresidir?", opts: ["Bangkok", "Chiang Mai", "Phuket", "Vientiane"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Malezya'nın resmi başkenti neresidir?", opts: ["Putrajaya", "Kuala Lumpur", "Penang", "Johor Bahru"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Endonezya'nın mevcut başkenti neresidir?", opts: ["Bali", "Surabaya", "Cakarta", "Bandung"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Filipinler'in başkenti neresidir?", opts: ["Cebu", "Manila", "Davao", "Quezon City"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Moğolistan'ın başkenti neresidir?", opts: ["Ulan Batur", "Erdenet", "Darhan", "Astana"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Özbekistan'ın başkenti neresidir?", opts: ["Semerkant", "Buhara", "Taşkent", "Hive"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kırgızistan'ın başkenti neresidir?", opts: ["Oş", "Bişkek", "Duşanbe", "Aşkabat"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Türkmenistan'ın başkenti neresidir?", opts: ["Merv", "Aşkabat", "Türkmenbaşı", "Taşkent"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Tacikistan'ın başkenti neresidir?", opts: ["Duşanbe", "Bişkek", "Kabil", "Tiflis"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Gürcistan'ın başkenti neresidir?", opts: ["Batum", "Tiflis", "Erivan", "Bakü"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Ermenistan'ın başkenti neresidir?", opts: ["Gümrü", "Erivan", "Tiflis", "Kars"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Ürdün'ün başkenti neresidir?", opts: ["Beyrut", "Amman", "Şam", "Maskat"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Umman'ın başkenti neresidir?", opts: ["Doha", "Manama", "Maskat", "Sana"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Katar'ın başkenti neresidir?", opts: ["Abu Dabi", "Dubai", "Doha", "Kuveyt"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Birleşik Arap Emirlikleri'nin başkenti neresidir?", opts: ["Dubai", "Abu Dabi", "Şarika", "Acman"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bahreyn'in başkenti neresidir?", opts: ["Manama", "Doha", "Maskat", "Riyad"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kenya'nın başkenti neresidir?", opts: ["Mombasa", "Nairobi", "Kampala", "Addis Ababa"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Etiyopya'nın başkenti neresidir?", opts: ["Addis Ababa", "Hartum", "Mogadişu", "Asmara"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Tanzanya'nın resmi başkenti neresidir?", opts: ["Darüsselam", "Dodoma", "Zanzibar", "Arusha"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Gana'nın başkenti neresidir?", opts: ["Kumasi", "Akra", "Abidjan", "Dakar"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Senegal'in başkenti neresidir?", opts: ["Bamako", "Dakar", "Konakri", "Banjul"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Cezayir'in başkenti neresidir?", opts: ["Oran", "Tunus", "Cezayir", "Trablus"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Libya'nın başkenti neresidir?", opts: ["Bingazi", "Trablus", "Misrata", "Sirte"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Sudan'ın başkenti neresidir?", opts: ["Hartum", "Cuba", "Port Sudan", "Omdurman"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Küba'nın başkenti neresidir?", opts: ["Santiago de Cuba", "Havana", "Varadero", "San Juan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Jamaika'nın başkenti neresidir?", opts: ["Nassau", "Kingston", "Bridgetown", "Port of Spain"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Venezuela'nın başkenti neresidir?", opts: ["Maracaibo", "Caracas", "Valencia", "Quito"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Ekvador'un başkenti neresidir?", opts: ["Guayaquil", "Quito", "Cuenca", "Lima"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bolivya'nın anayasal başkenti Sucre iken hükümet merkezi (idari başkenti) neresidir?", opts: ["Santa Cruz", "La Paz", "Cochabamba", "Oruro"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Uruguay'ın başkenti neresidir?", opts: ["Asuncion", "Montevideo", "Buenos Aires", "Rosario"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Paraguay'ın başkenti neresidir?", opts: ["Asuncion", "La Paz", "Montevideo", "Cordoba"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Kosta Rika'nın başkenti neresidir?", opts: ["Panama", "San Jose", "Managua", "San Salvador"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "İrlanda'nın başkenti neresidir?", opts: ["Belfast", "Dublin", "Cork", "Galway"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "İskoçya'nın başkenti neresidir?", opts: ["Glasgow", "Edinburgh", "Aberdeen", "Dundee"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Galler'in başkenti neresidir?", opts: ["Swansea", "Cardiff", "Newport", "Bristol"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Belçika'nın başkenti neresidir?", opts: ["Anvers", "Brugge", "Brüksel", "Gent"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Hollanda'nın anayasal başkenti neresidir?", opts: ["Lahey", "Rotterdam", "Amsterdam", "Utrecht"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Çekya'nın (Çek Cumhuriyeti) başkenti neresidir?", opts: ["Brno", "Prag", "Ostrava", "Bratislava"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Macaristan'ın başkenti neresidir?", opts: ["Bükreş", "Budapeşte", "Sofya", "Varşova"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Romanya'nın başkenti neresidir?", opts: ["Budapeşte", "Kişinev", "Bükreş", "Belgrad"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Hırvatistan'ın başkenti neresidir?", opts: ["Split", "Dubrovnik", "Zagreb", "Ljubljana"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bosna-Hersek'in başkenti neresidir?", opts: ["Mostar", "Saraybosna", "Banja Luka", "Tuzla"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında yeşil, beyaz ve turuncu dikey şeritler bulunan Avrupa ülkesi hangisidir?", opts: ["İtalya", "İrlanda", "Fildişi Sahili", "Macaristan"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında kırmızı zemin üzerinde beyaz haç bulunan ve haç kolları kenarlara değmeyen ülke hangisidir?", opts: ["Danimarka", "İsviçre", "Norveç", "Tonga"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında mavi zemin üzerinde 12 adet sarı yıldız çemberi bulunan uluslararası birlik hangisidir?", opts: ["NATO", "Birleşmiş Milletler", "Avrupa Birliği", "Türk Devletleri Teşkilatı"], a: 2 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında siyah, kırmızı ve sarı yatay şeritler bulunan Avrupa ülkesi hangisidir?", opts: ["Belçika", "Almanya", "İspanya", "Romanya"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında mavi, sarı ve kırmızı dikey şeritler bulunan ve Çad bayrağıyla neredeyse birebir aynı olan Avrupa ülkesi hangisidir?", opts: ["Moldova", "Romanya", "Andorra", "Belçika"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında sol tarafta mavi dikey şerit ve beyaz yıldız, sağda üstte beyaz altta kırmızı yatay şerit bulunan Güney Amerika ülkesi hangisidir?", opts: ["Küba", "Şili", "Porto Riko", "Teksas"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında beyaz zemin üzerinde kırmızı ejderha figürü bulunan Birleşik Krallık ülkesi hangisidir?", opts: ["İskoçya", "Galler", "Kuzey İrlanda", "İngiltere"], a: 1 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağında ortasında sarı güneş ve 24 kollu lacivert çark (Ashoka Çakrası) bulunan ülke hangisidir?", opts: ["Hindistan", "Nepal", "Bangladeş", "Sri Lanka"], a: 0 },
    { cat: "🏳️ Dünya Başkentleri & Bayraklar", q: "Bayrağının tamamen tek renkten (yeşil) oluştuğu dönemiyle bilinen, günümüzde kırmızı-siyah-yeşil bayrak kullanan ülke hangisidir?", opts: ["Libya", "Suudi Arabistan", "Moritanya", "Nijerya"], a: 0 },

        //💡 İcatlar & Mucitler
    { cat: "💡 İcatlar & Mucitler", q: "Telefonun patentini alarak ticari olarak geliştiren mucit kimdir?", opts: ["Nikola Tesla", "Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Uzun ömürlü ticari akkor ampulü geliştiren ve fonografı icat eden mucit kimdir?", opts: ["Thomas Edison", "Nikola Tesla", "George Westinghouse", "Benjamin Franklin"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Alternatif akım (AC) elektrik sistemini ve Tesla bobinini geliştiren mucit kimdir?", opts: ["Michael Faraday", "Nikola Tesla", "Alessandro Volta", "Andre-Marie Ampere"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern hareketli metal harflerle çalışan matbaayı Avrupa'da icat eden kişi kimdir?", opts: ["Johannes Gutenberg", "Leonardo da Vinci", "Galileo Galilei", "Francis Bacon"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Penisilini tesadüfen keşfederek tıp dünyasında antibiyotik çağını başlatan bilim insanı kimdir?", opts: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Edward Jenner"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk motorlu ve kontrollü uçağı 1903 yılında uçuran kardeşler kimlerdir?", opts: ["Montgolfier Kardeşler", "Lumiere Kardeşler", "Wright Kardeşler", "Grimm Kardeşler"], a: 2 },
    { cat: "💡 İcatlar & Mucitler", q: "Radyo dalgalarıyla uzun mesafeli kablosuz telgraf iletişimini geliştiren İtalyan mucit kimdir?", opts: ["Enrico Fermi", "Guglielmo Marconi", "Antonio Meucci", "Evangelista Torricelli"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Dünya Çapında Ağ (World Wide Web - WWW) sistemini 1989'da CERN'de icat eden bilim insanı kimdir?", opts: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Vint Cerf"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Dinamiti icat eden ve servetini kendi adını taşıyan bilim-barış ödüllerine bağışlayan mucit kimdir?", opts: ["Alfred Nobel", "Dmitri Mendeleyev", "Antoine Lavoisier", "Robert Boyle"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "X-ışınlarını (röntgen ışınlarını) 1895 yılında keşfeden Alman fizikçi kimdir?", opts: ["Max Planck", "Wilhelm Conrad Röntgen", "Werner Heisenberg", "Heinrich Hertz"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk pratik buhar makinesini geliştirerek Sanayi Devrimi'nin önünü açan İskoç mühendis kimdir?", opts: ["James Watt", "George Stephenson", "Richard Trevithick", "Isambard Kingdom Brunel"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Sinematograf cihazını icat ederek sinema tarihini başlatan Fransız kardeşler kimlerdir?", opts: ["Wright Kardeşler", "Lumiere Kardeşler", "Montgolfier Kardeşler", "Warner Kardeşler"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk sıcak hava balonunu 1783 yılında uçuran Fransız mucitler kimlerdir?", opts: ["Montgolfier Kardeşler", "Lumiere Kardeşler", "Jacques Charles", "Henri Giffard"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Televizyonun mekanik ve erken dönem elektronik sistemlerini icat eden İskoç mühendis kimdir?", opts: ["Philo Farnsworth", "John Logie Baird", "Vladimir Zworykin", "Guglielmo Marconi"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk elektrik pilini (Voltaik pil) 1800 yılında icat eden İtalyan fizikçi kimdir?", opts: ["Luigi Galvani", "Alessandro Volta", "Andre-Marie Ampere", "Georg Ohm"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Paratoneri (yıldırımsavar) icat eden Amerikalı devlet adamı ve bilim insanı kimdir?", opts: ["Thomas Jefferson", "Benjamin Franklin", "Samuel Morse", "Eli Whitney"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Telgrafı geliştiren ve nokta-çizgi tabanlı haberleşme alfabesini oluşturan mucit kimdir?", opts: ["Samuel Morse", "Alexander Graham Bell", "Heinrich Hertz", "Charles Wheatstone"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kuduz aşısını ve pastörizasyon yöntemini geliştiren Fransız mikrobiyolog kimdir?", opts: ["Louis Pasteur", "Robert Koch", "Alexander Fleming", "Joseph Lister"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Çiçek aşısını geliştirerek modern immünolojinin kurucusu sayılan İngiliz hekim kimdir?", opts: ["Edward Jenner", "Jonas Salk", "Albert Sabin", "John Snow"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Radyum ve polonyum elementlerini keşfeden, iki farklı bilim dalında Nobel kazanan bilim insanı kimdir?", opts: ["Marie Curie", "Lise Meitner", "Rosalind Franklin", "Irene Joliot-Curie"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Periyodik tabloyu elementlerin atom ağırlıklarına göre düzenleyen Rus kimyager kimdir?", opts: ["Dmitri Mendeleyev", "Mikhail Lomonosov", "Ivan Pavlov", "Aleksandr Butlerov"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern stetoskopu 1816 yılında icat eden Fransız hekim kimdir?", opts: ["Rene Laennec", "Ambroise Pare", "Claude Bernard", "Jean-Martin Charcot"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk başarılı dizel motoru icat eden Alman mühendis kimdir?", opts: ["Karl Benz", "Rudolf Diesel", "Gottlieb Daimler", "Nikolaus Otto"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İçten yanmalı motora sahip ilk modern otomobilin (Benz Patent-Motorwagen) patentini alan mucit kimdir?", opts: ["Henry Ford", "Karl Benz", "Ferdinand Porsche", "Wilhelm Maybach"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Otomotiv üretiminde yürüyen montaj hattı sistemini yaygınlaştırarak seri üretimi devrimleştiren sanayici kimdir?", opts: ["Henry Ford", "Walter Chrysler", "Louis Chevrolet", "Enzo Ferrari"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kağıdı ağaç kabuğu, kenevir ve paçavra liflerinden üreterek ilk kez sistemleştiren Çinli saray görevlisi kimdir?", opts: ["Cai Lun", "Bi Sheng", "Shen Kuo", "Zhang Heng"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Barometre (hava basıncı ölçer) cihazını icat eden İtalyan fizikçi ve matematikçi kimdir?", opts: ["Evangelista Torricelli", "Galileo Galilei", "Blaise Pascal", "Daniel Gabriel Fahrenheit"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Teleskobu gökyüzü gözlemleri için geliştirip Jüpiter'in dört büyük uydusunu keşfeden bilim insanı kimdir?", opts: ["Johannes Kepler", "Galileo Galilei", "Nikolas Kopernik", "Tycho Brahe"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Mekanik hesap makinesi 'Pascaline'i icat eden Fransız matematikçi ve filozof kimdir?", opts: ["Rene Descartes", "Blaise Pascal", "Pierre de Fermat", "Gottfried Leibniz"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern bilgisayar biliminin kurucularından sayılan ve Enigma şifresini kıran İngiliz matematikçi kimdir?", opts: ["Charles Babbage", "Alan Turing", "John von Neumann", "Ada Lovelace"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk mekanik bilgisayar tasarımını (Fark Makinesi ve Analitik Makine) yapan İngiliz mucit kimdir?", opts: ["Charles Babbage", "Alan Turing", "George Boole", "konrad Zuse"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Charles Babbage'ın Analitik Makinesi için yazdığı algoritmalarla dünyanın ilk bilgisayar programcısı kabul edilen kişi kimdir?", opts: ["Grace Hopper", "Ada Lovelace", "Hedy Lamarr", "Katherine Johnson"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Günümüzdeki Wi-Fi, GPS ve Bluetooth teknolojilerinin temelini oluşturan 'frekans atlamalı yayılı spektrum' sisteminin mucidi olan ünlü oyuncu kimdir?", opts: ["Audrey Hepburn", "Hedy Lamarr", "Grace Kelly", "Marilyn Monroe"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Braille alfabesini (görme engelliler için kabartma yazı sistemi) icat eden Fransız eğitimci kimdir?", opts: ["Louis Braille", "Valentin Hauy", "Charles-Michel de l'Epee", "Jean Itard"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İnsülin hormonunu keşfederek diyabet tedavisinde devrim yaratan ve Nobel kazanan Kanadalı bilim insanı kimdir?", opts: ["Frederick Banting", "Jonas Salk", "Paul Ehrlich", "Selman Waksman"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Çocuk felci (polio) aşısını geliştiren ve patentini almayarak insanlığa bağışlayan Amerikalı virolog kimdir?", opts: ["Jonas Salk", "Albert Sabin", "Edward Jenner", "Robert Koch"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Elektromanyetik indüksiyonu keşfeden ve ilk elektrik motoru ile dinamonun temellerini atan İngiliz bilim insanı kimdir?", opts: ["Michael Faraday", "James Clerk Maxwell", "Lord Kelvin", "Joseph Henry"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Cıvalı termometreyi icat eden ve kendi adıyla anılan sıcaklık ölçeğini geliştiren fizikçi kimdir?", opts: ["Anders Celsius", "Daniel Gabriel Fahrenheit", "Lord Kelvin", "Rene Reaumur"], a: 1 },
    { cat: "💡 İcatlar & Mucitler", q: "Suyun donma ve kaynama noktalarını baz alan 100 derecelik sıcaklık ölçeğini geliştiren İsveçli astronom kimdir?", opts: ["Anders Celsius", "Carl Linnaeus", "Tycho Brahe", "Johannes Kepler"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Bifokal (çift odaklı) gözlüğü icat eden Amerikalı mucit ve devlet adamı kimdir?", opts: ["Benjamin Franklin", "Thomas Jefferson", "Roger Bacon", "Salvino D'Armate"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Güvenlikli asansör fren sistemini icat ederek gökdelenlerin inşasını mümkün kılan Amerikalı mucit kimdir?", opts: ["Elisha Otis", "George Pullman", "Peter Cooper", "Henry Bessemer"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Çeliğin ucuz ve seri üretimini sağlayan 'Bessemer Yöntemi'ni icat eden İngiliz mühendis kimdir?", opts: ["Henry Bessemer", "Andrew Carnegie", "Isambard Kingdom Brunel", "Thomas Newcomen"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Tek kullanımlık tıraş bıçağını icat ederek kişisel bakım sektörünü değiştiren Amerikalı girişimci kimdir?", opts: ["King Camp Gillette", "Remington", "Schick", "Wilkinson"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kevlar adlı kurşun geçirmez ve yüksek dayanımlı sentetik lifi icat eden Amerikalı kimyager kimdir?", opts: ["Stephanie Kwolek", "Marie Curie", "Dorothy Hodgkin", "Rosalind Franklin"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Bulaşık makinesinin ilk pratik ve ticari versiyonunu icat eden Amerikalı kadın mucit kimdir?", opts: ["Josephine Cochrane", "Mary Anderson", "Margaret Knight", "Sarah Boone"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Otomobil ön cam sileceğini 1903 yılında icat edip patentini alan mucit kimdir?", opts: ["Mary Anderson", "Bertha Benz", "Hedy Lamarr", "Ada Lovelace"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Düz tabanlı kese kağıdını katlayıp yapıştıran makineyi icat eden Amerikalı kadın mucit kimdir?", opts: ["Margaret Knight", "Josephine Cochrane", "Beulah Louise Henry", "Marion Donovan"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Mikrodalga fırını radar tüpleri üzerinde çalışırken cebindeki çikolatanın erimesiyle tesadüfen icat eden mühendis kimdir?", opts: ["Percy Spencer", "Willis Carrier", "Clarence Birdseye", "Charles Kettering"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern elektrikli klimayı 1902 yılında matbaadaki nemi kontrol etmek amacıyla icat eden mühendis kimdir?", opts: ["Willis Carrier", "Percy Spencer", "Thomas Midgley", "Jacob Perkins"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Hızlı dondurma yöntemini geliştirerek dondurulmuş gıda endüstrisinin kurucusu sayılan mucit kimdir?", opts: ["Clarence Birdseye", "Nicolas Appert", "Louis Pasteur", "Gail Borden"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Konserveleme yöntemini Napolyon orduları için geliştiren Fransız mucit kimdir?", opts: ["Nicolas Appert", "Louis Pasteur", "Peter Durand", "John Mason"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Tükenmez kalemin modern ve sızdırmaz versiyonunu icat eden Macar gazeteci kimdir?", opts: ["Laszlo Biro", "Lewis Waterman", "John Loud", "Marcel Bich"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Cırt cırt (Velcro) bandını doğadaki dulavratotu dikenlerinin köpeğinin tüylerine yapışmasından esinlenerek icat eden İsviçreli mühendis kimdir?", opts: ["George de Mestral", "Whitcomb Judson", "Gideon Sundback", "Wallace Carothers"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern fermuarı geliştirerek giyim endüstrisinde yaygınlaştıran İsveç asıllı mühendis kimdir?", opts: ["Gideon Sundback", "Elias Howe", "Isaac Singer", "Levi Strauss"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Naylonu (ilk tam sentetik polimer lifi) 1935 yılında DuPont laboratuvarlarında icat eden kimyager kimdir?", opts: ["Wallace Carothers", "Leo Baekeland", "Charles Goodyear", "Roy Plunkett"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kauçuğun kükürtle ısıtılarak dayanıklı hale getirilmesi (vulkanizasyon) işlemini keşfeden mucit kimdir?", opts: ["Charles Goodyear", "John Boyd Dunlop", "Andre Michelin", "Harvey Firestone"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Havalı (pnömatik) bisiklet ve araç lastiğini icat eden İskoç veteriner ve mucit kimdir?", opts: ["John Boyd Dunlop", "Charles Goodyear", "Robert William Thomson", "Edouard Michelin"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Bakalit adı verilen ilk tam sentetik plastiği icat ederek plastik çağını başlatan Belçikalı kimyager kimdir?", opts: ["Leo Baekeland", "Wallace Carothers", "Alexander Parkes", "John Wesley Hyatt"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Teflon (politetrafloroetilen) maddesini 1938 yılında tesadüfen keşfeden kimyager kimdir?", opts: ["Roy Plunkett", "Stephanie Kwolek", "Leo Baekeland", "Spencer Silver"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Post-it yapışkanlı not kağıtlarının zayıf yapıştırıcısını bulan 3M bilim insanı kimdir?", opts: ["Spencer Silver", "Arthur Fry", "Walter Hunt", "Chester Carlson"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kserografi (fotokopi) teknolojisini icat eden Amerikalı fizikçi ve mucit kimdir?", opts: ["Chester Carlson", "Edwin Land", "George Eastman", "Steven Sasson"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Rulo filmi icat ederek ve Kodak markasını kurarak fotoğrafçılığı herkes için erişilebilir kılan girişimci kimdir?", opts: ["George Eastman", "Louis Daguerre", "Nicephore Niepce", "Edwin Land"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Anında fotoğraf basan Polaroid kamerayı icat eden Amerikalı bilim insanı kimdir?", opts: ["Edwin Land", "George Eastman", "Steven Sasson", "William Henry Fox Talbot"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk taşınabilir dijital fotoğraf makinesini 1975 yılında Kodak'ta icat eden mühendis kimdir?", opts: ["Steven Sasson", "George Eastman", "Willard Boyle", "George Smith"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Çengelli iğneyi 1849 yılında icat eden ve patent haklarını borçlarını ödemek için çok ucuza satan Amerikalı mucit kimdir?", opts: ["Walter Hunt", "Elias Howe", "Isaac Singer", "Levi Strauss"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Dikiş makinesinin ayak pedallı ve ev tipi ticari modelini yaygınlaştıran Amerikalı mucit ve iş insanı kimdir?", opts: ["Isaac Singer", "Elias Howe", "Barthelemy Thimonnier", "Walter Hunt"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Radyo dalgalarının varlığını deneysel olarak kanıtlayan ve frekans birimine adı verilen Alman fizikçi kimdir?", opts: ["Heinrich Hertz", "James Clerk Maxwell", "Guglielmo Marconi", "Nikola Tesla"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Elektronik posta (E-posta) sistemini 1971 yılında ARPANET üzerinde icat eden ve '@' işaretini adreslerde kullanan mühendis kimdir?", opts: ["Ray Tomlinson", "Tim Berners-Lee", "Vint Cerf", "Bob Kahn"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Bilgisayar faresini (mouse) 1960'larda ahşap bir kasayla icat eden Amerikalı mühendis kimdir?", opts: ["Douglas Engelbart", "Steve Wozniak", "Bill Atkinson", "Alan Kay"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk ticari mikroişlemci olan Intel 4004'ün baş tasarımcılarından biri olan İtalyan fizikçi ve mühendis kimdir?", opts: ["Federico Faggin", "Gordon Moore", "Robert Noyce", "Andrew Grove"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Entegre devreyi (mikroçip) bağımsız olarak icat edip 2000 yılında Nobel Fizik Ödülü kazanan mühendis kimdir?", opts: ["Jack Kilby", "William Shockley", "John Bardeen", "Walter Brattain"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern lazer (LASER) cihazını 1960 yılında çalıştıran Amerikalı fizikçi kimdir?", opts: ["Theodore Maiman", "Charles Townes", "Arthur Schawlow", "Gordon Gould"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "LED (Işık Yayan Diyot) teknolojisinin görünür kırmızı ışık yayan ilk pratik versiyonunu 1962'de icat eden mühendis kimdir?", opts: ["Nick Holonyak", "Shuji Nakamura", "Isamu Akasaki", "Hiroshi Amano"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Yüksek parlaklıklı mavi LED'i icat ederek beyaz LED aydınlatmanın ve modern ekranların önünü açan Japon mühendis kimdir?", opts: ["Shuji Nakamura", "Nick Holonyak", "Jun-ichi Nishizawa", "Satoshi Omura"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Akıllı telefonlarda yaygın kullanılan kapasitif dokunmatik ekran teknolojisinin öncülerinden olan İngiliz mühendis kimdir?", opts: ["E.A. Johnson", "Douglas Engelbart", "Sam Hurst", "Wayne Westerman"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Karekod (QR Code) sistemini 1994 yılında otomotiv parçalarını hızlı takip etmek için icat eden Japon mühendis kimdir?", opts: ["Masahiro Hara", "Norman Joseph Woodland", "Bernard Silver", "Yoshiro Nakamatsu"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Barkod teknolojisinin mucidi olan Amerikalı mühendis kimdir?", opts: ["Norman Joseph Woodland", "Masahiro Hara", "Herman Hollerith", "George Laurer"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk çalışan helikopter tasarımlarından birini (VS-300) geliştirerek modern helikopter endüstrisinin öncüsü olan mucit kimdir?", opts: ["Igor Sikorsky", "Paul Cornu", "Heinrich Focke", "Juan de la Cierva"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Jet motorunu İngiltere'de icat eden havacılık mühendisi kimdir?", opts: ["Frank Whittle", "Hans von Ohain", "Wernher von Braun", "Chuck Yeager"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Modern sıvı yakıtlı roketi 1926 yılında fırlatarak uzay çağının temelini atan Amerikalı fizikçi kimdir?", opts: ["Robert Goddard", "Konstantin Tsiolkovsky", "Hermann Oberth", "Sergey Korolyov"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Denizaltı periskopunun ve denizaltı mühendisliğinin gelişiminde kilit rol oynayan, ilk modern denizaltıyı ABD Donanması'na tasarlayan mucit kimdir?", opts: ["John Philip Holland", "Cornelis Drebbel", "David Bushnell", "Robert Fulton"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk ticari açıdan başarılı buharlı gemiyi (Clermont) inşa eden Amerikalı mühendis kimdir?", opts: ["Robert Fulton", "James Watt", "Isambard Kingdom Brunel", "John Fitch"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Buharlı lokomotifi geliştirerek ilk halka açık demiryolu hattını kuran İngiliz mühendis kimdir?", opts: ["George Stephenson", "Richard Trevithick", "James Watt", "Rudolf Diesel"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Üç noktalı emniyet kemerini 1959 yılında Volvo için icat eden ve patentini tüm otomobil üreticilerine ücretsiz açan İsveçli mühendis kimdir?", opts: ["Nils Bohlin", "Bela Barenyi", "Preston Tucker", "Henry Ford"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Trafik ışığının sarı (kehribar) uyarı ışığını da içeren üç renkli modern versiyonunu icat eden Amerikalı mucit kimdir?", opts: ["Garrett Morgan", "J.P. Knight", "Lester Wire", "William Potts"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk mekanik metronomu geliştirip patentini alan Alman mucit kimdir?", opts: ["Johann Nepomuk Maelzel", "Dietrich Nikolaus Winkel", "Bartolomeo Cristofori", "Adolphe Sax"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Piyanoyu (gravicembalo col piano e forte) 1700 yılı civarında Floransa'da icat eden İtalyan enstrüman yapımcısı kimdir?", opts: ["Bartolomeo Cristofori", "Antonio Stradivari", "Giuseppe Guarneri", "Nicola Amati"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Saksafon müzik aletini 1840'larda icat eden Belçikalı enstrüman yapımcısı kimdir?", opts: ["Adolphe Sax", "Theobald Boehm", "Antoine Courtois", "Francois Buffet"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk ticari elektro gitarı (Rickenbacker Frying Pan) ve manyetik alıcıyı geliştiren mucit kimdir?", opts: ["George Beauchamp", "Les Paul", "Leo Fender", "Orville Gibson"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Pusulanın denizcilikte yön bulma amacıyla kullanılmasını sağlayan manyetik iğne prensibi ilk olarak hangi uygarlıkta icat edilmiştir?", opts: ["Antik Çin", "Antik Yunan", "Fenike", "Antik Mısır"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Jiroskop (cayroskop) cihazını 1852 yılında Dünya'nın dönüşünü göstermek için icat eden Fransız fizikçi kimdir?", opts: ["Leon Foucault", "Blaise Pascal", "Pierre-Simon Laplace", "Joseph-Louis Lagrange"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Sarkaçlı saati 1656 yılında icat eden Hollandalı bilim insanı kimdir?", opts: ["Christiaan Huygens", "Galileo Galilei", "Antonie van Leeuwenhoek", "Robert Hooke"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Geliştirdiği yüksek büyütmeli basit mikroskoplarla bakterileri ve tek hücreli canlıları ilk kez gözlemleyen Hollandalı bilim insanı kimdir?", opts: ["Antonie van Leeuwenhoek", "Robert Hooke", "Zacharias Janssen", "Louis Pasteur"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Kendi yaptığı bileşik mikroskopla şişe mantarını inceleyerek 'hücre' (cell) terimini ilk kez kullanan İngiliz bilim insanı kimdir?", opts: ["Robert Hooke", "Antonie van Leeuwenhoek", "Matthias Schleiden", "Theodor Schwann"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Güneş enerjisiyle çalışan ilk pratik silikon fotovoltaik pili 1954'te Bell Laboratuvarları'nda icat eden bilim insanlarından biri kimdir?", opts: ["Daryl Chapin", "Edmond Becquerel", "Charles Fritts", "Albert Einstein"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İnsan yapımı ilk uydu olan ve 1957'de uzaya fırlatılan 'Sputnik 1' projesinin baş tasarımcısı olan Sovyet roket mühendisi kimdir?", opts: ["Sergey Korolyov", "Yuri Gagarin", "Valentin Glushko", "Mikhail Tikhonravov"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "İlk ev tipi video oyun konsolu olan 'Magnavox Odyssey'i icat eden ve 'Video Oyunlarının Babası' olarak bilinen mühendis kimdir?", opts: ["Ralph Baer", "Nolan Bushnell", "Shigeru Miyamoto", "Gunpei Yokoi"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Otomatik para çekme makinesinin (ATM) ilk örneklerinden birini 1967'de Londra'da kuran İskoç mucit kimdir?", opts: ["John Shepherd-Barron", "Luther Simjian", "Don Wetzel", "James Goodfellow"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "12. yüzyılda Artuklu Sarayı'nda yaşamış, otomatik su saatleri, robotik düzenekler ve krank milinin öncüsü kabul edilen Müslüman mucit kimdir?", opts: ["El-Cezeri", "İbn-i Heysem", "Takiyüddin", "Biruni"], a: 0 },
    { cat: "💡 İcatlar & Mucitler", q: "Optik biliminin kurucusu sayılan ve karanlık oda (camera obscura) düzeneğiyle ışığın doğrusal yayılımını kanıtlayan bilim insanı kimdir?", opts: ["İbn-i Heysem", "İbn-i Sina", "El-Harezmi", "Farabi"], a: 0 },

       //🍲 Türk Mutfağı & Yöresel Kültür
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "UNESCO Yaratıcı Şehirler Ağı'na gastronomi alanında Türkiye'den dahil edilen ilk ilimiz hangisidir?", opts: ["Hatay", "Gaziantep", "Afyonkarahisar", "Şanlıurfa"], a: 1 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kuzu eti, patlıcan, domates ve sarımsakla hazırlanan, adını Sultan Abdülaziz'den aldığı rivayet edilen meşhur Osmanlı yemeği hangisidir?", opts: ["Hünkarbeğendi", "İmam Bayıldı", "Ali Nazik", "Tas Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Edirne mutfağıyla özdeşleşen ve özel tavasında ince yaprak şeklinde kızartılan ünlü sakatat yemeği hangisidir?", opts: ["Arnavut Ciğeri", "Tava Ciğeri", "Kokoreç", "Şırdan"], a: 1 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kayseri mutfağının dünyaca ünlü lezzeti olan mantının klasik sunumunda bir kaşığa kaç adet sığması makbul sayılır?", opts: ["15", "25", "40", "60"], a: 2 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bursa mutfağıyla özdeşleşen, altına pide doğranıp üzerine domates sosu ve kızgın tereyağı dökülen ünlü kebap hangisidir?", opts: ["Cağ Kebabı", "İskender Kebabı", "Beyti Kebabı", "Tepsi Kebabı"], a: 1 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Erzurum yöresine ait olan, kuzu etinin yatay şişe geçirilerek odun ateşinde pişirilmesiyle yapılan meşhur kebap hangisidir?", opts: ["Cağ Kebabı", "Büryan Kebabı", "Orman Kebabı", "Çökertme Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Siirt ve Bitlis yöreleriyle özdeşleşen, yerin altında açılan özel tandır kuyularında buharla pişirilen kuzu eti yemeği hangisidir?", opts: ["Büryan Kebabı", "Testi Kebabı", "Kuyu Kebabı", "Tandır Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Yozgat ve Kapadokya yöresiyle özdeşleşen, toprak kap içinde ağzı hamurla kapatılarak pişirilen ve kırarak servis edilen yemek hangisidir?", opts: ["Testi Kebabı", "Çömlek Fasulyesi", "Güveç", "Tandır"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Hatay mutfağına özgü, tuzsuz özel peynir ve tel kadayıfla yapılan şerbetli sıcak tatlı hangisidir?", opts: ["Künefe", "Katmer", "Şıllık Tatlısı", "Kadayıf Dolması"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep mutfağının vazgeçilmezi olan, ince açılmış hamurun içine kaymak ve Antep fıstığı konularak fırınlanan kahvaltılık tatlı hangisidir?", opts: ["Katmer", "Baklava", "Şöbiyet", "Billuriye"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Karadeniz mutfağında mısır unu, tereyağı ve yöresel peynirle (kolot veya telli peynir) yapılan ünlü lezzet hangisidir?", opts: ["Mıhlama (Kuymak)", "Kaygana", "Turşu Kavurması", "Laz Böreği"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Adı 'börek' olmasına rağmen aslında ince yufkaların arasına muhallebi konularak şerbetlenen Doğu Karadeniz tatlısı hangisidir?", opts: ["Laz Böreği", "Pepeçura", "Hamsiköy Sütlacı", "Kömbe"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Trabzon'un Maçka ilçesiyle özdeşleşen ve coğrafi işaret tescili bulunan meşhur sütlü tatlı hangisidir?", opts: ["Hamsiköy Sütlacı", "Kazandibi", "Tavukgöğsü", "Keşkül"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "İzmir mutfağıyla özdeşleşen, mayalı hamurun kızgın yağda kızartılıp şerbete batırılmasıyla yapılan sokak tatlısı hangisidir?", opts: ["İzmir Lokması", "Tulumba", "Şambali", "Kemalpaşa"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "İzmir'e özgü, tahinli veya peynirli harçla hazırlanan ve genellikle haşlanmış yumurta ile tüketilen hamur işi hangisidir?", opts: ["Boyoz", "Gevrek", "Kumru", "Çiğdem"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bursa'nın Mustafakemalpaşa ilçesiyle özdeşleşen, taze peynirle hazırlanan ve şerbette kaynatılan tatlı hangisidir?", opts: ["Kemalpaşa Tatlısı", "Höşmerim", "Dilber Dudağı", "Kalburabastı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Balıkesir ve Çanakkale yöresiyle özdeşleşen, taze tuzsuz peynir, irmik ve şekerle yapılan geleneksel tatlı hangisidir?", opts: ["Höşmerim", "Peynir Helvası", "Hayrabolu Tatlısı", "Zerde"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Tekirdağ'ın Hayrabolu ilçesine özgü olan ve üzerine tahin ile fındık dökülerek servis edilen peynir tatlısı hangisidir?", opts: ["Hayrabolu Tatlısı", "Peynir Helvası", "Edirne Badem Ezmesi", "Kavala Kurabiyesi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Muğla'nın Bodrum yöresiyle özdeşleşen, kibrit çöpü inceliğinde kızartılmış patates üzerine yoğurt ve bonfile eti konularak yapılan yemek hangisidir?", opts: ["Çökertme Kebabı", "Kilis Tava", "Orman Kebabı", "Beyti"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kahramanmaraş'ın dünyaca ünlü dondurmasına o eşsiz kıvamını ve uzama özelliğini veren temel doğal bileşen nedir?", opts: ["Salep ve keçi sütü", "Manda sütü ve damla sakızı", "Nişasta ve kaymak", "Kestane unu ve bal"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Şanlıurfa mutfağıyla özdeşleşen, ince krep hamurunun arasına ceviz konulup üzerine sıcak şerbet dökülerek yapılan tatlı hangisidir?", opts: ["Şıllık Tatlısı", "Taş Kadayıf", "Cezerye", "Kerebiç"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Mersin mutfağına özgü olan, irmikli hamurun içine fıstık veya ceviz doldurulup üzerine çöven otu köpüğü (kaymak) ile servis edilen tatlı hangisidir?", opts: ["Kerebiç", "Cezerye", "Kübban", "Mamül"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Mersin ve Adana yöresinde havuç, şeker, ceviz veya Antep fıstığı ile hazırlanan enerji verici geleneksel tatlı hangisidir?", opts: ["Cezerye", "Pestil", "Köme", "Sucuk İçi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gümüşhane yöresiyle özdeşleşen, dut şırası ve cevizle hazırlanan coğrafi işaretli geleneksel ürünler hangileridir?", opts: ["Pestil ve Köme", "Pişmaniye ve Cezerye", "Lokum ve Akide", "Helva ve Kömbe"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kocaeli (İzmit) ile özdeşleşen, tel tel görünümü nedeniyle 'çekme helva' olarak da bilinen geleneksel tatlı hangisidir?", opts: ["Pişmaniye", "Keten Helva", "Kos Helva", "Tahin Helvası"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Safranbolu ilçesiyle özdeşleşen ve adını ilçenin yetiştirdiği değerli baharattan alan geleneksel Osmanlı tatlısı hangisidir?", opts: ["Zerde", "Aşure", "Güllaç", "Sütlaç"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Ramazan ayının simgesi olan, mısır nişastası yapraklarının süt, gül suyu ve cevizle buluşmasıyla hazırlanan hafif tatlı hangisidir?", opts: ["Güllaç", "Kazandibi", "Keşkül", "Muhallebi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Adana mutfağının tescilli lezzeti olan, koyun şırdanının pirinç ve baharatlarla doldurulmasıyla yapılan yöresel yemek hangisidir?", opts: ["Şırdan Dolması", "Mumbar Dolması", "Kelle Paça", "Analı Kızlı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Malatya mutfağıyla özdeşleşen ve kayısı başta olmak üzere kiraz veya ayva yaprağına bulgur köftesi sarılarak yapılan ekşili yemek hangisidir?", opts: ["Kiraz Yaprağı Sarması", "Zeytinyağlı Yaprak Sarma", "Lahana Sarması", "Pazı Sarması"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Sivas mutfağının meşhur etli hamur yemeği olan ve küçük kareler halinde kesilen hamurların sarımsaklı yoğurtla sunulduğu yemek hangisidir?", opts: ["Hingel (Sivas Mantısı)", "Yağlama", "Çibörek", "Börek Aşı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Eskişehir ile özdeşleşen, Kırım Tatar mutfağından miras kalan ve yarım ay şeklinde kapatılıp kızgın yağda pişirilen kıymalı hamur işi hangisidir?", opts: ["Çibörek", "Gözleme", "Katmer", "Bükme"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Konya mutfağıyla özdeşleşen, ince uzun açılan hamurun üzerine kıyma, domates ve biber harcı yayılıp taş fırında pişirilen yemek hangisidir?", opts: ["Etli Ekmek", "Lahmacun", "Cantık", "Bıçakarası"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Konya'nın ünlü düğün pilavı geleneğinde etli pilavın yanında mutlaka ikram edilen çiçek bamya yemeği hangi öğün sırasıyla sunulur?", opts: ["Yemeğin ortasında mideyi rahatlatmak için", "En başta çorbadan önce", "Tatlıdan sonra", "Sadece sabah kahvaltısında"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Afyonkarahisar mutfağıyla özdeşleşen, hamur, mercimek veya haşhaşlı harçla yapılan ve fırında pişirilen ünlü hamur işi hangisidir?", opts: ["Bükme", "Kömbe", "Çörek", "Poğaça"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep mutfağının tescilli lezzeti olan, kuşbaşı et, sarımsak, biber ve domatesin taş fırında güveçte pişirilmesiyle hazırlanan yemek hangisidir?", opts: ["Alinazik", "Beyran", "Simit Kebabı", "Yuvalama"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep'te özellikle sabah kahvaltısında içilen, kuzu eti, pirinç, sarımsak ve bol acıyla yüksek ateşte hazırlanan şifalı çorba hangisidir?", opts: ["Beyran", "Kelle Paça", "Tarhana", "Lebeniye"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep'te Ramazan Bayramı sabahlarının geleneksel yemeği olan, nohut, et ve pirinç unundan yapılan minik köftelerle hazırlanan yoğurtlu yemek hangisidir?", opts: ["Yuvalama", "Analı Kızlı", "Ekşili Ufak Köfte", "Mahluta"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Malatya ve Adana yöreleriyle özdeşleşen, içli köfte büyüklüğündeki dolgulu köftelerle (analı) nohut büyüklüğündeki minik köftelerin (kızlı) bir arada piştiği yemek hangisidir?", opts: ["Analı Kızlı", "İçli Köfte", "Fellah Köftesi", "Sıkma Köfte"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Hatay mutfağına özgü, tuzlu yoğurdun kurutulup zeytinyağı ve baharatlarla harmanlanmasıyla yapılan kahvaltılık meze hangisidir?", opts: ["Sürk Çökeleği", "Muhammara", "Humus", "Babagannuş"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Tarsus ve Hatay mutfağının ünlü lezzeti olan, nohut ezmesi, tahin, limon ve sarımsakla hazırlanan sıcak veya soğuk meze hangisidir?", opts: ["Humus", "Haydari", "Fava", "Tarator"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Hatay ve Adana mutfağının sevilen lezzeti, közlenmiş patlıcan, tahin, yoğurt ve sarımsakla yapılan meze hangisidir?", opts: ["Babagannuş (Mütebbel)", "Şakşuka", "Köpoğlu", "Atom"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bursa'nın İnegöl ilçesiyle özdeşleşen ve 19. yüzyılda Balkan göçmenleri tarafından getirilen ünlü köfte hangisidir?", opts: ["İnegöl Köfte", "Tekirdağ Köftesi", "Akçaabat Köftesi", "Tire Köftesi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Trabzon'un Akçaabat ilçesiyle özdeşleşen, dana eti, sarımsak ve ekmek içi ile hazırlanan coğrafi işaretli köfte hangisidir?", opts: ["Akçaabat Köftesi", "Islama Köfte", "Pideli Köfte", "Odun Köfte"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Sakarya (Adapazarı) ile özdeşleşen, kemik suyuna batırılıp ızgarada kızartılan ekmek dilimleri üzerinde servis edilen meşhur köfte hangisidir?", opts: ["Islama Köfte", "Satır Köfte", "Tire Şiş Köfte", "Sultanahmet Köftesi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "İzmir'in Tire ilçesine özgü olan, şişe dizilerek pişirilen ve üzerine tereyağı ile domates sosu gezdirilip yoğurtla sunulan köfte hangisidir?", opts: ["Tire Şiş Köfte", "Ödemiş Köftesi", "Bergama Köftesi", "Salihli Odun Köfte"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Edirne'nin Keşan ilçesiyle özdeşleşen, süt kuzusu etinin kancalara asılarak özel fırınlarda kendi yağında pişirilmesiyle yapılan kebap hangisidir?", opts: ["Keşan Satır Et", "Kuyu Kebabı", "Tandır Kebabı", "Sırık Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kastamonu'nun Taşköprü ilçesiyle özdeşleşen ve keskin aroması ile uzun raf ömrüyle dünyaca ünlü tarım ürünü nedir?", opts: ["Sarımsak", "Siyez Bulguru", "Üryani Eriği", "Pastırma"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kastamonu yöresinde binlerce yıldır genetiği değişmeden yetiştirilen ve coğrafi işaret alan antik buğday türü hangisidir?", opts: ["Siyez Buğdayı", "Karakılçık Buğdayı", "Kızılca Buğday", "Kavılca Buğdayı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kars ve Ardahan yöresine özgü, gravyer ile birlikte en bilinen ve soğuk iklimde olgunlaştırılan meşhur peynir türü hangisidir?", opts: ["Kars Kaşarı", "Erzincan Tulumu", "Van Otlu Peyniri", "Ezine Peyniri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "İçine yabani sirmo, mendo ve heliz gibi yöresel otlar katılarak hazırlanan Doğu Anadolu'nun tescilli peyniri hangisidir?", opts: ["Van Otlu Peyniri", "Mihaliç Peyniri", "Divle Obruk Peyniri", "Çeçil Peyniri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Karaman'ın Ayrancı ilçesindeki doğal mağaralarda (obruklarda) bekletilerek olgunlaştırılan dünyaca ünlü peynir hangisidir?", opts: ["Divle Obruk Peyniri", "İzmir Tulumu", "Kargı Tulumu", "Civil Peyniri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Çanakkale'nin Kaz Dağları eteklerindeki koyun, keçi ve inek sütlerinin karışımından üretilen tescilli beyaz peynir hangisidir?", opts: ["Ezine Peyniri", "Edirne Beyaz Peyniri", "Manyas Peyniri", "Örgü Peyniri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Mardin mutfağıyla özdeşleşen, bademin mavi renkli doğal gıda boyası (lahor ağacı kökü) ile kaplanmasıyla yapılan geleneksel şekerleme hangisidir?", opts: ["Hayalet Badem Şekeri (Mavi Badem)", "Akide Şekeri", "Mevlana Şekeri", "Peynir Şekeri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Konya ile özdeşleşen, ağızda kolayca dağılan ve farklı aromalarla üretilen geleneksel beyaz şekerleme hangisidir?", opts: ["Mevlana Şekeri", "Akide Şekeri", "Nöbet Şekeri", "Bergamotlu Şeker"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Manisa'da her yıl baharın gelişini kutlamak amacıyla Sultan Camii kubbelerinden halka saçılan 41 çeşit baharatlı geleneksel macun hangisidir?", opts: ["Mesir Macunu", "Kuvvet Macunu", "Andız Pekmezi", "Kozalak Şurubu"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Adana ve Mersin yöresinde mor havuç, şalgam turpu, bulgur unu ve tuzun fermantasyonuyla üretilen geleneksel içecek hangisidir?", opts: ["Şalgam Suyu", "Boza", "Hardaliye", "Gilaburu Suyu"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kırklareli yöresine özgü, olgunlaşmış üzümlerin hardal tohumu ve vişne yaprağı ile fermente edilmesiyle yapılan alkolsüz içecek hangisidir?", opts: ["Hardaliye", "Şıra", "Koruk Suyu", "Reyhan Şerbeti"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kayseri ve Bünyan yöresinde yetişen, böbrek taşlarına iyi geldiği bilinen ve salamura edilerek suyu sıkılan kırmızı meyve hangisidir?", opts: ["Gilaburu", "Kızılcık", "Alıç", "Kuşburnu"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Eskişehir ve İstanbul Vefa semtiyle özdeşleşen, darı irmiği, su ve şekerden üretilen kış aylarının sevilen fermente içeceği hangisidir?", opts: ["Boza", "Salep", "Sahlep", "Kımız"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep mutfağında taze sarımsak veya taze soğan ile kuzu etinin şişe dizilip közde pişirilmesiyle yapılan bahar kebabı hangisidir?", opts: ["Sarımsak Kebabı (Keme Kebabı)", "Patlıcan Kebabı", "Soğan Kebabı", "Simit Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Şanlıurfa ve Gaziantep yöresinde ilkbahar yağmurlarından sonra topraktan çıkan doğal mantar türüyle (trüf benzeri) yapılan meşhur kebap hangisidir?", opts: ["Keme Kebabı", "Yeni Dünya Kebabı", "Ayva Kebabı", "Domates Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Mardin mutfağına özgü, etli ve baharatlı harcın bulgur hamuru içine doldurulup haşlanması veya kızartılmasıyla yapılan yöresel yemek hangisidir?", opts: ["İrok ve İkbebet", "Kibe Mumbar", "Sembusek", "Alluciye"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Mardin mutfağının kapalı lahmacun olarak da bilinen, sacda veya fırında pişirilen kıymalı hamur işi hangisidir?", opts: ["Sembusek", "Lahmacun", "Kaytaz Böreği", "Biberli Ekmek"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Hatay (Antakya) mutfağına özgü, mayalı hamur üzerine biber salçası, çökelek, susam ve zahter sürülerek fırınlanan kahvaltılık hamur işi hangisidir?", opts: ["Biberli Ekmek (Katıklı Ekmek)", "Kaytaz Böreği", "Kömbe", "Tandır Ekmeği"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Rize'nin Çayeli ilçesiyle özdeşleşen ve şeker fasulyesi ile tereyağı kullanılarak odun ateşinde pişirilen coğrafi işaretli yemek hangisidir?", opts: ["Çayeli Kuru Fasulyesi", "İspir Fasulyesi", "Hınıs Fasulyesi", "Kelkit Fasulyesi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Rize'nin Anzer Yaylası'nda endemik çiçeklerden üretilen ve yüksek şifa değeriyle bilinen tescilli ürün hangisidir?", opts: ["Anzer Balı", "Pervari Balı", "Macahel Balı", "Çam Balı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Muğla ve Marmaris yöresindeki kızılçam ormanlarında yaşayan basra böceğinin salgısından arıların ürettiği ünlü bal türü hangisidir?", opts: ["Çam Balı", "Kestane Balı", "Keven Balı", "Ayçiçek Balı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Afyonkarahisar ile özdeşleşen ve manda sütünden elde edilen yoğun kıvamlı tescilli kahvaltılık ürün hangisidir?", opts: ["Afyon Kaymağı", "Tereyağı", "Lor Peyniri", "Labne"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kayseri mutfağının dünyaca ünlü lezzeti olan, etin çemen baharatı ile kaplanıp kurutulmasıyla hazırlanan şarküteri ürünü hangisidir?", opts: ["Pastırma", "Sucuk", "Kavurma", "Füme Et"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Sivas'ın Kangal ilçesiyle özdeşleşen, küçükbaş hayvan etinin kemiklerinden ayrılıp tuzlanarak dinlendirilmesiyle hazırlanan tescilli et ürünü hangisidir?", opts: ["Sivas Köftesi", "Kelle Tatlısı", "Peskütan", "Sivas Pastırması"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Sivas yöresine özgü, süzme yoğurdun un ve yarma ile pişirilip kurutulmasıyla elde edilen geleneksel çorbalık ürün hangisidir?", opts: ["Peskütan", "Tarhana", "Keş", "Kurut"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bolu'nun Mengen ilçesi Türkiye'de hangi meslek grubunun yetiştirilmesiyle tarihi bir üne sahiptir?", opts: ["Aşçılık", "Pastacılık", "Fırıncılık", "Kasaplık"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bolu mutfağıyla özdeşleşen, patatesli ve keş peynirli harçla yapılan geleneksel mantı çeşidi hangisidir?", opts: ["Kaldırık Dolması", "Keşli Cevizli Erişte", "Mengen Pilavı", "Kızılcık Tarhanası"], a: 1 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Ordu ve Giresun yöresinde ilkbaharda toplanan dikenli bir bitkinin filizlerinin haşlanıp kavrulmasıyla yapılan meşhur yöresel yemek hangisidir?", opts: ["Melocan (Diken Ucu) Kavurması", "Galdirik Kavurması", "Sakarcı Kayganası", "Pancar Çorbası"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Karadeniz mutfağında kara lahana yapraklarının içine mısır yarması, bulgur ve kıyma konularak sarılan geleneksel yemek hangisidir?", opts: ["Kara Lahana Sarması", "Pazı Dolması", "Asma Yaprağı Sarması", "Isırgan Otu Yemeği"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Sinop mutfağıyla özdeşleşen, kulak şeklinde kapatılan ve üzerine ceviz ile tereyağı dökülerek servis edilen meşhur hamur işi hangisidir?", opts: ["Sinop Mantısı", "Nokul", "İçli Tava", "Kaşık Çıkartması"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Samsun'un Bafra ve Çarşamba ilçeleriyle özdeşleşen, üzümlü, cevizli veya kıymalı olarak rulo şeklinde sarılıp dilimlenerek pişirilen hamur işi hangisidir?", opts: ["Nokul", "Bafra Pidesi", "Çarşamba Kıvratması", "Tirit"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Samsun'un Terme ve Bafra ilçeleriyle özdeşleşen, incecik hamuru ve kapalı şekliyle ünlü coğrafi işaretli lezzet hangisidir?", opts: ["Bafra Pidesi", "Karadeniz Yağlısı", "Cantık", "Etli Ekmek"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Bursa mutfağına özgü, mayalı hamurun ortasına kıymalı veya kuşbaşılı harç konularak yuvarlak formda pişirilen pide çeşidi hangisidir?", opts: ["Cantık", "Tahinli Pide", "Cevizli Lokum", "Pideli Köfte"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "İzmir'in Çeşme ve Alaçatı yöreleriyle özdeşleşen, özel kumru ekmeği arasına İzmir tulumu, domates ve biber konularak yapılan sandviç hangisidir?", opts: ["Çeşme Kumrusu", "Ayvalık Tostu", "Söğüş", "Kokoreç"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Balıkesir'in Ayvalık ilçesiyle özdeşleşen, özel tost ekmeği arasında bol malzeme ve tulum peyniriyle hazırlanan meşhur lezzet hangisidir?", opts: ["Ayvalık Tostu", "Yengen Tost", "Susurluk Tostu", "Kumru"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Balıkesir'in Susurluk ilçesiyle özdeşleşen ve bol köpüklü sunumuyla yolcuların vazgeçilmezi olan coğrafi işaretli içecek hangisidir?", opts: ["Susurluk Ayranı", "Yayık Ayranı", "Kefir", "Kımız"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Aydın'ın Germencik ve Ortaklar yöresiyle özdeşleşen, küçük kuşbaşı dana etlerinin şişe dizilerek pişirilmesiyle yapılan meşhur lezzet hangisidir?", opts: ["Çöp Şiş", "Ciğer Şiş", "Kuzu Şiş", "Tavuk Şiş"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Denizli mutfağıyla özdeşleşen, sakız kuzusu etinin odun ateşinde saatlerce pişirilip elle yenmesi gelenek olan meşhur yemek hangisidir?", opts: ["Denizli Kebabı", "Tandır Kebabı", "Kuyu Kebabı", "Sırık Kebabı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Isparta mutfağıyla özdeşleşen ve özel fırınlarda odun ateşinde pişirilen yağlı kuzu eti yemeği hangisidir?", opts: ["Fırın Kebabı", "Kabune Pilavı", "Banak", "Tatar Böreği"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Uşak mutfağının tescilli lezzeti olan ve günlerce fermente edilerek kurutulan ünlü çorbalık ürün hangisidir?", opts: ["Uşak Tarhanası", "Gediz Tarhanası", "Maraş Tarhanası", "Göce Tarhanası"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Kahramanmaraş mutfağına özgü, dövme buğday ve yoğurdun fermente edilip hasır sergilere incecik serilerek kurutulmasıyla yapılan cips benzeri tarhana hangisidir?", opts: ["Maraş Tarhanası", "Kızılcık Tarhanası", "Süt Tarhanası", "Top Tarhana"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Adıyaman ve Şanlıurfa yöreleriyle özdeşleşen, ince bulgur, isot, salça ve baharatların yoğrulmasıyla hazırlanan tescilli lezzet hangisidir?", opts: ["Çiğ Köfte", "Kısır", "Batırık", "Mercimek Köftesi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Konya'nın Bozkır ve Karaman'ın Ermenek yöreleriyle özdeşleşen, ince bulgur, tahin, ceviz ve yeşilliklerle yapılan sulu veya sıkma lezzet hangisidir?", opts: ["Batırık", "Kısır", "Tereyağlı Bulgur", "Firik Pilavı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Gaziantep ve Hatay mutfaklarında olgunlaşmamış yeşil buğday başaklarının ateşte tütsülenmesiyle elde edilen isli aromalı bulgur türü hangisidir?", opts: ["Firik", "Siyez", "Dövme", "Yarma"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Elazığ mutfağıyla özdeşleşen, dut ve cevizin üzüm şırasına batırılarak kurutulmasıyla yapılan ve 'cevizli sucuk' olarak da bilinen tescilli ürün hangisidir?", opts: ["Orcik", "Pestil", "Köpük Helva", "Badem Şekeri"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Diyarbakır mutfağıyla özdeşleşen, kuzu kaburgasının içine bademli ve baharatlı iç pilav doldurularak dikilip pişirilen saray yemeği hangisidir?", opts: ["Kaburga Dolması", "Mumbar Dolması", "Kuzu Tandır", "Perde Pilavı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Siirt mutfağıyla özdeşleşen, bademli ve kekikli iç pilavın ince bir hamur kılıfı içinde fırınlanmasıyla yapılan ve evlilik bereketini simgeleyen yemek hangisidir?", opts: ["Perde Pilavı", "Büryan", "Bumbar", "İsot Çömleği"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Van'ın dünyaca ünlü kahvaltı kültüründe kavrulmuş un, tereyağı ve yumurta ile hazırlanan geleneksel lezzet hangisidir?", opts: ["Murtuğa", "Kavut", "Otlu Peynir", "Jaji"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Erzurum mutfağıyla özdeşleşen, tel kadayıfın içine ceviz sarılarak yumurtaya bulanıp kızartılması ve şerbetlenmesiyle yapılan ünlü tatlı hangisidir?", opts: ["Kadayıf Dolması", "Taş Kadayıf", "Burma Kadayıf", "Ekmek Kadayıfı"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Osmanlı saray mutfağından günümüze ulaşan ve gerçek tarifinde incecik didiklenmiş tavuk eti lifleri kullanılan sütlü tatlı hangisidir?", opts: ["Tavukgöğsü", "Kazandibi", "Supangle", "Keşkül"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Amasya ile özdeşleşen, küçük ve sulu yapısıyla bilinen ve 'misket' adıyla da anılan coğrafi işaretli meyve hangisidir?", opts: ["Amasya Elması", "Malatya Kayısısı", "Aydın İnciri", "Bursa Şeftalisi"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Ege Bölgesi mutfağının temelini oluşturan ve şevketibostan, cibes, turp otu gibi bitkilerin zeytinyağı ve limonla buluştuğu yemek kültürüne ne ad verilir?", opts: ["Ege Ot Yemekleri", "Zeytinyağlı Dolmalar", "Deniz Mahsulleri", "Meze Kültürü"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Türk kahvesinin 40 yıl hatırı olması geleneğiyle birlikte yanında ikram edilen ve damak temizleyen küçük tatlı ürün hangisidir?", opts: ["Türk Lokumu", "Badem Ezmesi", "Çikolata", "Kuru İncir"], a: 0 },
    { cat: "🍲 Türk Mutfağı & Yöresel Kültür", q: "Türk mutfak kültürünün en eski ortak yemeklerinden olan, buğday ve etin büyük kazanlarda dövülerek macun kıvamına getirilmesiyle yapılan ve UNESCO Somut Olmayan Kültürel Miras listesinde yer alan geleneksel yemek hangisidir?", opts: ["Keşkek", "Aşure", "Tarhana", "Mantı"], a: 0 },

       //🏛️ Mitoloji & Antik Uygarlıklar
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde tanrıların kralı ve gökyüzü ile şimşeklerin tanrısı kimdir?", opts: ["Poseidon", "Zeus", "Hades", "Ares"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde denizlerin, depremlerin ve atların tanrısı kimdir?", opts: ["Apollo", "Hermes", "Poseidon", "Dionysos"], a: 2 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde yeraltı dünyasının ve ölülerin tanrısı kimdir?", opts: ["Hades", "Thanatos", "Kronos", "Hephaistos"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde bilgelik, stratejik savaş ve sanat tanrıçası kimdir?", opts: ["Hera", "Afrodit", "Athena", "Artemis"], a: 2 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır mitolojisinde güneş tanrısı ve yaratıcı baş tanrı kimdir?", opts: ["Osiris", "Anubis", "Ra", "Horus"], a: 2 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır'da mumyalama ve ölüleri öbür dünyaya uğurlama tanrısı olarak bilinen, çakal başlı tanrı kimdir?", opts: ["Set", "Anubis", "Thoth", "Sobek"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde tek gözlü bilgelik ve savaş baş tanrısı kimdir?", opts: ["Thor", "Odin", "Loki", "Freyr"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde gök gürültüsü tanrısı Thor'un çekicinin adı nedir?", opts: ["Gungnir", "Mjölnir", "Excalibur", "Aegis"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Tarihte bilinen ilk yazılı hukuk kurallarını (kanunları) hazırlayan Babil Kralı kimdir?", opts: ["Nabukadnezar", "Hammurabi", "Sargon", "Asurbanipal"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Tarihte bilinen ilk yazılı barış antlaşması olan Kadeş Antlaşması hangi iki uygarlık arasında imzalanmıştır?", opts: ["Mısırlılar ve Hititler", "Sümerler ve Babiller", "Asurlar ve Urartular", "Yunanlar ve Persler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Mezopotamya'da çivi yazısını icat ederek tarihi devirleri başlatan ilk uygarlık hangisidir?", opts: ["Asurlar", "Babiller", "Sümerler", "Akadlar"], a: 2 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Dünyanın en eski destanı kabul edilen ve Uruk Kralı'nın ölümsüzlük arayışını anlatan Mezopotamya eseri hangisidir?", opts: ["Gılgamış Destanı", "İlyada Destanı", "Mahabharata", "Ergenekon Destanı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Tarihte parayı (madeni sikkeyi) icat ederek takas ekonomisine son veren Anadolu uygarlığı hangisidir?", opts: ["Frigler", "Lidyalılar", "İyonlar", "Urartular"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Dokunduğu her şeyi altına çevirme lanetiyle tanınan efsanevi Frigya kralı kimdir?", opts: ["Kral Midas", "Kral Kroisos (Karun)", "Kral Gordios", "Kral Gyges"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Şanlıurfa yakınlarında yer alan ve yaklaşık 12.000 yıllık geçmişiyle dünyanın bilinen en eski tapınak merkezi kabul edilen arkeolojik alan neresidir?", opts: ["Çatalhöyük", "Göbeklitepe", "Alacahöyük", "Hattuşa"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Çorum'un Boğazkale ilçesinde kalıntıları bulunan ve Hitit İmparatorluğu'na başkentlik yapmış antik kent neresidir?", opts: ["Gordion", "Hattuşa", "Sardes", "Tuşpa"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Dünyanın Yedi Harikası'ndan günümüze kadar ayakta kalmayı başaran tek yapı hangisidir?", opts: ["Babil'in Asma Bahçeleri", "Keops Piramidi (Büyük Giza Piramidi)", "Artemis Tapınağı", "İskenderiye Feneri"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde bakışlarıyla insanları taşa çeviren, saçları yılanlardan oluşan Gorgon canavarı kimdir?", opts: ["Medusa", "Sfenks", "Kimera", "Hidra"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde ateşini çalıp insanlara verdiği için Zeus tarafından Kafkas Dağları'nda zincire vurulan Titan kimdir?", opts: ["Atlas", "Prometheus", "Epimetheus", "Hyperion"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde gök kubbeyi omuzlarında taşımaya mahkum edilen Titan kimdir?", opts: ["Atlas", "Kronos", "Okeanos", "Koios"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Truva Savaşı sırasında sadece topuğundan vurularak öldürülebilen efsanevi Yunan kahramanı kimdir?", opts: ["Hektor", "Akhilleus (Aşil)", "Odysseus", "Agamemnon"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Truva Atı planını kurgulayan ve 10 yıl süren eve dönüş yolculuğu 'Odysseia' destanına konu olan Yunan kahramanı kimdir?", opts: ["Menelaos", "Odysseus", "Aias", "Patroklos"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Babasının yaptığı balmumu kanatlarla güneşe çok yaklaştığı için kanatları eriyip Ege Denizi'ne düşen mitolojik karakter kimdir?", opts: ["Daidalos", "İkarus", "Perseus", "Bellerophontes"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde '12 Görev'i (Nemea Aslanı, Lerna Hidrası vb.) tamamlayarak ölümsüzlüğe ulaşan yarı tanrı kahraman kimdir?", opts: ["Theseus", "Herakles (Herkül)", "Perseus", "İason"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Girit Adası'ndaki labirentte yaşayan, yarı insan yarı boğa mitolojik yaratık hangisidir?", opts: ["Sentor (Kentaur)", "Minotaur", "Satir", "Kiklop"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Roma mitolojisinde savaş tanrısı olan ve kızıl gezegene adını veren tanrı kimdir?", opts: ["Jüpiter", "Mars", "Merkür", "Satürn"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Roma'nın kuruluş efsanesine göre bir dişi kurt tarafından emzirilerek büyütülen ikiz kardeşler kimlerdir?", opts: ["Romulus ve Remus", "Kastor ve Polluks", "Hektor ve Paris", "Apollo ve Artemis"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde savaşta onuruyla ölen savaşçıların Valkürler tarafından götürüldüğü görkemli salonun adı nedir?", opts: ["Asgard", "Valhalla", "Midgard", "Ragnarok"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde tanrıların ve dünyanın sonunu getirecek büyük kıyamet savaşına ne ad verilir?", opts: ["Ragnarok", "Armageddon", "Tartaros", "Nirvana"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Peru'daki And Dağları'nın zirvesinde yer alan ve 15. yüzyılda İnka İmparatorluğu tarafından inşa edilen antik kent hangisidir?", opts: ["Chichen Itza", "Machu Picchu", "Teotihuacan", "Tikal"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Meksika'nın Yucatan Yarımadası'nda bulunan ve Kukulkan Piramidi ile tanınan ünlü Maya antik kenti hangisidir?", opts: ["Tenochtitlan", "Chichen Itza", "Cusco", "Palenque"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Türk mitolojisinde gökyüzünün ve kainatın yaratıcısı olan en yüce tanrı kavramı nedir?", opts: ["Kayra Han (Gök Tengri)", "Erlik Han", "Ülgen", "Umay Ana"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Türk mitolojisinde yeraltı dünyasının hakimi ve kötülüklerin kaynağı kabul edilen figür kimdir?", opts: ["Erlik Han", "Ülgen", "Kızagan", "Mergen"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Türk mitolojisinde çocukları, kadınları ve doğumu koruyan bereket tanrıçası kimdir?", opts: ["Umay Ana", "Ak Ana", "Asena", "Alkarısı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde ışık, müzik, kehanet ve güneş tanrısı kimdir?", opts: ["Hermes", "Apollo", "Ares", "Hephaistos"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde ay, avcılık ve vahşi doğa tanrıçası olan Apollo'nun ikiz kardeşi kimdir?", opts: ["Athena", "Artemis", "Demeter", "Hestia"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde aşk ve güzellik tanrıçası kimdir?", opts: ["Hera", "Afrodit", "Persephone", "Nike"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde tanrıların habercisi, yolcuların ve tüccarların koruyucusu olan kanatlı sandaletli tanrı kimdir?", opts: ["Hermes", "Dionysos", "Eros", "Pan"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde ateş ve demircilik tanrısı olan, Olimpos tanrılarının silahlarını yapan usta tanrı kimdir?", opts: ["Ares", "Hephaistos", "Kronos", "Uranüs"], a: 1 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde tarım, bereket ve mevsimler tanrıçası kimdir?", opts: ["Demeter", "Hestia", "Gaia", "Rhea"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde dünyaya kötülüklerin yayılmasına neden olan kutuyu açan ilk ölümlü kadın kimdir?", opts: ["Pandora", "Helena", "Kassandra", "Andromeda"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde yeraltı dünyası Hades'in girişini koruyan üç başlı dev köpeğin adı nedir?", opts: ["Kerberos", "Orthus", "Khimaira", "Sfenks"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde Medusa'nın kesilen başından doğan kanatlı efsanevi atın adı nedir?", opts: ["Pegasus", "Bucephalus", "Sleipnir", "Arion"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır mitolojisinde ölüler diyarının yargıcı ve diriliş tanrısı kimdir?", opts: ["Osiris", "Set", "Ptah", "Amon"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır mitolojisinde şahin başlı gökyüzü ve krallık tanrısı kimdir?", opts: ["Horus", "Thoth", "Anubis", "Khonsu"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır'da bilgelik, yazı ve ay tanrısı olarak bilinen, ibis kuşu başlı tanrı kimdir?", opts: ["Thoth", "Ra", "Sobek", "Geb"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır hiyeroglif yazısının çözülmesini sağlayan ve üç farklı dilde yazılmış ünlü taş yazıt hangisidir?", opts: ["Rosetta Taşı", "Behistun Yazıtı", "Palermo Taşı", "Narmer Paleti"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır'da mezar odası neredeyse hiç bozulmadan keşfedilen ve altın maskesiyle ünlü genç firavun kimdir?", opts: ["Tutankhamon", "II. Ramses", "Akhenaton", "Keops"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde kurnazlık ve şekil değiştirme tanrısı olarak bilinen figür kimdir?", opts: ["Loki", "Baldur", "Heimdall", "Tyr"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde Asgard ile Midgard'ı birbirine bağlayan gökkuşağı köprüsünün adı nedir?", opts: ["Bifrost", "Yggdrasil", "Jötunheim", "Niflheim"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde dokuz diyarı birbirine bağlayan devasa yaşam ağacının adı nedir?", opts: ["Yggdrasil", "Bifrost", "Mimir", "Fenrir"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Anadolu'da başkenti Van (Tuşpa) olan ve su kanalları, kaleleri ile taş işçiliğiyle tanınan antik uygarlık hangisidir?", opts: ["Urartular", "Frigler", "Lidyalılar", "Hititler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Konya'nın Çumra ilçesi yakınlarında bulunan ve insanlık tarihinin en eski yerleşim yerlerinden biri kabul edilen Neolitik kent neresidir?", opts: ["Çatalhöyük", "Alacahöyük", "Kültepe", "Truva"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Anadolu'da ilk yazılı ticaret tabletlerinin (Asur Ticaret Kolonileri) bulunduğu Kayseri yakınlarındaki antik höyük neresidir?", opts: ["Kültepe (Kaniş)", "Gordion", "Sardes", "Milet"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Adıyaman'daki Nemrut Dağı zirvesinde devasa tanrı heykelleri yaptıran antik krallık hangisidir?", opts: ["Kommagene Krallığı", "Pontus Krallığı", "Bitinya Krallığı", "Bergama Krallığı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İzmir'in Bergama (Pergamon) ilçesinde icat edilen ve hayvan derisinden yapılan antik yazı malzemesi hangisidir?", opts: ["Parşömen", "Papirüs", "Kil Tablet", "Balmumu Tablet"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Dünyanın Yedi Harikası'ndan biri olan Artemis Tapınağı günümüzde Türkiye'nin hangi ilçesi sınırları içindedir?", opts: ["Selçuk (Efes)", "Bodrum", "Fethiye", "Manavgat"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Dünyanın Yedi Harikası'ndan biri olan Kral Mausolos'un Anıt Mezarı (Mozole) hangi antik kentte inşa edilmiştir?", opts: ["Halikarnas (Bodrum)", "Efes", "Bergama", "Milet"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Ürdün'de kayalara oyulmuş pembe-kırmızı mimarisiyle ünlü ve Nebatiler tarafından inşa edilen antik kent hangisidir?", opts: ["Petra", "Palmira", "Jerash", "Babil"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İtalya'da MS 79 yılında Vezüv Yanardağı'nın patlamasıyla volkanik küller altında kalarak günümüze kadar korunan antik Roma kenti hangisidir?", opts: ["Pompeii", "Ostia", "Ravenna", "Siena"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Roma İmparatorluğu döneminde gladyatör dövüşlerine ve halk gösterilerine ev sahipliği yapan devasa amfitiyatronun adı nedir?", opts: ["Kolezyum", "Panteon", "Akropolis", "Hipodrom"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Akdeniz ticaretinde uzmanlaşan ve günümüz alfabelerinin temelini oluşturan ilk ses temelli alfabeyi geliştiren antik uygarlık hangisidir?", opts: ["Fenikeliler", "İbraniler", "Sümerler", "Mikenler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Kral Yolu'nu inşa ederek Sardes'ten Mezopotamya'ya kadar ticareti geliştiren uygarlık hangisidir?", opts: ["Lidyalılar", "Persler", "Frigler", "Hititler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Çin'in ilk imparatoru Qin Shi Huang'ın mezarını korumak için kilden yapılmış binlerce asker heykelinden oluşan arkeolojik keşfin adı nedir?", opts: ["Terracotta Ordusu (Toprak Askerler)", "Yasak Şehir", "Dunhuang Mağaraları", "Potala Sarayı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Hindistan'da İndus Vadisi Uygarlığı'nın en iyi korunmuş ve gelişmiş kanalizasyon sistemine sahip antik şehri hangisidir?", opts: ["Mohenjo-daro", "Varanasi", "Agra", "Jaipur"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Türk mitolojisinde demir dağı eriterek Türklerin yeniden çoğalıp dünyaya yayılmasını anlatan ünlü destan hangisidir?", opts: ["Ergenekon Destanı", "Oğuz Kağan Destanı", "Manas Destanı", "Türeyiş Destanı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Dünyanın en uzun destanlarından biri olarak kabul edilen ve Kırgız Türklerine ait olan sözlü edebiyat şaheseri hangisidir?", opts: ["Manas Destanı", "Dede Korkut Hikayeleri", "Alp Er Tunga Destanı", "Şu Destanı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde zafer tanrıçası olan ve günümüzde ünlü bir spor markasına da adını veren figür kimdir?", opts: ["Nike", "İris", "Hebe", "Nemesis"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde şarap, tiyatro ve eğlence tanrısı kimdir?", opts: ["Dionysos", "Apollo", "Hermes", "Eros"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde evlilik, aile ve kadınların koruyucusu olan, Zeus'un eşi ve tanrıçaların kraliçesi kimdir?", opts: ["Hera", "Demeter", "Hestia", "Athena"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde kendi yansımasına aşık olarak göl kenarında eriyip bir çiçeğe dönüşen genç kimdir?", opts: ["Narkissos (Nergis)", "Adonis", "Orpheus", "Hyakinthos"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde lir çalışıyla taşları ve vahşi hayvanları bile büyüleyen, eşi Eurydike'yi yeraltı dünyasından kurtarmaya çalışan ozan kimdir?", opts: ["Orpheus", "Pan", "Midas", "Theseus"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde Altın Post'u aramak için Argo gemisiyle Karadeniz'e yelken açan kahraman kimdir?", opts: ["İason", "Perseus", "Bellerophontes", "Akhilleus"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde gövdesi aslan, başı keçi ve kuyruğu yılan olan ateş püskürten canavar hangisidir?", opts: ["Khimaira (Kimera)", "Hidra", "Sfenks", "Harpya"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde kesilen her kafasının yerine iki yeni kafa çıkan çok başlı su yılanı canavarı hangisidir?", opts: ["Lerna Hidrası", "Medusa", "Skilla", "Kharibdis"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Yunan mitolojisinde denizcileri büyüleyici şarkılarıyla kayalıklara çekip gemilerini batıran kanatlı deniz yaratıkları kimlerdir?", opts: ["Sirenler", "Nereidler", "Nimfalar", "Gorgonlar"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Roma mitolojisinde kapıların, başlangıçların ve bitişlerin iki yüzlü tanrısı olan ve Ocak (January) ayına adını veren tanrı kimdir?", opts: ["Janus", "Satürn", "Neptün", "Plüton"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Roma mitolojisinde denizlerin tanrısı olan ve Güneş Sistemi'ndeki en uzak gezegene adını veren tanrı kimdir?", opts: ["Neptün", "Uranüs", "Jüpiter", "Merkür"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde güneş ve ışığın tanrısı olup ökseotundan yapılan bir okla öldürülen tanrı kimdir?", opts: ["Baldur", "Tyr", "Bragi", "Vidar"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde dev kurt Fenrir'i zincirlerken sağ elini kaybeden tek elli savaş ve adalet tanrısı kimdir?", opts: ["Tyr", "Heimdall", "Njord", "Ullr"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İskandinav mitolojisinde Bifrost gökkuşağı köprüsünün bekçisi olan ve her şeyi görüp duyabilen tanrı kimdir?", opts: ["Heimdall", "Loki", "Hodr", "Forseti"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır mitolojisinde kaos, fırtına ve çöl tanrısı olarak bilinen, kardeşi Osiris'i öldüren tanrı kimdir?", opts: ["Set", "Horus", "Ptah", "Khonsu"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır mitolojisinde timsah başlı Nil Nehri ve bereket tanrısı kimdir?", opts: ["Sobek", "Anubis", "Thoth", "Bes"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Mısır'da tek tanrı inancına (Aten) geçmeye çalışan ve ünlü Kraliçe Nefertiti'nin eşi olan firavun kimdir?", opts: ["Akhenaton", "Tutankhamon", "III. Tutmosis", "I. Seti"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Babil uygarlığında basamaklı piramit şeklinde inşa edilen ve en üst katında tapınak bulunan çok katlı kule yapılara ne ad verilir?", opts: ["Ziggurat", "Obelisk", "Mastaba", "Stupa"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Asur Kralı Asurbanipal tarafından MÖ 7. yüzyılda Ninova'da kurulan ve binlerce kil tabletten oluşan tarihin ilk sistemli kütüphanesi hangisidir?", opts: ["Ninova Kütüphanesi", "İskenderiye Kütüphanesi", "Bergama Kütüphanesi", "Efes Celsus Kütüphanesi"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Anadolu'da başkenti Gordion (Ankara Polatlı) olan, tarım ve hayvancılığı koruyan sert kanunlarıyla tanınan uygarlık hangisidir?", opts: ["Frigler", "Lidyalılar", "Hititler", "İyonlar"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Frigya uygarlığında en büyük ana tanrıça ve bereket sembolü olarak tapınılan tanrıça kimdir?", opts: ["Kibele (Kybele)", "Artemis", "İsis", "İştar"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Batı Anadolu kıyılarında Efes, Milet, Foça ve İzmir gibi şehir devletleri kurarak özgür düşünce ve bilimin öncüsü olan uygarlık hangisidir?", opts: ["İyonlar", "Urartular", "Hititler", "Kommagene"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Çanakkale sınırları içinde yer alan ve Homeros'un İlyada destanına konu olan efsanevi antik kent hangisidir?", opts: ["Truva (Troya)", "Assos", "Parion", "Aleksandreia Troas"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antalya yakınlarında bulunan ve dünyadaki en iyi korunmuş antik Roma tiyatrolarından birine ev sahipliği yapan antik kent hangisidir?", opts: ["Aspendos", "Perge", "Side", "Termessos"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Dünyanın Yedi Harikası'ndan biri olan Rodos Heykeli hangi Yunan tanrısını tasvir etmekteydi?", opts: ["Helios (Güneş Tanrısı)", "Zeus", "Poseidon", "Apollo"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Antik Yunan'da Atina akropolünde tanrıça Athena onuruna inşa edilen ünlü mermer tapınağın adı nedir?", opts: ["Parthenon", "Panteon", "Erekhtheion", "Apollon Tapınağı"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Meksika vadisinde göl üzerine kurulan Tenochtitlan şehrini başkent yapan ve İspanyol konkistador Hernan Cortes tarafından yıkılan uygarlık hangisidir?", opts: ["Aztekler", "Mayalar", "İnkalar", "Olmekler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Güney Amerika'da yazı sistemleri olmamasına rağmen düğümlü iplerden oluşan 'Quipu' kayıt sistemini kullanan uygarlık hangisidir?", opts: ["İnkalar", "Aztekler", "Mayalar", "Toltekler"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Şili'ye bağlı Paskalya Adası'nda (Rapa Nui) yerli halk tarafından volkanik kayalardan yontulan devasa taş heykellere ne ad verilir?", opts: ["Moai", "Sfenks", "Totem", "Menhir"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "İngiltere'nin Wiltshire kontluğunda bulunan ve devasa dikilitaşların dairesel dizilimiyle oluşan tarih öncesi anıt yapı hangisidir?", opts: ["Stonehenge", "Carnac", "Newgrange", "Avebury"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Japon mitolojisinde güneş tanrıçası olan ve Japon imparatorluk ailesinin soyundan geldiğine inanılan baş tanrıça kimdir?", opts: ["Amaterasu", "Susanoo", "Tsukuyomi", "İzanami"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Hint mitolojisinde evrenin koruyucusu olarak kabul edilen ve Rama ile Krishna gibi avatarlarıyla bilinen tanrı kimdir?", opts: ["Vişnu", "Şiva", "Brahma", "Ganeşa"], a: 0 },
    { cat: "🏛️ Mitoloji & Antik Uygarlıklar", q: "Türk mitolojisinde Göktürklerin soyunun dayandırıldığı efsanevi dişi kurt figürünün adı nedir?", opts: ["Asena", "Umay", "Almila", "Tomris"], a: 0 },
        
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
    // Mevcut tüm kategorileri karıştır, en fazla 10 tanesinden 1'er soru al ve tam 10 soruda sabitle
    const cats = Array.from(new Set(QUESTIONS.map(q => q.cat))).sort(() => Math.random() - 0.5).slice(0, 10);
    const picked = [];
    cats.forEach(c => {
      const pool = QUESTIONS.filter(q => q.cat === c).sort(() => Math.random() - 0.5);
      if (pool.length > 0) picked.push(pool[0]);
    });
    const remaining = QUESTIONS.filter(q => !picked.includes(q)).sort(() => Math.random() - 0.5);
    while (picked.length < 10 && remaining.length > 0) {
      picked.push(remaining.shift());
    }
    return picked.sort(() => Math.random() - 0.5).slice(0, 10);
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

      function handleArenaForfeitWin(reasonText) {
    clearInterval(qTimer);
    if (roomUnsub) { roomUnsub(); roomUnsub = null; }
    const old = document.getElementById('arena-podium-modal');
    if (old) old.remove();

    const reward = 150;
    if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(reward);
    if (window.OyunEfekt) window.OyunEfekt.basari();

    const modal = document.createElement('div');
    modal.id = 'arena-podium-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #22c55e;border-radius:22px;padding:24px 18px;max-width:360px;width:100%;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.75);">
        <div style="font-size:3.2rem;margin-bottom:8px;">🏆</div>
        <h2 style="color:#4ade80;font-size:1.35rem;font-weight:900;margin-bottom:6px;">Hükmen Kazandınız!</h2>
        <p style="color:#cbd5e1;font-size:0.88rem;margin-bottom:10px;">${reasonText}</p>
        <p style="color:#fde047;font-size:0.9rem;font-weight:800;margin-bottom:18px;">+${reward} Genel Puan Kazandınız!</p>
        <button id="arena-forfeit-close" type="button" style="width:100%;padding:12px;border-radius:11px;border:none;background:#22c55e;color:#0f172a;font-weight:900;font-size:0.95rem;cursor:pointer;">✅ Tamam</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('arena-forfeit-close').onclick = () => {
      modal.remove();
      roomId = null;
      document.getElementById('arena-stage').style.display = 'none';
      document.getElementById('arena-lobby').style.display = 'block';
    };
  }

    function listenArenaRoom(code) {
    const { doc, onSnapshot, updateDoc } = firestoreFns;
    let lastRenderedQ = -1;
    let hadMultipleHumans = false;

    // Sayfadan çıkışta veya sekme kapanışında odadan ayrıldığını bildir
    const leaveRoomHandler = () => {
      if (!db || !firestoreFns || !roomId) return;
      const remaining = players.filter(p => p.uid !== myUid);
      updateDoc(doc(db, 'arena_rooms', roomId), {
        players: remaining,
        leftUid: myUid
      }).catch(() => {});
    };
    window.removeEventListener('beforeunload', window._arenaLeaveFn);
    window._arenaLeaveFn = leaveRoomHandler;
    window.addEventListener('beforeunload', leaveRoomHandler);

    roomUnsub = onSnapshot(doc(db, 'arena_rooms', code), (snap) => {
      if (!snap.exists()) {
        if (document.getElementById('arena-stage').style.display === 'block') {
          handleArenaForfeitWin('Rakip odadan ayrıldığı için yarışma tamamlandı.');
        }
        return;
      }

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

        const humans = players.filter(p => !p.isBot);
        if (humans.length > 0 && humans[0].uid === myUid) {
          isHost = true;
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

        const activeHumans = players.filter(p => !p.isBot);
        if (activeHumans.length >= 2) {
          hadMultipleHumans = true;
        }

        // Sadece maç en az 2 gerçek insanla başladıysa ve sonradan 1 kişi kaldıysa hükmen galip bitir
        if (hadMultipleHumans && activeHumans.length === 1 && activeHumans[0].uid === myUid) {
          updateDoc(doc(db, 'arena_rooms', code), { status: 'finished' }).catch(() => {});
          handleArenaForfeitWin('Rakibiniz yarışmadan ayrıldı!');
          return;
        }

        // Eski kurucu ayrıldıysa ve birden fazla insan kaldıysa sıradaki yeni kurucu olur
        if (activeHumans.length > 1 && activeHumans[0].uid === myUid && !isHost) {
          isHost = true;
        }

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
        if (roomUnsub) { roomUnsub(); roomUnsub = null; }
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

        // Kurucu normal şekilde 1.6 sn sonra sonraki soruya geçer.
        // Kurucu değilsek 4.5 sn bekleriz; kurucudan ses çıkmazsa (bağlantısı koptuysa) oyunu devralırız!
        const waitMs = isHost ? 1600 : 4500;
        const currentQSnapshot = qIndex;

        setTimeout(async () => {
          // Eğer bu arada kurucu soruyu zaten ilerlettiyse işlem yapma
          if (qIndex !== currentQSnapshot) return;

          const nextIdx = qIndex + 1;
          if (db && firestoreFns && roomId) {
            const { doc, getDoc, updateDoc } = firestoreFns;
            const ref = doc(db, 'arena_rooms', roomId);
            const snap = await getDoc(ref);
            if (!snap.exists()) {
              handleArenaForfeitWin('Rakibin bağlantısı koptu!');
              return;
            }
            const roomData = snap.data();
            // Kurucu son anda ilerlettiyse dur
            if (roomData.qIndex !== currentQSnapshot || roomData.status === 'finished') return;

            // Kurucu cevap vermediği için artık yeni kurucu biziz
            isHost = true;
            const latestPlayers = (roomData.players || players).filter(p => p.uid === myUid || p.isBot);

            // Odada tek gerçek oyuncu biz kaldıysak hükmen galip bitir
            if (latestPlayers.filter(p => !p.isBot).length <= 1) {
              await updateDoc(ref, { status: 'finished', players: latestPlayers }).catch(() => {});
              handleArenaForfeitWin('Rakibin bağlantısı koptu!');
              return;
            }

            if (nextIdx >= quizList.length) {
              await updateDoc(ref, { status: 'finished', players: latestPlayers });
            } else {
              await updateDoc(ref, { qIndex: nextIdx, players: latestPlayers });
            }
          } else {
            qIndex = nextIdx;
            runArenaQuestion();
          }
        }, waitMs);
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
        if (target && me) {
          target.score = Math.max(target.score || 0, me.score);
          target.lastGain = me.lastGain;
        }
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


    
  
