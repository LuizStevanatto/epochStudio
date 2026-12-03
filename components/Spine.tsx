// Espinha fixa (>= 1280px). Os marcadores são criados pelo motor de scroll.
export function Spine() {
  return (
    <div className="spine" id="spine" aria-hidden="true">
      <div className="track"></div>
      <div className="fill"></div>
    </div>
  );
}
