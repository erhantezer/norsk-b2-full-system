"use client";
const grammar = [
  {title:"Leddsetning", tr:"Yan cümlede fiil ikinci sırada olmak zorunda değildir; 'ikke' çoğu zaman fiilden önce gelir.", no:"Jeg blir hjemme fordi jeg ikke er frisk.", task:"Lag 10 setninger med fordi, selv om, når, hvis."},
  {title:"Tekstbinding", tr:"B2 yazıda fikirleri bağlamalısın.", no:"Mange ønsker mer frihet. Likevel trenger samfunnet regler.", task:"Skriv et avsnitt med likevel, derimot, dessuten, derfor."},
  {title:"Drøfting", tr:"B2’de tek taraflı cevap zayıftır; karşı görüş de göstermelisin.", no:"På den ene siden er dette positivt. På den andre siden kan det skape problemer.", task:"Skriv fordeler og ulemper om teknologi i skolen."},
  {title:"Presens perfektum", tr:"Geçmiş olayın bugüne etkisini anlatır.", no:"Jeg har bodd i Norge i flere år.", task:"Skriv 12 setninger om erfaringene dine."},
  {title:"Passiv", tr:"Resmî dilde önemlidir.", no:"Det bør vurderes om tiltaket fungerer godt nok.", task:"Gjør 10 aktive setninger om til passiv."},
  {title:"Nominalisering", tr:"B2 için akademik dil üretir.", no:"En økning i prisene påvirker familier med lav inntekt.", task:"Lag substantiv av 15 verb."}
];
export function GrammarLab(){return <section className="grid gap"><div className="panel"><h2>B2 grammatikk lab</h2><p>Burada amaç kural ezberlemek değil; kuralı yazı ve konuşmada kullanmak.</p></div><div className="cards">{grammar.map(g=><div className="flash" key={g.title}><h3>{g.title}</h3><p>{g.tr}</p><b>{g.no}</b><textarea placeholder={g.task}/></div>)}</div></section>}
