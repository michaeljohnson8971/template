import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Climate Adaptation Finance & Green Industrial Policy",
    client: "Federal Reserve Bank of Boston — Inclusive Economy team",
    year: "2025",
    category: "Climate & Energy",
    projectType: "Professional Advisory",
    description:
      "Advised the Inclusive Economy team on financing green development in New England. Led requirements analysis and stakeholder engagement, translating municipal climate-adaptation finance research into an industrial-policy framework for the management team.",
    outcomes: [
      "Documented financing needs and constraints through stakeholder research",
      "Developed an industrial-policy framework grounded in municipal climate-finance research",
      "Presented the framework to the management team",
    ],
    image: "/portfolio/climate-finance.svg",
    imageAlt: "Illustration of a city skyline, sun, and upward investment chart",
  },
  {
    title: "National Green-Transition Landscape Study",
    client: "PolicyLink — Executive Leadership",
    year: "2022",
    category: "Climate & Energy",
    projectType: "Policy Research",
    description:
      "Delivered a national landscape study mapping labor-market trends, federal spending, state and local legislation, and industry activity to identify replicable models for the green transition.",
    outcomes: [
      "Mapped labor, federal investment, state and local policy, and industry trends",
      "Synthesized findings into recommendations for PolicyLink leadership",
      "Identified models with potential for replication",
    ],
    image: "/portfolio/energy-transition.svg",
    imageAlt: "Illustration of clean-energy symbols and a city skyline",
  },
  {
    title: "Citywide Small-Business Support & Digital Services Initiative",
    client: "Quinlan School of Business, Loyola University Chicago",
    year: "2025–2026",
    category: "Economic Development",
    projectType: "Professional Engagement",
    description:
      "Led strategy and delivery of a $650,000 SBA-funded small-business initiative, designing programs and technical assistance for several partners. Directed a 10-person team and engaged organizations to diagnose digital-service needs informing dashboard design.",
    outcomes: [
      "Engaged 197 organizations to assess digital-service needs",
      "Informed design of a citywide business dashboard",
      "Launched peer-based training for 160+ organizations",
    ],
    image: "/portfolio/small-business.svg",
    imageAlt: "Illustration of a neighborhood storefront and community",
  },
  {
    title: "Buffalo Mayor’s Office Wealth-Building Initiative",
    client: "City of Buffalo Mayor’s Office — Bloomberg Center for Cities at Harvard",
    year: "2023–2025",
    category: "Public-Sector Strategy",
    projectType: "Professional Engagement",
    description:
      "Co-launched a mayoral initiative addressing structural drivers of wealth inequality. Aligned departments through cross-functional planning and co-design, using root-cause analysis to shape a pilot program.",
    outcomes: [
      "Drafted legislation that passed to fund a two-person technical-assistance team",
      "Built a cross-sector partnership with Erie County around its pilot universal basic income program",
      "Advanced a pilot informed by departmental planning and co-design",
    ],
    image: "/portfolio/civic-strategy.svg",
    imageAlt: "Illustration of a civic building and connected community partners",
  },
  {
    title: "Federal Weatherization & Retrofit Equity Analysis",
    client: "Harvard Joint Center for Housing Studies",
    year: "2022–2023",
    category: "Climate & Energy",
    projectType: "Applied Research",
    description:
      "Analyzed 20 years of federal weatherization spending by state and climate region, examining how incentives reached households and different types of housing.",
    outcomes: [
      "Identified smaller multifamily buildings as underserved by retrofit incentives",
      "Mapped weatherization and energy-retrofit technologies against incentive gaps",
      "Recommended targeted federal incentives and coordination with local service inventories",
    ],
    image: "/portfolio/energy-transition.svg",
    imageAlt: "Illustration of clean-energy symbols and a city skyline",
  },
  {
    title: "Neighborhood Investment & Quality-of-Life Initiative",
    client: "Teamwork Englewood — Chicago, Illinois",
    year: "2019–2021",
    category: "Community Investment",
    projectType: "Professional Engagement",
    description:
      "Directed a $1.5 million community-development portfolio and managed a coalition of more than 200 stakeholders across 30+ organizations and six working groups. Led a management transition and aligned partners around neighborhood investment priorities.",
    outcomes: [
      "Updated standard operating procedures and authored a transition plan",
      "Formed a Neighborhood Investment Roundtable to organize public and philanthropic investment",
      "Briefed the Deputy Mayor for Economic Development and the Department of Planning",
    ],
    image: "/portfolio/neighborhood-planning.svg",
    imageAlt: "Illustration of a neighborhood map with connected places",
  },
  {
    title: "Lowell Energy Burden & Municipal Retrofit Financing",
    client: "Graduate Project — Lowell, Massachusetts",
    year: "2022",
    category: "Climate & Energy",
    projectType: "Graduate Project",
    description:
      "Designed a municipal retrofit-financing concept using housing, income, utility-bill, and zoning data to define an Energy Transition District and target older housing overlooked by existing subsidies.",
    outcomes: [
      "Combined state climate funds with recurring utility revenue in a district-based financing model",
      "Modeled potential annual resident savings of up to $300,000; projected, not realized",
      "Presented the proposal to the Department of Planning Sustainability team",
    ],
    image: "/portfolio/energy-transition.svg",
    imageAlt: "Illustration of clean-energy symbols and a city skyline",
  },
  {
    title: "Municipal Housing Finance & Production Strategy",
    client: "Graduate Project — Mt. Vernon Mayor’s Office, New York",
    year: "2023",
    category: "Housing & Public Finance",
    projectType: "Graduate Project",
    description:
      "Diagnosed housing constraints involving LIHTC gaps, land banking, and the city’s credit rating. Developed a strategy spanning enforcement, regulatory changes, transit-oriented upzoning, and local housing production.",
    outcomes: [
      "Proposed a county-backed bond structure using New York State Municipal Bond Bank Agency authority",
      "Developed recommendations spanning enforcement, regulatory changes, transit-oriented upzoning, and housing production",
      "Presented the proposed strategy to the Mayor’s team with Washington Housing Conservancy",
    ],
    image: "/portfolio/housing-development.svg",
    imageAlt: "Illustration of housing buildings and a neighborhood plan",
  },
  {
    title: "IIJA Grant Delivery & Applicant Screening",
    client: "Graduate Project — City of Chelsea and EPA Region 1",
    year: "2022",
    category: "Public-Sector Strategy",
    projectType: "Graduate Project",
    description:
      "Led a policy sprint examining federal grant-program design and administrative burden for applicants and agency staff in a City of Chelsea–EPA partnership.",
    outcomes: [
      "Mapped current grant processes and designed a streamlined future-state process",
      "Built and piloted a dashboard to match grant seekers with aligned funding",
      "Presented the tool and recommendations to city leaders and the EPA Region 1 director",
    ],
    image: "/portfolio/civic-strategy.svg",
    imageAlt: "Illustration of a civic building and connected community partners",
  },
  {
    title: "Seaport Mixed-Use Air-Rights Development Proposal",
    client: "Graduate Real Estate Development Project — Boston, Massachusetts",
    year: "2022",
    category: "Housing & Public Finance",
    projectType: "Graduate Project",
    description:
      "Co-developed a $214 million proposal for a 200-unit air-rights tower as part of a six-person team. Led market and site analysis and negotiations, and co-led financing work.",
    outcomes: [
      "Designed the proposal around 40% affordable units and privately operated public space",
      "Identified flood-resilience requirements during due diligence",
      "Proposed a first floor two feet above the sea-level-rise design flood elevation",
    ],
    image: "/portfolio/housing-development.svg",
    imageAlt: "Illustration of housing buildings and a neighborhood plan",
  },
];

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const Portfolio = () => {
  return (
    <main className="pt-[70px]">
      {/* Hero */}
      <section className="relative py-[98px] lg:py-[127px] bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mono-label mb-5">
              Portfolio
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6">
              Selected Projects
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Professional advisory and applied urban-planning projects spanning climate finance, energy transition, public-sector strategy, housing, and community investment. Graduate projects are identified separately.
            </p>
          </div>
        </div>
      </section>

      {/* Category Tags */}
      <section className="py-8 border-b border-border/40">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <span
                key={cat}
                className="font-mono text-[10px] uppercase tracking-[0.15em] border-b border-border pb-2 text-muted-foreground"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-[70px] lg:py-[98px]">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-20">
            {projects.map((project, i) => (
              <div
                key={i}
                id={slugify(project.title)}
                className="scroll-mt-20 grid lg:grid-cols-2 gap-12 items-center border-t border-border pt-12"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full aspect-[4/3] object-cover grayscale border border-border"
                  />
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="mono-label">
                      {project.category}
                    </span>
                    <span className="text-xs text-muted-foreground/50">•</span>
                    <span className="text-xs text-muted-foreground">{project.projectType}</span>
                    <span className="text-xs text-muted-foreground/50">•</span>
                    <span className="text-xs text-muted-foreground">{project.year}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-2">
                    {project.title}
                  </h2>
                  <p className="text-sm text-muted-foreground/60 mb-5">{project.client}</p>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="border-t border-border pt-5">
                    <p className="mono-label text-foreground mb-3">
                      Key Outcomes
                    </p>
                    <ul className="space-y-2">
                      {project.outcomes.map((outcome) => (
                        <li key={outcome} className="text-sm text-muted-foreground flex items-start gap-2.5">
                          <span className="w-4 h-px bg-foreground/30 mt-2.5 shrink-0" aria-hidden="true" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[98px] lg:py-[127px] bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl text-primary-foreground mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-primary-foreground/60 text-lg mb-12 leading-relaxed">
            We welcome conversations about new projects, research partnerships, and strategic initiatives.
          </p>
          <Link
            to="/services#contact"
            className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-primary-foreground underline underline-offset-8 hover:text-primary-foreground/70 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Get in Touch
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Portfolio;
