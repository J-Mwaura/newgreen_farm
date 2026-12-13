import ProduceCard from '../ui/ProduceCard';
import { produce } from '../../data/produce';
import './ProduceSection.css';
export default function ProduceSection() {
  return (
    <section id="produce" className="produce-section">

      <div className="produce-container">

        <div className="produce-section-heading">

          <span className="section-eyebrow">
            GROWN AT NEWGREEN FARM
          </span>

          <h2 className="section-title">
            Our <span>Produce</span>
          </h2>

          <p>
            Discover the produce we cultivate in
            Elementaita, Kenya, and learn more about
            its journey from our fields to your table.
          </p>

        </div>

        <div className="produce-grid">

          {produce.map(product => (
            <ProduceCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}