function SolanaLogo() {
  return (
    <svg className="chain-logo" viewBox="0 0 128 128" fill="none">
      <circle cx="64" cy="64" r="64" fill="#9945FF" />
      <path d="M31 86h66l-16 12H31V86zM31 58h66l-16 12H31V58zM47 30h50l-16 12H31l16-12z" fill="white" />
    </svg>
  )
}

function EthereumLogo() {
  return (
    <svg className="chain-logo" viewBox="0 0 128 128" fill="none">
      <circle cx="64" cy="64" r="64" fill="#627EEA" />
      <path d="M64 18v34l29 13L64 18z" fill="white" fillOpacity=".6" />
      <path d="M64 18L35 65l29-13V18z" fill="white" />
      <path d="M64 88v22l29-40L64 88z" fill="white" fillOpacity=".6" />
      <path d="M64 110V88L35 70l29 40z" fill="white" />
      <path d="M64 82l29-17-29-13v30z" fill="white" fillOpacity=".2" />
      <path d="M35 65l29 17V52L35 65z" fill="white" fillOpacity=".6" />
    </svg>
  )
}

export default function ChainSection({ currentChain, onSelectChain }) {
  return (
    <section className="chain-section">
      <h1>
        Own your keys, <br />
        <em>Own your future.</em>
      </h1>
      <p>Power your crypto journey. Start with a blockchain.</p>
      <div className="chain-buttons">
        <button
          type="button"
          className={`chain-btn sol${currentChain === 'solana' ? ' selected' : ''}`}
          onClick={() => onSelectChain('solana')}
        >
          <SolanaLogo />
          Solana
        </button>
        <button
          type="button"
          className={`chain-btn eth${currentChain === 'ethereum' ? ' selected' : ''}`}
          onClick={() => onSelectChain('ethereum')}
        >
          <EthereumLogo />
          Ethereum
        </button>
      </div>
    </section>
  )
}
