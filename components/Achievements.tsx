"use client";

import SectionHeading from "./SectionHeading";
import ExpandCardRow from "./ExpandCardRow";
import { AchievementCardHeader, AchievementCardExpanded } from "./AchievementCard";
import { achievements } from "@/data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="// ACHIEVEMENTS.LOG" title="Achievements & Certifications" />
      </div>

      <ExpandCardRow
        items={achievements}
        keyFn={(item) => item.title}
        cardWidth={270}
        expandedWidth={340}
        revealVariant="cover"
        renderHeader={(item) => <AchievementCardHeader item={item} />}
        renderExpanded={(item) => <AchievementCardExpanded item={item} />}
      />
    </section>
  );
}
