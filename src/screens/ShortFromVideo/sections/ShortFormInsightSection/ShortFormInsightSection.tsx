import { Card } from "../../../../components/ui/card";
import { Star } from "lucide-react";

const storyCards = [
  { id: 1, image: "/p1.png" },
  { id: 2, image: "/p2.png" },
  { id: 3, image: "/p3.png" },
  { id: 4, image: "/p4.png" },
  { id: 5, image: "/p5.jpg" },
];

const testimonialData = {
  name: "Andrei Kasyanau",
  role: "CEO at Glorium Technologies",
  rating: "4.8",
  text: "Our smart developers build innovative, efficient, and high-performance solutions. efficient, and high-performance solutions.",
};

export const ShortFormInsightSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gray-100 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight leading-tight">
            <span className="inline-flex items-center gap-2 flex-wrap justify-center">
              Client Stories See
              <img
                src="/videos.png"
                alt="icon"
                className="w-16 h-16 md:w-28 md:h-28 object-contain inline-block"
              />
            </span>

            <span className="inline-flex items-center gap-2 flex-wrap justify-center">
              What
            </span>

            <br />

            <span className="text-[#A855F7] -mt-4 md:-mt-6 block">
              Our Partners Say
            </span>
          </h2>
        </div>

        <div className="overflow-x-auto md:overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-9 gap-5 w-full">
            {storyCards.map((card, index) => (
              <div
                key={card.id}
                className={`relative group h-[320px] rounded-lg overflow-hidden cursor-pointer shadow-sm bg-gray-100 
                         ${index === storyCards.length - 1 ? "col-span-1" : "col-span-2"}
                         `}
              >
                <img
                  src={card.image}
                  alt="Story"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 shadow-xl transition-all group-hover:bg-white/40">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
                  </div>
                </div>

                <div className="relative">
                  <img
                    src="/quote-left.png"
                    alt="quote"
                    className="absolute -top-6 -left-2 w-10 h-10 opacity-20"
                  />

                  <p className="text-gray-600 leading-relaxed px-4 relative z-10">
                    {testimonialData.text}
                  </p>

                  <img
                    src="/quote-right.png"
                    alt="quote"
                    className="absolute -bottom-6 -right-2 w-10 h-10 opacity-20"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <Card
                key={i}
                className="border-none shadow-sm rounded-lg p-8 bg-white relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <img
                      src="/ellipse.png"
                      className="w-14 h-14 rounded-full"
                      alt="user"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">
                        {testimonialData.name}
                      </h4>
                      <p className="text-gray-500 text-sm">
                        {testimonialData.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-4 h-4 fill-black text-black" />
                    <span className="text-sm font-bold text-gray-700">
                      ({testimonialData.rating})
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <img
                    src="/quote-left.png"
                    alt="quote"
                    className="absolute -top-8 -left-4 w-10 h-10 opacity-40 grayscale brightness-75"
                  />

                  <p className="text-gray-600 leading-relaxed px-4 relative z-10">
                    {testimonialData.text}
                  </p>

                  <img
                    src="/quote-right.png"
                    alt="quote"
                    className="absolute -bottom-4 -right-2 w-10 h-10 opacity-40 grayscale brightness-75"
                  />
                </div>
              </Card>
            ))}
          </div>
          {/* 2nd card */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card
                key={i}
                className="border-none shadow-sm rounded-lg p-6 bg-white hover:shadow-md transition-all duration-300"
              >
                {/* Top User Info */}
                <div className="flex items-start gap-4 mb-5">
                  <img
                    src="/ellipse.png"
                    className="w-14 h-14 rounded-full object-cover"
                    alt="user"
                  />

                  <div className="flex flex-col">
                    <h4 className="font-bold text-gray-900 text-lg">
                      {testimonialData.name}
                    </h4>

                    <p className="text-gray-500 text-sm">
                      {testimonialData.role}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-black text-black" />
                      <span className="text-sm font-bold text-gray-700">
                        ({testimonialData.rating})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Testimonial Text */}
                <div className="relative mt-6 pt-4">
                  <img
                    src="/quote-left.png"
                    alt="quote"
                    className="absolute -top-6 -left-4 w-10 h-10 opacity-30 grayscale"
                  />

                  <p className="text-gray-600 text-sm leading-relaxed px-4 mt-2">
                    {testimonialData.text}
                  </p>
                  <img
                    src="/quote-right.png"
                    alt="quote"
                    className="absolute -bottom-4 -right-2 w-10 h-10 opacity-30 grayscale"
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
