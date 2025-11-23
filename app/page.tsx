"use client";

import { FormEvent, useMemo, useState } from "react";
import { buildProblemStatement } from "../lib/problemBuilder";
import styles from "./page.module.css";

type FormState = {
  topic: string;
  context: string;
  gap: string;
  objective: string;
  approach: "qualitative" | "quantitative" | "mixed";
};

const initialState: FormState = {
  topic: "",
  context: "",
  gap: "",
  objective: "",
  approach: "mixed"
};

export default function HomePage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const problemStatement = useMemo(() => {
    if (!form.topic.trim()) {
      return null;
    }
    return buildProblemStatement(form);
  }, [form]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleChange =
    (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({
        ...current,
        [field]: event.target.value
      }));
    };

  const handleApproachChange = (event: React.ChangeEvent<HTMLSelectElement>) =>
    setForm((current) => ({
      ...current,
      approach: event.target.value as FormState["approach"]
    }));

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1>بناء إشكالية علمية بمنهجية أكاديمية</h1>
        <p>
          أدخل تفاصيل موضوعك البحثي للحصول على صياغة أكاديمية متكاملة للإشكالية،
          تتضمن سؤال البحث، الإشكاليات الفرعية، والأهداف والمنهج المقترح.
        </p>
      </section>

      <section className={styles.formSection}>
        <form onSubmit={handleSubmit} className={styles.card} aria-label="نموذج توليد الإشكالية">
          <div className={styles.fieldGroup}>
            <label htmlFor="topic">موضوع البحث</label>
            <textarea
              id="topic"
              required
              value={form.topic}
              onChange={handleChange("topic")}
              placeholder="مثال: أثر التحول الرقمي على جودة الخدمات الإدارية في الجامعات العربية"
            />
            <small>اذكر الفكرة المركزية أو العنوان المقترح للدراسة.</small>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="context">السياق العلمي والعملي</label>
            <textarea
              id="context"
              value={form.context}
              onChange={handleChange("context")}
              placeholder="عرّف المجال أو الواقع الذي ينبثق منه الموضوع والخلفية المرتبطة به."
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="gap">الإشكالية أو الفجوة المعرفية</label>
            <textarea
              id="gap"
              value={form.gap}
              onChange={handleChange("gap")}
              placeholder="بيّن ما ينقص الدراسات السابقة أو ما يدفعك لطرح الموضوع."
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="objective">الهدف العلمي الرئيس</label>
            <textarea
              id="objective"
              value={form.objective}
              onChange={handleChange("objective")}
              placeholder="حدد الغاية المرجوة من الدراسة والنتائج المتوقعة."
            />
          </div>

          <div className={styles.inlineGroup}>
            <label htmlFor="approach">المنهج المقترح</label>
            <select id="approach" value={form.approach} onChange={handleApproachChange}>
              <option value="qualitative">منهج نوعي</option>
              <option value="quantitative">منهج كمي</option>
              <option value="mixed">منهج مختلط</option>
            </select>
          </div>

          <button type="submit" className={styles.button}>
            توليد الإشكالية
          </button>
        </form>
      </section>

      {submitted && problemStatement && (
        <section className={styles.outputSection} aria-live="polite">
          <article className={styles.card}>
            <header className={styles.outputHeader}>
              <h2>الإشكالية العلمية المقترحة</h2>
              <p>
                يمكنك تعديل المدخلات أعلاه لإعادة صياغة النص تلقائياً بما يتناسب مع احتياجاتك البحثية.
              </p>
            </header>

            <div className={styles.outputBlock}>
              <h3>تمهيد</h3>
              <p>{problemStatement.introduction}</p>
            </div>

            <div className={styles.outputBlock}>
              <h3>سؤال البحث الرئيس</h3>
              <p>{problemStatement.mainQuestion}</p>
            </div>

            <div className={styles.outputBlock}>
              <h3>الإشكاليات الفرعية</h3>
              <ul>
                {problemStatement.subQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </div>

            <div className={styles.outputBlock}>
              <h3>الفرضيات المبدئية</h3>
              <ul>
                {problemStatement.hypotheses.map((hypothesis) => (
                  <li key={hypothesis}>{hypothesis}</li>
                ))}
              </ul>
            </div>

            <div className={styles.outputBlock}>
              <h3>أهمية الدراسة وأهدافها</h3>
              <p>{problemStatement.significance}</p>
            </div>

            <div className={styles.outputBlock}>
              <h3>المنهجية المقترحة</h3>
              <p>{problemStatement.methodology}</p>
            </div>
          </article>
        </section>
      )}
    </main>
  );
}
