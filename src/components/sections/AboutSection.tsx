import {
  MapPin,
  Sprout,
  Droplets,
  Tractor
} from 'lucide-react';
import './AboutSection.css';

export default function AboutSection() {

  return (
    <section id="about" className="about-section">

      <div className="about-container">

        {/* Farm photograph */}
        <div className="about-image-container">

          <img
            src="/images/onion-nursery.webp"
            alt="Young onion seedlings growing in raised nursery beds at Newgreen Farm in Elementaita, Kenya"
            className="about-image"
            loading="lazy"
            decoding="async"
            width={963}
            height={1280}
          />

          <div className="about-image-caption">

            <Sprout size={24} />

            <div>
              <h3>Where Growth Begins</h3>
              <p>Our four-week-old onion nursery</p>
            </div>

          </div>

        </div>

        {/* About the farm */}
        <div className="about-content">

          <span className="section-eyebrow">
            OUR STORY
          </span>

          <h2 className="section-title">
            Rooted in the land.
            <br />
            <span>Growing for the future.</span>
          </h2>

          <p className="about-description">
            Newgreen Farm is an agricultural enterprise
            located in Elementaita, Nakuru County, Kenya,
            with a focus on the cultivation and production
            of red bulb onions.
          </p>

          <p className="about-description">
            From seed propagation and nursery management
            to field cultivation, harvesting and post-harvest
            handling, we take care of our produce throughout
            its growing journey.
          </p>

          <p className="about-description">
            Our approach brings together practical farming
            experience, careful crop management and
            agricultural technology to support the
            production of quality farm produce.
          </p>

          <div className="about-features">

            <div className="about-feature">

              <div className="about-feature-icon">
                <Sprout size={24} />
              </div>

              <div>
                <h3>Seed to Harvest</h3>
                <p>Care throughout the growing cycle.</p>
              </div>

            </div>

            <div className="about-feature">

              <div className="about-feature-icon">
                <Droplets size={24} />
              </div>

              <div>
                <h3>Water Management</h3>
                <p>Irrigation and crop water management.</p>
              </div>

            </div>

            <div className="about-feature">

              <div className="about-feature-icon">
                <Tractor size={24} />
              </div>

              <div>
                <h3>Crop Production</h3>
                <p>Nursery, cultivation and harvesting.</p>
              </div>

            </div>

            <div className="about-feature">

              <div className="about-feature-icon">
                <MapPin size={24} />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>Elementaita, Nakuru County, Kenya.</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}