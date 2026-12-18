import Icon, { type IconName } from "@/components/Icon";

const STEPS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "explore",
    title: "Tell us where you are",
    text: "Type your town or city, or let your browser share your location.",
  },
  {
    icon: "calendar",
    title: "Pick your days",
    text: "Choose the days that fit around your week, or leave them open.",
  },
  {
    icon: "waves",
    title: "Take the plunge",
    text: "Compare nearby venues, their session times and facilities, then get directions.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tinted" aria-labelledby="how-title">
      <div className="container container--narrow">
        <header className="section__header">
          <h2 id="how-title" className="section__title">
            How it works
          </h2>
          <p className="muted">Three quiet steps from your doorstep to supervised cold water.</p>
        </header>
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li key={step.title} className="card step">
              <div className="step__top">
                <span className="step__number">Step {index + 1}</span>
                <span className="icon-disc">
                  <Icon name={step.icon} />
                </span>
              </div>
              <h3 className="card__title">{step.title}</h3>
              <p className="muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
