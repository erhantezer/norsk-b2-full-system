"use client";
const writingPrompts = [
  "Bør det være strengere språkkrav for å få jobb i Norge?",
  "Er sosiale medier en trussel mot god kommunikasjon?",
  "Bør kollektivtransport være billigere for alle?",
  "Hvordan kan frivillighet bidra til integrering?",
  "Er hjemmekontor positivt eller negativt for arbeidslivet?",
  "Bør skolen legge mer vekt på praktiske ferdigheter?",
  "Hva kan samfunnet gjøre for å redusere ensomhet?",
  "Er kunstig intelligens mest en mulighet eller en risiko?"
];
const speakingPrompts = [
  "Fortell om en utfordring mange innvandrere møter i Norge.",
  "Sammenlign arbeidslivet i Norge med et annet land du kjenner.",
  "Drøft fordeler og ulemper ved teknologi i hverdagen.",
  "Hva betyr god helse for deg og for samfunnet?",
  "Hvor viktig er frivillighet i Norge?",
  "Hva kan man gjøre for å lære norsk raskere?",
  "Bør unge mennesker få mer økonomiundervisning?",
  "Hvordan kan man skape et bedre nærmiljø?"
];
export function ExamBank(){return <section className="grid twoCols"><div className="panel"><h2>Skriftlig prøvebank B1–B2</h2>{writingPrompts.map((p,i)=><div className="block" key={p}><h3>Oppgave {i+1}</h3><p>{p}</p><small>Krav: 300–400 ord, minst ett motargument, minst 8 bindeord.</small></div>)}</div><div className="panel"><h2>Muntlig prøvebank B1–B2</h2>{speakingPrompts.map((p,i)=><div className="block" key={p}><h3>Oppgave {i+1}</h3><p>{p}</p><small>Krav: 3–5 minutter, forklar + sammenlign + begrunn.</small></div>)}</div></section>}
