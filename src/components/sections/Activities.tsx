import { asset, activityCards } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";

export default function Activities() {
  return (
    <section className="activities section-pad">
      <div className="container intro center">
        <Reveal>
          <SectionLabel>Tour Activities</SectionLabel>
          <h2>Crafted Experiences for The Discerning Travelers</h2>
        </Reveal>
      </div>

      <div className="container activity-stage">
        <img src={asset("xDU4KDwjNt0UEhy51ZqIwP5ksM.jpg")} alt="" />
        <div className="activity-overlay" />
        <div className="floating-stack">
          {activityCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal
                className="activity-card"
                key={card.title}
                delay={index * 0.08}
              >
                <i>
                  <Icon size={24} />
                </i>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
