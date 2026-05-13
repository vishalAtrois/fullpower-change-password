export const products = [
  {
    id: 1,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67.png",
    sale: false,
    description:
      "A celebrated landrace lineage from tropical Kerala, selected for vigor and authentic regional character. Ideal for collectors who value heritage genetics.",
    details: [
      "Landrace heritage, tropical-adapted profile",
      "Stable structure and expressive terpene notes",
      "Indoor or greenhouse friendly with proper care",
    ],
  },
  {
    id: 2,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67.png",
    sale: true,
    description:
      "Same Kerala Gold selection with a limited-time discount. Limited batches—grab it while the promotion runs.",
    details: [
      "10% off for a limited period",
      "Matches our standard Kerala Gold quality checks",
      "Ships in discreet, protective packaging",
    ],
  },
  {
    id: 3,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67 (2).png",
    sale: false,
    description:
      "Alternate phenotype imagery—same lineage, different visual presentation in photography. Consistent catalog standards apply.",
    details: [
      "Verified batch with lab-backed documentation where applicable",
      "Recommended for experienced growers",
      "Support available via our contact team",
    ],
  },
  {
    id: 4,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67 (3).png",
    sale: true,
    description:
      "Promotional SKU with sale pricing. Stock rotates quickly on discounted lines.",
    details: [
      "Sale badge applies at checkout",
      "Same return policy as full-price items where eligible",
      "Combine with other offers only where stated",
    ],
  },
  {
    id: 5,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67 (4).png",
    sale: false,
    description:
      "Gallery variant #4—showcasing natural color and trichome expression under our studio lighting.",
    details: [
      "Batch-tracked for consistency",
      "Storage guidance included",
      "Questions? Use the product ID when contacting support",
    ],
  },
  {
    id: 6,
    name: "Kerala Gold",
    type: "Landrace, TROPICS",
    oldPrice: "$80.00",
    price: "$72.00",
    image: "/images/image 67 (5).png",
    sale: true,
    description:
      "Final catalog image set for this rotation. Sale pricing while supplies last.",
    details: [
      "Eligible for newsletter subscriber perks where active",
      "See shipping page for timelines",
      "Product ID #6 for inventory lookup",
    ],
  },
];

export function getProductById(id) {
  const n = typeof id === "string" ? Number.parseInt(id, 10) : id;
  if (Number.isNaN(n)) return undefined;
  return products.find((p) => p.id === n);
}
