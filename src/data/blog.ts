// Blog articles. Images: /images/blog/<slug>.jpg
export type Article = { slug: string; title: string; category: string; excerpt: string };

export const articles: Article[] = [
  { slug: "low-emission-zones-seville", category: "Regulations & Low Emission Zones", title: "Low Emission Zones in Seville and Trucks: Restrictions and Sales Guide", excerpt: "The Low Emission Zone (LEZ) in Seville directly focuses on the area of Isla de la Cartuja, affecting access for heavy commercial vehicles." },
  { slug: "low-emission-zone-valencia", category: "Regulations & Low Emission Zones", title: "New Low Emission Zone in Valencia: When Is the Best Time to Sell Your Vehicle?", excerpt: "The progressive implementation of Valencia's LEZ limits access to goods transport vehicles (N1, N2 and N3) without an environmental sticker." },
  { slug: "sell-boom-crane-quickly", category: "Tips & Guides", title: "How to Sell a Boom Crane or Truck Crane Quickly: Valuation and Inspection Guide", excerpt: "To sell a crane truck or boom crane quickly and with maximum financial return, a dual valuation separating chassis from machinery is essential." },
  { slug: "low-emission-barcelona", category: "Regulations & Low Emission Zones", title: "Low Emission Restrictions in Barcelona for Trucks: What to Do Without a Sticker?", excerpt: "Low Emission Zone restrictions in Barcelona apply Monday to Friday from 7:00 to 20:00, in the Barcelona ring road area. They directly affect trucks." },
  { slug: "deduct-vat-used-truck", category: "Legal & Documentation", title: "Can You Deduct VAT When Buying a Used Truck? Tax Treatment for Self-Employed and Companies", excerpt: "Yes, it is possible to deduct up to 100% of the VAT on the purchase of a second-hand truck in Spain, provided the buyer is self-employed or a company." },
  { slug: "truck-with-cargo-seizures", category: "Legal & Documentation", title: "Truck with Cargo: Guide to Seizures by the Tax Office and Banks", excerpt: "In the economic context of professional road transport in Spain, the liquidity of an SME or self-employed worker can be compromised by multiple financial situations." },
  { slug: "selling-truck-with-lien", category: "Tips & Guides", title: "Selling a Truck with a Lien in Spain: Legal Guide and Steps", excerpt: "Experiencing a lack of liquidity in the road transport sector is a common problem affecting self-employed individuals and fleet companies in Spain." },
  { slug: "value-used-truck-by-brand", category: "Tips & Guides", title: "How to Value a Used Truck Based on Its Brand", excerpt: "In professional road transport, the choice of manufacturer is not simply aesthetics or comfort — it is a calculation of operating costs per kilometre." },
  { slug: "truck-kilometres-useful-life", category: "Tips & Guides", title: "How Many Kilometres Does a Truck Last? Useful Life and Depreciation", excerpt: "In road transport, the odometer of a heavy vehicle is a story of effort, performance, and above all, economic depreciation over time." },
];

export const categoryNames = ["Tips & Guides", "Truck Buying & Selling", "Legal & Documentation", "Regulations & Low Emission Zones"];

// the 5 articles shown in the sidebar
export const recentArticles = [articles[0], articles[1], articles[2], articles[4], articles[6]];
