import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Icon, { type IconName } from "@/components/Icon";
import VenueScene from "@/components/VenueScene";
import { BackToResults, BackToSearch, DistanceFromSearch } from "@/components/VenueSearchContext";
import { VENUES } from "@/data/venues";
import { describeSupervision, formatPrice } from "@/lib/format";
import { DAY_NAMES, type VenueType } from "@/lib/types";

type Props = { params: Promise<{ id: string }> };

/** General advice for each kind of water, not a report on a particular venue. */
const WATER_NOTES: Record<VenueType, string> = {
  Lido: "An unheated pool can be as cold as open water in winter. Use the steps rather than diving in, stay near the side at first, and get out while you still feel good.",
  Lake: "Lakes can get deep quickly, with colder water below the surface. Stay inside any marked area, keep your first dip short, and tell the team if you're new to cold water.",
  River:
    "Rivers rise and speed up after rain. Check conditions with the team on the day, get in and out only where they tell you, and stay well clear of weirs and boats.",
  Sea: "Tides, wind and waves can change quickly. Check the day's conditions with the team, stay close to shore, and don't go in if the sea looks rough.",
};

/** Facilities without an entry here get a tick. */
const FACILITY_ICONS: Record<string, IconName> = {
  "Beach huts": "hut",
  Café: "cup",
  "Changing rooms": "hut",
  "Changing tents": "hut",
  "Fire pit": "flame",
  "Floating changing area": "hut",
  "Heated cabin": "flame",
  "Hot drinks": "cup",
  "Hot room": "flame",
  "Hot tub": "flame",
  Jetty: "ladder",
  "Ladder entry": "ladder",
  Pontoon: "ladder",
  Sauna: "flame",
  "Stove hut": "flame",
  "Warm-up hut": "flame",
};

export function generateStaticParams() {
  return VENUES.map(({ id }) => ({ id }));
}

async function getVenue(params: Props["params"]) {
  const { id } = await params;
  return VENUES.find((venue) => venue.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const venue = await getVenue(params);
  return {
    title: `${venue.name}, ${venue.town} | Winter Swim Club`,
    description: venue.description,
  };
}

export default async function VenuePage({ params }: Props) {
  const venue = await getVenue(params);
  const supervision = describeSupervision(venue);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${venue.lat},${venue.lng}`;

  return (
    <main id="main">
      <section className="venue-hero" aria-labelledby="venue-title">
        <div className="container">
          <div className="venue-hero__bar">
            <Suspense fallback={<BackToSearch />}>
              <BackToResults />
            </Suspense>
            <p className="pill">
              <Icon name="shield" />
              {supervision}
            </p>
          </div>

          <div className="venue-hero__grid">
            <VenueScene type={venue.type} />
            <div className="venue-hero__text">
              <p className="venue-hero__pills">
                <span className="pill">{venue.type}</span>
                <span className="pill pill--plain">
                  from <span className="mono">{formatPrice(venue.priceFrom)}</span>
                </span>
              </p>
              <h1 id="venue-title" className="hero__title">
                {venue.name}
              </h1>
              <p className="venue-hero__lead">{venue.description}</p>
              <ul className="venue-hero__facts">
                <li>
                  <Icon name="pin" />
                  <span>
                    <span className="venue-hero__town">{venue.town}</span>
                    <Suspense>
                      <DistanceFromSearch
                        venue={{ lat: venue.lat, lng: venue.lng, town: venue.town }}
                      />
                    </Suspense>
                  </span>
                </li>
                <li>
                  <Icon name="calendar" />
                  Open {venue.sessions.map((session) => session.day).join(", ")}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="container venue-detail">
        <div className="venue-detail__main">
          <section className="card panel" aria-labelledby="sessions-title">
            <h2 id="sessions-title" className="panel__title">
              Winter session times
            </h2>
            <dl className="timetable">
              {venue.sessions.map((session) => (
                <div key={session.day} className="timetable__row">
                  <dt>{DAY_NAMES[session.day]}</dt>
                  <dd className="mono">{session.times}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card panel" aria-labelledby="facilities-title">
            <h2 id="facilities-title" className="panel__title">
              Facilities
            </h2>
            <ul className="facilities">
              {venue.facilities.map((facility) => (
                <li key={facility} className="facilities__item">
                  <span className="icon-disc">
                    <Icon name={FACILITY_ICONS[facility] ?? "check"} />
                  </span>
                  {facility}
                </li>
              ))}
            </ul>
          </section>

          <section className="safety venue-notes" aria-labelledby="notes-title">
            <h2 id="notes-title" className="panel__title safety__title">
              <span className="icon-disc icon-disc--warm">
                <Icon name="shield" />
              </span>
              Cold-water notes
            </h2>
            <p>{WATER_NOTES[venue.type]}</p>
            <Link href="/#safety" className="text-link venue-notes__link">
              More tips for swimming safely
            </Link>
          </section>
        </div>

        <aside className="card panel venue-plan" aria-labelledby="plan-title">
          <h2 id="plan-title" className="panel__title">
            Plan your visit
          </h2>
          <dl className="plan-facts">
            <div>
              <dt>Location</dt>
              <dd className="venue-hero__town">{venue.town}</dd>
            </div>
            <div>
              <dt>Water</dt>
              <dd>{venue.type}</dd>
            </div>
            <div>
              <dt>Supervision</dt>
              <dd>{supervision}</dd>
            </div>
            <div>
              <dt>Price from</dt>
              <dd className="mono">{formatPrice(venue.priceFrom)}</dd>
            </div>
          </dl>
          <a
            className="button button--primary"
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="pin" />
            Get directions
            <span className="visually-hidden"> to {venue.name} (opens in a new tab)</span>
          </a>
          <p className="venue-plan__note">Check session times with the venue before you travel.</p>
        </aside>
      </div>
    </main>
  );
}
