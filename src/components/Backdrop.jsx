/* Contour lines and ember light behind everything, so the glass has something to bend */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <i className="glow glow-a" />
      <i className="glow glow-b" />
      <i className="topo" />
    </div>
  )
}
