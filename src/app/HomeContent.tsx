'use client';

import { useRef } from "react";
import { Link } from "@/components/Link";
import { HearthSparks, OakRoots } from "@/components/sun-road/Underground";
import { SacredConstellation } from "@/components/sun-road/SacredConstellation";
import { SunRoadBackdrop } from "@/components/sun-road/SunRoadBackdrop";
import { useMotion } from "@/components/sun-road/use-motion";
import styles from "@/components/sun-road/sun-road.module.css";
import { withBasePath } from "@/lib/deity-visuals";
import { useTranslation } from "@/lib/i18n";
import { toLocationPoint } from "@/lib/location-point";
import type { HomeData, HomeDeity } from "@/lib/page-data";

function DeityWords({ deity }: { deity: HomeDeity }) {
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

export function HomeContent({
  dayGods,
  moon,
  undergroundGods,
  stories,
  places,
  placePoints,
  deityCount,
  storyCount,
}: HomeData) {
  const { language, strings } = useTranslation();
  const roadRef = useRef<HTMLDivElement>(null);
  const [motion, toggleMotion] = useMotion();

  const [title, titleRest] = strings.home.heroTitle.split(": ");
  // Hours of the day, matching `day.ts`: dawn is 0, then one per god.
  const storiesHour = dayGods.length + 1;
  const moonHour = storiesHour + 1;
  const placesHour = moonHour + 1;
  const featuredLocations = places.map((place) => toLocationPoint(place, language));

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

        <section className={styles.sunset} data-hour={storiesHour}>
          <h2>{strings.nav.stories}</h2>
          <div className={styles.tales}>
            {stories.map((story) => (
              <Link key={story.slug} href={`/stories/${story.slug}`} className={styles.tale}>
                <h3>{story.title[language]}</h3>
                <p>{story.summary[language]}</p>
              </Link>
            ))}
          </div>
          <Link href="/stories" className={styles.more}>
            {strings.home.viewAll} ({storyCount})
          </Link>
        </section>

        {moon && (
          <section className={`${styles.hour} ${styles.right}`} data-hour={moonHour}>
            <DeityWords deity={moon} />
          </section>
        )}

        <section className={styles.night} data-hour={placesHour}>
          <SacredConstellation
            points={placePoints}
            label={`${strings.home.featuredLocations}: ${placePoints.length}`}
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
              {strings.home.viewAll} ({placePoints.length})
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
          {strings.home.viewAll} ({deityCount})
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
