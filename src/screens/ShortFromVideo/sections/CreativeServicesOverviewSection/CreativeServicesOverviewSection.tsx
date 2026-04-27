"use client";

import React from "react";
import { CircleCheckBig } from "lucide-react";
import { Card, CardContent } from "../../../../components/ui/card";

const overviewCards = [
  {
    title: "We take raw video and/or premium stock footage",
    icon: <CircleCheckBig className="text-[#a554e6] w-6 h-6" />,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
  },
  {
    title: "We structure it for views and watch-time",
    icon: <CircleCheckBig className="text-[#a554e6] w-6 h-6" />,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
  },
  {
    title: "We create your unique style and theme",
    icon: <CircleCheckBig className="text-[#a554e6] w-6 h-6" />,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop",
    description:
      "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
  },
];

const deliverablesRows = [
  [
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Tik Tok videos",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "YouTube shorts",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
  ],
  [
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Educational shorts",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
    {
      title: "Instagram Reels",
      description:
        "Share your long-form videos or raw clips with us. Our team will help you choose the best hooks & content from your video.",
    },
  ],
];

export const CreativeServicesOverviewSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 bg-gray-100">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-12">
        {/* HEADER */}
        <header className="w-full text-center">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-black">
            Turn your raw video into{" "}
            <span className="text-[#a554e6]">engaging clip</span>
          </h2>
        </header>

        <div className="flex w-full flex-col gap-12">
          {/* TOP CARDS */}
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
            {overviewCards.map((card, index) => (
              <Card
                key={index}
                className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
              >
                <CardContent className="flex flex-col gap-6 p-6">
                  {/* TITLE */}
                  <div className="flex items-start gap-3">
                    {card.icon}
                    <h3 className="[font-family:'Poppins',Helvetica] text-lg font-semibold text-black">
                      {card.title}
                    </h3>
                  </div>

                  {/* IMAGE */}
                  <div className="w-full h-[200px] overflow-hidden rounded-xl bg-gray-100">
                    {" "}
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />{" "}
                  </div>
                  {/* DESCRIPTION */}
                  <p className="[font-family:'Poppins',Helvetica] text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          {/* BOTTOM CARDS */}

          <div className="space-y-7">
            {deliverablesRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3"
              >
                {row.map((item, itemIndex) => (
                  <Card
                    key={itemIndex}
                    className="rounded-2xl border border-gray-200 bg-gray-50/30 hover:bg-white transition-all duration-300"
                  >
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-black mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
