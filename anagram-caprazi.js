(function initAnagramCaprazi() {
  const GAME_ID = 'anagramcaprazi';
  const LEVEL_KEY = 'bozkarga_anagramcaprazi_level';
  const SCORE_KEY = 'bozkarga_anagramcaprazi_best';
  window.REKLAM_AKTIF = Boolean(window.REKLAM_AKTIF);

  // Çevrimdışı durumda da doğrudan oynanabilen yerleşik anagram paketleri
    const BUILTIN_SETS = Array.of(
    { root: 'LEOPAR', words: Array.of('LEOPAR', 'PARE', 'OPAL', 'ARPA', 'ORAL', 'ROL', 'PAL') },
    { root: 'KALEM', words: Array.of('KALEM', 'KELAM', 'ELMA', 'ALEM', 'KALE', 'AMEL', 'LAM') },
    { root: 'KARPUZ', words: Array.of('KARPUZ', 'PARK', 'KUPA', 'KURA', 'ARZU', 'KUR', 'KAR') },
    { root: 'KARTAL', words: Array.of('KARTAL', 'TARLA', 'KART', 'KRAL', 'KARA', 'ATAL', 'KAT') },
    { root: 'MERAK', words: Array.of('MERAK', 'KREM', 'KARE', 'MERA', 'KAM', 'KAR', 'KEM') },
    { root: 'SARMAK', words: Array.of('SARMAK', 'MARKA', 'KARMA', 'RAKAM', 'ARAMA', 'KASA', 'MASA') },
    { root: 'KİTAP', words: Array.of('KİTAP', 'PATİK', 'TALİP', 'İPTAL', 'PAT', 'TİP', 'KAT') },
    { root: 'BAŞLIK', words: Array.of('BAŞLIK', 'BASKI', 'AŞIK', 'KISA', 'AKIŞ', 'ALIK', 'BAŞ') },
    { root: 'KASVET', words: Array.of('KASVET', 'KASE', 'SEVK', 'KAST', 'AKSE', 'SET', 'KAS') },
    { root: 'SİRKE', words: Array.of('SİRKE', 'KESİR', 'ESİR', 'REİS', 'SERİ', 'İRİ', 'SEK') },
    { root: 'KERVAN', words: Array.of('KERVAN', 'EVRAK', 'REVA', 'KARE', 'VER', 'KAR', 'NAR') },
    { root: 'MANTAR', words: Array.of('MANTAR', 'ARTMA', 'ATMA', 'ARMA', 'MANA', 'NARA', 'TAM') },
    { root: 'KANTAR', words: Array.of('KANTAR', 'AKRAN', 'KARA', 'NARA', 'TAKA', 'KART', 'KAN') },
    { root: 'SULTAN', words: Array.of('SULTAN', 'USLAN', 'ULAN', 'SUNA', 'SUL', 'SAL', 'TAN') },
    { root: 'SANDAL', words: Array.of('SANDAL', 'ASLAN', 'ALAN', 'DALA', 'SADA', 'DAL', 'SAL') },
    { root: 'MANDAL', words: Array.of('MANDAL', 'DALMA', 'DAMLA', 'ALAN', 'DAMA', 'MANA', 'DAM') },
    { root: 'BALKON', words: Array.of('BALKON', 'KOLAN', 'KABLO', 'BLOK', 'BALO', 'KOLA', 'BOL') },
    { root: 'KARTON', words: Array.of('KARTON', 'AKORT', 'KORT', 'ORAK', 'NOTA', 'TON', 'KOR') },
    { root: 'PARDON', words: Array.of('PARDON', 'ORAN', 'PANO', 'ONAR', 'DAR', 'ODA', 'MOR') },
    { root: 'FİNCAN', words: Array.of('FİNCAN', 'İNAN', 'CANİ', 'NİDA', 'CAN', 'ANİ', 'FİN') },
    { root: 'TARÇIN', words: Array.of('TARÇIN', 'ÇINAR', 'ÇIRA', 'ARTI', 'TANI', 'ÇAN', 'TAR') },
    { root: 'KARMAN', words: Array.of('KARMAN', 'KARMA', 'MARKA', 'RAKAM', 'KARA', 'MANA', 'NAM') },
    { root: 'HARMAN', words: Array.of('HARMAN', 'ARMA', 'NARA', 'HARA', 'HAM', 'HAN', 'NAR') },
    { root: 'DERMAN', words: Array.of('DERMAN', 'MADEN', 'MERA', 'NEMA', 'DEM', 'NEM', 'DAR') },
    { root: 'FERMAN', words: Array.of('FERMAN', 'MERA', 'NEMA', 'FENA', 'FAN', 'FEN', 'NAM') },
    { root: 'TERAZİ', words: Array.of('TERAZİ', 'TERZİ', 'ERAT', 'TİRE', 'TEZ', 'ZAT', 'TER') },
    { root: 'PARSEL', words: Array.of('PARSEL', 'SERP', 'APSE', 'PARE', 'SEL', 'SAP', 'PAS') },
    { root: 'KAPSÜL', words: Array.of('KAPSÜL', 'PLAK', 'KALP', 'KÜS', 'SÜP', 'KAS', 'SAL') },
    { root: 'LASTİK', words: Array.of('LASTİK', 'STİL', 'ASİT', 'SAİT', 'KİL', 'TİK', 'SAL') },
    { root: 'İPTAL', words: Array.of('İPTAL', 'TALİP', 'PATİ', 'ALİ', 'PİL', 'TİP', 'ATİ') },
    { root: 'KONSOL', words: Array.of('KONSOL', 'KLON', 'SOLO', 'OLUK', 'SON', 'SOL', 'KOL') },
    { root: 'PASTEL', words: Array.of('PASTEL', 'PALET', 'APSE', 'TELA', 'SET', 'PAS', 'SAL') },
    { root: 'KASTEL', words: Array.of('KASTEL', 'KALE', 'KASE', 'SELA', 'TELA', 'KAS', 'SEL') },
    { root: 'SERHAT', words: Array.of('SERHAT', 'HASRET', 'SAHTE', 'SERA', 'TERA', 'HARS', 'TAS') },
    { root: 'HASRET', words: Array.of('HASRET', 'SERHAT', 'SAHTE', 'HARE', 'RAST', 'SER', 'HAT') },
    { root: 'MAHSUL', words: Array.of('MAHSUL', 'ULAM', 'SULA', 'HAL', 'MAL', 'SAL', 'SUM') },
    { root: 'MARŞAL', words: Array.of('MARŞAL', 'ARMA', 'ALMA', 'MALA', 'ŞAL', 'MAL', 'RAM') },
    { root: 'KORSAN', words: Array.of('KORSAN', 'SONAR', 'ORAN', 'ONAR', 'KORA', 'KOR', 'SON') },
    { root: 'PANJUR', words: Array.of('PANJUR', 'JURNA', 'NAR', 'RUN', 'PAN', 'RUP', 'NUR') },
    { root: 'SANCAK', words: Array.of('SANCAK', 'ANCAK', 'KASA', 'SANA', 'CANA', 'AKSA', 'CAN') },
    { root: 'MİMARİ', words: Array.of('MİMARİ', 'MİMAR', 'AMİR', 'İMAR', 'MİRİ', 'MİR', 'İRİ') },
    { root: 'SERİN', words: Array.of('SERİN', 'ESİR', 'REİS', 'SERİ', 'SİNİ', 'ERİN', 'SEN') },
    { root: 'KARİNA', words: Array.of('KARİNA', 'KARİN', 'İRAN', 'RİNA', 'KARA', 'NAR', 'KAR') },
    { root: 'MARİNA', words: Array.of('MARİNA', 'MİNA', 'AMİR', 'İMAR', 'RİNA', 'MANA', 'NAM') },
    { root: 'GALERİ', words: Array.of('GALERİ', 'GERİ', 'ERGİ', 'LİRA', 'GALE', 'GAR', 'GİR') },
    { root: 'KALORİ', words: Array.of('KALORİ', 'LİRA', 'KORA', 'ORAK', 'KİLO', 'KOL', 'ROL') },
    { root: 'SENATO', words: Array.of('SENATO', 'NOTA', 'SONA', 'TON', 'SON', 'SET', 'SEN') },
    { root: 'TEORİK', words: Array.of('TEORİ', 'TERK', 'KORT', 'TİRE', 'ERİT', 'KOR', 'TEK') },
    { root: 'MORFİN', words: Array.of('MORFİN', 'FORM', 'NORM', 'MİR', 'FON', 'MOR', 'FİN') },
    { root: 'KOMBİN', words: Array.of('KOMBİN', 'KOMBİ', 'BİN', 'KİM', 'KİN', 'KOMİ', 'KOM') },
    { root: 'SİSTEM', words: Array.of('SİSTEM', 'SİTE', 'İSTEM', 'TEST', 'MEST', 'SEMT', 'SES') },
    { root: 'KÜLTÜR', words: Array.of('KÜLTÜR', 'KÜLT', 'TÜRK', 'TÜR', 'KÜR', 'KÜL', 'LÜK') },
    { root: 'DESTAN', words: Array.of('DESTAN', 'EDAT', 'DANE', 'SENA', 'SET', 'SEN', 'TAN') },
    { root: 'MEKTUP', words: Array.of('MEKTUP', 'KUTUP', 'KUP', 'TEK', 'TUP', 'KUM', 'PUT') },
    { root: 'ZEYTİN', words: Array.of('ZEYTİN', 'NİYET', 'YETİ', 'TEZ', 'YİN', 'TİN', 'NET') },
    { root: 'PEYNİR', words: Array.of('PEYNİR', 'PERİ', 'PİRE', 'YENİ', 'İRİN', 'ERİN', 'PEY') },
    { root: 'TARİFE', words: Array.of('TARİFE', 'TARİF', 'ARİFE', 'TİRE', 'RAF', 'TER', 'FİT') },
    { root: 'KAFİLE', words: Array.of('KAFİLE', 'FAİL', 'ELİF', 'FİLE', 'KALE', 'AİLE', 'FİL') },
    { root: 'HARİTA', words: Array.of('HARİTA', 'TARİH', 'HATIR', 'RAHAT', 'HATA', 'HAT', 'TAR') },
    { root: 'SAHİFE', words: Array.of('SAHİFE', 'SAHİ', 'SEFA', 'FES', 'HAS', 'SAF', 'HİS') }
  );
  (function expandUniqueAnagramSets() {
    function sigOf(word) {
      return String(word || '').toLocaleUpperCase('tr-TR').split('').sort().join('');
    }
    function canBuild(word, poolCounts) {
      const need = {};
      for (let i = 0; i < word.length; i++) {
        const ch = word.charAt(i);
        need[ch] = (need[ch] || 0) + 1;
        if (need[ch] > (poolCounts[ch] || 0)) return false;
      }
      return true;
    }

    const usedSigs = new Set();
    const deduped = [];
    BUILTIN_SETS.forEach(function (item) {
      const root = String(item.root || '').toLocaleUpperCase('tr-TR');
      const sig = sigOf(root);
      if (!root || usedSigs.has(sig)) return;
      usedSigs.add(sig);
      const uniqueWords = Array.from(new Set(item.words.map(function (w) {
        return String(w).toLocaleUpperCase('tr-TR');
      })));
      deduped.push({ root: root, words: uniqueWords });
    });
    BUILTIN_SETS.length = 0;
    deduped.forEach(function (x) { BUILTIN_SETS.push(x); });

    const wordBag = new Set();
    BUILTIN_SETS.forEach(function (s) {
      wordBag.add(s.root);
      s.words.forEach(function (w) { wordBag.add(w); });
    });

    const extSources = [
      window.HARICI_TDK_SOZLUK, window.SOZLUK, window.sozluk,
      window.KELIMELER, window.kelimeler, window.TDK_SOZLUK, window.WORDS
    ];
    extSources.forEach(function (src) {
      if (!src) return;
      const list = src instanceof Set ? Array.from(src) : (Array.isArray(src) ? src : Object.keys(src));
      list.forEach(function (entry) {
        const raw = typeof entry === 'string' ? entry : (entry && (entry.kelime || entry.word || entry.k));
        const w = String(raw || '').trim().toLocaleUpperCase('tr-TR');
        if (w.length >= 3 && w.length <= 7 && /^[A-PR-VYZÇĞİÖŞÜ]+$/.test(w)) {
          wordBag.add(w);
        }
      });
    });

    const extraRoots = [
      'AKBABA','AKVARYUM','ALACAK','ALBAY','ALTIN','ANADOLU','ANAHTAR','ANLAM',
      'ARABA','ARALIK','ARAZİ','ARMUT','ARŞİV','ASANSÖR','ASKER','ATÖLYE','AVUKAT',
      'AYDIN','AYNA','BADEM','BAGAJ','BAHÇE','BAKIR','BAKLAVA','BALIK','BALİNA',
      'BANYO','BARDAK','BARIŞ','BASINÇ','BAŞKAN','BAVUL','BAYRAK','BELGE','BENZİN',
      'BERBER','BEYAZ','BIÇAK','BİBER','BİLGİ','BİNA','BİTKİ','BLUZ','BOĞAZ',
      'BOMBA','BONCUK','BOSTAN','BOYUT','BÖCEK','BÖLGE','BÖREK','BRANŞ','BUĞDAY','BULUT',
      'BURUN','BÜTÇE','CADDE','CAMİ','CANLI','CEVAP','CEVİZ','CİHAZ',
      'CÜMLE','ÇADIR','ÇAĞRI','ÇAKIL','ÇAKMAK','ÇAMUR','ÇANTA','ÇARŞAF',
      'ÇARŞI','ÇATAL','ÇEKİÇ','ÇELİK','ÇEMBER','ÇENE','ÇERÇEVE','ÇEŞME','ÇİÇEK',
      'ÇİMEN','ÇİNKO','ÇİZGİ','ÇOBAN','ÇORAP','ÇORBA','ÇÖREK','ÇUBUK',
      'ÇUKUR','DAĞCI','DAİRE','DAKİKA','DALGA','DAMAR','DAMLA','DAVET','DAVUL',
      'DEFTER','DEĞER','DEKOR','DEMİR','DENEY','DENİZ','DEPREM','DERECE','DERGİ',
      'DERYA','DESEN','DESTEK','DEVLET','DİKEN','DİLEK','DİLİM','DİREK','DİZGİN','DOĞAL',
      'DOKTOR','DOLAP','DOLMUŞ','DOMATES','DOSYA','DÖKÜM','DÖNEM','DÖŞEME','DURAK','DURUM',
      'DUVAR','DUYGU','DÜĞME','DÜĞÜN','DÜNYA','DÜRBÜN','DÜZEN','ECZANE','EĞİTİM',
      'EKMEK','EKRAN','ELBİSE','ELMAS','EMEKLİ','EMLAK','ENERJİ','ENGEL','ENKAZ','ESNAF',
      'EŞARP','ETİKET','EVRAK','EYLÜL','FATURA','FENER','FERAH','FIÇI','FINDIK',
      'FIRÇA','FIRIN','FIRTINA','FİDAN','FİKİR','FİLM','FİYAT','FLÜT','FORMA','FREN',
      'FUAR','FUTBOL','GARSON','GAZETE','GECE','GEÇİT','GELİN','GEMİ','GERÇEK','GEZEGEN',
      'GİTAR','GÖLGE','GÖMLEK','GÖREV','GÖRSEL','GÖZLÜK','GRAFİK','GURUR','GÜBRE','GÜMÜŞ',
      'GÜNEŞ','GÜNLÜK','GÜVEN','HABER','HAFIZA','HAFTA','HAKEM','HALAT','HALKA','HAMUR',
      'HANÇER','HARF','HASAT','HASTA','HATIRA','HAVLU','HAVUÇ','HAVUZ','HAYAL','HAYVAN',
      'HAZİNE','HEDEF','HEDİYE','HEKİM','HELYUM','HESAP','HEYKEL','HİZMET','HOROZ','HUKUK',
      'HURMA','IHLAMUR','IRMAK','ISPANAK','IŞIK','IZGARA','İÇECEK','İFADE','İĞNE','İKLİM',
      'İLAÇ','İLHAM','İMZA','İNANÇ','İNCİR','İNSAN','İPLİK','İRADE','İSKELE','İŞARET',
      'İŞLEM','JAPON','JETON','JİLET','KABAK','KABLO','KABUK','KADİFE','KADRO','KAFES',
      'KAĞIT','KAHVE','KAİDE','KALKAN','KALP','KAMERA','KAMYON','KANAL','KANAT','KANEPE',
      'KANUN','KAPAK','KAPI','KAPLAN','KAPTAN','KARAR','KARDEŞ','KARGA','KARNE','KASABA',
      'KASET','KAŞIK','KATKI','KAVAK','KAVUN','KAYAK','KAYIK','KAYISI','KAYNAK','KAZAK',
      'KAZAN','KEÇİ','KEDİ','KEKİK','KELEBEK','KEMER','KEMAN','KENAR','KENT','KERPİÇ',
      'KESER','KETEN','KILIÇ','KILIF','KIMIZ','KİBRİT','KİLİM','KİLİT','KİMYA','KİRAZ',
      'KİRİŞ','KLAVYE','KLİMA','KOLTUK','KOMŞU','KONAK','KONSER','KOPYA','KORKU','KORNA',
      'KOŞUL','KOVAN','KOYUN','KÖFTE','KÖMÜR','KÖPEK','KÖPRÜ','KÖRFEZ','KÖŞE','KÖYLÜ',
      'KRAL','KREDİ','KRİSTAL','KROKİ','KULAK','KULE','KULÜP','KUMAŞ','KUMRAL','KUNDUZ',
      'KURAL','KURBAN','KURŞUN','KURU','KUSUR','KUTU','KUYRUK','KUZEY','KUZU','KÜPE',
      'KÜREK','KÜRSÜ','KÜTÜK','LAHANA','LAMBA','LAVAŞ','LEĞEN','LEVHA','LEZZET','LİMAN',
      'LİMON','LİSTE','LOKANTA','LOKMA','MADDE','MADEN','MAĞARA','MAĞAZA','MAKAS','MAKİNE',
      'MANDA','MANZARA','MARKET','MARUL','MASA','MASKE','MATBAA','MAVİ','MECLİS','MEDYA',
      'MELEK','MEMUR','MENDİL','MERCAN','MERKEZ','MERMER','MESAJ','MESLEK','METAL','METRE',
      'MEVSİM','MEYDAN','MEYVE','MİDE','MİLYON','MİMAR','MİNDER','MİRAS','MİSAFİR','MİZAH',
      'MODEL','MOTOR','MUHABİR','MUMYA','MUSLUK','MUTFAK','MÜDÜR','MÜHÜR','MÜZİK','NAKIŞ',
      'NALBUR','NAMAZ','NANE','NASİHAT','NAZAR','NEFES','NEHİR','NESİL','NEŞE','NİSAN',
      'NİŞAN','NOHUT','NOKTA','NOTA','NUMARA','OCAK','ODUN','OFİS','OĞLAK','OKUL',
      'OKYANUS','OLAY','OLGUN','OLUK','OMUZ','ONARIM','ORMAN','ORTAK','OTEL','OTOBÜS',
      'OYUNCAK','ÖDÜL','ÖĞLEN','ÖĞRENCİ','ÖLÇÜ','ÖMÜR','ÖRDEK','ÖRNEK','ÖRTÜ','ÖYKÜ',
      'ÖZET','ÖZLEM','PAKET','PALTO','PAMUK','PANCAR','PANO','PAPATYA','PARA','PARFÜM',
      'PARK','PARMAK','PASTA','PATATES','PAZAR','PEÇETE','PELİKAN','PENCERE','PERDE','PERGEL',
      'PERİ','PERVANE','PEYNİR','PİJAMA','PİLAV','PİLOT','PİPET','PİYANO','PİZZA','PLAJ',
      'PLAKA','PLAN','POĞAÇA','POLİS','POMPA','POSTA','POŞET','PRATİK','PRİZ','PROJE',
      'PUDRA','PUSULA','RADYO','RAKET','RAMAZAN','RANZA','RAPOR','REÇEL','REHBER','REKLAM',
      'RENDE','RESİM','RESSAM','RİTİM','ROBOT','ROKET','ROMAN','ROTA','RUHSAT','RÜYA',
      'RÜZGAR','SAAT','SABAH','SABUN','SAÇMA','SADECE','SAĞLIK','SAHİL','SAHNE','SAKIZ',
      'SALATA','SALÇA','SALON','SAMAN','SANAT','SANDIK','SANİYE','SANKİ','SAPAK','SARAY',
      'SARGI','SATIR','SATRANÇ','SAVAŞ','SAYFA','SEBZE','SEÇİM','SEDEF','SEFER','SEHPA',
      'SEKİZ','SELAM','SEMER','SENET','SEPET','SERAMİK','SERÇE','SERGİ','SERVET','SEVDA',
      'SEYAHAT','SEZON','SICAK','SIĞIR','SINAV','SINIR','SIRADAĞ','SİGORTA','SİLAH','SİLGİ',
      'SİMİT','SİNEMA','SİNYAL','SİRK','SİVRİ','SOFRA','SOĞAN','SOĞUK','SOKAK','SOLUK',
      'SOMUN','SORGU','SORUN','SOYAD','SÖZLÜK','SPORCU','STADYUM','SUBAY','SUCUK','SUNUM',
      'SURAT','SUSAM','SÜPÜRGE','SÜRAHİ','SÜREÇ','SÜRÜCÜ','SÜTLAÇ','SÜTUN','ŞAFAK','ŞAHİN',
      'ŞAİR','ŞAKA','ŞALGAM','ŞANS','ŞAPKA','ŞARKI','ŞARJ','ŞEBEKE','ŞEHİR','ŞEKER',
      'ŞELALE','ŞEMSİYE','ŞERİT','ŞİFRE','ŞİİR','ŞİKAYET','ŞİMŞEK','ŞİŞE','ŞOFÖR','ŞÖMİNE',
      'ŞÖVALYE','ŞUBAT','ŞURUP','TABAK','TABELA','TABLO','TABURE','TAHTA','TAKVİM','TALEP',
      'TAMİR','TANIK','TARAK','TARİF','TARİH','TARLA','TASARIM','TAŞIT','TATİL','TATLI',
      'TAVAN','TAVLA','TAVŞAN','TAVUK','TAYFA','TAZE','TEBEŞİR','TEDAVİ','TEHLİKE','TEKNE',
      'TEKRAR','TELEFON','TEMEL','TENCERE','TENİS','TEPSİ','TERLİK','TERMOS','TESİS','TESTERE',
      'TEZGAH','TIĞ','TIRNAK','TİYATRO','TOHUM','TOKA','TOMRUK','TOPRAK','TORBA','TORUN',
      'TOZLU','TÖREN','TRAFİK','TRAMVAY','TREN','TUĞLA','TULUM','TURİST','TURP','TURŞU',
      'TURUNCU','TUTKAL','TUVAL','TUZAK','TÜNEL','TÜRKÜ','TÜTÜN','UÇAK','UÇURTMA','UFUK',
      'ULAŞIM','ULUS','UMUT','UNVAN','USTA','UYDU','UYGAR','UYKU','UYUM','UZAK',
      'UZAY','UZMAN','ÜÇGEN','ÜLKE','ÜRETİM','ÜRÜN','ÜSTÜN','ÜŞÜME','ÜZÜM','VADİ',
      'VAGON','VAKİT','VALİZ','VAPUR','VARİL','VASITA','VATAN','VAZO','VEDA','VERGİ',
      'VEZİR','VİDA','VİDEO','VİLLA','VİRAJ','VİŞNE','VİTAMİN','VOLKAN','VURGU','YABAN',
      'YAĞMUR','YAKA','YAKIT','YALAN','YALÇIN','YAMAÇ','YANGIN','YANIT','YAPRAK','YARGI',
      'YARIM','YARIŞ','YASTIK','YAŞAM','YATAK','YATIRIM','YAVAŞ','YAYLA','YAZAR','YAZLIK',
      'YEDEK','YELEK','YELKEN','YEMEK','YEMİN','YENGEÇ','YENİLİK','YEREL','YEŞİL','YETENEK',
      'YILAN','YILDIZ','YILKI','YİĞİT','YOĞURT','YOLCU','YORGAN','YORUM','YÖNTEM','YUMURTA',
      'YUNUS','YURT','YUVA','YÜKLÜK','YÜKSEK','YÜREK','YÜZÜK','ZAFER','ZAMAN','ZAMBAK',
      'ZARF','ZEBRA','ZEKA','ZEMİN','ZENGİN','ZİNCİR','ZİRVE','ZİYARET','ZORLUK','ZÜMRÜT','ZÜRAFA'
    ];
    extraRoots.forEach(function (w) { wordBag.add(w); });

    const allWords = Array.from(wordBag);
    const TARGET_LEVELS = 650;
    for (let i = 0; i < extraRoots.length && BUILTIN_SETS.length < TARGET_LEVELS; i++) {
      const root = extraRoots[i];
      if (root.length < 4 || root.length > 8) continue;
      const sig = sigOf(root);
      if (usedSigs.has(sig)) continue;
      const counts = {};
      for (let c = 0; c < root.length; c++) {
        const ch = root.charAt(c);
        counts[ch] = (counts[ch] || 0) + 1;
      }
      const subs = [root];
      for (let j = 0; j < allWords.length && subs.length < 7; j++) {
        const cand = allWords[j];
        if (cand === root || cand.length < 3 || cand.length > root.length) continue;
        if (canBuild(cand, counts)) subs.push(cand);
      }
      if (subs.length < 3) {
        if (root.length >= 4) subs.push(root.slice(0, 3));
        if (root.length >= 5) subs.push(root.slice(1, 4));
      }
      usedSigs.add(sig);
      BUILTIN_SETS.push({ root: root, words: subs });
    }
    window.AC_TOTAL_LEVELS = BUILTIN_SETS.length;
  })();
(function initAnagramCapraziLevelDropdown() {
  "use strict";

  var LEVEL_KEY = "bozkarga_anagramcaprazi_level";
  var DONE_KEY = "bozkarga_anagramcaprazi_done";
  var PICKED_PARAM = "ac_lvl";

  function readDone() {
    try {
      var arr = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveDone(num) {
    var n = parseInt(num, 10);
    if (!n || n < 1) return;
    var list = readDone();
    if (list.indexOf(n) === -1) {
      list.push(n);
      list.sort(function (a, b) { return a - b; });
      try {
        localStorage.setItem(DONE_KEY, JSON.stringify(list));
      } catch (e) {}
    }
  }

  function getTotalCount() {
    var count = parseInt(window.AC_TOTAL_LEVELS || "0", 10);
    return count > 0 ? count : 600;
  }

  function findBadge() {
    var list = document.querySelectorAll("div, span, button");
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.id === "ac-inline-select" || el.closest("#ac-inline-select")) continue;
      if (el.children.length > 0) continue;
      if (/^Bölüm\s+\d+$/i.test(String(el.textContent || "").trim())) {
        return el;
      }
    }
    return null;
  }

  function mount() {
    var badge = findBadge();
    if (!badge || document.getElementById("ac-inline-select")) return;
    var total = getTotalCount();
    var doneList = readDone();
        var savedIdx = parseInt(localStorage.getItem(LEVEL_KEY) || "0", 10);
    var current = isNaN(savedIdx) ? 1 : savedIdx + 1;
    if (current < 1) current = 1;
    if (current > total) current = total;

    var sel = document.createElement("select");
    sel.id = "ac-inline-select";
    sel.setAttribute("aria-label", "Bölüm seç");
    sel.style.cssText =
      "background:rgba(15,23,42,0.92);color:#facc15;border:1px solid rgba(250,204,21,0.45);" +
      "border-radius:10px;padding:3px 8px;font-size:inherit;font-weight:800;cursor:pointer;outline:none;";

    for (var i = 1; i <= total; i++) {
      var opt = document.createElement("option");
      opt.value = String(i);
      opt.textContent = "Bölüm " + i + (doneList.indexOf(i) !== -1 ? " ✓" : "");
      if (i === current) opt.selected = true;
      sel.appendChild(opt);
    }

    sel.addEventListener("change", function () {
      var chosen = parseInt(sel.value, 10) || 1;
      localStorage.setItem(LEVEL_KEY, String(Math.max(0, chosen - 1)));
      var url = new URL(location.href);
      url.searchParams.set(PICKED_PARAM, String(chosen));
      location.replace(url.toString());
    });

    badge.textContent = "";
    badge.appendChild(sel);
  }

  var params = new URLSearchParams(location.search || "");
  if (!params.get(PICKED_PARAM)) {
    var totalInit = getTotalCount();
    var doneInit = readDone();
    var undone = [];
    for (var k = 1; k <= totalInit; k++) {
      if (doneInit.indexOf(k) === -1) undone.push(k);
    }
        var pick;
    if (undone.length > 0) {
      pick = undone[Math.floor(Math.random() * undone.length)];
    } else {
      pick = 1 + Math.floor(Math.random() * totalInit);
    }

  localStorage.setItem(LEVEL_KEY, String(Math.max(0, pick - 1)));
    var u = new URL(location.href);
    u.searchParams.set(PICKED_PARAM, String(pick));
    history.replaceState(null, "", u.toString());
  }

  if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === "function" && !window.ZekaSistemi.puanEkle._acDoneV2) {
    var orig = window.ZekaSistemi.puanEkle;
    var wrap = function () {
           var curIdx = parseInt(localStorage.getItem(LEVEL_KEY) || "0", 10);
      var cur = isNaN(curIdx) ? 1 : curIdx + 1;
      saveDone(cur);
      return orig.apply(this, arguments);
    };
    wrap._acDoneV2 = true;
    window.ZekaSistemi.puanEkle = wrap;
  }

    if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
  setTimeout(mount, 250);

  var keepTimer = null;
  var keepObs = new MutationObserver(function () {
    if (document.getElementById("ac-inline-select")) return;
    clearTimeout(keepTimer);
    keepTimer = setTimeout(mount, 40);
  });
  keepObs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();



  function upTR(str) {
    return String(str || '').trim().toLocaleUpperCase('tr-TR');
  }

  function countLetters(word) {
    const map = {};
    for (let i = 0; i < word.length; i++) {
      const ch = word.charAt(i);
      map[ch] = (map[ch] || 0) + 1;
    }
    return map;
  }

  function canBuildFrom(word, poolMap) {
    const need = countLetters(word);
    const keys = Object.keys(need);
    for (let i = 0; i < keys.length; i++) {
      const ch = keys[i];
      if ((poolMap[ch] || 0) < need[ch]) return false;
    }
    return true;
  }

    function isLikelyInflected(word, baseSet) {
    if (word.length >= 5 && /[IİUÜ]$/.test(word)) {
      const stem = word.slice(0, -1);
      if (baseSet.has(stem)) return true;
    }
    return false;
  }

  function collectSubAnagrams(rootWord, preferredWords) {
    const poolMap = countLetters(rootWord);
    const boardList = Array.of();
    const boardSet = new Set();
    const bonusSet = new Set();

    preferredWords.forEach(function (w) {
      const u = upTR(w);
      if (u.length >= 3 && u.length <= rootWord.length && canBuildFrom(u, poolMap) && !boardSet.has(u)) {
        boardSet.add(u);
        boardList.push(u);
      }
    });

    if (window.HARICI_TDK_SOZLUK instanceof Set) {
      window.HARICI_TDK_SOZLUK.forEach(function (raw) {
        const u = upTR(raw);
        if (u.length < 3 || u.length > rootWord.length || !/^[A-ZÇĞİÖŞÜ]+$/.test(u)) return;
        if (!canBuildFrom(u, poolMap)) return;
        bonusSet.add(u);
        if (!boardSet.has(u) && !isLikelyInflected(u, boardSet) && !isLikelyInflected(u, bonusSet)) {
          boardSet.add(u);
          boardList.push(u);
        }
      });
    }

    boardList.forEach(function (w) { bonusSet.delete(w); });
    return { board: boardList, all: new Set(boardList.concat(Array.from(bonusSet))) };
  }


  function buildCrosswordLayout(candidateWords) {
    const sorted = candidateWords
      .slice()
      .sort(function (a, b) { return b.length - a.length; })
      .slice(0, 14);
    const occupied = {};
    const placed = Array.of();

    function keyOf(r, c) { return r + ',' + c; }

    function canPlace(word, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      if (occupied[keyOf(r - dr, c - dc)]) return false;
      if (occupied[keyOf(r + dr * word.length, c + dc * word.length)]) return false;

      let crosses = 0;
      for (let i = 0; i < word.length; i++) {
        const nr = r + dr * i;
        const nc = c + dc * i;
        const existing = occupied[keyOf(nr, nc)];
        if (existing) {
          if (existing !== word.charAt(i)) return false;
          crosses += 1;
        } else {
          if (occupied[keyOf(nr + dc, nc + dr)] || occupied[keyOf(nr - dc, nc - dr)]) {
            return false;
          }
        }
      }
      return placed.length === 0 || crosses >= 1;
    }

    function commit(word, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      const coords = Array.of();
      for (let i = 0; i < word.length; i++) {
        const nr = r + dr * i;
        const nc = c + dc * i;
        occupied[keyOf(nr, nc)] = word.charAt(i);
        coords.push(keyOf(nr, nc));
      }
      placed.push({ word: word, r: r, c: c, dir: dir, coords: coords, solved: false });
    }

    if (sorted.length > 0) commit(sorted[0], 0, 0, 'V');

    for (let wi = 1; wi < sorted.length && placed.length < 7; wi++) {
      const w = sorted[wi];
      let done = false;
      for (let pi = 0; pi < placed.length && !done; pi++) {
        const p = placed[pi];
        const nextDir = p.dir === 'V' ? 'H' : 'V';
        for (let a = 0; a < p.word.length && !done; a++) {
          for (let b = 0; b < w.length && !done; b++) {
            if (p.word.charAt(a) !== w.charAt(b)) continue;
            const anchorR = p.r + (p.dir === 'V' ? a : 0);
            const anchorC = p.c + (p.dir === 'H' ? a : 0);
            const startR = anchorR - (nextDir === 'V' ? b : 0);
            const startC = anchorC - (nextDir === 'H' ? b : 0);
            if (canPlace(w, startR, startC, nextDir)) {
              commit(w, startR, startC, nextDir);
              done = true;
            }
          }
        }
      }
    }

    let minR = 999, maxR = -999, minC = 999, maxC = -999;
    Object.keys(occupied).forEach(function (k) {
      const parts = k.split(',');
      const r = Number(parts[0]);
      const c = Number(parts[1]);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    });

    const cells = {};
    placed.forEach(function (p) {
      p.r -= minR;
      p.c -= minC;
      p.coords = p.coords.map(function (k) {
        const parts = k.split(',');
        const nr = Number(parts[0]) - minR;
        const nc = Number(parts[1]) - minC;
        const nk = keyOf(nr, nc);
        cells[nk] = occupied[k];
        return nk;
      });
    });

    return {
      rows: maxR - minR + 1,
      cols: maxC - minC + 1,
      cells: cells,
      placed: placed
    };
  }
  let level = parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10) || 1;
  let totalScore = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10) || 0;
  let wheelLetters = Array.of();
  let selectedOrder = Array.of();
  let dragging = false;
  let pickCellMode = false;
  let singleHintCount = 0;
  let bonusWords = new Set();
  let allValidWords = new Set();
  let revealedCells = new Set();
  let layout = null;

  function addHubScore(pts) {
    totalScore += pts;
    localStorage.setItem(SCORE_KEY, String(totalScore));
    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function') {
      window.ZekaSistemi.puanEkle(pts);
    }
    if (typeof window.bbSaveGameHighscore === 'function') {
      window.bbSaveGameHighscore(GAME_ID, totalScore);
    }
  }

  function requestHintAd(needsAd, onGranted) {
    if (!needsAd || !window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      onGranted();
      return;
    }
    document.getElementById('ac-msg').textContent = 'İpucu için kısa reklam açılıyor...';
    window.gosterOdulluReklam(onGranted, function () {
      document.getElementById('ac-msg').textContent = 'Reklam tamamlanmadığı için ipucu açılmadı.';
    });
  }

  function syncSolvedWords() {
    layout.placed.forEach(function (p) {
      if (!p.solved && p.coords.every(function (k) { return revealedCells.has(k); })) {
        p.solved = true;
      }
    });
  }

  function renderBoard() {
    const board = document.getElementById('ac-board');
    board.style.gridTemplateColumns = 'repeat(' + layout.cols + ', 31px)';
    board.innerHTML = '';

    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const k = r + ',' + c;
        const ch = layout.cells[k];
        const cell = document.createElement('div');
        if (!ch) {
          cell.className = 'ac-cell empty';
        } else if (revealedCells.has(k)) {
          cell.className = 'ac-cell open';
          cell.textContent = ch;
        } else {
          cell.className = 'ac-cell slot' + (pickCellMode ? ' pick-target' : '');
          cell.onclick = function () {
            if (!pickCellMode) return;
            pickCellMode = false;
            revealedCells.add(k);
            syncSolvedWords();
            if (window.OyunEfekt) window.OyunEfekt.tikla();
            checkLevelComplete();
            renderAll();
          };
        }
        board.appendChild(cell);
      }
    }
  }

    function renderWheel() {
    const wheel = document.getElementById('ac-wheel');
    wheel.querySelectorAll('.ac-letter, .ac-line-svg').forEach(function (el) { el.remove(); });
    const count = wheelLetters.length;
    const radius = 66;
    const coords = wheelLetters.map(function (_, idx) {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      return {
        x: 96 + Math.cos(angle) * radius,
        y: 96 + Math.sin(angle) * radius
      };
    });

    if (selectedOrder.length >= 2) {
      const ns = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'ac-line-svg');
      svg.setAttribute('viewBox', '0 0 192 192');
      svg.style.cssText = 'position:absolute;inset:0;width:192px;height:192px;pointer-events:none;z-index:1;';
      const poly = document.createElementNS(ns, 'polyline');
      const pts = selectedOrder.map(function (i) {
        const p = coords[i];
        return p ? (p.x.toFixed(1) + ',' + p.y.toFixed(1)) : '';
      }).filter(Boolean).join(' ');
      poly.setAttribute('points', pts);
      poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', '#facc15');
      poly.setAttribute('stroke-width', '5');
      poly.setAttribute('stroke-linecap', 'round');
      poly.setAttribute('stroke-linejoin', 'round');
      poly.setAttribute('opacity', '0.88');
      svg.appendChild(poly);
      wheel.insertBefore(svg, wheel.firstChild);
    }

    wheelLetters.forEach(function (ch, idx) {
      const x = coords[idx].x;
      const y = coords[idx].y;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ac-letter' + (selectedOrder.indexOf(idx) !== -1 ? ' picked' : '');
      btn.style.left = x + 'px';
      btn.style.top = y + 'px';
      btn.dataset.idx = String(idx);
      btn.textContent = ch;
      btn.onpointerdown = function (e) {
        e.preventDefault();
        if (btn.hasPointerCapture && btn.hasPointerCapture(e.pointerId)) {
          btn.releasePointerCapture(e.pointerId);
        }
        dragging = true;
        selectedOrder = Array.of(idx);
        updatePreview();
        renderWheel();
      };


      wheel.appendChild(btn);
    });
  }

  function updatePreview() {
    const word = selectedOrder.map(function (i) { return wheelLetters[i]; }).join('');
    document.getElementById('ac-preview').textContent = word || '·';
  }

  function checkLevelComplete() {
    const doneCount = layout.placed.filter(function (p) { return p.solved; }).length;
    if (doneCount === layout.placed.length && layout.placed.length > 0) {
      addHubScore(80);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('ac-msg').textContent = 'Bulmaca tamamlandı! +80 puan.';
      setTimeout(function () { startLevel(level + 1); }, 1100);
    }
  }

  function submitCurrentSelection() {
    if (selectedOrder.length < 3) {
      selectedOrder = Array.of();
      updatePreview();
      renderWheel();
      return;
    }
    const word = selectedOrder.map(function (i) { return wheelLetters[i]; }).join('');
    selectedOrder = Array.of();
    updatePreview();

    const target = layout.placed.find(function (p) { return p.word === word; });
    if (target && !target.solved) {
      target.solved = true;
      target.coords.forEach(function (k) { revealedCells.add(k); });
      syncSolvedWords();
      addHubScore(word.length * 10);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('ac-msg').textContent = word + ' yerleşti!';
      checkLevelComplete();
    } else if (allValidWords.has(word) && !target && !bonusWords.has(word)) {
      bonusWords.add(word);
      addHubScore(10);
      document.getElementById('ac-msg').textContent = 'Bonus kelime: ' + word + ' (+10 puan)';
    } else {
      if (window.OyunEfekt) window.OyunEfekt.hata();
      document.getElementById('ac-msg').textContent = target ? 'Bu kelime zaten açık.' : 'Uygun anagram bulunamadı.';
    }
    renderAll();
  }

  function revealRandomCells(count) {
    const closed = Object.keys(layout.cells).filter(function (k) { return !revealedCells.has(k); });
    if (closed.length === 0) return;
    closed.sort(function () { return Math.random() - 0.5; });
    closed.slice(0, count).forEach(function (k) { revealedCells.add(k); });
    syncSolvedWords();
    if (window.OyunEfekt) window.OyunEfekt.tikla();
    checkLevelComplete();
    renderAll();
  }

  function renderAll() {
    const doneCount = layout.placed.filter(function (p) { return p.solved; }).length;
    document.getElementById('ac-lvl').textContent = 'Bölüm ' + level;
    document.getElementById('ac-found').textContent = doneCount + ' / ' + layout.placed.length;
    document.getElementById('ac-score').textContent = 'Puan: ' + totalScore;
    document.getElementById('ac-bonus-txt').textContent = 'Bonus ' + bonusWords.size;
    document.getElementById('ac-pick-btn').classList.toggle('active', pickCellMode);
    renderBoard();
    renderWheel();
  }

  function startLevel(lvl) {
    level = Math.max(1, lvl);
    localStorage.setItem(LEVEL_KEY, String(level));
    const pack = BUILTIN_SETS[(level - 1) % BUILTIN_SETS.length];
    const sub = collectSubAnagrams(pack.root, pack.words);
    allValidWords = sub.all;
    layout = buildCrosswordLayout(sub.board.length >= 3 ? sub.board : pack.words);
    wheelLetters = upTR(pack.root).split('').sort(function () { return Math.random() - 0.5; });
    selectedOrder = Array.of();
    revealedCells = new Set();
    bonusWords = new Set();
    pickCellMode = false;
    singleHintCount = 0;
    updatePreview();
    renderAll();
  }

    function stepWheelLetter(idx) {
    const len = selectedOrder.length;
    if (len >= 2 && selectedOrder[len - 2] === idx) {
      selectedOrder.pop();
      updatePreview();
      renderWheel();
      return;
    }
    if (selectedOrder.indexOf(idx) === -1) {
      selectedOrder.push(idx);
      updatePreview();
      renderWheel();
    }
  }

  function hitWheelAtPoint(clientX, clientY) {
    const el = document.elementFromPoint(clientX, clientY);
    const letterBtn = el && el.closest ? el.closest('.ac-letter') : null;
    if (letterBtn) {
      stepWheelLetter(Number(letterBtn.dataset.idx));
    }
  }

  function finishWheelDrag() {
    if (!dragging) return;
    dragging = false;
    submitCurrentSelection();
  }

  window.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    e.preventDefault();
    hitWheelAtPoint(e.clientX, e.clientY);
  }, { passive: false });

  window.addEventListener('pointerup', finishWheelDrag);
  window.addEventListener('pointercancel', finishWheelDrag);

  document.getElementById('ac-wheel').addEventListener('touchmove', function (e) {
    if (!dragging || !e.touches || !e.touches[0]) return;
    e.preventDefault();
    hitWheelAtPoint(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  window.addEventListener('touchend', finishWheelDrag);


  document.getElementById('ac-wheel').addEventListener('pointermove', function (e) {
    if (!dragging) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el && el.classList.contains('ac-letter')) {
      stepWheelLetter(Number(el.dataset.idx));
    }
  });


  document.getElementById('ac-shuffle-btn').onclick = function () {
    wheelLetters.sort(function () { return Math.random() - 0.5; });
    renderWheel();
  };
  document.getElementById('ac-pick-btn').onclick = function () {
    pickCellMode = !pickCellMode;
    document.getElementById('ac-msg').textContent = pickCellMode
      ? 'Açmak istediğin kapalı kutuya dokun.'
      : 'Çarktaki harfleri birleştir.';
    renderAll();
  };
  document.getElementById('ac-one-btn').onclick = function () {
    requestHintAd(singleHintCount >= 1, function () {
      singleHintCount += 1;
      revealRandomCells(1);
    });
  };
  document.getElementById('ac-five-btn').onclick = function () {
    requestHintAd(true, function () { revealRandomCells(5); });
  };

  setTimeout(async function checkMaintenance() {
    if (!window.db) return;
    try {
      const host = ['www', 'gstatic', 'com'].join('.');
      const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
      const fs = await import(modUrl);
      const snap = await fs.getDoc(fs.doc(window.db, 'ayarlar', 'yayindaki_oyunlar'));
      if (snap.exists() && snap.data()[GAME_ID] === false) {
        const wrap = document.querySelector('.ac-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div style="padding:26px 12px;text-align:center;">' +
            '<div style="font-size:1.1rem;font-weight:900;color:#34d399;margin-bottom:8px;">Anagram Çaprazı Bakımda</div>' +
            '<a href="index.html" style="display:inline-block;padding:9px 16px;border-radius:10px;background:#10b981;color:#052e16;font-weight:900;text-decoration:none;">Anasayfaya Dön</a>' +
            '</div>';
        }
      }
    } catch (e) {}
  }, 700);

  startLevel(level);
})();
