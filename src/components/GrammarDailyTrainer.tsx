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
    <main style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <h1 style={{ fontSize: 34, fontWeight: 800 }}>
        90 Günlük B2 Gramer Antrenörü
      </h1>

      <p style={{ marginTop: 8, color: "#555" }}>
        Her gün 1 gramer konusu, 20 örnek cümle ve her örneğin altında kendi
        cümleni yazma alanı.
      </p>

      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginTop: 24,
          marginBottom: 24,
        }}
      >
        {grammar90.map((item) => (
          <button
            key={item.day}
            onClick={() => setSelectedDay(item.day)}
            style={{
              padding: "8px 12px",
              borderRadius: 12,
              border: "1px solid #ddd",
              background: selectedDay === item.day ? "#111827" : "white",
              color: selectedDay === item.day ? "white" : "#111827",
              cursor: "pointer",
            }}
          >
            Gün {item.day}
          </button>
        ))}
      </section>

      <section
        style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: 20,
          padding: 24,
          marginBottom: 24,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: "#666" }}>
          Gün {day.day} · {day.level}
        </div>

        <h2 style={{ fontSize: 28, marginTop: 8 }}>{day.title}</h2>

        <p style={{ marginTop: 12, fontSize: 18 }}>
          <strong>Kural:</strong> {day.ruleTr}
        </p>
      </section>

      <section style={{ display: "grid", gap: 18 }}>
        {day.examples.map((example, index) => (
          <article
            key={example.id}
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: 20,
              padding: 20,
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 800 }}>
              Örnek {index + 1}
            </h3>

            <p style={{ marginTop: 10, fontSize: 18 }}>
              {example.norwegian}
            </p>

            <p style={{ marginTop: 8, color: "#666" }}>
              {example.translation}
            </p>

            <p style={{ marginTop: 8, fontWeight: 600 }}>
              Görev: {example.task}
            </p>

            <textarea
              value={answers[example.id] ?? ""}
              onChange={(event) =>
                updateAnswer(example.id, event.target.value)
              }
              placeholder="Buraya kendi Norveççe cümleni yaz..."
              rows={4}
              style={{
                width: "100%",
                marginTop: 14,
                padding: 14,
                borderRadius: 14,
                border: "1px solid #d1d5db",
                fontSize: 16,
                resize: "vertical",
              }}
            />
          </article>
        ))}
      </section>
    </main>
  );
}