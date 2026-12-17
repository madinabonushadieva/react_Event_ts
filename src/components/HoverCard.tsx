import { useState } from 'react'

function HoverCard() {
  const [hovered, setHovered] = useState<boolean>(false)

  function handleHover(e: React.MouseEvent<HTMLDivElement>) {
    setHovered(e.type === 'mouseenter')
  }

  return (
    <div className="card">
      <h3>6. Hover Card</h3>
      <div
        className={hovered ? 'product-card hovered' : 'product-card'}
        onMouseEnter={handleHover}
        onMouseLeave={handleHover}
      >
        <h4>Simsiz quloqchin</h4>
        <p className="price">450 000 so'm</p>
        <div className="slot">
          {hovered && <button>Savatga qo'shish</button>}
        </div>
      </div>
    </div>
  )
}

export default HoverCard
