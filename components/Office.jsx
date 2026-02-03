import Image from "next/image";

export default function Office() {
  return (
    <section className="bg-[var(--bg-soft)] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl mb-6">
          A calm therapy office in Santa Monica
        </h2>

        <p className="max-w-2xl mb-12">
          My Santa Monica office is a quiet, private space designed to feel
          grounding and supportive, with natural light and a comfortable,
          uncluttered environment.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <Image src="/office1.jpg" width={800} height={300} alt="Therapy office Santa Monica" />
          <Image src="/office2.jpg" width={800} height={300} alt="Counseling office interior" />
        </div>

        <p className="mt-8">
          I offer both in-person therapy in Santa Monica and secure
          telehealth sessions for clients across California.
        </p>
      </div>
    </section>
  );
}
