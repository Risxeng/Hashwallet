import WalletCard from './WalletCard'

function WarningIcon() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

export default function WalletSection({
  visible,
  currentChain,
  mnemonic,
  mnemonicInput,
  showMnemonic,
  phraseLength,
  wallets,
  walletCollapsed,
  walletPrivVisible,
  onToggleChain,
  onMnemonicInputChange,
  onPhraseLength,
  onGenerateWallet,
  onImportFromPhrase,
  onToggleMnemonic,
  onCopyMnemonic,
  onAddWallet,
  onToggleCard,
  onTogglePriv,
  onRemoveWallet,
  onCopyKey,
}) {
  const mnemonicWords = mnemonic ? mnemonic.split(' ') : []
  const showMnemonicBox = mnemonicWords.length > 0
  const showImportBtn = mnemonicInput.trim().length > 0
  const gridCols = mnemonicWords.length === 24 ? 'repeat(6, 1fr)' : 'repeat(4, 1fr)'

  return (
    <section className={`wallet-section${visible ? ' visible' : ''}`}>
      <div className="warning-banner-wrap">
        <div className="warning-banner">
          <WarningIcon />
          Your keys stay yours. No data leaves your device.
        </div>
      </div>

      <div className="section-header">
        <span className="section-title">Recovery Phrase</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleChain}>
          ⇄ Switch Chain
        </button>
      </div>

      <textarea
        className="mnemonic-textarea"
        placeholder="Enter an existing 12 or 24-word seed phrase, or generate one using the options below…"
        value={mnemonicInput}
        onChange={(e) => onMnemonicInputChange(e.target.value)}
      />

      <div className="phrase-toggle-wrap">
        <span className="phrase-toggle-label">Phrase length:</span>
        <div className="phrase-toggle">
          <button
            type="button"
            className={`phrase-opt${phraseLength === 12 ? ' active' : ''}`}
            onClick={() => onPhraseLength(12)}
          >
            12 words
          </button>
          <button
            type="button"
            className={`phrase-opt${phraseLength === 24 ? ' active' : ''}`}
            onClick={() => onPhraseLength(24)}
          >
            24 words
          </button>
        </div>
      </div>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={onGenerateWallet}>
          ＋ Generate New Wallet
        </button>
        {showImportBtn && (
          <button type="button" className="btn btn-secondary" onClick={onImportFromPhrase}>
            ↓ Import Phrase
          </button>
        )}
      </div>

      {showMnemonicBox && (
        <div className="mnemonic-box">
          <div className="mnemonic-grid" style={{ gridTemplateColumns: gridCols }}>
            {mnemonicWords.map((word, i) => (
              <div key={i} className={`mnemonic-word${showMnemonic ? '' : ' blurred'}`}>
                <span className="word-num">{i + 1}</span>
                <span className="word-text">{word}</span>
              </div>
            ))}
          </div>
          <div className="mnemonic-actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleMnemonic}>
              {showMnemonic ? '🙈 Hide Phrase' : '👁 Show Phrase'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onCopyMnemonic}>
              ⎘ Copy Phrase
            </button>
            <span className="never-share-box">
              <WarningIcon />
              Never share this
            </span>
          </div>
        </div>
      )}

      {mnemonic && (
        <div className="wallets-header">
          <span className="section-title">
            Wallets ({wallets.length})
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onAddWallet}>
            ＋ Add Account
          </button>
        </div>
      )}

      <div className="wallets-list">
        {wallets.map((w) => (
          <WalletCard
            key={w.idx}
            wallet={w}
            currentChain={currentChain}
            isCollapsed={!!walletCollapsed[w.idx]}
            isPrivVis={!!walletPrivVisible[w.idx]}
            onToggleCard={onToggleCard}
            onTogglePriv={onTogglePriv}
            onRemove={onRemoveWallet}
            onCopyKey={onCopyKey}
          />
        ))}
      </div>

      {wallets.length === 0 && visible && (
        <div className="empty-state">
          <span>🔑</span>
          Generate a new wallet or import a seed phrase to get started.
        </div>
      )}

      <hr className="divider" />

      <footer>
        Running locally in your browser. Keys are never transmitted.
        <em> HashWallet</em>
      </footer>
    </section>
  )
}
