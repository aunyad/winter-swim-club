import Icon, { type IconName } from "@/components/Icon";

const TIPS: { icon: IconName; text: string }[] = [
  {
    icon: "shield",
    text: "Never swim alone. Managed venues have lifeguards or spotters for a reason.",
  },
  { icon: "wind", text: "Get in slowly and control your breathing for the first minute." },
  { icon: "clock", text: "Keep early winter swims short and listen to how your body feels." },
  { icon: "cup", text: "Wrap up warm straight after, and sip a hot drink before heading home." },
];

export default function SafetyTips() {
  return (
    <section id="safety" className="section" aria-labelledby="safety-title">
      <div className="container container--narrow">
        <div className="safety">
          <header className="safety__header">
            <h2 id="safety-title" className="section__title safety__title">
              <span className="icon-disc icon-disc--warm">
                <Icon name="shield" />
              </span>
              Swim safely this winter
            </h2>
            <p className="safety__kicker">Essential cold-water habits</p>
          </header>
          <ul className="safety__list">
            {TIPS.map((tip) => (
              <li key={tip.text} className="safety__tip">
                <span className="icon-disc icon-disc--warm-tint">
                  <Icon name={tip.icon} />
                </span>
                <span>{tip.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
