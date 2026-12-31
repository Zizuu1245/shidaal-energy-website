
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
  return (
    <section className="operations section-pad" id="operations" data-segment="04">
      <div className="operations-intro">
        <SectionLabel>OUR OPERATIONS</SectionLabel>
        <h2>A focused and integrated energy platform.</h2>
      </div>

      <div className="operation-cards">
        {operations.map((item) => (
          <a
            className="operation-card"
            href="#assets"
            key={item.title}
            style={{ backgroundImage: `url("${item.image}")` }}
          >
            <div className="operation-card-overlay">
              <div>
                <h3>{item.title}</h3>
                <small>{item.description}</small>
              </div>
              <span>→</span>
            </div>
          </a>
        ))}
      </div>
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
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [panelExpanded, setPanelExpanded] = useState(false);

  const items = [
    {
      number: "01",
      title: "Exploration",
      subtitle: "Identifying and evaluating hydrocarbon opportunities.",
      description:
        "Exploration is the starting point of the energy value chain. Through geological studies, seismic analysis and technical evaluation, potential hydrocarbon resources are identified and assessed.",
      detail:
        "Our approach encompasses geological research, seismic surveys, basin evaluation and collaboration with experienced technical partners.",
      image:
        "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=85",
      icon: "⌁"
    },
    {
      number: "02",
      title: "Development",
      subtitle: "Transforming discoveries into viable projects.",
      description:
        "Development brings commercially viable discoveries closer to production through engineering, investment planning and the creation of essential infrastructure.",
      detail:
        "Key activities include field development planning, engineering design, drilling programmes, project financing and infrastructure preparation.",
      image:
        "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=85",
      icon: "♜"
    },
    {
      number: "03",
      title: "Production",
      subtitle: "Developing and managing energy resources.",
      description:
        "Production involves extracting, processing and managing hydrocarbons through efficient, safe and responsible operations.",
      detail:
        "Operational priorities include production optimisation, asset integrity, safety, environmental management and operational reliability.",
      image: "/hero-offshore.jpg",
      icon: "▤"
    },
    {
      number: "04",
      title: "Infrastructure",
      subtitle: "Connecting energy resources to markets.",
      description:
        "Infrastructure provides the facilities and networks required to transport, store and deliver energy to businesses, industries and consumers.",
      detail:
        "This includes pipelines, terminals, storage facilities, transportation networks and connections to regional and international markets.",
      image:
        "https://images.unsplash.com/photo-1513828583688-c52646b8b5c3?auto=format&fit=crop&w=1200&q=85",
      icon: "♧"
    }
  ];

  const activeItem = items[activeIndex];

  const expandedDetails = {
    "01": ["Geological and geophysical assessment", "Seismic data acquisition and interpretation", "Basin screening and prospect evaluation"],
    "02": ["Concept selection and field development planning", "Engineering, drilling and infrastructure design", "Capital planning and technical partner coordination"],
    "03": ["Safe and efficient resource extraction", "Production monitoring and optimisation", "Asset integrity and environmental management"],
    "04": ["Pipeline and transportation networks", "Storage, terminals and export facilities", "Reliable connections to regional and international markets"]
  }[activeItem.number];

  return (
    <section className="value-chain" id="about" data-segment="03">
      <div className="spotlight-heading">
        <div>
          <span className="value-chain-eyebrow">OUR VALUE CHAIN</span>
          <h2>Across the energy value chain.</h2>
        </div>

        <p>
          Explore the activities that connect resource
          identification to energy markets.
        </p>
      </div>

      <div className="spotlight-layout">

        <div className="spotlight-navigation">
          <div className="spotlight-track" />

          {items.map((item, index) => (
            <button
              key={item.number}
              className={`spotlight-nav-item ${
                activeIndex === index ? "active" : ""
              }`}
              onFocus={() => setActiveIndex(index)}
              onClick={() => {
                setActiveIndex(index);
                setExpandedIndex(expandedIndex === index ? null : index);
                setPanelExpanded(false);
              }}
              aria-expanded={expandedIndex === index}
              aria-controls={`value-chain-detail-${item.number}`}
            >
              <span className="spotlight-dot" />

              <span className="spotlight-icon">
                {item.icon}
              </span>

              <span className="spotlight-nav-copy">
                <span className="spotlight-nav-title">{item.title}</span>
                {expandedIndex === index && (
                  <span
                    className="spotlight-nav-expanded"
                    id={`value-chain-detail-${item.number}`}
                  >
                    {item.subtitle}
                    <span className="spotlight-nav-extra">{item.detail}</span>
                  </span>
                )}
              </span>

              <span className="spotlight-nav-arrow">
                {expandedIndex === index ? "−" : "+"}
              </span>
            </button>
          ))}
        </div>

        <article className={`spotlight-panel ${panelExpanded ? "panel-expanded" : ""}`} key={activeItem.number}>
          <div
            className="spotlight-image"
            style={{
              backgroundImage: `url("${activeItem.image}")`
            }}
          >
            <span className="spotlight-image-number">
              {activeItem.number} / 04
            </span>
          </div>

          <div className="spotlight-information">
            <span className="spotlight-kicker">
              {activeItem.subtitle}
            </span>

            <h3>{activeItem.title}</h3>

            <p>{activeItem.description}</p>

            <p className="spotlight-detail">
              {activeItem.detail}
            </p>

            <button
              type="button"
              className="spotlight-learn-more"
              onClick={() => setPanelExpanded(!panelExpanded)}
              aria-expanded={panelExpanded}
            >
              {panelExpanded ? "Show less" : "Explore activities"}
              <span>{panelExpanded ? "−" : "＋"}</span>
            </button>

            {panelExpanded && (
              <div className="spotlight-expanded-content">
                <h4>Key activities</h4>
                <ul>
                  {expandedDetails.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>

      </div>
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
