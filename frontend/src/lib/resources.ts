export const RESOURCE_CATEGORIES = ["Articles", "Podcasts", "Talks"] as const;
export type ResourceCategory = (typeof RESOURCE_CATEGORIES)[number];

export interface Resource {
  category: ResourceCategory;
  source: string;
  title: string;
  href: string;
  description: string;
}

export const RESOURCES: Resource[] = [
  {
    category: "Articles",
    source: "The Royal National Lifeboat Institution (RNLI)",
    title: "Open Water Swimming Guide",
    href: "https://rnli.org/safety/choose-your-activity/open-water-swimming",
    description:
      "Essential safety advice and guidelines for swimming in open water, so you have a safe and enjoyable experience.",
  },
  {
    category: "Articles",
    source: "The Outdoor Swimming Society",
    title: "Survive Collection",
    href: "https://www.outdoorswimmingsociety.com/survive/",
    description:
      "Expert articles on cold water swimming, such as 'Expert Tips for Beginner Swimmers', 'How to Acclimatise' and 'Understanding Hypothermia'.",
  },
  {
    category: "Articles",
    source: "BBC",
    title: "Cold Water Swimming: What is the Safest Way to Do It?",
    href: "https://www.bbc.com/future/article/20200130-cold-water-swimming-what-are-the-benefits",
    description:
      "The mental and physical health benefits of cold water swimming, the risks that come with it, and how to stay safe.",
  },
  {
    category: "Articles",
    source: "Outdoor Swimmer Magazine",
    title: "Cold Water Swimming FAQs",
    href: "https://www.outdoorswimmer.com/advice/cold-water-swimming-faqs/",
    description:
      "Answers to common questions about cold water swimming, including safety tips, acclimatisation and health considerations.",
  },
  {
    category: "Articles",
    source: "Outside & Active",
    title: "The Benefits of Cold Water Swimming and How to Get Started",
    href: "https://outsideandactive.com/articles/the-benefits-of-cold-water-swimming-and-how-to-get-started",
    description:
      "The physical and mental benefits of cold water swimming, with practical advice on acclimatising safely.",
  },
  {
    category: "Podcasts",
    source: "Feel Better, Live More with Dr Rangan Chatterjee",
    title: "Wim Hof on Waking Up to Your True Potential",
    href: "https://drchatterjee.com/wim-hof-on-waking-up-to-your-true-potential",
    description:
      "Wim Hof on cold water immersion and breathing techniques to improve health and build resilience.",
  },
  {
    category: "Podcasts",
    source: "The Happy Pear Podcast",
    title: "The Science Behind Cold & Hot Exposure",
    href: "https://thehappypear.ie/the-science-behind-cold-hot-exposure-with-susanna-soberg",
    description:
      "Susanna Søberg on the metabolic and psychological benefits of cold water swimming and heat exposure.",
  },
  {
    category: "Podcasts",
    source: "The Joy of Swimming Podcast",
    title: "The Joy of Swimming Podcast",
    href: "https://joyofswimming.com/",
    description: "Conversations with enthusiasts and experts about the passion, stories and benefits of swimming.",
  },
  {
    category: "Talks",
    source: "TEDxLUC",
    title: "Cold Shower Therapy, by Joel Runyon",
    href: "https://www.youtube.com/watch?v=Ms8YGPcjys0",
    description: "How cold exposure can build resilience and help you take on challenges.",
  },
];
