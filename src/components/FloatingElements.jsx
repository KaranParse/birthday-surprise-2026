
function FloatingElements() {
  return (
    <div className="floating-elements">
      {Array.from({ length: 20 }).map((_, index) => (
        <span
          key={index}
          className="floating-item"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          {index % 2 === 0 ? "💗" : "✨"}
        </span>
      ))}
    </div>
  );
}

export default FloatingElements;
