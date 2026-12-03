import type { ReactNode } from 'react';
import { Briefcase, Building, Building2, Clock, Compass, Globe, Route } from 'lucide-react';
import './home-location.css';

interface CommuteItem {
  destination: string;
  distance?: string;
  commute: string;
  route: string;
  icon: ReactNode;
}

const IT_CORRIDOR_COMMUTES: CommuteItem[] = [
  {
    destination: 'Kokapet Neopolis & SEZ',
    distance: '2 – 4 km',
    commute: '5 – 8 Mins',
    route: 'Beside Allu Studios & Kokapet Core',
    icon: <Building size={20} strokeWidth={1.75} />,
  },
  {
    destination: 'Financial District',
    distance: '7 – 9 km',
    commute: '12 – 15 Mins',
    route: 'via Kokapet – Nanakramguda',
    icon: <Building2 size={20} strokeWidth={1.75} />,
  },
  {
    destination: 'ORR Exit 1 & 2',
    distance: '3 – 5 km',
    commute: '5 – 8 Mins',
    route: 'Outer Ring Road Access',
    icon: <Compass size={20} strokeWidth={1.75} />,
  },
  {
    destination: 'Narsingi & Manchirevula',
    distance: '3 – 6 km',
    commute: '6 – 10 Mins',
    route: 'via Osman Sagar Road',
    icon: <Briefcase size={20} strokeWidth={1.75} />,
  },
  {
    destination: 'HITEC City & Mindspace',
    distance: '12 – 14 km',
    commute: '20 – 25 Mins',
    route: 'Direct IT Corridor Drive',
    icon: <Globe size={20} strokeWidth={1.75} />,
  },
  {
    destination: 'Rajiv Gandhi Intl. Airport',
    distance: '24 – 26 km',
    commute: '25 – 30 Mins',
    route: 'Seamless ORR Express Drive',
    icon: <Route size={20} strokeWidth={1.75} />,
  },
];

export function HomeLocationAdvantageSection() {
  return (
    <section className="section home-location-section" aria-labelledby="home-location-heading">
      <div className="w-layout-blockcontainer container w-container">
        <div className="section-title-box center">
          <div className="subtitle-box">
            <div className="subtitle-icon">
              <img
                src="/images/6ac4a1873c3838069f5e8736_icon.svg"
                loading="lazy"
                alt=""
                className="subtitle-icon-img"
              />
            </div>
            <p className="section-subtitle">Kokapet Highlight</p>
          </div>
          <h2 id="home-location-heading" className="section-title">
            Kokapet – Narsingi – Manchirevula Corridor
          </h2>
          <p className="home-loc-lead">
            Headquartered beside Allu Studios in Kokapet—home to our flagship Saanvi Altius, Saanvi Anvaya, and Saanvi Sri Nilayam communities with effortless access to Financial District and Neopolis.
          </p>
        </div>

        <div className="home-loc-matrix" role="list" aria-label="Kokapet & West Hyderabad Commutes">
          {IT_CORRIDOR_COMMUTES.map((hub) => (
            <article key={hub.destination} role="listitem" className="home-loc-card">
              <div className="home-loc-card-top">
                <div className="home-loc-title-group">
                  <span className="home-loc-icon-box" aria-hidden="true">
                    {hub.icon}
                  </span>
                  <h3 className="home-loc-dest">{hub.destination}</h3>
                </div>
                {hub.distance && <span className="home-loc-distance">{hub.distance}</span>}
              </div>

              <div className="home-loc-card-bottom">
                <span className="home-loc-time">
                  <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
                  {hub.commute}
                </span>
                <span className="home-loc-route">{hub.route}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="home-loc-strip" aria-label="Saanvi Kokapet Advantage">
          <span>Beside Allu Studios · Kokapet HQ</span>
          <span className="home-loc-strip-sep" aria-hidden="true">·</span>
          <span>12 Mins to Financial District</span>
          <span className="home-loc-strip-sep" aria-hidden="true">·</span>
          <span>Leading International Schools &amp; Hospitals</span>
        </div>
      </div>
    </section>
  );
}
