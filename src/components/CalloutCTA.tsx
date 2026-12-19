
import styles from "./CalloutCTA.module.css";
import { getWashClubContent } from "@/lib/washClubContent";

const fallbackCallout = {
  eyebrow: "Spotless Wash Club",
  title: "Keep it clean. Now for less.",
  description:
    "Wash every day starting at $32.99 per month. One membership works at all Spotless locations.",
  cta: {
    label: "Explore Wash Club",
    href: "/#wash-club",
    external: false,
  },
};

export default async function CalloutCTA() {
  const cms = await getWashClubContent();

  const content = {
    eyebrow:
      cms?.callout?.eyebrow ?? fallbackCallout.eyebrow,
    title:
      cms?.callout?.title ?? fallbackCallout.title,
    description:
      cms?.callout?.description ?? fallbackCallout.description,
    cta: {
      label:
        cms?.callout?.cta?.label ?? fallbackCallout.cta.label,
      href:
        cms?.callout?.cta?.href ?? fallbackCallout.cta.href,
      external:
        cms?.callout?.cta?.external ?? fallbackCallout.cta.external,
    },
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.callout}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              {content.eyebrow}
            </p>

            <h2 className={styles.heading}>
              {content.title}
            </h2>

            <p className={styles.description}>
              {content.description}
            </p>
          </div>

          <div className={styles.action}>
            <a
href={content.cta.href}
data-wash-club-event="wash_club_click"
data-wash-club-source="location_cta"
className={styles.button}
              target={content.cta.external ? "_blank" : undefined}
              rel={
                content.cta.external
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {content.cta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
