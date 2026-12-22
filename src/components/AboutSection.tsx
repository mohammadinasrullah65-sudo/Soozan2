import { StoreCopy } from '../data/translations';

interface AboutSectionProps {
  copy: StoreCopy;
}

export function AboutSection({ copy }: AboutSectionProps) {
  return (
    <section id="story" className="border-t border-[#E6DFD2] bg-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Craftsmanship Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#B58D45]">
              {copy.about.kicker}
            </p>
            <h2
              className="font-display mt-3 text-[clamp(1.85rem,3vw,2.75rem)] font-semibold leading-tight text-[#102A54]"
              style={{ textWrap: 'balance' }}
            >
              {copy.about.title}
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-[#171717]">
              {copy.about.lead}
            </p>
            {copy.about.body && (
              <p className="mt-4 text-[15px] leading-[1.75] text-[#57534E]">
                {copy.about.body}
              </p>
            )}

            <div className="mt-10 grid grid-cols-1 divide-y divide-[#E6DFD2] border-y border-[#E6DFD2] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {copy.about.pillars.map((pillar) => (
                <div key={pillar.title} className="py-5 sm:px-5 sm:first:ps-0 sm:last:pe-0">
                  <h3 className="text-sm font-semibold text-[#102A54]">{pillar.title}</h3>
                  {pillar.detail && (
                    <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{pillar.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Preserved Atelier Photograph + Bespoke Afghan Girih Medallion */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E6DFD2] bg-[#F4EFE6] shadow-sm">
              <img
                src="/src/assets/images/hero_soozan_atelier_1796371360403.jpg"
                alt={copy.hero.imageAlt}
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-[#E6DFD2] bg-white p-8 sm:p-10">
              <svg
                viewBox="0 0 360 360"
                className="mx-auto w-full max-w-[320px]"
                role="img"
                aria-label={copy.about.title}
              >
                <rect x="8" y="8" width="344" height="344" fill="#FAF7F2" stroke="#E6DFD2" strokeWidth="1" />
                <rect x="22" y="22" width="316" height="316" fill="none" stroke="#B58D45" strokeWidth="1" strokeDasharray="3 4" />

                {/* Outer Octagonal Girih Star */}
                <g transform="translate(180,180)">
                  <polygon
                    points="0,-132 93,-93 132,0 93,93 0,132 -93,93 -132,0 -93,-93"
                    fill="none"
                    stroke="#102A54"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="0,-132 93,-93 132,0 93,93 0,132 -93,93 -132,0 -93,-93"
                    fill="none"
                    stroke="#B58D45"
                    strokeWidth="1.2"
                    transform="rotate(22.5)"
                  />

                  {/* Khamak-Dozi Crossed Medallion */}
                  <polygon
                    points="0,-96 26,-26 96,0 26,26 0,96 -26,26 -96,0 -26,-26"
                    fill="#102A54"
                    fillOpacity="0.06"
                    stroke="#102A54"
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="0,-78 20,-20 78,0 20,20 0,78 -20,20 -78,0 -20,-20"
                    fill="none"
                    stroke="#B58D45"
                    strokeWidth="1.4"
                    transform="rotate(45)"
                  />

                  {/* Central Lapis Lazuli Cabochon */}
                  <circle cx="0" cy="0" r="34" fill="#102A54" />
                  <circle cx="0" cy="0" r="27" fill="none" stroke="#D9C398" strokeWidth="1" />
                  <polygon
                    points="0,-18 18,0 0,18 -18,0"
                    fill="none"
                    stroke="#D9C398"
                    strokeWidth="1.2"
                  />
                  <circle cx="0" cy="0" r="4" fill="#D9C398" />

                  {/* Cardinal Embroidery Stitches */}
                  <circle cx="0" cy="-114" r="3" fill="#B58D45" />
                  <circle cx="114" cy="0" r="3" fill="#B58D45" />
                  <circle cx="0" cy="114" r="3" fill="#B58D45" />
                  <circle cx="-114" cy="0" r="3" fill="#B58D45" />
                </g>
              </svg>

              <div className="mt-6 flex items-center justify-between border-t border-[#E6DFD2] pt-4 text-xs text-[#57534E]">
                <span>Kabul · Herat · Kandahar · Badakhshan</span>
                <span className="font-medium text-[#102A54]">{copy.brandName}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
