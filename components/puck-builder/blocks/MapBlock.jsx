function MapBlock({
  location = "",
  height = 450,
  zoom = 15,
  borderRadius = 16,
}) {
  if (!location.trim()) return null;

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    location,
  )}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;

  const openMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location,
  )}`;

  return (
    <div
      className={`w-full overflow-hidden`}
      style={{ borderRadius: `${borderRadius}px` }}
    >
      <iframe
        title={`Google Map - ${location}`}
        src={mapUrl}
        width="100%"
        height={height}
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <a
        href={openMapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
      >
        Open location in Google Maps
      </a>
    </div>
  );
}

export const Map = {
  fields: {
    location: {
      type: "textarea",
      label: "Address",
    },
    height: {
      type: "number",
      label: "Map Height (px)",
    },
    zoom: {
      type: "number",
      label: "Map Zoom (1-21)",
    },
    borderRadius: {
      type: "number",
      label: "Border Radius (px)",
    },
  },

  defaultProps: {
    location:
      "Velocity Business Hub, 603, LP Savani Road, Adajan, Surat, Gujarat 395009, India",
    height: 450,
    zoom: 15,
    borderRadius: 16,
  },

  render: (props) => <MapBlock {...props} />,
};
