import styles from "./Membership.module.css";
import { getWashClubContent } from "@/lib/washClubContent";

// Default content until Sanity is connected.
const membershipContent = {
  eyebrow: "Spotless Wash Club / Monthly Car Wash Memberships",
  headline: "The weather is unpredictable.",
  accent: "Your wash costs shouldn't be.",
  description:
    "Rain, snow, road salt and everyday grime are inevitable. With the Spotless Wash Club, you can keep your car clean year-round without paying for every wash.",
  valueLine: "Starting at $32.99/month.",

  benefits: [
    {
      title: "Protect your vehicle",
      description:
        "Stay ahead of dirt, road salt and seasonal buildup.",
    },
    {
      title: "Predictable costs",
      description:
        "Wash every day for one fixed monthly price.",
    },
    {
      title: "More convenience",
      description:
        "One membership. All Spotless locations.",
    },
  ],

  locations: {
    title: "One membership. All locations.",
    description:
      "Sign up once and enjoy your Wash Club membership at any Spotless location.",
  },

  plans: [
    {
      name: "Ultimate",
      category: "Monthly / Automatic",
      price: "32.99",
      theme: "purple",
      featured: false,
      features: [
        "Ultimate automatic wash",
        "Polish for everyday shine",
      ],
      button: "Join Ultimate",
      href: "https://touch4wash.com/hugesavings/join.php?flk=fa7fb2b6e5be8e4f3d435152ee196d40",
    },
    {
      name: "Supreme",
      category: "Monthly / Automatic",
      price: "36.99",
      theme: "cyan",
      featured: false,
      features: [
        "Supreme automatic wash",
        "DuraShield wax for added shine",
      ],
      button: "Join Supreme",
      href: "https://touch4wash.com/hugesavings/join.php?flk=5a0b78bf7f3004ea09cafea41fefae47",
    },
    {
      name: "VIP",
      category: "Monthly / Both Wash Types",
      price: "42.99",
      theme: "yellow",
      featured: true,
      features: [
        "Any automatic wash level",
        "Plus up to 4 self-serve washes",
      ],
      button: "Join VIP",
      href: "https://touch4wash.com/hugesavings/join.php?flk=73dc38605cc2b2da65dd05ff6c05c628",
    },
  ],

  loyalty: {
    eyebrow: "Touch4Wash Loyalty Rewards",
    title: "Not ready to join? Get rewarded anyway.",
    description:
      "Pay for individual washes through the Touch4Wash app and earn loyalty rewards toward free washes.",
    note: "No Wash Club membership required.",
  },

  app: {
    title: "Your next wash is",
    accent: "a tap away.",
    description:
      "Download Touch4Wash to activate washes, pay as you go or manage your membership, right from your phone.",
    apple:
      "https://apps.apple.com/us/app/touch4wash/id737533888",
    google:
      "https://play.google.com/store/apps/details?id=com.touch4wash.touch4wash",
  },
};

type MembershipContent = typeof membershipContent;

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.05 12.54c.03 3.02 2.65 4.03 2.68 4.04-.02.07-.42 1.44-1.39 2.86-.84 1.23-1.71 2.46-3.08 2.49-1.35.02-1.78-.8-3.33-.8-1.54 0-2.02.78-3.3.82-1.32.05-2.33-1.33-3.18-2.55C3.72 16.9 2.4 12.35 4.17 9.27c.88-1.53 2.45-2.5 4.15-2.53 1.3-.03 2.52.87 3.32.87.79 0 2.28-1.08 3.84-.92.65.03 2.48.26 3.65 1.97-.09.06-2.11 1.23-2.08 3.88ZM14.45 5.04c.71-.86 1.19-2.05 1.06-3.23-1.02.04-2.25.68-2.98 1.54-.65.75-1.23 1.96-1.07 3.11 1.14.09 2.29-.58 2.99-1.42Z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3 2v20l11-10L3 2Z"
      />
      <path
        fill="#34A853"
        d="m3 2 14 8-3 2L3 2Z"
      />
      <path
        fill="#FBBC04"
        d="m17 10 4 2-4 2-3-2 3-2Z"
      />
      <path
        fill="#EA4335"
        d="M3 22l14-8-3-2L3 22Z"
      />
    </svg>
  );
}


export default async function Membership({
  content: suppliedContent = membershipContent,
}: {
  content?: MembershipContent;
}) {
  const cms = await getWashClubContent();

  const content: MembershipContent = {
    eyebrow: cms?.eyebrow ?? suppliedContent.eyebrow,
    headline: cms?.headline ?? suppliedContent.headline,
    accent: cms?.accent ?? suppliedContent.accent,
    description: cms?.description ?? suppliedContent.description,
    valueLine: cms?.valueLine ?? suppliedContent.valueLine,

    benefits:
      cms?.benefits?.length === 3 &&
      cms.benefits.every(
        (benefit) => benefit.title && benefit.description
      )
        ? cms.benefits
        : suppliedContent.benefits,

    locations: {
      title:
        cms?.locations?.title ??
        suppliedContent.locations.title,
      description:
        cms?.locations?.description ??
        suppliedContent.locations.description,
    },

    plans:
      cms?.plans?.length === 3 &&
      cms.plans.every(
        (plan) =>
          plan.name &&
          plan.category &&
          plan.price &&
          ["purple", "cyan", "yellow"].includes(plan.theme) &&
          plan.features?.length &&
          plan.button &&
          plan.href
      )
        ? cms.plans
        : suppliedContent.plans,

    loyalty: {
      eyebrow:
        cms?.loyalty?.eyebrow ??
        suppliedContent.loyalty.eyebrow,
      title:
        cms?.loyalty?.title ??
        suppliedContent.loyalty.title,
      description:
        cms?.loyalty?.description ??
        suppliedContent.loyalty.description,
      note:
        cms?.loyalty?.note ??
        suppliedContent.loyalty.note,
    },

    app: {
      title:
        cms?.app?.title ??
        suppliedContent.app.title,
      accent:
        cms?.app?.accent ??
        suppliedContent.app.accent,
      description:
        cms?.app?.description ??
        suppliedContent.app.description,
      apple:
        cms?.app?.apple ??
        suppliedContent.app.apple,
      google:
        cms?.app?.google ??
        suppliedContent.app.google,
    },
  };

  return (

    <section
      id="wash-club"
      aria-labelledby="wash-club-heading"
  className={styles.section}
    >
      <div className={styles.container}>

        <div className={styles.intro}>
          <div className={styles.introHeading}>
            <p className={styles.eyebrow}>
              {content.eyebrow}
            </p>

            <h2
              id="wash-club-heading"
              className={styles.heading}
            >
              <span className={styles.headlineLine}>
                {content.headline}
              </span>

              <span className={styles.headlineAccent}>
                {content.accent}
              </span>
            </h2>
          </div>

          <div className={styles.introCopy}>
            <p>{content.description}</p>

            <p className={styles.valueLine}>
              {content.valueLine}
            </p>
          </div>
        </div>

        <div className={styles.benefits}>
          {content.benefits.map((benefit) => (
            <div
              className={styles.benefit}
              key={benefit.title}
            >
              <span className={styles.benefitIcon}>
                <CheckIcon />
              </span>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.locations}>
          <h3>{content.locations.title}</h3>
          <p>{content.locations.description}</p>
        </div>

        <div className={styles.plans}>
          {content.plans.map((plan) => (
            <article
              key={plan.name}
              className={[
                styles.plan,
                styles[plan.theme],
                plan.featured ? styles.featured : "",
              ].join(" ")}
            >
              <p className={styles.planCategory}>
                {plan.category}
              </p>

              <h3 className={styles.planName}>
                {plan.name}
              </h3>

              <div className={styles.price}>
                <span className={styles.priceAmount}>
                  ${plan.price}
                </span>

                <span className={styles.priceSuffix}>
                  /month
                </span>
              </div>

              <ul className={styles.features}>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
href={plan.href}
data-wash-club-event="wash_club_plan_click"
data-wash-club-source="membership_pricing"
data-wash-club-plan={plan.name}
                className={styles.joinButton}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{plan.button}</span>
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>

        <div className={styles.loyalty}>
          <div>
            <p className={styles.loyaltyEyebrow}>
              {content.loyalty.eyebrow}
            </p>

            <h3>{content.loyalty.title}</h3>
          </div>

          <div className={styles.loyaltyCopy}>
            <p>{content.loyalty.description}</p>
            <strong>{content.loyalty.note}</strong>
          </div>
        </div>

        <div className={styles.app}>
          <div className={styles.appCopy}>
            <h3>
              {content.app.title}{" "}
              <span>{content.app.accent}</span>
            </h3>

            <p>{content.app.description}</p>
          </div>

          <div className={styles.appButtons}>
            <a
              href={content.app.apple}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.storeButton}
              aria-label="Download Touch4Wash on the App Store"
            >
              <AppleIcon />

              <span>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>

            <a
              href={content.app.google}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.storeButton}
              aria-label="Get Touch4Wash on Google Play"
            >
              <GooglePlayIcon />

              <span>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}