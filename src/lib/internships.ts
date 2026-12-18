import business from "@/assets/role-business.jpg.asset.json";
import field from "@/assets/role-field.jpg.asset.json";
import marketing from "@/assets/role-marketing.jpg.asset.json";
import software from "@/assets/role-software.jpg.asset.json";
import supply from "@/assets/role-supply.jpg.asset.json";

export type Internship = {
  slug: string;
  title: string;
  team: string;
  summary: string;
  image: string;
  alt: string;
};

export const internships: Internship[] = [
  {
    slug: "marketing",
    title: "Marketing",
    team: "Brand & Growth",
    summary: "Tell the farm-to-doorstep story through campaigns, content and community.",
    image: marketing.url,
    alt: "Intern photographing fresh produce for a campaign",
  },
  {
    slug: "agri-field-operations",
    title: "Agri Field Operations",
    team: "Farm Network",
    summary: "Work alongside farmers on harvest planning, quality checks and connected farming.",
    image: field.url,
    alt: "Intern checking crops in a field with a tablet",
  },
  {
    slug: "software-development",
    title: "Software Development",
    team: "Technology",
    summary: "Build the apps and tools that keep orders, farms and deliveries in sync.",
    image: software.url,
    alt: "Intern writing code at a desk",
  },
  {
    slug: "business-development",
    title: "Business Development",
    team: "Partnerships",
    summary: "Grow our farmer and customer partnerships and open up new neighbourhoods.",
    image: business.url,
    alt: "Intern shaking hands with a farmer at the farm gate",
  },
  {
    slug: "supply-chain",
    title: "Supply Chain",
    team: "Logistics",
    summary: "Help fresh produce travel from harvest to doorstep within hours.",
    image: supply.url,
    alt: "Intern checking crates of produce ready for delivery",
  },
];
