"use client";
import { useEffect, useMemo, useState } from "react";
import { Sidebar, View } from "@/components/Sidebar";
import { Dashboard } from "@/components/Dashboard";
import { PlanBoard } from "@/components/PlanBoard";
import { UttrykkTrainer } from "@/components/UttrykkTrainer";
import { WritingLab } from "@/components/WritingLab";
import { SpeakingLab } from "@/components/SpeakingLab";
import { GrammarLab } from "@/components/GrammarLab";
import { ExamBank } from "@/components/ExamBank";
import { Analytics } from "@/components/Analytics";
import { AppProgress, emptyProgress, STORAGE_KEY } from "@/lib/storage";

import GrammarDailyTrainer from "@/components/GrammarDailyTrainer";



export default function Page(){
  const [view,setView]=useState<View>("dashboard");
  const [selectedDay,setSelectedDay]=useState(1);
  const [progress,setProgress]=useState<AppProgress>(emptyProgress);

  useEffect(()=>{const raw=localStorage.getItem(STORAGE_KEY); if(raw) setProgress(JSON.parse(raw));},[]);
  useEffect(()=>{localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));},[progress]);

  const totalProgress = useMemo(()=>Math.round((Object.values(progress.completedDays).filter(Boolean).length/90)*100),[progress]);
  const selectDay=(day:number)=>{setSelectedDay(day); setView("plan")};
  const toggleDay=(day:number)=>setProgress(p=>({...p,completedDays:{...p.completedDays,[day]:!p.completedDays[day]}}));
  const toggleExpression=(expr:string)=>setProgress(p=>({...p,knownExpressions:{...p.knownExpressions,[expr]:!p.knownExpressions[expr]}}));
  const toggleWord=(word:string)=>setProgress(p=>({...p,knownWords:{...p.knownWords,[word]:!p.knownWords[word]}}));
  const updateWriting=(day:number,text:string)=>setProgress(p=>({...p,writingTexts:{...p.writingTexts,[day]:text}}));
  const updateSpeaking=(day:number,text:string)=>setProgress(p=>({...p,speakingNotes:{...p.speakingNotes,[day]:text}}));

  return <main><Sidebar view={view} setView={setView} progress={totalProgress}/><section className="content">
    {view==="dashboard" && <Dashboard progress={progress} selectDay={selectDay}/>} 
    {view==="plan" && <PlanBoard selectedDay={selectedDay} setSelectedDay={setSelectedDay} progress={progress} toggleDay={toggleDay}/>} 
    {view==="uttrykk" && <UttrykkTrainer day={selectedDay} setDay={setSelectedDay} progress={progress} toggleExpression={toggleExpression} toggleWord={toggleWord}/>} 
    {view==="writing" && <WritingLab day={selectedDay} setDay={setSelectedDay} progress={progress} updateWriting={updateWriting}/>} 
    {view==="speaking" && <SpeakingLab day={selectedDay} setDay={setSelectedDay} progress={progress} updateSpeaking={updateSpeaking}/>} 
    {view==="grammar" && <GrammarDailyTrainer/>} 
    {view==="exam" && <ExamBank/>} 
    {view==="analytics" && <Analytics progress={progress}/>} 
  </section></main>
}
