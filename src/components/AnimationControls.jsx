import "./AnimationControls.css";

function AnimationControls({ isPlaying, onToggle }) {
  return (
    <div className="controls">
      <button
        type="button"
        className={`control-btn ${isPlaying ? "is-playing" : ""}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "애니메이션 정지" : "애니메이션 시작"}
      >
        <span className="control-icon" aria-hidden="true">
          {isPlaying ? "⏸" : "▶"}
        </span>
        <span className="control-label">
          {isPlaying ? "정지" : "춤추기"}
        </span>
      </button>
      <p className="controls-hint">스페이스 또는 Enter 키로도 조작할 수 있어요</p>
    </div>
  );
}

export default AnimationControls;
