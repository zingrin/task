import { Card, CardContent } from "../../../../components/ui/card";

const clips = [
  {
    src: "/container1.png",
    title: "Health & Wealth",
  },
  {
    src: "/container2.png",
    title: "Financial services",
  },
  {
    src: "/container3.png",
    title: "Real estate",
  },
  {
    src: "/container4.png",
    title: "Home services",
  },
];

export const EngagementClipSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-2 py-8 sm:px-6 sm:py-8 md:px-4 lg:px-4 lg:py-4 bg-gray-100">
      <div className="mx-auto flex w-full max-w-[1221px] flex-col items-start sm:gap-12 lg:gap-10">
        <header className="w-full">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black flex items-center gap-2">
            <span>Videos</span>
            <img
              src="/videos.png"
              alt="icon"
              className="w-18 h-18 sm:w-28 sm:h-28 object-contain"
            />
            <span>For</span>

            <span className="text-[#a554e6] flex items-center gap-2">
              Personal Brands
            </span>
          </h2>
        </header>
        <div className="relative w-full">
          <div className="grid w-full grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {clips.map((clip) => (
              <article
                key={clip.title}
                className="flex flex-col items-center gap-4 sm:gap-5"
              >
                <Card className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-0">
                    <img
                      className="h-auto w-full object-cover aspect-square"
                      alt={clip.title}
                      src={clip.src}
                    />
                  </CardContent>
                </Card>
                <h3 className="w-full text-center [font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold tracking-[-0.3px] text-black leading-snug">
                  {clip.title}
                </h3>
              </article>
            ))}
          </div>
          <button
            type="button"
            aria-label="Next clips"
            className="absolute right-[-12px] top-[calc(50%-36px)] hidden transition-transform hover:scale-105 lg:block"
          >
            <img
              className="h-[72px] w-[72px]"
              alt="Group"
              src="/group-1321314469.png"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
