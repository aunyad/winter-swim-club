const TIPS = [
  "Never swim alone. Managed venues have lifeguards or spotters for a reason.",
  "Get in slowly and control your breathing for the first minute.",
  "Keep early winter swims short. A minute per degree is a common rule of thumb.",
  "Wrap up warm straight after, and sip a hot drink.",
];

export default function SafetyTips() {
  return (
    <section id="safety" className="section" aria-labelledby="safety-title">
      <div className="container safety">
        <div className="callout">
          <h2 id="safety-title" className="section__title">
            Swim safely this winter
          </h2>
          <ul className="safety__list">
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
