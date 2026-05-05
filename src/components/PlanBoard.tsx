"use client";
import { dailyPlans, DailyPlan } from "@/data/curriculum";
import { AppProgress } from "@/lib/storage";
import { CheckCircle2 } from "lucide-react";

export function PlanBoard({ selectedDay, setSelectedDay, progress, toggleDay }: { selectedDay: number; setSelectedDay: (d: number)=>void; progress: AppProgress; toggleDay: (d:number)=>void }) {
  const day = dailyPlans.find(d => d.day === selectedDay) ?? dailyPlans[0];
  return <section className="grid twoCols">
    <div className="panel scroll"><h2>90 günün tamamı</h2><div className="dayGrid">{dailyPlans.map(d => <button key={d.day} onClick={() => setSelectedDay(d.day)} className={`${selectedDay===d.day?'selected':''} ${progress.completedDays[d.day]?'done':''}`}><b>{d.day}</b><span>Uke {d.week}</span><small>{d.phase}</small></button>)}</div></div>
    <DayDetail day={day} progress={progress} toggleDay={toggleDay}/>
  </section>
}

function DayDetail({ day, progress, toggleDay }: { day: DailyPlan; progress: AppProgress; toggleDay: (d:number)=>void }) {
  return <div className="panel dayDetail"><div className="topline"><div><p className="pill">Dag {day.day} · Uke {day.week} · {day.phase}</p><h2>{day.theme}</h2><p>{day.goalTr}</p></div><button onClick={() => toggleDay(day.day)} className={progress.completedDays[day.day] ? "success" : ""}><CheckCircle2/> {progress.completedDays[day.day] ? "Fullført" : "Marker fullført"}</button></div>
  <div className="mini"><b>{day.minutes} dk</b><span>{day.goalNo}</span></div>
  <Block title="Skriftlig oppgave" items={[day.writingTask, ...day.writingTemplate]}/>
  <Block title="Muntlig oppgave" items={[day.speakingTask, ...day.speakingStructure]}/>
  <Block title="Lesing + lytting" items={[day.readingTask, day.listeningTask]}/>
  <Block title="Grammatikk" items={[day.grammarFocus]}/>
  <Block title="Günün teslim listesi" items={day.outputChecklist}/>
  </div>
}

function Block({title,items}:{title:string;items:string[]}){return <div className="block"><h3>{title}</h3><ul>{items.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
