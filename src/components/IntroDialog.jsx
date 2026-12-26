import { useEffect, useRef, useState } from 'react'
import { Close, Play } from './Icons'

export default function IntroDialog() {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  useEffect(() => {
    if (open) dialog.current?.showModal()
  }, [open])
  return (
    <>
      <button type="button" className="btn btn-big" onClick={() => setOpen(true)}><Play size={18} />Play the intro</button>
      {open && (
        <dialog ref={dialog} className="intro" aria-label="Thumping Pistons intro" onClose={() => setOpen(false)} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
          <video src={`${import.meta.env.BASE_URL}media/thumping-pistons-intro.mp4`} autoPlay controls playsInline />
          <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialog.current.close()}><Close /></button>
        </dialog>
      )}
    </>
  )
}
