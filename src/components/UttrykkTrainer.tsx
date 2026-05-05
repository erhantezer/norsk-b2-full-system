"use client";
import { dailyPlans } from "@/data/curriculum";
import { AppProgress } from "@/lib/storage";

export function UttrykkTrainer({ day, setDay, progress, toggleExpression, toggleWord }: { day: number; setDay: (d:number)=>void; progress: AppProgress; toggleExpression: (e:string)=>void; toggleWord: (w:string)=>void }) {
  const p = dailyPlans.find(d => d.day === day) ?? dailyPlans[0];
  return <section className="grid gap">
    <div className="panel"><div className="topline"><div><p className="pill">Her gün 20 uttrykk</p><h2>Dag {p.day}: {p.theme}</h2><p>Önce ezberle, sonra her uttrykk ile kendi B2 cümleni kur. Sadece anlamak yetmez; yazıda ve konuşmada kullanmalısın.</p></div><select value={day} onChange={e=>setDay(Number(e.target.value))}>{dailyPlans.map(d=><option key={d.day} value={d.day}>Dag {d.day} - {d.theme}</option>)}</select></div></div>
    <div className="cards">{p.expressions.map((expr, i) => <div key={expr} className={`flash ${progress.knownExpressions[expr] ? "learned" : ""}`}><div className="num">{i+1}</div><h3>{expr}</h3><p>{p.expressionSentences[i]}</p><textarea placeholder="Kendi cümleni yaz: ..."/><button onClick={()=>toggleExpression(expr)}>{progress.knownExpressions[expr] ? "Ezberlendi" : "Ezberledim"}</button></div>)}</div>
    <div className="panel"><h2>Günün aktif kelimeleri</h2><div className="wordList">{p.words.map(w => <button key={w} className={progress.knownWords[w] ? "known" : ""} onClick={()=>toggleWord(w)}>{w}</button>)}</div></div>
  </section>
}
