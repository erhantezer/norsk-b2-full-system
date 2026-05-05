export type Skill = "lesing" | "lytting" | "skriving" | "muntlig" | "grammatikk" | "ord" | "uttrykk";
export type Phase = "A2-B1" | "B1" | "B1-B2" | "B2-prøve";

export type DailyPlan = {
  day: number;
  week: number;
  phase: Phase;
  theme: string;
  goalTr: string;
  goalNo: string;
  minutes: number;
  skills: Skill[];
  words: string[];
  expressions: string[];
  expressionSentences: string[];
  writingTask: string;
  writingTemplate: string[];
  speakingTask: string;
  speakingStructure: string[];
  readingTask: string;
  listeningTask: string;
  grammarFocus: string;
  outputChecklist: string[];
};

export const themes = [
  "innvandring og integrering",
  "arbeid og arbeidsmiljø",
  "utdanning og livslang læring",
  "helse og livskvalitet",
  "familie og oppvekst",
  "miljø og klima",
  "teknologi og digital hverdag",
  "demokrati og ytringsfrihet",
  "økonomi og forbruk",
  "kultur, fritid og frivillighet",
  "bolig og nærmiljø",
  "transport og infrastruktur",
  "norsk samfunn og velferd",
  "likestilling og inkludering",
  "medier og kildekritikk"
];

const wordBank: Record<string, string[]> = {
  "innvandring og integrering": ["integrering", "tilhørighet", "mangfold", "språkkrav", "deltakelse", "identitet", "inkludering", "bakgrunn", "fellesskap", "tilpasning", "minoritet", "majoritet"],
  "arbeid og arbeidsmiljø": ["arbeidsmiljø", "kompetanse", "stilling", "ansvar", "turnus", "kollega", "arbeidsgiver", "arbeidstaker", "rettighet", "plikt", "samarbeid", "fravær"],
  "utdanning og livslang læring": ["utdanning", "læringsutbytte", "vurdering", "motivasjon", "fag", "karakter", "kompetansemål", "fravær", "tilbakemelding", "mestring", "kunnskap", "ferdighet"],
  "helse og livskvalitet": ["forebygging", "livskvalitet", "kosthold", "søvn", "stress", "psykisk helse", "behandling", "symptom", "egenomsorg", "aktivitet", "helsetjeneste", "balanse"],
  "familie og oppvekst": ["oppdragelse", "omsorg", "ansvar", "hverdag", "rutine", "generasjon", "forventning", "trygghet", "barndom", "foreldre", "rollemodell", "grense"],
  "miljø og klima": ["bærekraft", "utslipp", "forurensning", "gjenbruk", "klimatiltak", "ressurs", "natur", "ansvar", "miljøvennlig", "konsekvens", "forbruk", "energi"],
  "teknologi og digital hverdag": ["digitalisering", "personvern", "kunstig intelligens", "algoritme", "skjermbruk", "kildekritikk", "effektivitet", "risiko", "plattform", "tilgjengelighet", "overvåking", "innovasjon"],
  "demokrati og ytringsfrihet": ["demokrati", "ytringsfrihet", "rettighet", "ansvar", "debatt", "påvirkning", "tillit", "valg", "deltakelse", "samfunn", "respekt", "uenighet"],
  "økonomi og forbruk": ["budsjett", "prisvekst", "forbruk", "inntekt", "utgift", "prioritere", "ressurs", "gjeld", "sparing", "økonomi", "kostnad", "behov"],
  "kultur, fritid og frivillighet": ["frivillighet", "dugnad", "deltakelse", "tilhørighet", "tradisjon", "kulturtilbud", "aktivitet", "fellesskap", "engasjement", "arrangement", "nettverk", "inkludering"],
  "bolig og nærmiljø": ["nabolag", "bomiljø", "husleie", "kontrakt", "vedlikehold", "trygghet", "fellesutgifter", "leietaker", "utleier", "område", "standard", "trivsel"],
  "transport og infrastruktur": ["kollektivtransport", "forsinkelse", "pendle", "reisevei", "tilgjengelighet", "trafikk", "billett", "rute", "infrastruktur", "utbygging", "miljø", "avstand"],
  "norsk samfunn og velferd": ["velferd", "trygd", "skatt", "tjeneste", "kommune", "rettferdighet", "likhet", "ansvar", "ordning", "støtte", "fellesskap", "system"],
  "likestilling og inkludering": ["likestilling", "diskriminering", "inkludering", "mulighet", "representasjon", "forskjell", "rettighet", "respekt", "holdning", "barriere", "deltakelse", "mangfold"],
  "medier og kildekritikk": ["kildekritikk", "nyhet", "påstand", "dokumentasjon", "troverdighet", "algoritme", "desinformasjon", "debatt", "kommentar", "fakta", "perspektiv", "påvirkning"]
};

const expressionPool = [
  "det er ingen tvil om at", "på den ene siden", "på den andre siden", "det kan hevdes at", "en viktig grunn er at",
  "i tillegg til dette", "dette fører til", "som et resultat av", "det er verdt å nevne at", "det virker som om",
  "jeg er overbevist om at", "det er stor forskjell på", "det er vanlig å", "det avhenger av", "det spiller en viktig rolle",
  "det kan føre til", "det er et økende problem", "det er mange som mener at", "det er viktig å påpeke at", "dette viser at",
  "det er tydelig at", "det er vanskelig å si", "det er flere grunner til", "en av de viktigste grunnene er", "det er stor etterspørsel etter",
  "det er en fordel å", "det er en ulempe at", "det kan være utfordrende", "det er nødvendig å", "det er viktig å forstå",
  "det er mange faktorer som påvirker", "det er ikke alltid lett å", "det er forskjellig fra", "det ligner på", "det er vanlig blant",
  "det er spesielt viktig", "det kan sammenlignes med", "det er et godt eksempel på", "det er et tegn på", "det viser tydelig at",
  "for å si det på en annen måte", "når det gjelder", "med tanke på", "i motsetning til", "i forbindelse med",
  "i løpet av de siste årene", "fra mitt perspektiv", "etter min mening", "slik jeg ser det", "det bør tas hensyn til",
  "det henger sammen med", "det skaper utfordringer for", "det gir mulighet til", "det bidrar til", "det reduserer risikoen for",
  "det øker sjansen for", "man bør være klar over at", "det er ikke nødvendigvis slik at", "selv om dette er positivt", "likevel må man huske at",
  "derimot kan man si at", "dessuten er det viktig at", "for det første", "for det andre", "til slutt",
  "på kort sikt", "på lang sikt", "i større grad", "i mindre grad", "i praksis",
  "i teorien", "i mange tilfeller", "i enkelte situasjoner", "i dagens samfunn", "i arbeidslivet",
  "i hverdagen", "i offentlig debatt", "det kan skape press", "det kan skape trygghet", "det kan styrke fellesskapet",
  "det kan svekke tilliten", "det er avgjørende for", "det er relevant for", "det er knyttet til", "det er basert på",
  "det kommer an på", "man kan argumentere for at", "man kan stille spørsmål ved", "det finnes ulike syn på", "det er delte meninger om",
  "noen hevder at", "andre mener at", "en mulig løsning er", "en annen løsning kan være", "konsekvensen kan bli at",
  "årsaken kan være at", "dette henger tett sammen med", "det er behov for", "det krever at", "det forutsetter at",
  "det handler ikke bare om", "det dreier seg om", "det setter søkelys på", "det reiser spørsmålet om", "det kan oppfattes som",
  "det kan tolkes som", "det er rimelig å anta at", "det er vanskelig å komme utenom", "det er særlig aktuelt når", "det er problematisk dersom",
  "det er positivt dersom", "det er negativt dersom", "det bør vurderes om", "det bør legges vekt på", "det bør prioriteres",
  "det er et spørsmål om", "det er et eksempel på", "det er en konsekvens av", "det er en forutsetning for", "det er et uttrykk for",
  "det gir grunn til å tro at", "det kan ikke utelukkes at", "det er lite sannsynlig at", "det er sannsynlig at", "det er nødvendig med",
  "det er mangel på", "det er tilgang til", "det er avhengig av", "det påvirker hvordan", "det påvirker hvorvidt",
  "det bidrar ikke nødvendigvis til", "det kan være med på å", "det gjør det lettere å", "det gjør det vanskeligere å", "det fører ofte til at",
  "det kan føre med seg", "det har sammenheng med", "det står i kontrast til", "det kan forklares med", "det kan begrunnes med",
  "det må ses i sammenheng med", "det bør ikke undervurderes", "det bør ikke overvurderes", "det er et sentralt poeng", "det er et viktig argument",
  "det er et motargument", "det er en nyanse", "det er en utfordring", "det er en mulighet", "det er et dilemma",
  "det er et ansvar", "det er et valg", "det er en prioritering", "det er en investering", "det er en belastning",
  "det kan virke enkelt", "det kan virke komplisert", "det er lett å glemme at", "det er verdt å diskutere", "det bør diskuteres mer",
  "det er ikke nok å", "det er bedre å", "det er verre å", "det er mer hensiktsmessig å", "det er mindre hensiktsmessig å",
  "det gir bedre forutsetninger for", "det gir dårligere forutsetninger for", "det er et spørsmål mange stiller seg", "det er en naturlig del av", "det er en viktig del av"
];

const grammarCycle = [
  "Ordstilling i helsetning og leddsetning: fordi jeg ikke kan, selv om det er vanskelig.",
  "Bindeord og tekstbinding: derfor, likevel, derimot, dessuten, i tillegg.",
  "Preteritum vs presens perfektum: Jeg flyttet / jeg har bodd.",
  "Substantivbøying og bestemthet: et problem, problemet, problemer, problemene.",
  "Adjektivbøying og sammenligning: viktig, viktigere, viktigst.",
  "Passiv og formelt språk: det blir sagt, det bør vurderes.",
  "Nominalisering: å utvikle → utvikling, å øke → økning.",
  "Modalverb og nyansering: bør, må, kan, kunne, burde.",
  "Preposisjoner: i, på, til, for, med, av, om.",
  "Argumenterende språk: påstand, begrunnelse, eksempel, konsekvens.",
];

function phaseForDay(day: number): Phase {
  if (day <= 21) return "A2-B1";
  if (day <= 45) return "B1";
  if (day <= 70) return "B1-B2";
  return "B2-prøve";
}

function takeCyclic<T>(arr: T[], start: number, count: number): T[] {
  return Array.from({ length: count }, (_, i) => arr[(start + i) % arr.length]);
}

function sentenceForExpression(expr: string, theme: string, index: number): string {
  const endings = [
    `${theme} påvirker både individet og samfunnet.`,
    `språk og deltakelse er viktig for å lykkes i Norge.`,
    `mange trenger mer tid, støtte og praktisk erfaring.`,
    `det finnes både fordeler og ulemper ved utviklingen.`,
    `myndighetene, arbeidsgivere og enkeltpersoner har et ansvar.`,
    `god kommunikasjon kan redusere misforståelser.`,
    `dette temaet bør diskuteres mer i offentligheten.`,
    `løsningen må være realistisk og rettferdig.`
  ];
  return `${expr.charAt(0).toUpperCase() + expr.slice(1)} ${endings[index % endings.length]}`;
}

export function buildDailyPlans(): DailyPlan[] {
  return Array.from({ length: 90 }, (_, i) => {
    const day = i + 1;
    const week = Math.floor(i / 7) + 1;
    const theme = themes[i % themes.length];
    const phase = phaseForDay(day);
    const expressions = takeCyclic(expressionPool, i * 13, 20);
    const words = takeCyclic(wordBank[theme], i * 3, 12);
    const expressionSentences = expressions.map((e, idx) => sentenceForExpression(e, theme, idx));
    const isExam = phase === "B2-prøve";

    return {
      day,
      week,
      phase,
      theme,
      goalTr: isExam ? "B2 sınav simülasyonu: hız, yapı, doğruluk ve akıcılık." : "Aktif üretim: kelimeyi cümlede kullan, yaz, konuş, düzelt.",
      goalNo: isExam ? "Trene med prøvelignende oppgaver og tydelig egenvurdering." : "Bruke nye ord og uttrykk aktivt i skriftlig og muntlig norsk.",
      minutes: isExam ? 210 : 180,
      skills: ["uttrykk", "ord", "skriving", "muntlig", "lesing", "lytting", "grammatikk"],
      words,
      expressions,
      expressionSentences,
      writingTask: isExam
        ? `Skriv en B2-drøftende tekst på 300–400 ord: "${theme} er et tema som skaper både muligheter og utfordringer." Bruk minst 10 av dagens uttrykk.`
        : `Skriv 180–260 ord om ${theme}. Forklar situasjonen, gi to argumenter, ett motargument og en konklusjon. Bruk minst 8 av dagens uttrykk.`,
      writingTemplate: [
        "Innledning: Presenter temaet og hvorfor det er aktuelt.",
        "Argument 1: Bruk en tydelig påstand + begrunnelse + eksempel.",
        "Argument 2: Vis konsekvens eller sammenligning.",
        "Motargument: Bruk likevel/derimot/på den andre siden.",
        "Konklusjon: Oppsummer og gi egen vurdering."
      ],
      speakingTask: isExam
        ? `Hold en 4–5 minutters B2-presentasjon om ${theme}. Deretter svarer du på 5 oppfølgingsspørsmål du lager selv.`
        : `Snakk 3 minutter om ${theme}. Bruk minst 6 uttrykk. Ta opptak og skriv ned 3 feil du hører etterpå.`,
      speakingStructure: [
        "1. Jeg vil snakke om ...",
        "2. Først vil jeg forklare ...",
        "3. På den ene siden ...",
        "4. På den andre siden ...",
        "5. Etter min mening ... fordi ...",
        "6. Til slutt vil jeg si at ..."
      ],
      readingTask: `Les en norsk tekst eller nyhet om ${theme}. Finn hovedpoeng, tre detaljer, to uttrykk og forfatterens holdning.`,
      listeningTask: `Lytt til norsk tale om ${theme} i 15–25 minutter. Skriv nøkkelord, sammendrag og tre setninger du kan si muntlig.`,
      grammarFocus: grammarCycle[i % grammarCycle.length],
      outputChecklist: [
        "20 uttrykk er lest høyt minst 2 ganger.",
        "Minst 8 uttrykk er brukt i egen tekst.",
        "Minst 6 uttrykk er brukt muntlig.",
        "Dagens tekst har innledning, argumenter, motargument og konklusjon.",
        "Muntlig opptak er kontrollert for flyt, uttale og ordstilling.",
        "Minst 10 ord er markert som aktivt lært."
      ]
    };
  });
}

export const dailyPlans = buildDailyPlans();

export const b2WritingRubric = [
  "Tydelig struktur: innledning, avsnitt og konklusjon.",
  "Presis oppgaveforståelse: svarer faktisk på spørsmålet.",
  "Argumentasjon: påstand + begrunnelse + eksempel + konsekvens.",
  "Tekstbinding: derfor, likevel, dessuten, derimot, for det første.",
  "Variert språk: ikke bare enkle hovedsetninger.",
  "Grammatisk kontroll: verbtid, ordstilling, substantiv, preposisjoner.",
  "B2-nivå: nyansering, sammenligning og selvstendig vurdering."
];

export const b2SpeakingRubric = [
  "Kan snakke sammenhengende i 3–5 minutter.",
  "Kan forklare, begrunne og sammenligne.",
  "Kan bruke uttrykk uten å lese direkte.",
  "Kan svare på oppfølgingsspørsmål.",
  "Har forståelig uttale og naturlig flyt.",
  "Retter seg selv når det oppstår feil.",
  "Viser B2-nyanser: likevel, derimot, det avhenger av."
];
