export function PenDecoration() {
  return (
    <div className="decorator-container fixed top-0 right-0 bottom-0 left-0 z-10 pointer-events-none print:hidden">
      <div className="decorator-inner relative mx-auto h-full max-w-5xl">
        <img
          src="/assets/pen.png"
          alt=""
          aria-hidden="true"
          className="absolute w-auto rotate-180"
          style={{
            height: '40%',
            left: '-120px',
            top: '120px',
            filter: 'drop-shadow(black 10px 0px 6px)',
          }}
        />
        <img
          src="/assets/coffee.png"
          alt=""
          aria-hidden="true"
          className="absolute w-auto"
          style={{
            height: '200px',
            right: '-80px',
            top: '-100px',
            transform: 'rotate(45deg) translateX(100%)',
            filter: 'drop-shadow(black 10px 0px 6px)',
          }}
        />
      </div>
    </div>
  );
}
