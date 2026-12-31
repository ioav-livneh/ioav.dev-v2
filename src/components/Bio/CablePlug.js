import React from "react";

// Two-prong power plug drawn at the end of the cable, prongs down: a short
// strain relief, a body that flares out from the cable, a lip wider than the
// body, then two long round-tipped prongs. Drawn in 24×36, shown at 36×54 (see
// CABLE_PLUG_HEIGHT in PowerCable.js and .Bio-cable-plug in Bio.css).
const CablePlug = () => (
  <svg className="Bio-cable-plug" viewBox="0 0 24 36" focusable="false">
    <rect className="plug-relief" x="9.5" y="0" width="5" height="6" rx="1" />
    <path
      className="plug-body"
      d="M 8.6 5 H 15.4 Q 16.4 5 16.7 6 L 20.2 18.6 Q 20.6 20.6 18.6 20.6 H 5.4 Q 3.4 20.6 3.8 18.6 L 7.3 6 Q 7.6 5 8.6 5 Z"
    />
    <rect className="plug-flange" x="1" y="20" width="22" height="3.6" rx="1.2" />
    <rect className="plug-prong" x="6.3" y="23.6" width="3" height="12" rx="1.5" />
    <rect className="plug-prong" x="14.7" y="23.6" width="3" height="12" rx="1.5" />
  </svg>
);

export default CablePlug;
