'use client';

import { HeartHandshake, Scale, ShieldCheck, Users } from 'lucide-react';

const CORE_VALUES = [
  {
    num: '01',
    title: 'Safety & Quality',
    desc: 'Uncompromising RCC structural engineering, certified materials, and strict site safety benchmarks across every slab.',
    icon: ShieldCheck,
  },
  {
    num: '02',
    title: 'Integrity & Honesty',
    desc: 'Transparent TG-RERA disclosures, zero hidden costs, and clear legal titles that homeowners and partners can trust.',
    icon: Scale,
  },
  {
    num: '03',
    title: 'Teamwork',
    desc: 'Architects, structural engineers, and site teams collaborating seamlessly to deliver every milestone on schedule.',
    icon: Users,
  },
  {
    num: '04',
    title: 'Respect',
    desc: 'Respecting our buyers’ hard-earned investments, neighbourhood ecosystems, and long-term resident relationships.',
    icon: HeartHandshake,
  },
];

export function HomeCoreValuesSection() {
  return (
    <section
      className="section bg-[#0F2744] text-white"
      aria-labelledby="home-core-values-heading"
    >
      <div className="w-layout-blockcontainer container w-container">
        <div className="section-title-box center">
          <div className="subtitle-box light">
            <div className="subtitle-icon">
              <img
                src="/images/6ac4a1873c3838069f5e8736_icon.svg"
                loading="lazy"
                alt=""
                className="subtitle-icon-img"
              />
            </div>
            <p className="section-subtitle light">Our Core Values</p>
          </div>
          <h2 id="home-core-values-heading" className="section-title light">
            Trust, It&apos;s What We Build
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-[16px] leading-relaxed text-[#FAF8F4]/75">
            Four foundational principles guiding every Saanvi residence from architectural sketch to family handover.
          </p>
        </div>

        {/* 4-portion single-screen motion-graphic grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {CORE_VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.num}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#FAF8F4]/15 bg-[#183860]/70 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#B88848]/70 hover:bg-[#183860] hover:shadow-[0_20px_40px_rgba(0,0,0,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B88848]/15 border border-[#B88848]/40 text-[#C99A5B] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#B88848] group-hover:text-white">
                      <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-sans text-xs font-bold tracking-[0.16em] text-[#C99A5B]/80">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-[22px] font-medium tracking-tight text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#FAF8F4]/75 mb-0">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-10 rounded-full bg-[#B88848]/60 transition-all duration-300 group-hover:w-full group-hover:bg-[#B88848]" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
