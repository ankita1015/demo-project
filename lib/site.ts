// All business details live here. Edit this file to update the whole website.
export const site = {
  name: "Ayansh GreenCare",
  tagline: "Your Garden, Our Care",
  owner: "Kishan Patel",
  phone: "6355272037",
  phoneDisplay: "63552 72037",
  place: "Kadi, Gujarat",
  // Set NEXT_PUBLIC_SITE_URL on your host once you know the live address.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
};

export const telLink = `tel:+91${site.phone}`;

export const whatsapp = (text = "Hello Ayansh GreenCare, I would like to know more about your gardening services.") =>
  `https://wa.me/91${site.phone}?text=${encodeURIComponent(text)}`;

export type Service = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  short: string;
  intro: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "garden-amc", name: "Garden AMC", image: "amc", alt: "Gardener tending a tall green hedge",
    short: "A yearly contract, so your garden is looked after in every season.",
    intro: "An Annual Maintenance Contract puts your garden on a regular care schedule. You agree the work and the visits once, and we keep the garden healthy through summer, monsoon and winter.",
    includes: ["Visits planned around your garden", "Mowing, trimming and weeding", "Feeding and soil care", "Plant health checks on each visit"],
  },
  {
    slug: "garden-maintenance", name: "Garden Maintenance", image: "maintenance", alt: "Hand pruning a leafy plant with secateurs",
    short: "Pruning, weeding, feeding and cleaning to keep things tidy.",
    intro: "For gardens that need attention now. Call us for a single clean-up or for care whenever the garden starts to get ahead of you.",
    includes: ["Pruning and hedge trimming", "Weeding and bed cleaning", "Manure and fertiliser application", "Removing garden waste"],
  },
  {
    slug: "garden-development", name: "Garden Development", image: "development", alt: "Front garden with shaped beds and flowering shrubs",
    short: "A new garden, from bare ground to finished planting.",
    intro: "Have an empty plot, a new house or a garden that needs a fresh start? We prepare the soil, plan the beds and plant a garden that suits your space and sunlight.",
    includes: ["Ground and soil preparation", "Bed layout and planting plan", "Trees, shrubs and flowers", "Care advice after planting"],
  },
  {
    slug: "landscaping", name: "Landscaping Work", image: "landscaping", alt: "Landscaped garden with a pergola seating area",
    short: "Paths, seating, beds and greenery planned as one space.",
    intro: "Landscaping brings the hard and the green parts of a garden together, so it is easy to walk through, sit in and look after.",
    includes: ["Layout for homes and businesses", "Pathways and stepping stones", "Seating and feature areas", "Borders, hedges and planting"],
  },
  {
    slug: "lawn-development", name: "Lawn Development", image: "lawn", alt: "Mower standing on a freshly cut lawn",
    short: "Level ground, good soil and an even green lawn.",
    intro: "A good lawn starts below the grass. We level and prepare the ground first, then lay the lawn and show you how to water and mow it.",
    includes: ["Levelling and soil preparation", "Grass selection for sun or shade", "Lawn laying", "Repair of patchy or worn lawns"],
  },
  {
    slug: "plant-supply", name: "Plant Supply", image: "plants", alt: "Potted flowering plants on a nursery bench",
    short: "Flowering, shade, fruit and indoor plants for your space.",
    intro: "Tell us where the plants will go and how much sun the spot gets. We will suggest what will grow well there and supply it.",
    includes: ["Flowering and ornamental plants", "Trees and hedge plants", "Indoor and potted plants", "Bulk supply for projects"],
  },
  {
    slug: "gardening-products-tools", name: "Gardening Products & Tools", image: "tools", alt: "Secateurs, gloves and pots laid out on a table",
    short: "The tools and supplies you need for everyday garden care.",
    intro: "If you enjoy looking after your own garden, we can supply what you need and explain how to use it.",
    includes: ["Hand tools", "Pots and planters", "Soil, manure and compost", "Watering accessories"],
  },
  {
    slug: "garden-medicine", name: "Garden Medicine Sales", image: "medicine", alt: "Plant with yellowing, spotted leaves",
    short: "The right treatment for a sick plant, with advice on using it.",
    intro: "Yellow leaves, spots or slow growth can have many causes. Send us a photo on WhatsApp and we will help you choose a suitable product.",
    includes: ["Fungus and disease treatments", "Insect control products", "Plant nutrients", "Advice on dose and safe use"],
  },
  {
    slug: "plant-disease-pest-control", name: "Plant Disease & Pest Control", image: "pest", alt: "Leaf full of holes left by insects",
    short: "We find what is harming your plants, then treat it.",
    intro: "Pests and disease spread quickly from one plant to the next. We check the affected plants, identify the problem and treat it before it reaches the rest of the garden.",
    includes: ["Inspection of affected plants", "Treatment for insects and fungus", "Lawn and tree treatment", "Steps to stop it coming back"],
  },
  {
    slug: "drip-irrigation", name: "Drip Irrigation & Watering Systems", image: "irrigation", alt: "Young plants growing beside drip irrigation lines",
    short: "Water goes to the roots, with less waste and less daily work.",
    intro: "Drip lines and sprinklers water the garden evenly, even when you are away. We plan the system around your plants, your water supply and the size of the garden.",
    includes: ["Drip lines for beds and pots", "Sprinklers for lawns", "Timer-based watering", "Repair of existing systems"],
  },
];

export const gallery = [
  { image: "g-azalea", alt: "Pink azaleas in a curved bed beside a house", label: "Flowering shrubs" },
  { image: "g-steps", alt: "Timber stepping stones curving across a lawn", label: "Stepping paths" },
  { image: "g-lawn", alt: "Wide lawn bordered by trees", label: "Open lawns" },
  { image: "landscaping", alt: "Pergola seating area in a landscaped garden", label: "Pergola seating" },
  { image: "g-border", alt: "Dense border of mixed flowers", label: "Mixed flower borders" },
  { image: "g-path", alt: "Stone path between ferns and purple flowers", label: "Planted walkways" },
  { image: "g-walled", alt: "Brick path through formal garden beds", label: "Formal beds" },
  { image: "g-sprinkler", alt: "Sprinkler watering grass", label: "Lawn watering" },
  { image: "g-nursery", alt: "Rows of young plants in a nursery", label: "Nursery plants" },
  { image: "g-zinnia", alt: "Long bed of flowering plants beside a path", label: "Seasonal flowers" },
];

export const reasons = [
  ["Professional service", "Work done neatly, and the garden left clean."],
  ["Expert team", "People who know plants, soil and lawns."],
  ["Quality products", "Healthy plants and products that suit them."],
  ["Affordable price", "Know the price before the work begins."],
  ["Green environment", "More greenery around your home or workplace."],
];

export const faqs = [
  ["What is a garden AMC?", "AMC stands for Annual Maintenance Contract. Instead of calling someone each time the garden needs work, you agree a yearly plan and we visit regularly to take care of it."],
  ["How do I get a price?", "Call or send a WhatsApp message with your location, the size of the garden and a few photos. The price depends on the size and the work needed."],
  ["Can you help if my plants are dying?", "Yes. Send clear photos of the leaves and the whole plant on WhatsApp. We can suggest a treatment or arrange to look at the garden."],
  ["Which areas do you work in?", "We are based in Kadi, Gujarat. If you are outside Kadi, call us with your location and we will tell you if we can come."],
];
