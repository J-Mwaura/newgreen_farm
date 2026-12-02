import { Html } from '@react-three/drei';

interface OnionHotspotProps {
  position: [number, number, number];
  number: number;
  title: string;
  description: string;
  isOpen: boolean;
  onSelect: (number: number) => void;
  onClose: () => void;
}

export default function OnionHotspot({
  position,
  number,
  title,
  description,
  isOpen,
  onSelect,
  onClose
}: OnionHotspotProps) {

  return (
    <Html
      position={position}
      center
      occlude
      zIndexRange={[100, 0]}
    >

      <div
        className="hotspot-container"
        onPointerDown={(event) => event.stopPropagation()}
      >

        <button
          type="button"
          className={`hotspot-button ${isOpen ? 'active' : ''}`}
          aria-label={title}
          aria-expanded={isOpen}
          onClick={(event) => {
            event.stopPropagation();

            if (isOpen) {
              onClose();
            } else {
              onSelect(number);
            }
          }}
        >
          {number}
        </button>

        {isOpen && (
          <div className="hotspot-information">

            <h3>{title}</h3>

            <p>{description}</p>

            <button
              type="button"
              className="hotspot-close"
              onClick={onClose}
            >
              Close
            </button>

          </div>
        )}

      </div>

    </Html>
  );
}