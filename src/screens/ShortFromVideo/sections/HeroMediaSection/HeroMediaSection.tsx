"use client";

import React from "react";
import { motion } from "framer-motion";
import { Chrome, Figma, Github, Slack, Twitter, Dribbble } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";

const clientLogos = [
  { icon: <Chrome size={40} color="#4285F4" />, label: "Google" },
  { icon: <Figma size={40} color="#F24E1E" />, label: "Figma" },
  { icon: <Github size={40} color="#181717" />, label: "Github" },
  { icon: <Slack size={40} color="#4A154B" />, label: "Slack" },
  { icon: <Twitter size={40} color="#1DA1F2" />, label: "Twitter" },
  { icon: <Dribbble size={40} color="#EA4C89" />, label: "Dribbble" },
];

const duplicatedLogos = [...clientLogos, ...clientLogos];

export const HeroMediaSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white px-4 py-12 sm:px-8 sm:py-16 md:px-10 lg:px-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px]">
        <Card className="h-auto w-full rounded-none border-0 bg-white shadow-none">
          <CardContent className="flex flex-col gap-10 px-0 py-0 lg:flex-row lg:items-center lg:gap-[60px]">
            <header className="flex w-full shrink-0 flex-col items-start gap-2 lg:max-w-[200px]">
              <h2 className="[font-family:'Poppins',Helvetica] text-4xl sm:text-5xl font-bold tracking-[-1px] text-black">
                50+
              </h2>
              <p className="[font-family:'Poppins',Helvetica] text-base sm:text-lg font-normal leading-tight text-gray-600">
                Our clients are featured in
              </p>
            </header>

            <div className="hidden h-[80px] w-px bg-gray-200 lg:block shrink-0" />

            <div className="relative w-full overflow-hidden py-2">
              <div className="absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
              <div className="absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />

              <motion.div
                className="flex items-center gap-20"
                initial={{ x: 0 }}
                animate={{ x: "-50%" }}
                transition={{
                  ease: "linear",
                  duration: 15,
                  repeat: Infinity,
                }}
              >
                {duplicatedLogos.map((logo, index) => (
                  <div
                    key={`${logo.label}-${index}`}
                    className="flex shrink-0 items-center justify-center gap-2"
                  >
                    {logo.icon}
                    <span className="text-xl font-bold text-black">
                      {logo.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
