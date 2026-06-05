import { activityCards } from "../../data/travelData";
import Reveal from "../common/Reveal";
import SectionLabel from "../common/SectionLabel";

export default function WhyChooseUs() {
  return (
    <section className="why section-pad">
      <div className="container intro">
        <Reveal>
          <SectionLabel>Why Choose Us</SectionLabel>
          <h2>
            Choose The Right Partner for Curated
            <br />
            And The Seamless Travel
          </h2>
        </Reveal>
      </div>

      <div className="container why-panel">
        {activityCards.map((service, index) => {
          const Icon = service.icon;
          return (
            <Reveal className="why-row" key={service.title} delay={index * 0.06}>
              <div className="why-timeline">
                <span />
                <i>
                  <Icon size={26} />
                </i>
              </div>
              <div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
