"use client";
import { AppProgress } from "@/lib/storage";
export function Analytics({progress}:{progress:AppProgress}){
 const days=Object.values(progress.completedDays).filter(Boolean).length;
 const expr=Object.values(progress.knownExpressions).filter(Boolean).length;
 const words=Object.values(progress.knownWords).filter(Boolean).length;
 const texts=Object.values(progress.writingTexts).filter(t=>t.trim().length>20).length;
 const speaking=Object.values(progress.speakingNotes).filter(t=>t.trim().length>20).length;
 return <section className="grid gap"><div className="panel"><h2>Analyse</h2><p>Bu panel ne kadar üretim yaptığını gösterir. B2 için en kritik ölçü: aktif yazı + aktif konuşma + uttrykk kullanımı.</p></div><div className="stats"><Box label="Gün" value={`${days}/90`}/><Box label="Uttrykk" value={`${expr}/1800`}/><Box label="Kelime" value={`${words}`}/><Box label="Yazı" value={`${texts}/90`}/><Box label="Muntlig" value={`${speaking}/90`}/></div><div className="panel"><h2>Net hedefler</h2><ul><li>30. gün: 600 uttrykk görmüş, en az 20 yazı yazmış olmalısın.</li><li>60. gün: B1+ seviyesinde 3 dakika konuşabilmelisin.</li><li>90. gün: 300–400 kelimelik B2 metni 60–75 dakikada yazabilmelisin.</li></ul></div></section>
}
function Box({label,value}:{label:string;value:string}){return <div className="stat"><small>{label}</small><b>{value}</b></div>}
