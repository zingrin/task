import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const showcaseContent = {
  image: {
    src: "/rectangle.png",
    alt: "Why is short-form video so popular",
  },
  title: "Why is short-form video so popular?",
  paragraphs: [
    "Video content in the short form is not new. In actuality, the 2012-released short-form video app Vine was a pioneer of the genre.",
    "But as tech giants like Instagram, TikTok, and YouTube launched short-form video features of their own, what had initially been a niche platform grew into something much larger.",
  ],
  cta: "Book a demo",
};

export const VideoShowcaseSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-[120px] lg:py-20">
      <Card className="w-full border-0 bg-transparent shadow-none">
        <CardContent className="p-0">
          <div className="flex w-full flex-col items-start gap-8 sm:gap-10 lg:flex-row lg:items-center lg:gap-16">
            <figure className="w-full max-w-[480px] shrink-0 overflow-hidden rounded-2xl">
              <img
                className="h-auto w-full object-cover"
                alt={showcaseContent.image.alt}
                src={showcaseContent.image.src}
              />
            </figure>
            <article className="flex w-full max-w-[672px] flex-col items-start gap-8 sm:gap-10">
              <header className="flex w-full flex-col items-start gap-5 sm:gap-6">
                <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.48px] text-black leading-tight">
                  {showcaseContent.title}
                </h2>
                <div className="[font-family:'Inter',Helvetica] text-base sm:text-lg font-normal leading-relaxed text-gray-600 space-y-4">
                  {showcaseContent.paragraphs.map((paragraph, index) => (
                    <p key={`video-showcase-paragraph-${index}`}>{paragraph}</p>
                  ))}
                </div>
              </header>
              <Button
                type="button"
                className="h-auto rounded-full bg-gradient-to-b from-[#b564f7] to-[#6a2f9b] px-8 py-3 [font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold tracking-[-0.3px] text-white hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {showcaseContent.cta}
              </Button>
            </article>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
