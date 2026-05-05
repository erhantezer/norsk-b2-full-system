"use client";
import { BarChart3, BookOpen, Brain, CalendarDays, ClipboardCheck, Home, Languages, Mic, PenLine } from "lucide-react";

export type View = "dashboard" | "plan" | "uttrykk" | "writing" | "speaking" | "grammar" | "analytics" | "exam";

const items: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: "dashboard", label: "Oversikt", icon: <Home /> },
  { id: "plan", label: "90 dager", icon: <CalendarDays /> },
  { id: "uttrykk", label: "20 uttrykk/dag", icon: <Languages /> },
  { id: "writing", label: "Skriftlig lab", icon: <PenLine /> },
  { id: "speaking", label: "Muntlig lab", icon: <Mic /> },
  { id: "grammar", label: "Grammatikk", icon: <Brain /> },
  { id: "exam", label: "B2 prøvebank", icon: <ClipboardCheck /> },
  { id: "analytics", label: "Analyse", icon: <BarChart3 /> }
];

export function Sidebar({ view, setView, progress }: { view: View; setView: (v: View) => void; progress: number }) {
  return <aside className="sidebar">
    <div className="brand"><BookOpen size={28}/><div><b>Norsk B2 System</b><span>A2 → B2 / 90 dager</span></div></div>
    <div className="progressBox"><div><span>Total</span><b>{progress}%</b></div><div className="bar"><i style={{width:`${progress}%`}}/></div></div>
    <nav>{items.map(item => <button key={item.id} className={view===item.id ? "active" : ""} onClick={() => setView(item.id)}>{item.icon}<span>{item.label}</span></button>)}</nav>
  </aside>
}
