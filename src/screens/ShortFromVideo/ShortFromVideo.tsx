import { Card, CardContent } from "../../components/ui/card";
import { BrandTrustMetricsSection } from "./sections/BrandTrustMetricsSection";
import { ClientTestimonialsSection } from "./sections/ClientTestimonialsSection";
import { CreativeServicesOverviewSection } from "./sections/CreativeServicesOverviewSection/CreativeServicesOverviewSection";
import { EngagementClipSection } from "./sections/EngagementClipSection/EngagementClipSection";
import { GlobalFooterSection } from "./sections/GlobalFooterSection";
import { HeroCopySection } from "./sections/HeroCopySection";
import { HeroMediaSection } from "./sections/HeroMediaSection";
import { PrimaryNavigationSection } from "./sections/PrimaryNavigationSection";
import { ServiceDeliverablesSection } from "./sections/ServiceDeliverablesSection";
import { ShortFormInsightSection } from "./sections/ShortFormInsightSection";
import { VideoShowcaseSection } from "./sections/VideoShowcaseSection/VideoShowcaseSection";
import { FaFacebook, FaSquareXTwitter } from "react-icons/fa6";

import { IoLogoYoutube, IoLogoLinkedin } from "react-icons/io5";
import { FaInstagramSquare } from "react-icons/fa";

const socialIcons = [{ alt: "Frame", src: "/frame-419.svg" }];

export const ShortFromVideo = (): JSX.Element => {
  return (
    <main className="w-full bg-gray-100">
      <div className="relative mx-auto flex w-full flex-col overflow-hidden bg-white">
        <div className="relative">
          <PrimaryNavigationSection />

          <section className="relative bg-gray-100">
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-12 gap-8 px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-16 lg:py-16">
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
                <HeroCopySection />
              </div>

              <div className="col-span-12 lg:col-span-7 flex flex-col items-end gap-6">
                <div className="grid w-full grid-cols-2 gap-4 sm:gap-6">
                  {/* CARD 1 */}
                  <div className="col-span-2 sm:col-span-1 relative h-80 overflow-hidden rounded-3xl shadow-2xl">
                    <img
                      src="/hero.png"
                      alt="Influencer"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 p-8 sm:p-10 text-white flex flex-col justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-90 mb-3">
                          Poster A4 Template
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                          Influencer
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="flex gap-2">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 h-2 rounded-full bg-white/60"
                            />
                          ))}
                        </div>

                        <svg
                          className="w-8 h-8 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* CARD 2 */}
                  <div className="col-span-2 sm:col-span-1 relative h-80 overflow-hidden rounded-lg">
                    <img
                      src="/hero1.png"
                      alt="Influencer"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 p-8 sm:p-10 text-white flex flex-col justify-between">
                      <div>
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-90 mb-3">
                          Poster A4 Template
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                          Influencer
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="flex gap-2">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 h-2 rounded-full bg-white/60"
                            />
                          ))}
                        </div>

                        <svg
                          className="w-8 h-8 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Channels Card */}
                <Card className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardContent className="flex flex-col items-start gap-4 px-6 py-5">
                    <h2 className="[font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold tracking-tight text-black">
                      Social channel we work with
                    </h2>
                    <div className="flex flex-wrap items-center gap-3">
                      {[
                        {
                          icon: (
                            <FaInstagramSquare
                              size={20}
                              strokeWidth={2.5}
                              className="text-[#E4405F]"
                            />
                          ),
                          label: "Instagram",
                        },
                        {
                          icon: (
                            <FaFacebook
                              size={20}
                              strokeWidth={2.5}
                              className="text-[#1877F2]"
                            />
                          ),
                          label: "Facebook",
                        },
                        {
                          icon: (
                            <FaSquareXTwitter
                              size={20}
                              strokeWidth={3}
                              className="text-black"
                            />
                          ),
                          label: "X",
                        },
                        {
                          icon: (
                            <IoLogoYoutube
                              size={20}
                              strokeWidth={2.5}
                              className="text-[#FF0000]"
                            />
                          ),
                          label: "Youtube",
                        },
                        {
                          icon: (
                            <IoLogoLinkedin
                              size={20}
                              strokeWidth={2.5}
                              className="text-[#0A66C2]"
                            />
                          ),
                          label: "Linkedin",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="flex h-11 w-11 items-center justify-center 
                 rounded-full bg-[#f1f1f1] 
                 transition-all duration-300 
                 hover:scale-110 hover:bg-[#e4e4e4] 
                 cursor-pointer"
                        >
                          {item.icon}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </div>

        <HeroMediaSection />
        <BrandTrustMetricsSection />
        <CreativeServicesOverviewSection />
        <ServiceDeliverablesSection />
        <EngagementClipSection />
        <VideoShowcaseSection />
        <ShortFormInsightSection />
        <ClientTestimonialsSection />
        <GlobalFooterSection />
      </div>
    </main>
  );
};
