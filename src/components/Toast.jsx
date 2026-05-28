export default function Toast({ show, msg, icon }) {
  return (
    <div className={`toast${show ? ' show' : ''}`}>
      <span>{icon}</span>
      <span>{msg}</span>
    </div>
  )
}
