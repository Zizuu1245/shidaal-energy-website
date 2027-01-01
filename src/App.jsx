
import { useState } from "react";
import "./styles.css";
const operations = [
  {
    title: "Upstream",
    image:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=900&q=85",
    description: "Exploration and production"
  },
  {
    title: "Midstream",
    image:
      "https://images.unsplash.com/photo-1513828583688-c52646b8b5c3?auto=format&fit=crop&w=900&q=85",
    description: "Transportation and storage"
  },
  {
    title: "Downstream",
    image:
      "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=900&q=85",
    description: "Refining and distribution"
  }
];

const valueChain = [
  { icon: "♜", title: "Exploration" },
  { icon: "▤", title: "Development" },
  { icon: "♧", title: "Production" },
  { icon: "♙", title: "Infrastructure" }
];

const assets = [
  { icon: "▱", title: "Onshore Blocks" },
  { icon: "≋", title: "Offshore Blocks" },
  { icon: "⌖", title: "Strategic Basin" }
];

function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span />
      {children}
      <span className="label-end" />
    </div>
  );
}

function Header() {
  return (
    <header
      className="site-header"
      id="segment-01"
      data-label="01 — HEADER & NAVIGATION"
    >
      <a className="brand" href="#home" aria-label="Shidaal Energy home">
        <img
          src="/image.png"
          alt="Shidaal Energy"
          className="brand-image"
        />
      </a>

      <div className="header-divider" />

      <nav className="main-nav">
        <a className="active" href="#about">About</a>
        <a href="#operations">Operations</a>
        <a href="#assets">Assets</a>
        <a href="#values">Sustainability</a>
        <a href="#investors">Investors</a>
        <a href="#careers">Careers</a>
      </nav>

      <a className="contact-button" href="mailto:info@shidaalenergy.com">
        Contact Us <span>→</span>
      </a>

      <button
        className="mobile-menu"
        aria-label="Open navigation"
        onClick={() =>
          document.querySelector(".main-nav").classList.toggle("nav-open")
        }
      >
        ☰
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      data-segment="02"
      data-label="02 — HERO SECTION"
    >
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span>SHIDAAL ENERGY</span>
          <i />
        </div>

        <h1>
          Africa’s Next
          <br />
          <span>Energy Frontier.</span>
        </h1>

        <p>
          Exploring and developing Somalia’s hydrocarbons
          to deliver energy, growth and opportunity
          across Africa and beyond.
        </p>

        <a href="#operations" className="primary-button">
          Our Operations <span>→</span>
        </a>
      </div>
    </section>
  );
}


function Operations() {
  const operationItems = [
    {
      number: "01",
      title: "Upstream",
      icon: "♜",
      image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1600&q=90",
      description: "Explore, appraise and develop Somalia’s hydrocarbon resources, from basin evaluation to commercial discovery.",
      focus: ["Basin evaluation and geological studies", "Seismic surveys and prospect appraisal", "Exploration drilling and resource assessment"],
      note: "The search for, evaluation and production of oil and natural gas."
    },
    {
      number: "02",
      title: "Midstream",
      icon: "⌘",
      image: "https://images.unsplash.com/photo-1513828583688-c52646b8b5c3?auto=format&fit=crop&w=1600&q=90",
      description: "Transport, store and process hydrocarbons through reliable and efficient infrastructure that connects production to markets.",
      focus: ["Pipelines and transportation systems", "Storage terminals and logistics", "Gas gathering and processing facilities"],
      note: "The infrastructure that moves and handles hydrocarbons between production and markets."
    },
    {
      number: "03",
      title: "Downstream",
      icon: "▣",
      image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=90",
      description: "Refine, market and distribute high-quality fuels and energy products to meet Somalia’s growing demand and regional markets.",
      focus: ["Refining and product manufacturing", "Fuel marketing and distribution", "Wholesale, retail and customer supply"],
      note: "The conversion, marketing and delivery of energy products to end users."
    }
  ];

  return (
    <section className="operations section-pad" id="operations" data-segment="04">
      <div className="operations-heading">
        <div className="operations-intro">
          <SectionLabel>OUR OPERATIONS</SectionLabel>
          <h2>A focused and integrated energy platform.</h2>
        </div>
        <p className="operations-summary">
          From exploration to the delivery of refined products, we operate across the full energy value chain to unlock Somalia’s resources and create long-term value.
        </p>
      </div>

      <div className="operation-cards">
        {operationItems.map((item) => (
          <article className="operation-card" key={item.number} tabIndex={0}>
            <img
              className="operation-card-image"
              src={item.image}
              alt={item.title + " oil and gas operations"}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("operation-card-image-fallback");
              }}
            />
            <div className="operation-card-shade" />
            <div className="operation-card-content">
              <div className="operation-card-title-row">
                <span className="operation-card-icon" aria-hidden="true">{item.icon}</span>
                <span className="operation-card-title-divider" />
                <div>
                  <span className="operation-card-number">SEGMENT {item.number}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
              <p>{item.description}</p>
              <div className="operation-card-more">
                <span className="operation-card-more-label">AREAS OF ACTIVITY</span>
                <ul>{item.focus.map((focus) => <li key={focus}>{focus}</li>)}</ul>
                <p className="operation-card-note">{item.note}</p>
              </div>
              <a className="operation-card-link" href="#assets" aria-label={"Learn more about " + item.title}>
                Explore Segment <span aria-hidden="true">→</span>
              </a>
            </div>
            <span className="operation-card-corner-number" aria-hidden="true">{item.number}</span>
          </article>
        ))}
      </div>
      <p className="operations-disclaimer">Activities shown describe the broader petroleum value chain and are illustrative of potential areas of focus.</p>
    </section>
  );
}

function Assets() {
  return (
    <section className="assets" id="assets" data-segment="05">
      <div className="assets-map">
        <div className="map-caption">THE HORN OF AFRICA</div>
        <div className="map-overlay">SOMALIA</div>
      </div>

      <div className="assets-content">
        <div className="assets-heading">
          <SectionLabel>OUR ASSETS</SectionLabel>
          <h2>A strategic resource base with long-term potential.</h2>
        </div>

        <div className="asset-list">
          {assets.map((asset) => (
            <div className="asset-item" key={asset.title}>
              <span>{asset.icon}</span>
              <strong>{asset.title}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Values() {
  const values = [
    {
      icon: "◎",
      title: "Our Vision",
      text: "To become an internationally respected African energy company, creating lasting value through responsible development of energy resources."
    },
    {
      icon: "▱",
      title: "Our Mission",
      text: "To develop energy opportunities through operational excellence, strategic partnerships and responsible investment."
    },
    {
      icon: "◇",
      title: "Our Values",
      text: "Integrity, accountability, ambition, excellence and a long-term commitment to the communities and markets in which we operate."
    }
  ];

  return (
    <section className="values" id="values" data-segment="06">
      {values.map((value) => (
        <article className="value-column" key={value.title}>
          <span className="values-icon">{value.icon}</span>
          <h3>{value.title}</h3>
          <span className="small-underline" />
          <p>{value.text}</p>
        </article>
      ))}
    </section>
  );
}

function Identity() {
  return (
    <section className="identity" id="identity" data-segment="07">
      <div className="identity-copy">
        <h2>
          Rooted in Somalia.
          <br />
          <em>Built for Africa.</em>
        </h2>
        <span className="identity-line" />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="segment-08">
      <a className="footer-brand" href="#home">
        <div className="footer-symbol">◈</div>
        <div>
          <strong>SHIDAAL</strong>
          <span>ENERGY</span>
        </div>
      </a>

      <div className="footer-divider" />

      <div className="footer-line">
        <span />
        <span />
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Shidaal Energy.</span>
        <span>Powering Africa's Next Energy Chapter.</span>
      </div>
    </footer>
  );
}

function ValueChain() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [panelExpanded, setPanelExpanded] = useState(false);

  const items = [
    {
      number: "01", title: "Exploration", subtitle: "Identify the opportunity",
      description: "Exploration is the first stage of the energy value chain. Geological studies, seismic analysis and technical evaluation help identify and assess potential hydrocarbon resources.",
      detail: "The work moves from understanding a basin to evaluating prospects and determining whether further investment is justified.",
      activities: ["Geological and geophysical studies", "Seismic data acquisition and interpretation", "Basin analysis and resource estimation", "Prospect identification and ranking", "Technical and commercial evaluation"],
      outputs: ["Prospect portfolio", "Resource estimates and uncertainty ranges", "Exploration recommendations", "Investment decision support"],
      image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1600&q=90", icon: "⌁"
    },
    {
      number: "02", title: "Development", subtitle: "Prepare the project",
      description: "When a discovery is commercially viable, development planning turns it into a project that can be engineered, financed and built.",
      detail: "This stage connects technical feasibility with investment decisions, project design and the infrastructure required for future operations.",
      activities: ["Field development and concept planning", "Engineering and facility design", "Drilling and completion planning", "Capital planning and partner coordination", "Project execution preparation"],
      outputs: ["Field development plan", "Engineering and facility concepts", "Project cost and schedule estimates", "Development decision support"],
      image: "https://images.unsplash.com/photo-1513828583688-c52646b8b5c3?auto=format&fit=crop&w=1600&q=90", icon: "♜"
    },
    {
      number: "03", title: "Production", subtitle: "Bring resources to market",
      description: "Production is the stage at which hydrocarbons are extracted, processed and managed through safe, reliable and efficient operations.",
      detail: "Performance depends on disciplined operations, asset integrity, workforce safety and responsible environmental management.",
      activities: ["Safe and efficient resource extraction", "Production monitoring and optimisation", "Well and facility operations", "Asset integrity and maintenance", "Environmental and safety management"],
      outputs: ["Produced hydrocarbons", "Production performance reporting", "Asset integrity and maintenance plans", "Operational and safety performance records"],
      image: "/hero-offshore.jpg", icon: "▤"
    },
    {
      number: "04", title: "Infrastructure", subtitle: "Move energy to customers",
      description: "Infrastructure connects production to demand through the facilities and networks used to transport, store and deliver energy.",
      detail: "Pipelines, terminals, storage and transportation links help connect resources with domestic, regional and international markets.",
      activities: ["Pipeline and transportation networks", "Storage and terminal facilities", "Export and logistics planning", "Market and customer connections", "Infrastructure operations and integrity"],
      outputs: ["Transportation and logistics concepts", "Storage and terminal requirements", "Market access and export pathways", "Infrastructure development priorities"],
      image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=1600&q=90", icon: "♧"
    }
  ];

  const activeItem = items[activeIndex];

  return (
    <section className={"value-chain " + (panelExpanded ? "value-chain-expanded" : "")} id="about" data-segment="03">
      {!panelExpanded ? (
        <>
          <div className="spotlight-heading">
            <div>
              <span className="value-chain-eyebrow">OUR VALUE CHAIN</span>
              <h2>Across the energy value chain.</h2>
            </div>
            <p>From identifying potential resources to connecting energy with markets, each stage builds on the one before it.</p>
          </div>
          <div className="spotlight-layout">
            <div className="spotlight-navigation" aria-label="Energy value chain stages">
              <div className="spotlight-track" />
              {items.map((item, index) => (
                <button key={item.number} type="button"
                  className={"spotlight-nav-item " + (activeIndex === index ? "active" : "")}
                  onClick={() => setActiveIndex(index)} aria-pressed={activeIndex === index}>
                  <span className="spotlight-dot" />
                  <span className="spotlight-step-number">{item.number}</span>
                  <span className="spotlight-nav-copy"><span className="spotlight-nav-title">{item.title}</span></span>
                  <span className="spotlight-nav-arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
            <article className="spotlight-panel" key={activeItem.number}>
              <div className="spotlight-image" style={{ backgroundImage: "url(" + activeItem.image + ")" }}>
                <span className="spotlight-image-number">STAGE {activeItem.number} <span>/ 04</span></span>
              </div>
              <div className="spotlight-information">
                <div className="spotlight-stage-progress"><span>VALUE CHAIN</span><span>{activeItem.number} — 04</span></div>
                <span className="spotlight-kicker">{activeItem.subtitle}</span>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.description}</p>
                <p className="spotlight-detail">{activeItem.detail}</p>
                <button type="button" className="spotlight-learn-more" onClick={() => setPanelExpanded(true)} aria-expanded="false">
                  See More <span>→</span>
                </button>
              </div>
            </article>
          </div>
        </>
      ) : (
        <div className="value-chain-detail-view">
          <button type="button" className="value-chain-close" onClick={() => setPanelExpanded(false)} aria-label="Close expanded value chain information">
            <span aria-hidden="true">×</span> Close
          </button>
          <div className="value-chain-detail-hero">
            <div className="value-chain-detail-image" style={{ backgroundImage: "url(" + activeItem.image + ")" }} role="img" aria-label={activeItem.title + " oil and gas operations"} />
            <div className="value-chain-detail-copy">
              <div className="value-chain-detail-eyebrow">VALUE CHAIN <span>/</span> {activeItem.title.toUpperCase()}</div>
              <div className="value-chain-detail-count">{activeItem.number} — 04</div>
              <h2>{activeItem.title}</h2>
              <p>{activeItem.description}</p>
              <blockquote>{activeItem.detail}</blockquote>
            </div>
            <div className="value-chain-detail-column">
              <h3>Key activities</h3>
              <ul>{activeItem.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul>
            </div>
            <div className="value-chain-detail-column deliverables">
              <h3>Typical outputs</h3>
              <ul>{activeItem.outputs.map((output) => <li key={output}>{output}</li>)}</ul>
            </div>
          </div>
          <div className="value-chain-focus-grid">
            {activeItem.activities.slice(0, 4).map((activity, index) => (
              <article className="value-chain-focus-card" key={activity}>
                <span className="value-chain-focus-icon" aria-hidden="true">{["⌖", "▱", "▥", "♜"][index]}</span>
                <div><h3>{activity}</h3><p>{activeItem.detail}</p></div>
              </article>
            ))}
          </div>
          <div className="value-chain-detail-footer">
            <button type="button" onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))} disabled={activeIndex === 0}>← Previous stage</button>
            <div className="value-chain-detail-pagination" aria-label={"Stage " + activeItem.number + " of 04"}>
              {items.map((item, index) => <button key={item.number} type="button" className={index === activeIndex ? "active" : ""} onClick={() => setActiveIndex(index)} aria-label={"View " + item.title} />)}
            </div>
            <button type="button" onClick={() => setActiveIndex(Math.min(items.length - 1, activeIndex + 1))} disabled={activeIndex === items.length - 1}>Next stage →</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueChain />
        <Operations />
        <Assets />
        <Values />
        <Identity />
      </main>
      <Footer />
    </>
  );
}
