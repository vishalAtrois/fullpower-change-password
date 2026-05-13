export const articles = [
  {
    id: "a1",
    title: "Top 10 2023",
    date: "January 12, 2026",
    image: "/images/image 67.png",
    category: "Featured",
    excerpt:
      "A quick recap of our most discussed cultivation and genetics moments from the year.",
    content: [
      "2023 gave growers a unique mix of stable classics and bold new experiments. We tracked what the community saved, discussed, and revisited most often.",
      "This roundup highlights the ten stand-out moments from strain performance notes to practical grow-room techniques that delivered consistent outcomes.",
      "If you are building your own long-term playbook, this list is a reliable starting point for what mattered most to our readers.",
    ],
    highlights: [
      "Community-voted best performing reports",
      "Most bookmarked technique writeups",
      "Top genetics discussions from the season",
    ],
  },
  {
    id: "a2",
    title: "North Thunderfuck Auto Week-by-Week Grow Report",
    date: "March 4, 2026",
    image: "/images/image 67 (2).png",
    category: "Grow Report",
    excerpt:
      "A practical weekly log covering structure, feeding rhythm, and flowering observations.",
    content: [
      "This report follows North Thunderfuck Auto from early vigor through finishing, with weekly notes focused on decisions that changed plant response.",
      "You will see where nutrient intensity helped, where it hurt, and how light-distance adjustments influenced structure and resin production.",
      "The goal is not a perfect run on paper, but a transparent reference that can help you tune your own auto-flower cycles.",
    ],
    highlights: [
      "Week-by-week feed and environment notes",
      "Training checkpoints with outcome notes",
      "Harvest readiness indicators and timing",
    ],
  },
  {
    id: "a3",
    title: "New Strain Spotlight",
    date: "February 22, 2026",
    image: "/images/image 67 (3).png",
    category: "Spotlight",
    excerpt:
      "A close look at a new release and what growers can realistically expect in real rooms.",
    content: [
      "Our spotlight series is built to reduce launch hype and focus on useful signals. We review morphology, pace, and finish quality under standard conditions.",
      "This edition covers terpene direction, growth temperament, and where the line appears most suitable for indoor or mixed setups.",
      "Use this as a pre-purchase reference and pair it with your own environment constraints before committing space.",
    ],
    highlights: [
      "Phenotype behavior in early flower",
      "Terpene profile expectations",
      "Best-fit grow environments",
    ],
  },
  {
    id: "a4",
    title: "Garden Notes",
    date: "March 9, 2026",
    image: "/images/image 67 (4).png",
    category: "Notes",
    excerpt:
      "Short field notes from the garden: what changed this week and why it mattered.",
    content: [
      "Garden notes capture the small adjustments that are easy to forget but often decide consistency over multiple cycles.",
      "This week focuses on irrigation timing and airflow balancing across mixed canopy heights in a compact room.",
      "Small process tweaks can compound into cleaner runs, fewer surprise stress signals, and better finish uniformity.",
    ],
    highlights: [
      "Watering cadence adjustments",
      "Airflow and canopy balancing",
      "Routine checks that prevent late issues",
    ],
  },
  {
    id: "a5",
    title: "Garden Notes",
    date: "March 9, 2026",
    image: "/images/image 67 (4).png",
    category: "Notes",
    excerpt:
      "Another notebook entry from the same cycle with a focus on stability and repeatability.",
    content: [
      "In this continuation, we compare two slightly different feeding windows and document how plants recovered from minor stress.",
      "The key takeaway is that consistency in process beats complexity in products for most rooms.",
      "When your baseline is stable, dialing quality up becomes much easier and more predictable.",
    ],
    highlights: [
      "Recovery timeline after stress",
      "Feed-window comparison",
      "Consistency-first process decisions",
    ],
  },
  {
    id: "a6",
    title: "New Strain Spotlight",
    date: "February 22, 2026",
    image: "/images/image 67 (3).png",
    category: "Spotlight",
    excerpt:
      "Second spotlight entry with fresh observations after broader grower feedback.",
    content: [
      "After initial release feedback, we revisited this strain with additional rooms and wider environmental variation.",
      "The profile remains strong, but results improve notably when the canopy is kept even and humidity transitions are gradual.",
      "This follow-up highlights practical setup notes that helped maintain quality from week four onward.",
    ],
    highlights: [
      "Feedback-driven follow-up observations",
      "Humidity transition best practices",
      "Canopy management recommendations",
    ],
  },
  {
    id: "a7",
    title: "North Thunderfuck Auto Week-by-Week Grow Report",
    date: "March 4, 2026",
    image: "/images/image 67 (2).png",
    category: "Grow Report",
    excerpt:
      "Companion report entry focused on timeline variance and finish consistency.",
    content: [
      "This companion log compares two runs started under similar conditions to understand timing spread across the same genetic line.",
      "Differences in root-zone management produced the most noticeable divergence in flower density and finish speed.",
      "If you are planning a larger batch, these notes can help reduce variance between plants at harvest.",
    ],
    highlights: [
      "Timeline variance between comparable runs",
      "Root-zone impact on finish quality",
      "Batch consistency planning tips",
    ],
  },
];

export function getArticleById(id) {
  return articles.find((article) => article.id === id);
}
