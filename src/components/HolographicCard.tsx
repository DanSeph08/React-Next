"use client";

import { useRef, useEffect } from "react";
import "../styles/holographicCard.css";
import { applyCardTilt } from "../utils/applyCardTilt";

interface HolographicCardProps {
  title?: string;
  description?: string;
  image: string;
}

const HolographicCard: React.FC<HolographicCardProps> = ({ title, description, image }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const areaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (cardRef.current && areaRef.current) {
      const cleanup = applyCardTilt(cardRef.current, areaRef.current);
      return cleanup;
    }
    return () => {};
  }, []);

  return (
    <div className="card-hover-area" ref={areaRef}>
      <div className="card" ref={cardRef} style={{ backgroundImage: `url(${image})`,  }}>
        <div className="card__content">
          <h1 className="card__title">{title}</h1>
          <p className="card__description">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default HolographicCard;
