// Replace heroImage with your own photo, e.g. import heroImage from "./assets/hero.jpg";
const heroImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80";

export default function Hero() {
  return (
    <section className="bg-[#fcf7f0]">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          {/* Text: 2 of 5 columns */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#607938]">
              Welcome to paradise
            </p>
            <h1 className="font-brand mt-3 text-4xl font-bold tracking-tight text-[#533416] sm:text-5xl">
              Coconut Boutique Stays
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#533416]">
              Unwind in thoughtfully designed rooms surrounded by palm trees and ocean
              breezes. Personal service, local flavors, and the calm you've been looking for.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/rooms"
                className="rounded-full bg-[#607938] px-6 py-3 text-sm font-medium text-white hover:bg-[#607938]/90 transition"
              >
                Book your stay
              </a>
              <a
                href="/property"
                className="rounded-full border border-[#607938] px-6 py-3 text-sm font-medium text-[#607938] hover:bg-[#607938]/10 transition"
              >
                Explore Property
              </a>
            </div>
          </div>

          {/* Image: 3 of 5 columns */}
          <div className="lg:col-span-3">
            <img
              src={heroImage}
              alt="Boutique hotel pool surrounded by palm trees"
              className="h-80 w-full rounded-3xl object-cover shadow-xl sm:h-96 lg:h-[32rem]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
