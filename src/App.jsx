import React, {useState, useRef, useEffect} from 'react'

const FloatingHearts = ({count=12}) => {
  const hearts = Array.from({length: count}).map((_,i)=> (
    <div className="floating-heart" key={i} style={{"--i": i}} />
  ))
  return <div className="hearts-wrap">{hearts}</div>
}

function RoseRain({count=24}){
  const petals = Array.from({length: count}).map((_,i)=>{
    const left = Math.random() * 100
    const delay = Math.random() * 2
    const dur = 4 + Math.random() * 4
    const size = 14 + Math.random() * 22
    return (
      <span
        key={i}
        className="petal"
        style={{left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s`, fontSize: `${size}px`}}
      >🌹</span>
    )
  })
  return <div className="rose-rain" aria-hidden>{petals}</div>
}

export default function App(){
  const containerRef = useRef(null)
  const [noPos, setNoPos] = useState({left: '50%', top: '70%'});
  const [liked, setLiked] = useState(false);
  const [zigging, setZigging] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showRain, setShowRain] = useState(false);

  useEffect(()=>{
    moveNo()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function moveNo(){
    const container = containerRef.current
    if(!container) return
    const rect = container.getBoundingClientRect()
    const btnW = 150
    const btnH = 52
    const padding = 12
    const maxX = Math.max(0, rect.width - btnW - padding)
    const maxY = Math.max(0, rect.height - btnH - padding)
    const x = Math.random() * maxX + padding
    const y = Math.random() * maxY + padding
    setNoPos({left: x + 'px', top: y + 'px'})
  }

  function startZig(){
    if(zigging) return
    setZigging(true)
    setTimeout(()=> setZigging(false), 1200)
  }

  return (
    <div className="page">
      <FloatingHearts />

      <header className="hero" ref={containerRef}>
        <h1 className="title">Will you be my valentine?</h1>
        <p className="subtitle">You fill my heart with color and light.</p>

        <div className="teddy-row" aria-hidden>
          <svg viewBox="0 0 64 64" className="teddy">
            <g fill="#c48b6a">
              <circle cx="20" cy="18" r="8" />
              <circle cx="44" cy="18" r="8" />
              <path d="M12 28c0 10 20 20 20 20s20-10 20-20c0-6-4-10-10-10H22c-6 0-10 4-10 10z" />
            </g>
            <g fill="#fff">
              <circle cx="18" cy="16" r="2" />
              <circle cx="46" cy="16" r="2" />
            </g>
          </svg>

          <svg viewBox="0 0 64 64" className="teddy">
            <g fill="#d19b74">
              <circle cx="20" cy="18" r="8" />
              <circle cx="44" cy="18" r="8" />
              <path d="M12 28c0 10 20 20 20 20s20-10 20-20c0-6-4-10-10-10H22c-6 0-10 4-10 10z" />
            </g>
            <g fill="#fff">
              <circle cx="18" cy="16" r="2" />
              <circle cx="46" cy="16" r="2" />
            </g>
          </svg>
        </div>

        <div className="actions">
          <button
            className="btn yes-btn"
            onClick={()=>{ setLiked(true); setModalOpen(true); setShowRain(true); setTimeout(()=>setShowRain(false),7000); setTimeout(()=>setModalOpen(false),5000) }}
          >
            Yes ❤️
          </button>

          <button
            className={`btn no-btn ${zigging? 'zig':''}`}
            style={{position:'absolute', left:noPos.left, top:noPos.top}}
            onMouseEnter={()=>{ startZig(); moveNo() }}
            onClick={(e)=>{ e.preventDefault(); startZig(); moveNo() }}
            aria-label="No button"
          >
            No 😅
          </button>
        </div>
      </header>

      {modalOpen && (
        <div className="modal-backdrop" onClick={()=>setModalOpen(false)}>
          <div className="modal" onClick={(e)=>e.stopPropagation()} role="dialog" aria-modal="true">
            <h2>Omg! Love you bbe😭</h2>
            <p className="modal-msg">I promise to make every moment with you as special as this 💘</p>
             
          </div>
        </div>
      )}

      {showRain && <RoseRain count={30} />}

      <footer className="footer">Made with ❤️</footer>
    </div>
  )
}
