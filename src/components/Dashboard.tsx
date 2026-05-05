"use client";
import { dailyPlans } from "@/data/curriculum";
import { AppProgress } from "@/lib/storage";
import { CheckCircle2, Flame, Languages, Mic, PenLine, Target } from "lucide-react";

export function Dashboard({ progress, selectDay }: { progress: AppProgress; selectDay: (day: number) => void }) {
  const done = Object.values(progress.completedDays).filter(Boolean).length;
  const expr = Object.values(progress.knownExpressions).filter(Boolean).length;
  const words = Object.values(progress.knownWords).filter(Boolean).length;
  const writing = Object.values(progress.writingTexts).filter(t => t.trim().length > 20).length;
  const speaking = Object.values(progress.speakingNotes).filter(t => t.trim().length > 20).length;
  const today = dailyPlans.find(d => !progress.completedDays[d.day]) ?? dailyPlans[89];

  return <section className="grid gap">
    <div className="hero"><div><p className="pill">Norskprøve B1–B2 odaklı sistem</p><h1>A2’den B2’ye: yaz, konuş, ezberle, üret</h1><p>Bu sistem her gün 20 uttrykk, aktif kelime, skriftlig üretim, muntlig opptak ve sınav benzeri görevlerle çalışır. Amaç pasif öğrenme değil, B2 seviyesinde üretimdir.</p></div><button onClick={() => selectDay(today.day)}>Bugünün dersine git</button></div>
    <div className="stats">
      <Card icon={<CheckCircle2/>} label="Tamamlanan gün" value={`${done}/90`} />
      <Card icon={<Languages/>} label="Ezberlenen uttrykk" value={`${expr}/1800`} />
      <Card icon={<Target/>} label="Aktif kelime" value={`${words}`} />
      <Card icon={<PenLine/>} label="Yazılan metin" value={`${writing}`} />
      <Card icon={<Mic/>} label="Muntlig not/kayıt" value={`${speaking}`} />
      <Card icon={<Flame/>} label="Günlük süre" value="180–210 dk" />
    </div>
    <div className="panel"><h2>3 aylık gerçek B2 stratejisi</h2><div className="three">
      <div><h3>Ay 1: Temel üretim</h3><p>A2-B1 geçişi. Basit ama doğru cümleler, temel gramer, günlük tema konuşmaları, kısa metinler.</p></div>
      <div><h3>Ay 2: B1 güçlendirme</h3><p>Paragraf yapısı, bağlaçlar, sebep-sonuç, karşılaştırma, daha uzun muntlig cevaplar.</p></div>
      <div><h3>Ay 3: B2 simülasyon</h3><p>Drøftende tekst, nyansering, motargument, prøvebank, zaman yönetimi ve sistematik hata düzeltme.</p></div>
    </div></div>
  </section>
}

function Card({icon,label,value}:{icon:React.ReactNode;label:string;value:string}){return <div className="stat"><span>{icon}</span><small>{label}</small><b>{value}</b></div>}
