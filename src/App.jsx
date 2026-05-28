import Header from './components/Header'
import ChainSection from './components/ChainSection'
import WalletSection from './components/WalletSection'
import Toast from './components/Toast'
import PinModal from './components/PinModal'
import { useHashWallet } from './hooks/useHashWallet'

function App() {
  const wallet = useHashWallet()

  return (
    <>
      <div className="container">
        <Header />
        <ChainSection currentChain={wallet.currentChain} onSelectChain={wallet.selectChain} />
        <WalletSection
          visible={!!wallet.currentChain}
          currentChain={wallet.currentChain}
          mnemonic={wallet.mnemonic}
          mnemonicInput={wallet.mnemonicInput}
          showMnemonic={wallet.showMnemonic}
          phraseLength={wallet.phraseLength}
          wallets={wallet.wallets}
          walletCollapsed={wallet.walletCollapsed}
          walletPrivVisible={wallet.walletPrivVisible}
          onToggleChain={wallet.toggleChain}
          onMnemonicInputChange={wallet.handleMnemonicInputChange}
          onPhraseLength={wallet.handlePhraseLength}
          onGenerateWallet={wallet.generateWallet}
          onImportFromPhrase={wallet.importFromPhrase}
          onToggleMnemonic={wallet.toggleMnemonicVisibility}
          onCopyMnemonic={wallet.copyMnemonic}
          onAddWallet={wallet.addWallet}
          onToggleCard={wallet.toggleCard}
          onTogglePriv={wallet.togglePriv}
          onRemoveWallet={wallet.removeWallet}
          onCopyKey={wallet.copyKey}
        />
      </div>

      <Toast show={wallet.toast.show} msg={wallet.toast.msg} icon={wallet.toast.icon} />

      <PinModal
        open={wallet.pinModalOpen}
        title={wallet.pinTitle}
        sub={wallet.pinSub}
        pinBuffer={wallet.pinBuffer}
        pinError={wallet.pinError}
        pinShake={wallet.pinShake}
        onClose={wallet.closePin}
        onPinInput={wallet.pinInput}
        onPinDelete={wallet.pinDelete}
      />
    </>
  )
}

export default App
