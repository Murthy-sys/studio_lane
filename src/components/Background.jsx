// Fixed cinematic backdrop: aurora + grid + film grain + vignette.
export default function Background() {
  return (
    <>
      <div className="aurora" aria-hidden>
        <span className="b1" />
        <span className="b2" />
        <span className="b3" />
      </div>
      <div className="grid-overlay" aria-hidden />
      <div className="filmgrain" aria-hidden />
      <div className="vignette" aria-hidden />
    </>
  );
}
