import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../components/ui/accordion";

const faqItems = [
  {
    question: "What services do you offer?",
    answer:
      "We provide short-form video creation, content editing, and social media optimization tailored for your brand. Our team handles everything from scripting to final delivery.",
  },
  {
    question: "How long does it take to deliver videos?",
    answer:
      "Typically, we deliver your videos within 3–7 days depending on the package and complexity. Faster delivery options are also available upon request.",
  },
  {
    question: "Can I request revisions?",
    answer:
      "Yes, absolutely. We offer unlimited revisions to ensure the final content matches your expectations perfectly.",
  },
  {
    question: "Do you provide content ideas?",
    answer:
      "Yes, our creative team helps you with trending ideas, hooks, and strategies to maximize engagement and reach.",
  },
  {
    question: "Which platforms do you support?",
    answer:
      "We create content optimized for TikTok, Instagram Reels, YouTube Shorts, and other short-form video platforms.",
  },
];

export const ClientTestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-12 sm:px-6 sm:py-16 md:px-10 lg:px-[120px] lg:py-20 bg-gray-100">
      <div className="mx-auto flex w-full max-w-[1192px] flex-col items-start gap-12 sm:gap-14">
        {/* Header */}
        <header className="flex w-full flex-col items-center gap-6 text-center">
          <h2 className="[font-family:'Raleway',Helvetica] text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.48px] text-black">
            <span>Frequently asked </span>
            <span className="text-[#a554e6]">questions</span>
          </h2>

          <p className="[font-family:'Inter',Helvetica] text-base sm:text-lg text-gray-600 max-w-[800px]">
            If you have any questions that aren’t listed below, feel free to
            schedule a demo to speak with our team.
          </p>
        </header>

        {/* Accordion */}
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="flex w-full flex-col gap-4"
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl border border-gray-200 px-6 hover:border-gray-300 transition"
            >
              <AccordionTrigger className="py-6 text-left">
                <span className="[font-family:'Poppins',Helvetica] text-base sm:text-lg font-semibold text-black">
                  {item.question}
                </span>
              </AccordionTrigger>

              <AccordionContent className="pb-6">
                <p className="[font-family:'Poppins',Helvetica] text-sm sm:text-base text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
