import React, { useEffect, useRef } from "react";

// The Egg, played over the page in a dark overlay instead of sending you off
// to YouTube. A native <dialog>, so focus stays inside it and Escape closes
// it. The video is only in the page while it's open, so closing stops it.
const EggVideo = ({ open, onClose, videoId, title }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="Timeline-video"
      aria-label={title}
      onClose={onClose}
      // A click on the dark backdrop (the dialog itself, outside the video)
      // closes it
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <button type="button" className="Timeline-video-close" onClick={onClose}>
        Close ✕
      </button>
      {open && (
        <iframe
          className="Timeline-video-frame"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </dialog>
  );
};

export default EggVideo;
