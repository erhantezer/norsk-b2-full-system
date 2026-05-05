"use client";
import { dailyPlans, b2SpeakingRubric } from "@/data/curriculum";
import { AppProgress } from "@/lib/storage";

export function SpeakingLab({ day, setDay, progress, updateSpeaking }: { day: number; setDay: (d:number)=>void; progress: AppProgress; updateSpeaking: (d:number,t:string)=>void }) {
  const p = dailyPlans.find(d=>d.day===day) ?? dailyPlans[0];
  const notes = progress.speakingNotes[day] ?? "";
  return <section className="grid twoCols">
    <div className="panel"><h2>Muntlig lab</h2><select value={day} onChange={e=>setDay(Number(e.target.value))}>{dailyPlans.map(d=><option key={d.day} value={d.day}>Dag {d.day} - {d.theme}</option>)}</select><div className="block"><h3>Oppgave</h3><p>{p.speakingTask}</p></div><div className="block"><h3>Cevap iskeleti</h3><ul>{p.speakingStructure.map(x=><li key={x}>{x}</li>)}</ul></div><div className="block"><h3>B2 muntlig kriterleri</h3><ul>{b2SpeakingRubric.map(x=><li key={x}>{x}</li>)}</ul></div></div>
    <div className="panel"><h2>Konuşma notların</h2><p className="muted">Telefonla ses kaydı al. Buraya konuşurken kullandığın ifadeleri, hatalarını ve tekrar çalışacağın cümleleri yaz.</p><textarea className="bigText" value={notes} onChange={e=>updateSpeaking(day,e.target.value)} placeholder="Jeg vil snakke om... På den ene siden..."/><div className="block"><h3>Bugün konuşmada kullan</h3><ol>{p.expressions.slice(0,10).map(e=><li key={e}>{e}</li>)}</ol></div></div>
  </section>
}
