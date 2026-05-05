"use client";
import { dailyPlans, b2WritingRubric } from "@/data/curriculum";
import { AppProgress } from "@/lib/storage";

export function WritingLab({ day, setDay, progress, updateWriting }: { day: number; setDay: (d:number)=>void; progress: AppProgress; updateWriting: (d:number,t:string)=>void }) {
  const p = dailyPlans.find(d=>d.day===day) ?? dailyPlans[0];
  const text = progress.writingTexts[day] ?? "";
  const used = p.expressions.filter(e => text.toLowerCase().includes(e.toLowerCase())).length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return <section className="grid twoCols">
    <div className="panel"><h2>Skriftlig lab</h2><select value={day} onChange={e=>setDay(Number(e.target.value))}>{dailyPlans.map(d=><option key={d.day} value={d.day}>Dag {d.day} - {d.theme}</option>)}</select><div className="block"><h3>Oppgave</h3><p>{p.writingTask}</p></div><div className="block"><h3>Mal</h3><ul>{p.writingTemplate.map(x=><li key={x}>{x}</li>)}</ul></div><div className="block"><h3>B2 vurdering</h3><ul>{b2WritingRubric.map(x=><li key={x}>{x}</li>)}</ul></div></div>
    <div className="panel"><div className="topline"><h2>Metnin</h2><div className="pill">{words} ord · {used}/20 uttrykk</div></div><textarea className="bigText" value={text} onChange={e=>updateWriting(day,e.target.value)} placeholder="Skriv teksten din her..."/><div className="feedback"><b>Otomatik kontrol:</b><span className={words>=180?"ok":"bad"}>Minimum uzunluk: {words>=180?"OK":"Eksik"}</span><span className={used>=8?"ok":"bad"}>Uttrykk kullanımı: {used>=8?"OK":"Daha fazla kullan"}</span><span className={/likevel|derimot|dessuten|derfor|på den andre siden/i.test(text)?"ok":"bad"}>Bindeord: kontrol</span></div></div>
  </section>
}
