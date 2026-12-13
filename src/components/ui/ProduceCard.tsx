import {
  ArrowRight,
  MapPin,
  CheckCircle2,
  Sprout,
  Box
} from 'lucide-react';

import type { Produce } from '../../data/produce';
import './ProduceCard.css';

interface ProduceCardProps {
  product: Produce;
}

export default function ProduceCard({
  product
}: ProduceCardProps) {

  return (
    <article className="produce-card">

      <div className="produce-image-container">

        {product.image ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            className="produce-image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="produce-image-placeholder">
            <Sprout size={72} />
            <h3>{product.name}</h3>
            <p>Farm photography coming soon</p>
          </div>
        )}

      </div>

      <div className="produce-content">

        <span className="produce-category">
          {product.category}
        </span>

        <h3 className="produce-name">
          {product.name}
        </h3>

        <p className="produce-description">
          {product.description}
        </p>

        <div className="produce-location">
          <MapPin size={20} />
          <span>{product.location}</span>
        </div>

        <ul className="produce-features">

          {product.features.map(feature => (
            <li key={feature}>
              <CheckCircle2 size={20} />
              <span>{feature}</span>
            </li>
          ))}

        </ul>

        {product.interactiveModel && (
          <a
            href="#home"
            className="produce-explore-button"
          >
            <Box size={20} />
            Explore in 3D
            <ArrowRight size={18} />
          </a>
        )}

      </div>

    </article>
  );
}