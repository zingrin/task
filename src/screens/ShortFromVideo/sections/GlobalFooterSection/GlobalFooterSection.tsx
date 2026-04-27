import { ArrowRight as ArrowRightIcon } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";
import { Textarea } from "../../../../components/ui/textarea";

const quickLinks = ["Home", "About Us", "Pricing", "Reviews", "Portfolio"];

const services = [
  "Social media management",
  "Short - form video content",
  "Email design",
  "Blog post",
];

export const GlobalFooterSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 border-t border-gray-200">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 sm:gap-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_295px] lg:items-start lg:justify-between">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(325px,1.2fr)_auto_auto] md:gap-16 lg:gap-20">
            <section className="flex flex-col items-start gap-8">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-[55px] mr-10 cursor-pointer"
              />

              <div className="flex flex-col items-start gap-8">
                <div className="flex flex-col items-start gap-4">
                  <h3 className="self-stretch [font-family:'Poppins',Helvetica] text-lg font-bold tracking-[-0.3px] text-black">
                    About Us
                  </h3>
                  <p className="max-w-[325px] [font-family:'Poppins',Helvetica] text-base font-normal leading-relaxed tracking-[-0.3px] text-gray-600">
                    Raaya Social takes care of your social media posts for a
                    flat monthly price. Quality content, posted to all your
                    social media channels. Take your socials to the next level:
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    variant="outline"
                    className="rounded-3xl border-[#cfd4dc] px-6 py-2 text-black 
             hover:bg-[#a657e7] hover:text-white hover:border-[#a657e7]"
                  >
                    Log in
                  </Button>
                  <Button
                    type="button"
                    className="h-auto rounded-full bg-gradient-to-b from-[#b564f7] to-[#6a2f9b] px-8 py-2.5 [font-family:'Poppins',Helvetica] text-base font-semibold tracking-[-0.3px] text-white hover:opacity-90 transition-all duration-300 shadow-lg"
                  >
                    Book a demo
                  </Button>
                </div>
              </div>
            </section>
            <nav
              aria-label="Quick Links"
              className="flex flex-col items-start gap-5"
            >
              <h3 className="w-fit [font-family:'Poppins',Helvetica] text-lg font-bold tracking-[-0.3px] text-black">
                Quick Links
              </h3>
              <ul className="space-y-3 [font-family:'Poppins',Helvetica] text-base font-normal tracking-[-0.3px] text-gray-600">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="h-auto p-0 text-left text-gray-600 transition-colors duration-200 hover:text-[#a657e7]"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <section className="flex flex-col items-start gap-5">
              <h3 className="w-fit [font-family:'Poppins',Helvetica] text-lg font-bold tracking-[-0.3px] text-black">
                Services
              </h3>
              <ul className="w-full max-w-[221px] space-y-3 [font-family:'Poppins',Helvetica] text-base font-normal tracking-[-0.3px] text-gray-600">
                {services.map((service) => (
                  <li key={service}>
                    <button
                      type="button"
                      className="text-left text-gray-600 transition-colors duration-200 hover:text-[#a657e7] cursor-pointer"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <Card className="w-full border-0 bg-transparent p-0 shadow-none">
            <CardContent className="flex w-full flex-col items-start gap-5 p-0">
              <form className="flex w-full flex-col items-start gap-6">
                <div className="flex w-full flex-col items-start gap-6">
                  <h3 className="self-stretch [font-family:'Poppins',Helvetica] text-xl sm:text-2xl font-bold tracking-[-0.3px] text-black">
                    Contact us
                  </h3>
                  <div className="flex w-full flex-col items-start gap-5">
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="h-12 rounded-xl border border-gray-300 px-4 [font-family:'Poppins',Helvetica] text-base font-normal tracking-[-0.3px] text-black placeholder:text-gray-400 focus:border-[#a554e6] focus:ring-[#a554e6]"
                    />
                    <Input
                      type="tel"
                      placeholder="Phone number"
                      className="h-12 rounded-xl border border-gray-300 px-4 [font-family:'Poppins',Helvetica] text-base font-normal tracking-[-0.3px] text-black placeholder:text-gray-400 focus:border-[#a554e6] focus:ring-[#a554e6]"
                    />
                    <Textarea
                      placeholder="Write your message"
                      className="min-h-[120px] resize-none rounded-xl border border-gray-300 px-4 py-3 [font-family:'Poppins',Helvetica] text-base font-normal tracking-[-0.3px] text-black placeholder:text-gray-400 focus:border-[#a554e6] focus:ring-[#a554e6]"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="h-auto w-full rounded-full bg-black px-8 py-3 [font-family:'Poppins',Helvetica] text-base font-semibold tracking-[-0.3px] text-white hover:bg-gray-900 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <span>Submit</span>
                  <ArrowRightIcon className="h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
        <div className="flex w-full flex-col items-center gap-8">
          <Separator className="h-px w-full bg-gray-200" />
          <p className="text-center [font-family:'Poppins',Helvetica] text-sm font-normal tracking-[-0.3px] text-gray-600">
            © 2024 Raaya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
