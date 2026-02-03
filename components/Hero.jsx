import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid md:grid-cols-2 gap-20 items-center">

          <div className="flex justify-center md:justify-start">
            <div className="relative w-[320px] h-[460px] md:w-[520px] md:h-[720px] rounded-t-full overflow-hidden">
              <Image
                src="/maya.jpg"
                alt="Anxiety & Trauma Therapy in Santa Monica, CA"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-6xl leading-tight font-medium">
              Anxiety & Trauma Therapy <br /> in Santa Monica, CA
            </h1>

            <p className="mt-6 max-w-lg">
              Compassionate, evidence-based therapy for adults dealing with
              anxiety, burnout, and the lasting impact of trauma.
            </p>

            <button
              className="
                mt-12
                border border-[#1f2f2e]
                px-10 py-3
                uppercase text-sm tracking-widest
              "
            >
              Schedule a consultation →
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
