import Image from "next/image";

interface WorkCardProps {
  color: string;
  badge: string;
  tag: string;
  title: string;
  desc: string;
  img?: string;
  link?: string;
}

const IconArrowUpRight = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

export default function WorkCard({ color, badge, tag, title, desc, img, link }: WorkCardProps) {
  return (
    <div className={`card card-${color} flex flex-col`}>
      <div className="relative aspect-[16/9] w-full bg-blue-soft">
        {img ? (
          <Image src={img} alt={title} fill sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw" quality={90} className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl font-extrabold tracking-tight text-blue/60">
            {title}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className={`badge ${badge} w-fit`}>{tag}</span>
        <h3 className="mt-2 text-base font-bold text-foreground">{title}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">{desc}</p>
        {link && (
          <div className="mt-auto pt-3">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline flex w-fit items-center gap-1 !px-3 !py-1.5 !text-xs"
            >
              See Details <IconArrowUpRight />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
