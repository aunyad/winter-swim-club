const STEPS = [
  {
    title: "Tell us where you are",
    text: "Type your town or city, or let your browser share your location.",
  },
  {
    title: "Pick your days",
    text: "Choose the days that fit around your week, or leave them open.",
  },
  {
    title: "Take the plunge",
    text: "Compare nearby venues, their session times and facilities, then get directions.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tinted" aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="section__title section__title--center">
          How it works
        </h2>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
