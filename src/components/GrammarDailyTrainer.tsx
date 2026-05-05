"use client";

import { useEffect, useMemo, useState } from "react";
import { grammar90 } from "@/data/grammar90";

type Answers = Record<string, string>;

const STORAGE_KEY = "grammar-daily-answers-v1";

export default function GrammarDailyTrainer() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setAnswers(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }, [answers]);

  const day = useMemo(() => {
    return grammar90.find((item) => item.day === selectedDay) ?? grammar90[0];
  }, [selectedDay]);

  function updateAnswer(id: string, value: string) {
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  }

  return (
    <section className="content grammarContent">
      <div className="hero grammarHero">
        <div>
          <span className="pill">Norsk B2 Grammar System</span>
          <h1>90 Günlük B2 Gramer Antrenörü</h1>
          <p>
            Her gün 1 gramer konusu, 20 örnek cümle ve her örneğin altında
            kendi Norveççe cümleni yazma alanı.
          </p>
        </div>
      </div>
  
      <div className="panel grammarDayPanel">
        <h2>Gün seç</h2>
  
        <div className="grammarDayGrid">
          {grammar90.map((item) => (
            <button
              key={item.day}
              onClick={() => setSelectedDay(item.day)}
              className={selectedDay === item.day ? "selected" : ""}
            >
              <strong>Gün {item.day}</strong>
              <span>{item.title}</span>
              <small>{item.level}</small>
            </button>
          ))}
        </div>
      </div>
  
      <div className="panel grammarTopicPanel">
        <div className="topline">
          <div>
            <span className="pill">
              Gün {day.day} · {day.level}
            </span>
  
            <h2>{day.title}</h2>
  
            <p>
              <strong>Kural:</strong> {day.ruleTr}
            </p>
          </div>
        </div>
      </div>
  
      <section className="grammarExampleGrid">
        {day.examples.map((example, index) => (
          <article key={example.id} className="flash grammarExampleCard">
            <span className="num">{index + 1}</span>
  
            <h3>Örnek {index + 1}</h3>
  
            <div className="norwegianExampleBox">
              {example.norwegian}
            </div>
  
            {day.title === "Setningsledd" && (
              <div className="grammarAnalysisBox">
                <h4>Setningsledd analizi</h4>
  
                <div className="grammarAnalysisGrid">
                  <div>
                    <strong>Subjekt</strong>
                    <span>Kim/ne yapıyor?</span>
                  </div>
  
                  <div>
                    <strong>Verbal</strong>
                    <span>Cümledeki fiil</span>
                  </div>
  
                  <div>
                    <strong>Objekt</strong>
                    <span>Fiilden etkilenen şey/kişi</span>
                  </div>
  
                  <div>
                    <strong>Adverbial</strong>
                    <span>Zaman, yer, sebep, biçim</span>
                  </div>
                </div>
              </div>
            )}
  
            <div className="grammarInfoGrid">
              <div className="grammarInfoBox">
                <h4>Açıklama</h4>
                <p>{example.translation}</p>
              </div>
  
              <div className="grammarInfoBox">
                <h4>Görev</h4>
                <p>{example.task}</p>
              </div>
            </div>
  
            <label className="grammarAnswerLabel">
              Senin cümlen
            </label>
  
            <textarea
              value={answers[example.id] ?? ""}
              onChange={(event) =>
                updateAnswer(example.id, event.target.value)
              }
              placeholder="Buraya kendi Norveççe cümleni yaz..."
              rows={4}
            />
          </article>
        ))}
      </section>
    </section>
  );
}