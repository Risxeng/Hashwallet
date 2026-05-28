function SolanaBadgeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 128 128" fill="none">
      <circle cx="64" cy="64" r="64" fill="#9945FF" />
      <path d="M31 86h66l-16 12H31V86zM31 58h66l-16 12H31V58zM47 30h50l-16 12H31l16-12z" fill="white" />
    </svg>
  )
}

function EthereumBadgeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 128 128" fill="none">
      <circle cx="64" cy="64" r="64" fill="#627EEA" />
      <path d="M64 18v34l29 13L64 18z" fill="white" fillOpacity=".6" />
      <path d="M64 18L35 65l29-13V18z" fill="white" />
      <path d="M64 88v22l29-40L64 88z" fill="white" fillOpacity=".6" />
      <path d="M64 110V88L35 70l29 40z" fill="white" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  )
}

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    )
  }
  return (
    <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default function WalletCard({
  wallet,
  currentChain,
  isCollapsed,
  isPrivVis,
  onToggleCard,
  onTogglePriv,
  onRemove,
  onCopyKey,
}) {
  const badgeClass = currentChain === 'solana' ? 'badge-sol' : 'badge-eth'
  const badgeLabel = currentChain === 'solana' ? 'Solana' : 'Ethereum'
  const chainIcon = currentChain === 'solana' ? <SolanaBadgeIcon /> : <EthereumBadgeIcon />

  return (
    <div className="wallet-card" id={`wallet-${wallet.idx}`}>
      <div
        className={`wallet-card-header${isCollapsed ? ' collapsed' : ''}`}
        onClick={() => onToggleCard(wallet.idx)}
        onKeyDown={(e) => e.key === 'Enter' && onToggleCard(wallet.idx)}
        role="button"
        tabIndex={0}
      >
        <div className="wallet-index">
          <span className={`wallet-chain-badge ${badgeClass}`}>
            {chainIcon} {badgeLabel}
          </span>
          Account {wallet.idx + 1}
        </div>
        <div className="wallet-card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="icon-btn chevron-btn"
            title={isCollapsed ? 'Expand' : 'Collapse'}
            onClick={() => onToggleCard(wallet.idx)}
          >
            <svg
              className={`chevron-icon${isCollapsed ? '' : ' open'}`}
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn danger"
            title="Remove"
            onClick={() => onRemove(wallet.idx)}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`wallet-card-body${isCollapsed ? ' hidden' : ''}`} id={`card-body-${wallet.idx}`}>
        <div className="key-row">
          <div className="key-label">Public Key / Address</div>
          <div className="key-value-wrap">
            <span className="key-value">{wallet.publicKey}</span>
            <button
              type="button"
              className="icon-btn"
              title="Copy"
              onClick={() => onCopyKey(wallet.publicKey, 'Public key')}
            >
              <CopyIcon />
            </button>
          </div>
        </div>
        <div className="key-row">
          <div className="key-label">Private Key</div>
          <div className="key-value-wrap">
            <span className={`key-value${isPrivVis ? '' : ' blurred'}`}>{wallet.privateKey}</span>
            <button
              type="button"
              className="icon-btn"
              title={isPrivVis ? 'Hide' : 'Reveal'}
              onClick={() => onTogglePriv(wallet.idx)}
            >
              <EyeIcon visible={isPrivVis} />
            </button>
            <button
              type="button"
              className="icon-btn"
              title="Copy"
              onClick={() => onCopyKey(wallet.privateKey, 'Private key')}
            >
              <CopyIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
