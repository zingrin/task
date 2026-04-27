import { Star } from "lucide-react";
import { Button } from "../../../../components/ui/button";

const ctaButtons = [
  {
    label: "Get started",
    variant: "primary" as const,
  },
  {
    label: "Book a demo",
    variant: "secondary" as const,
  },
];

export const HeroCopySection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <div className="flex w-full max-w-[560px] flex-col items-start gap-4 sm:gap-5 lg:gap-6">
        <div className="inline-flex items-center gap-3 rounded-3xl bg-white px-4 py-2 border border-gray-200 shadow-sm">
          <Star className="fill-black-400 text-black-400" />
          <p className="text-sm sm:text-base font-medium tracking-[0] text-gray-600 [font-family:'Poppins',Helvetica] leading-tight">
            All talents across the world
          </p>
        </div>
        <div className="flex w-full flex-col items-start gap-6 sm:gap-7 self-stretch">
          <header className="flex w-full flex-col items-start gap-4 sm:gap-5 self-stretch">
            <div className="w-full">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-1px] text-black [font-family:'Raleway',Helvetica] leading-[1.1]">
                Create{" "}
                <span className="bg-gradient-to-r from-[#a554e6] to-[#8b3fa8] bg-clip-text text-transparent font-black">
                  Short-Form
                </span>
              </h1>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-1px] text-black [font-family:'Raleway',Helvetica] leading-[1.1]">
                Video Content starting at
              </h1>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-1px] bg-gradient-to-r from-[#d946ef] to-[#a554e6] bg-clip-text text-transparent [font-family:'Raleway',Helvetica] leading-[1.1]">
                $99/month.
              </h1>
            </div>
            <p className="self-stretch text-base sm:text-lg font-normal tracking-[-0.3px] text-gray-600 [font-family:'Inter',Helvetica] leading-relaxed">
              Tailored social media content of the highest quality, crafted for
              your business. Shared on your channels only upon your approval.
            </p>
          </header>
          <nav
            aria-label="Hero actions"
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {ctaButtons.map((button) => (
              <Button
                key={button.label}
                type="button"
                className={
                  button.variant === "primary"
                    ? "h-auto rounded-full bg-gradient-to-b from-[#b564f7] to-[#6a2f9b] px-8 py-3 text-base sm:text-lg font-semibold tracking-[-0.3px] text-white [font-family:'Poppins',Helvetica] whitespace-nowrap hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
                    : "h-auto rounded-full border-2 border-[#a554e6] bg-transparent px-8 py-3 text-base sm:text-lg font-semibold tracking-[-0.3px] text-[#a554e6] [font-family:'Poppins',Helvetica] whitespace-nowrap hover:bg-[#a554e6]/5 transition-all duration-300"
                }
                variant="ghost"
              >
                {button.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
};
