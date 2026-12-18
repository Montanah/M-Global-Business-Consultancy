import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, HandHeart, Pause, Play } from "lucide-react";

// Typographic wordmarks for selected clients, each linking to its case study.
const Wordmarks = ({ hidden = false }: { hidden?: boolean }) => {
  // The second copy only fills the loop; keep it out of the tab order and
  // away from screen readers.
  const linkProps = hidden ? { tabIndex: -1 } : {};
  return (
    <div className="client-wordmarks" aria-hidden={hidden || undefined}>
      <Link to="/projects/smartdrop" className="client-smartdrop" {...linkProps}>
        <span aria-hidden="true">▦</span> SmartDrop
        <span className="client-period">.</span>
      </Link>
      <Link to="/projects/agriflock360" className="client-agriflock" {...linkProps}>
        AgriFlock<span>360</span>
      </Link>
      <Link to="/projects/truk-logistics" className="client-truk" {...linkProps}>
        TRUK<span>FLOW</span>
        <ArrowUpRight size={20} />
      </Link>
      <Link to="/projects/church-website" className="client-dcin" {...linkProps}>
        <span aria-hidden="true">✦</span>
        <span>
          DELIVERANCE CHURCH<small>INTERNATIONAL NYANSIONGO</small>
        </span>
      </Link>
      <Link to="/projects/mercy-hand" className="client-mercy" {...linkProps}>
        <HandHeart size={26} strokeWidth={1.6} aria-hidden="true" />
        <span>
          MERCY HAND<small>KENYA TRUST</small>
        </span>
      </Link>
    </div>
  );
};

const ClientMarquee = () => {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`client-marquee${paused ? " is-paused" : ""}`}>
      <div className="client-marquee-viewport">
        <div className="client-marquee-track">
          <Wordmarks />
          <Wordmarks hidden />
        </div>
      </div>
      <button
        type="button"
        className="client-marquee-toggle"
        onClick={() => setPaused(!paused)}
        aria-pressed={paused}
        aria-label={paused ? "Play client logos" : "Pause client logos"}
      >
        {paused ? <Play size={12} /> : <Pause size={12} />}
      </button>
    </div>
  );
};

export default ClientMarquee;
