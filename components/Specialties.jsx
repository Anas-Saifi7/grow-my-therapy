const services = [
  {
    title: "Anxiety & Panic Therapy",
    desc: "Helping adults manage chronic anxiety, panic attacks, and constant worry using CBT and mindfulness-based techniques.",
  },
  {
    title: "Trauma & EMDR Therapy",
    desc: "Trauma-informed therapy for single-incident and complex trauma using EMDR and body-oriented approaches.",
  },
  {
    title: "Burnout & High-Achiever Support",
    desc: "Support for professionals, creatives, and entrepreneurs experiencing burnout, perfectionism, and chronic stress.",
  },
];

export default function Specialties() {
  return (
    <section className="py-28">
      <h2 className="text-center text-4xl mb-20">
        Therapy Specialties
      </h2>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        {services.map((s) => (
          <div key={s.title} className="border border-[var(--border-soft)] p-8">
            <h3 className="text-xl mb-4">{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
