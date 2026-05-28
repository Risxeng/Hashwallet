export default function PinModal({
  open,
  title,
  sub,
  pinBuffer,
  pinError,
  pinShake,
  onClose,
  onPinInput,
  onPinDelete,
}) {
  if (!open) return null

  return (
    <div className="modal-overlay">
      <div className={`modal${pinShake ? ' pin-shake' : ''}`}>
        <button type="button" className="modal-close" onClick={onClose}>
          ✕
        </button>
        <div className="modal-title">{title}</div>
        <div className="modal-sub">{sub}</div>
        <div className="pin-dots">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`pin-dot${i < pinBuffer.length ? ' filled' : ''}`} />
          ))}
        </div>
        <div className="modal-error">{pinError}</div>
        <div className="pin-pad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button key={d} type="button" className="pin-key" onClick={() => onPinInput(d)}>
              {d}
            </button>
          ))}
          <button type="button" className="pin-key empty" tabIndex={-1} aria-hidden />
          <button type="button" className="pin-key" onClick={() => onPinInput('0')}>
            0
          </button>
          <button type="button" className="pin-key del" onClick={onPinDelete}>
            ⌫
          </button>
        </div>
      </div>
    </div>
  )
}
