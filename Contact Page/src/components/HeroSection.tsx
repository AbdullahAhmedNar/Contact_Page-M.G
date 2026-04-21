import { BRAND_NAME } from '../lib/constants';

export const HeroSection = () => {
  return (
    <header className="fabric-layer relative overflow-hidden rounded-[2.2rem] px-6 py-14 text-center shadow-fabric md:px-10 md:py-20">
      <div className="fabric-folds pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <p className="font-body text-xs uppercase tracking-[0.35em] text-olive-200">
          Luxury Fabric Contact Page
        </p>
        <h1 className="fabric-title mt-5 text-balance text-[clamp(2rem,10vw,4.8rem)] leading-[1.05] font-semibold tracking-[0.08em] text-olive-50">
          {BRAND_NAME}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-sm leading-7 text-olive-100 md:text-base">
          Premium textiles, timeless quality, and direct support from the M.G Fabric Store team.
          Tap a contact below for instant call or WhatsApp access.
        </p>
      </div>
    </header>
  );
};
