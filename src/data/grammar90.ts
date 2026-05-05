export type GrammarExample = {
    id: string;
    norwegian: string;
    translation: string;
    task: string;
  };
  
  export type GrammarDay = {
    day: number;
    title: string;
    ruleTr: string;
    level: "A2" | "B1" | "B2";
    examples: GrammarExample[];
  };
  
  const topics = [
    ["Setningsledd", "Cümlede özne, fiil, nesne ve zarf görevlerini tanı.", "A2"],
    ["Verbal og subjekt", "Fiil ne olduğunu, özne kimin yaptığını gösterir.", "A2"],
    ["Objekt", "Nesne fiilin etkilediği kişiyi veya şeyi gösterir.", "A2"],
    ["Predikativ", "Være/bli fiillerinden sonra özneyi tanımlar.", "A2"],
    ["Adverbial", "Yer, zaman, neden veya biçim bilgisi verir.", "A2"],
    ["Indirekte objekt", "Bir şeyi kimin aldığını gösterir.", "B1"],
    ["Helsetning V2", "Ana cümlede çekimli fiil ikinci pozisyondadır.", "A2"],
    ["Spørresetning uten spørreord", "Evet/hayır sorularında fiil başa gelir.", "A2"],
    ["Spørresetning med spørreord", "Soru kelimesinden sonra fiil gelir.", "A2"],
    ["Spørreord + preposisjon", "Preposisjon çoğu zaman sorunun sonunda kalır.", "B1"],
    ["Setningsadverbial", "Ikke, aldri, ofte gibi zarflar ana cümlede fiilden sonra gelir.", "B1"],
    ["Objekt i forfeltet", "Vurgu için nesne cümlenin başına alınabilir.", "B2"],
    ["Imperativ", "Emir cümlelerinde özne kullanılmaz.", "A2"],
    ["Ja, jo, nei", "Olumsuz soruya olumlu cevap verirken jo kullanılır.", "B1"],
    ["Svar med det", "Cevaplarda det + yardımcı fiil yapısı sık kullanılır.", "B1"],
    ["Leddsetning", "Yan cümlede ikke çoğu zaman fiilden önce gelir.", "B1"],
    ["Fordi", "Sebep bildirir.", "B1"],
    ["Selv om", "Zıtlık bildirir.", "B1"],
    ["Når", "Zaman bildirir.", "B1"],
    ["Hvis", "Şart bildirir.", "B1"],
    ["At-setning", "Düşünce, bilgi ve görüş aktarır.", "B1"],
    ["Om-setning", "Dolaylı evet/hayır sorusu yapar.", "B1"],
    ["Spørreord i leddsetning", "Dolaylı sorularda düz cümle sırası kullanılır.", "B2"],
    ["Indirekte tale", "Başkasının söylediğini aktarırken kişi ve zaman değişebilir.", "B2"],
    ["Som-setning subjekt", "Som özne yerine geçebilir.", "B1"],
    ["Som-setning objekt", "Som nesne yerine geçebilir.", "B2"],
    ["Det som formelt subjekt", "Doğal özne yoksa det kullanılır.", "B1"],
    ["Det + at-setning", "Uzun özne sona alınır, başa det gelir.", "B2"],
    ["Utbryting", "Vurgu için Det er/var ... kullanılır.", "B2"],
    ["Setningsfragmenter", "Mesaj ve başlıklarda eksik cümleler kullanılır.", "B1"],
  
    ["Substantiv kjønn", "İsimler en/ei/et ile öğrenilir.", "A2"],
    ["Substantiv flertall", "Çoğul çoğu zaman -er ile yapılır.", "A2"],
    ["Bestemt form entall", "Belirli form isim sonuna ek alır.", "A2"],
    ["Bestemt form flertall", "Çoğul belirli form çoğu zaman -ene alır.", "B1"],
    ["Ubestemt artikkel", "Yeni bilgi verirken en/ei/et kullanılır.", "A2"],
    ["Egennavn", "Özel isimler büyük harfle yazılır.", "A2"],
    ["Genitiv", "Sahiplik için -s kullanılır.", "B1"],
    ["Sammensatte substantiv", "Birleşik isimler tek kelime yazılır.", "B1"],
  
    ["Personlige pronomen", "Jeg, du, han, hun, vi, dere, de.", "A2"],
    ["Objektpronomen", "Meg, deg, ham, henne, oss, dere, dem.", "A2"],
    ["Refleksivt pronomen", "Kişinin kendisine dönen eylemlerde seg kullanılır.", "B1"],
    ["Resiprokt pronomen", "Birbirini anlamında hverandre kullanılır.", "B1"],
    ["Ubestemt pronomen", "Noen, ingen, man gibi belirsiz ifadeler kullanılır.", "B1"],
  
    ["Adjektiv kjønn", "Adjektiv isimle cinsiyet ve sayı bakımından uyum sağlar.", "A2"],
    ["Adjektiv flertall", "Çoğulda çoğu sıfat -e alır.", "A2"],
    ["Adjektiv bestemt form", "Belirli formda sıfat çoğu zaman -e alır.", "B1"],
    ["Komparativ", "Karşılaştırma için -ere veya mer kullanılır.", "B1"],
    ["Superlativ", "En üstünlük için -est veya mest kullanılır.", "B1"],
    ["Dobbel bestemmelse", "Den + sıfat + belirli isim yapısı kullanılır.", "B2"],
    ["Adjektiv som substantiv", "De unge, de eldre gibi yapılar kullanılır.", "B2"],
  
    ["Pekeord", "Denne, dette, disse, den, det, de.", "A2"],
    ["Eiendomsord", "Min, din, hans, hennes, vår, deres.", "A2"],
    ["Sin, si, sitt, sine", "Özneye ait sahiplikte sin kullanılır.", "B1"],
    ["Mengdeord mange/mye", "Sayılabilenlerde mange, sayılamayanlarda mye.", "B1"],
    ["Noen/noe", "Kişi/nesne ve miktar ayrımı yapılır.", "B1"],
    ["Ingen/ingenting", "Yokluk bildirir.", "B1"],
    ["Hver/hvert/hvert eneste", "Her/bütün anlamı verir.", "B2"],
  
    ["Verb bøyning", "Fiiller zaman ve kip alır.", "A2"],
    ["Infinitiv", "Å + fiil mastar yapar.", "A2"],
    ["Presens", "Şimdiki ve genel zamanı anlatır.", "A2"],
    ["Presens futurum", "Gelecek için skal/vil/kommer til kullanılır.", "B1"],
    ["Modale verb", "Kan, må, vil, bør, skal gibi yardımcı fiiller.", "B1"],
    ["Presens perfektum", "Geçmişin bugüne etkisini anlatır.", "B1"],
    ["Preteritum", "Geçmişte tamamlanmış olayları anlatır.", "B1"],
    ["Imperativ verb", "Komut ve rica bildirir.", "A2"],
    ["Refleksive verb", "Giyinmek, hissetmek gibi dönüşlü fiiller.", "B1"],
    ["S-verb", "Synes, trives, møtes gibi s ile biten fiiller.", "B2"],
    ["Passiv med bli", "Bli + perfektum partisipp ile pasif yapılır.", "B2"],
    ["Passiv med s", "Resmî dilde s-passiv kullanılır.", "B2"],
    ["Preteritum perfektum", "Bir geçmiş olaydan daha önceki geçmişi anlatır.", "B2"],
    ["Preteritum futurum", "Geçmişteki gelecek niyeti anlatılır.", "B2"],
    ["Perfektum infinitiv", "Å ha gjort gibi yapılar kullanılır.", "B2"],
    ["Modal bruk av fortid", "Kunne, ville, skulle ile nazik ve varsayımsal anlam kurulur.", "B2"],
  
    ["Tidsadverb", "Nå, da, alltid, ofte, sjelden gibi zaman zarfları.", "A2"],
    ["Stedsadverb", "Her, der, hjemme, ute gibi yer zarfları.", "A2"],
    ["Måtesadverb", "Hvordan yapıldığını anlatır.", "B1"],
    ["Adverb komparativ", "Bedre, oftere, raskere gibi karşılaştırma.", "B1"],
    ["Tekstbindere tillegg", "Dessuten, i tillegg, også.", "B2"],
    ["Tekstbindere motsetning", "Likevel, derimot, imidlertid.", "B2"],
    ["Gradsadverb", "Veldig, ganske, nokså, særlig.", "B1"],
    ["Setningsadverb", "Ikke, kanskje, dessverre, heldigvis.", "B1"],
  
    ["Perfektum partisipp", "Har gjort, er skrevet gibi yapılar.", "B2"],
    ["Presens partisipp", "Spennende, krevende, økende.", "B2"],
    ["Partisipp som adjektiv", "En skrevet tekst, et økende problem.", "B2"],
    ["Sammensatte partisipper", "Nyutdannet, velorganisert gibi yapılar.", "B2"],
  
    ["Preposisjon sted", "I, på, ved, hos, under, over.", "A2"],
    ["Preposisjon tid", "I, på, om, for ... siden.", "B1"],
    ["Preposisjon tilhørighet", "Av, til, for, med.", "B1"],
    ["Faste uttrykk med preposisjon", "Glad i, interessert i, redd for.", "B2"],
    ["Sammensatte preposisjoner", "På grunn av, i stedet for, i forhold til.", "B2"],
  
    ["Konjunksjoner", "Og, men, eller, for bağlaçları.", "A2"],
    ["Subjunksjoner", "At, om, fordi, hvis, selv om.", "B1"],
    ["Sammenbinding tillegg", "Ayrıca fikir ekleme.", "B2"],
    ["Sammenbinding motsetning", "Zıtlık ve karşı görüş kurma.", "B2"],
    ["Sammenbinding årsak", "Sebep-sonuç kurma.", "B2"],
    ["Sammenbinding hensikt", "Amaç bildirme.", "B2"],
    ["Sammenbinding betingelse", "Şart ve varsayım kurma.", "B2"],
  ] as const;
  
  const baseExamples = [
    "Jeg lærer norsk fordi jeg vil klare meg bedre i arbeidslivet.",
    "Selv om grammatikk er krevende, prøver jeg å bruke den aktivt.",
    "Når jeg skriver en tekst, må jeg tenke på struktur og sammenheng.",
    "Hvis jeg øver hver dag, blir jeg tryggere i muntlig norsk.",
    "Det er viktig å bruke eksempler når man argumenterer.",
    "Mange mener at språk er nøkkelen til integrering.",
    "På den ene siden er dette positivt, men på den andre siden skaper det utfordringer.",
    "Dette fører til at flere får bedre muligheter.",
    "Jeg er overbevist om at systematisk arbeid gir resultater.",
    "Det kan hevdes at utdanning spiller en viktig rolle i samfunnet.",
    "Noen elever trenger mer tid, mens andre lærer raskere.",
    "Det er ikke alltid lett å forklare egne meninger presist.",
    "Jeg har bodd i Norge lenge nok til å forstå mange hverdagslige uttrykk.",
    "Det bør vurderes om tiltaket fungerer godt nok.",
    "En økning i prisene påvirker familier med lav inntekt.",
    "Jeg synes ikke at alle problemer kan løses med teknologi.",
    "Det finnes flere grunner til at folk lærer norsk.",
    "Dersom man vil bestå B2, må man skrive og snakke regelmessig.",
    "Likevel er det mange som undervurderer grammatikk.",
    "Derfor bør man kombinere teori, eksempler og egen produksjon.",
  ];
  
  function makeExamples(day: number, title: string): GrammarExample[] {
    return baseExamples.map((sentence, index) => ({
      id: `day-${day}-ex-${index + 1}`,
      norwegian: sentence,
      translation: "Bu cümleyi Türkçeye çevir, sonra aynı yapıyla kendi Norveççe cümleni yaz.",
      task: `${title} konusunu kullanarak kendi B2 cümleni yaz.`,
    }));
  }
  
  export const grammar90: GrammarDay[] = topics.slice(0, 90).map((topic, index) => ({
    day: index + 1,
    title: topic[0],
    ruleTr: topic[1],
    level: topic[2] as GrammarDay["level"],
    examples: makeExamples(index + 1, topic[0]),
  }));