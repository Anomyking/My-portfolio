import { useState } from "react";

function Bento() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    "white.png",
    "rina.png",
    "Dpic.png",
    "whiteblank.png",
    "narli.png",
  ];

  return (
    <>
      <div className="bentoContainer">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`bento-${i}`}
            onClick={() => setSelectedImg(src)}
          />
        ))}
      </div>

      {selectedImg && (
        <div className="bento-overlay" onClick={() => setSelectedImg(null)}>
          <div className="bento-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="bento-modal-close"
              onClick={() => setSelectedImg(null)}
            >
              ✕
            </button>
            <img src={selectedImg} alt="preview" className="bento-modal-img" />
          </div>
        </div>
      )}
    </>
  );
}

export default Bento;