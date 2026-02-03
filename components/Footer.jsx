export default function Footer() {
  return (
    <footer className="bg-[var(--bg-main)] border-t border-[var(--border-soft)] py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <h4 className="font-medium mb-3">
            Dr. Maya Reynolds, PsyD
          </h4>
          <p>Licensed Clinical Psychologist</p>
          <p className="mt-2">
            Anxiety & Trauma Therapy in Santa Monica, CA
          </p>
        </div>
        <div>
          <h4 className="font-medium mb-3">
            Office Location
          </h4>
          <p>123th Street 45 W</p>
          <p>Santa Monica, CA 90401</p>
          <p className="mt-2">
            In-person & secure telehealth sessions available
          </p>
        </div>

        <div>
          <h4 className="font-medium mb-3">
            Practice Details
          </h4>
          <p>Serving adults across California</p>
          <p className="mt-2">
            By appointment only
          </p>
        </div>

      </div>

      <div className="text-center text-xs mt-12 opacity-70">
        © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
      </div>
    </footer>
  );
}
