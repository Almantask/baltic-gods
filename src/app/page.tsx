'use client';

import { useMemo, useRef } from "react";
import Link from "next/link";
import { HearthSparks, OakRoots } from "@/components/sun-road/Underground";
import { SacredConstellation } from "@/components/sun-road/SacredConstellation";
import { SunRoadBackdrop } from "@/components/sun-road/SunRoadBackdrop";
import { useMotion } from "@/components/sun-road/use-motion";
import styles from "@/components/sun-road/sun-road.module.css";
import { deities } from "@/content/deities";
import { stories } from "@/content/stories";
import { findLocationPoint, getLocationPoints } from "@/content/locations";
import { withBasePath } from "@/lib/deity-visuals";
import { useTranslation } from "@/lib/i18n";
import type { DeityMeta } from "@/types/content";

const CURATED_LOCATION_IDS = [
  "aukstaitija-oaks",
  "nida-dunes",
  "kernave-mounds",
  "turaida-springs",
];

const CURATED_STORY_SLUGS = [
  "thunder-oak-of-perkunas",
  "egle-queen-of-serpents",
  "jurate-and-kastytis",
];

/** Gods of the day in the order the sun meets them; hours match `day.ts`. */
const DAY_GOD_SLUGS = ["saule", "dievas", "perkunas", "laima", "zemyna"];
const STORIES_HOUR = DAY_GOD_SLUGS.length + 1;
const MOON_HOUR = STORIES_HOUR + 1;
const PLACES_HOUR = MOON_HOUR + 1;
const UNDERGROUND_GOD_SLUGS = ["velnias", "gabija"];

const isPresent = <T,>(entry: T | undefined): entry is T => entry !== undefined;

const findDeities = (slugs: string[]) =>
  slugs.map((slug) => deities.find((entry) => entry.meta.slug === slug)?.meta).filter(isPresent);

function DeityWords({ deity }: { deity: DeityMeta }) {
  const { language, strings } = useTranslation();
  return (
    <div className={styles.words}>
      <h3 className={styles.name}>{deity.name}</h3>
      <p className={styles.epithet}>{deity.epithet[language]}</p>
      <p>{deity.summary[language]}</p>
      <Link href={`/pantheon/${deity.slug}`} className={styles.more}>
        {strings.actions.viewDetail}
        <span className="sr-only">: {deity.name}</span>
      </Link>
    </div>
  );
}

export default function Home() {
  const { language, strings } = useTranslation();
  const roadRef = useRef<HTMLDivElement>(null);
  const [motion, toggleMotion] = useMotion();

  const [title, titleRest] = strings.home.heroTitle.split(": ");
  const dayGods = findDeities(DAY_GOD_SLUGS);
  const [moon] = findDeities(["menulis"]);
  const undergroundGods = findDeities(UNDERGROUND_GOD_SLUGS);

  const featuredStories = CURATED_STORY_SLUGS
    .map((slug) => stories.find((entry) => entry.meta.slug === slug)?.meta)
    .filter(isPresent);

  const allLocations = useMemo(() => getLocationPoints(language), [language]);
  const placePoints = useMemo(() => allLocations.map((loc) => loc.coordinates), [allLocations]);
  const featuredLocations = CURATED_LOCATION_IDS
    .map((id) => findLocationPoint(id, language))
    .filter(isPresent);

  const motionLabel = motion ? strings.home.pauseMotion : strings.home.playMotion;

  return (
    <div ref={roadRef} data-full-bleed data-motion={motion ? "on" : "off"} className={styles.road}>
      <SunRoadBackdrop roadRef={roadRef} motion={motion} />

      <div className={styles.hours}>
        <section className={styles.dawn} data-hour="0">
          <div className={styles.words}>
            <h1>
              <span>{title}</span> {titleRest && <span>{titleRest}</span>}
            </h1>
            <p>{strings.home.subtitle}</p>
            <div className={styles.actions}>
              <Link href="/pantheon" className={styles.action}>
                {strings.home.ctaPantheon}
              </Link>
              <Link href="/map" className={`${styles.action} ${styles.actionQuiet}`}>
                {strings.home.ctaMap}
              </Link>
              <Link href="/field-report" className={styles.more}>
                {strings.home.ctaField}
              </Link>
            </div>
          </div>
        </section>

        <h2 className="sr-only">{strings.home.featured}</h2>
        {dayGods.map((deity, i) => (
          <section
            key={deity.slug}
            className={i % 2 ? `${styles.hour} ${styles.right}` : styles.hour}
            data-hour={i + 1}
          >
            <DeityWords deity={deity} />
          </section>
        ))}

        <section className={styles.sunset} data-hour={STORIES_HOUR}>
          <h2>{strings.nav.stories}</h2>
          <div className={styles.tales}>
            {featuredStories.map((story) => (
              <Link key={story.slug} href={`/stories/${story.slug}`} className={styles.tale}>
                <h3>{story.title[language]}</h3>
                <p>{story.summary[language]}</p>
              </Link>
            ))}
          </div>
          <Link href="/stories" className={styles.more}>
            {strings.home.viewAll} ({stories.length})
          </Link>
        </section>

        {moon && (
          <section className={`${styles.hour} ${styles.right}`} data-hour={MOON_HOUR}>
            <DeityWords deity={moon} />
          </section>
        )}

        <section className={styles.night} data-hour={PLACES_HOUR}>
          <SacredConstellation
            points={placePoints}
            label={`${strings.home.featuredLocations}: ${allLocations.length}`}
          />
          <div className={styles.words}>
            <h2>{strings.home.featuredLocations}</h2>
            <p className={styles.lands}>{strings.home.atlasMeta}</p>
            <ul className={styles.places}>
              {featuredLocations.map((loc) => (
                <li key={loc.id}>
                  <Link href={`/locations/${loc.id}`} className={styles.place}>
                    <span className={styles.placeHead}>
                      <span className={styles.placeName}>{loc.name}</span>{" "}
                      <span className={styles.placeRegion}>
                        {strings.location.regions[loc.region] ?? loc.region}
                      </span>
                    </span>
                    {loc.description}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/map" className={styles.more}>
              {strings.home.viewAll} ({allLocations.length})
            </Link>
          </div>
        </section>
      </div>

      <div className={styles.underground} data-underground>
        <OakRoots />
        {undergroundGods.map((deity) => (
          <section key={deity.slug} className={styles.under}>
            <DeityWords deity={deity} />
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as they are */}
            <img
              src={withBasePath(`/images/sun-road/${deity.slug}.webp`)}
              alt={deity.name}
              width={832}
              height={1248}
              loading="lazy"
            />
          </section>
        ))}
        <Link href="/pantheon" className={`${styles.more} ${styles.whole}`}>
          {strings.home.viewAll} ({deities.length})
        </Link>
        <HearthSparks motion={motion} />
      </div>

      <button type="button" onClick={toggleMotion} aria-label={motionLabel} title={motionLabel} className={styles.motion}>
        <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d={motion ? "M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" : "M5.5 3l11 7-11 7z"} />
        </svg>
      </button>
    </div>
  );
}
