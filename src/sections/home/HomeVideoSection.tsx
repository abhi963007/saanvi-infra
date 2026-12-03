import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './home-video.css';

export function HomeVideoSection() {
  return (
    <section className="section p-zero home-video-sec">
      <div className="cta-wrap">
        <div className="cta-image-box">
          <div className="parallax-wrapper">
            <video
              className="parallax-image"
              src="/video/timeless-architecture.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
          </div>
          <div className="home-video-scrim" aria-hidden="true" />
        </div>
        <div className="cta-content-box">
          <div className="cta-content">
            <h2 className="cta-title">Relax Today. Grow Tomorrow.</h2>
            <p className="cta-text _2">
              Sit back, unwind, and watch your investments flourish. With Praneeta Developers, every investment is a step towards a brighter, more rewarding future.
            </p>
            <div className="cta-button">
              <Link href="/properties" className="home-video-btn">
                <span>Explore Our Projects</span>
                <span className="home-video-btn-circle" aria-hidden="true">
                  <ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
