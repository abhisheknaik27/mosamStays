"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({
  question,
  answer,
  isOpen,
  onClick,
}) => {
  // Determine which icon to show (ChevronRight for closed, ChevronDown for open)
  const Icon = isOpen ? ChevronDown : ChevronRight;

  return (
    <div
      className="border border-gray-200 rounded-xl my-3 cursor-pointer transition-all duration-300 bg-white shadow-sm hover:shadow-md"
      onClick={onClick}
    >
      {/* Header (Question) */}
      <div className="flex justify-between items-start p-5">
        <h3
          className={`text-lg font-semibold ${
            isOpen ? "text-stone-800" : "text-stone-700"
          } leading-relaxed`}
        >
          {question}
        </h3>
        <Icon
          size={24}
          className={`text-amber-900 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </div>

      {/* Body (Answer) - Conditional Rendering */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 p-5 pt-0" : "max-h-0 opacity-0"
        }`}
      >
        <p className="text-sm text-stone-600 border-t border-gray-100 pt-4">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Index 1 is open by default per design

  const faqData = [
    {
      question: "What is the Check in Time?",
      answer:
        "Our standard check-in time is 3:00 PM. We offer early check-in based on availability for an additional fee. Please contact the front desk 24 hours prior to arrival.",
    },
    {
      question: "What types of rooms are available?",
      answer:
        "Harbour offers a selection of luxurious rooms and suites, each designed to provide the ultimate comfort. Choose from cliffside rooms with panoramic coastal views, spacious suites with private terraces, or secluded estate rooms for added privacy. Every room features premium furnishings and modern amenities.",
    },
    {
      question: "What is the Check Out Time",
      answer:
        "Standard check-out time is 11:00 AM. Late check-out may be arranged for an extra charge, subject to room availability.",
    },
    {
      question: "Can we get extra mattresses",
      answer:
        "Yes, extra mattresses can be provided in certain room types for an additional charge. Please request this at the time of booking to ensure availability.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const customTitleFont =
    "font-serif text-4xl md:text-5xl text-amber-900 leading-snug";

  return (
    <div className="py-20 bg-[#FDFBF7] min-h-screen">
      <div className="text-center mb-16">
        <h2 className={customTitleFont}>Your Questions, Answered</h2>
      </div>

      <div className="max-w-3xl mx-auto px-4">
        {faqData.map((item, index) => (
          <FaqItem
            key={index}
            question={item.question}
            answer={item.answer}
            isOpen={openIndex === index}
            onClick={() => toggleFaq(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default FaqSection;
