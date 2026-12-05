const embeddedLandmarks = JSON.parse(document.getElementById('landmark-assets')?.textContent ?? '{}');

export function LandmarkArt({ stopId, className }) {
  const filename = `cut-${stopId}.png`;
  return <div className={className}>
    <img src={embeddedLandmarks[filename] ?? `./landmarks/${filename}`} alt="" />
  </div>;
}
