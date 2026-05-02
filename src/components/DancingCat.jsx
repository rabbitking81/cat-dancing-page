import catImage from "../assets/images/cat.svg";
import "./DancingCat.css";

function DancingCat({ isPlaying }) {
  return (
    <div className="cat-stage" aria-live="polite">
      <div className="sparkle sparkle--1" aria-hidden="true">✨</div>
      <div className="sparkle sparkle--2" aria-hidden="true">⭐</div>
      <div className="sparkle sparkle--3" aria-hidden="true">💫</div>
      <div className="sparkle sparkle--4" aria-hidden="true">🎵</div>
      <div className="sparkle sparkle--5" aria-hidden="true">🎶</div>

      <div className={`cat-wrapper ${isPlaying ? "is-playing" : ""}`}>
        <img
          src={catImage}
          alt="춤추는 고양이"
          className="cat-image"
          draggable="false"
        />
        <div className="cat-shadow" aria-hidden="true" />
      </div>
    </div>
  );
}

export default DancingCat;
