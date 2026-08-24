import SectionHeading from "./SectionHeading";
import ExperienceCardStack from "./ExperienceCardStack";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="// EXPERIENCE.LOG" title="Experience" />
      </div>

      <div className="mt-10 px-6">
        <ExperienceCardStack />
      </div>
    </section>
  );
}
