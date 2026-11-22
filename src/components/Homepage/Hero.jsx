// Replace heroImage with your own photo, e.g. import heroImage from "./assets/hero.jpg";
const heroImage =
  "src/assets/boardwalk_hotel_-_proptery_-_exterior5.jpg.webp";

export default function Hero() {
  return (
    <section className="bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-5">
          {/* Text: 2 of 5 columns */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
              Welcome to paradise
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-emerald-900 sm:text-5xl">
              Coconut Boutique Stays
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              Unwind in thoughtfully designed rooms surrounded by palm trees and ocean
              breezes. Personal service, local flavors, and the calm you've been looking for.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/book"
                className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-medium text-white hover:bg-emerald-800 transition"
              >
                Book your stay
              </a>
              <a
                href="#rooms"
                className="rounded-full border border-emerald-700 px-6 py-3 text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition"
              >
                Explore rooms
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
