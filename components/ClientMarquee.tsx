import Image from "next/image";
import { Reveal } from "./motion/Reveal";

const clients = [
  { name: "New Kandy Fire", logo: "/companies/new-kandy-fire.png", w: 1406, h: 399 },
  { name: "Mindspex Academy", logo: "/companies/mindspex.webp", w: 486, h: 270 },
  { name: "Ceylon Air Duct", logo: "/companies/air-duct.png", w: 616, h: 405 },
];

// Repeat so one half of the track always fills the viewport
const track = [...clients, ...clients, ...clients, ...clients];

export default function ClientMarquee() {
  return (
    <section className="border-y border-line bg-bg-soft py-12 md:py-14">
      <div className="container-x">
        <Reveal y={10}>
          <p className="eyebrow mb-10 text-center">Trusted By Businesses Across Sri Lanka</p>
        </Reveal>
      </div>
      <div className="marquee-pause relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24" aria-hidden={half === 1}>
              {track.map((c, i) => (
                <Image
                  key={`${half}-${i}`}
                  src={c.logo}
                  alt={half === 0 && i < clients.length ? c.name : ""}
                  width={c.w}
                  height={c.h}
                  sizes="160px"
                  className="logo-mono h-9 w-auto md:h-11"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
