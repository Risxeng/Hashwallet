import { useCallback, useRef, useState } from 'react'
import {
  deriveEthWallet,
  deriveSolWallet,
  generateMnemonic,
  validateMnemonic,
} from '../utils/crypto'

export function useHashWallet() {
  const [currentChain, setCurrentChain] = useState(null)
  const [mnemonic, setMnemonic] = useState('')
  const [mnemonicInput, setMnemonicInput] = useState('')
  const [wallets, setWallets] = useState([])
  const [showMnemonic, setShowMnemonic] = useState(false)
  const [walletPins, setWalletPins] = useState({})
  const [walletPrivVisible, setWalletPrivVisible] = useState({})
  const [walletCollapsed, setWalletCollapsed] = useState({})
  const [walletIndex, setWalletIndex] = useState(0)
  const [phraseLength, setPhraseLength] = useState(12)

  const [toast, setToast] = useState({ show: false, msg: '', icon: '✓' })
  const toastTimer = useRef(null)

  const [pinModalOpen, setPinModalOpen] = useState(false)
  const [pinMode, setPinMode] = useState(null)
  const [pinTarget, setPinTarget] = useState(null)
  const [pinBuffer, setPinBuffer] = useState('')
  const [pinSetFirst, setPinSetFirst] = useState('')
  const [pinError, setPinError] = useState('')
  const [pinTitle, setPinTitle] = useState('Set a 4-digit PIN')
  const [pinSub, setPinSub] = useState('This PIN protects your private key.')
  const [pinShake, setPinShake] = useState(false)

  const pinSetFirstRef = useRef('')
  const pinModeRef = useRef(null)
  const pinTargetRef = useRef(null)

  const showToast = useCallback((msg, icon = '✓') => {
    setToast({ show: true, msg, icon })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => {
      setToast((t) => ({ ...t, show: false }))
    }, 2200)
  }, [])

  const resetWalletState = useCallback(() => {
    setWallets([])
    setWalletIndex(0)
    setWalletPins({})
    setWalletPrivVisible({})
    setWalletCollapsed({})
    setShowMnemonic(false)
  }, [])

  const selectChain = useCallback(
    (chain) => {
      setCurrentChain(chain)
      resetWalletState()
    },
    [resetWalletState],
  )

  const toggleChain = useCallback(() => {
    if (wallets.length > 0 && !confirm('Switching chains will clear all wallets. Continue?')) {
      return
    }
    setMnemonic('')
    setMnemonicInput('')
    resetWalletState()
    setCurrentChain((c) => (c === 'solana' ? 'ethereum' : 'solana'))
  }, [wallets.length, resetWalletState])

  const handlePhraseLength = useCallback(
    (len) => {
      setPhraseLength(len)
      if (mnemonic) {
        showToast('Length changed — click Generate for new phrase', '⚠')
      }
    },
    [mnemonic, showToast],
  )

  const handleMnemonicInputChange = useCallback((val) => {
    setMnemonicInput(val)
  }, [])

  const toggleMnemonicVisibility = useCallback(() => {
    setShowMnemonic((v) => !v)
  }, [])

  const copyMnemonic = useCallback(() => {
    navigator.clipboard.writeText(mnemonic).then(() => showToast('Seed phrase copied', '⚠'))
  }, [mnemonic, showToast])

  const copyKey = useCallback(
    (val, label) => {
      navigator.clipboard.writeText(val).then(() => showToast(`${label} copied`, '⎘'))
    },
    [showToast],
  )

  const doAddWallet = useCallback(
    async (idx, chain, phrase) => {
      const safeIdx = parseInt(idx, 10)
      if (isNaN(safeIdx)) {
        showToast('Invalid wallet index', '✕')
        return
      }

      let keys
      try {
        keys =
          chain === 'solana'
            ? await deriveSolWallet(phrase, safeIdx)
            : await deriveEthWallet(phrase, safeIdx)
      } catch (e) {
        console.error('Derivation error:', e)
        const msg = e?.code === 'INVALID_ARGUMENT' ? 'Could not derive wallet keys' : e?.message || 'Derivation failed'
        showToast(msg, '✕')
        return
      }

      setWallets((prev) => [...prev, { idx: safeIdx, ...keys }])
      setWalletCollapsed((prev) => ({ ...prev, [safeIdx]: false }))
      setWalletPrivVisible((prev) => ({ ...prev, [safeIdx]: false }))
      setWalletIndex(safeIdx + 1)
      showToast(`Account ${safeIdx + 1} added`, '✓')
    },
    [showToast],
  )

  const openPinSet = useCallback((targetIdx) => {
    const target = parseInt(targetIdx, 10)
    pinModeRef.current = 'set'
    pinTargetRef.current = target
    pinSetFirstRef.current = ''
    setPinMode('set')
    setPinTarget(target)
    setPinBuffer('')
    setPinSetFirst('')
    setPinTitle('Set a 4-digit PIN')
    setPinSub('This PIN will protect your private key.')
    setPinError('')
    setPinModalOpen(true)
  }, [])

  const openPinVerify = useCallback((targetIdx) => {
    const target = parseInt(targetIdx, 10)
    pinModeRef.current = 'verify'
    pinTargetRef.current = target
    setPinMode('verify')
    setPinTarget(target)
    setPinBuffer('')
    setPinTitle('Enter your PIN')
    setPinSub('Enter the 4-digit PIN to reveal the private key.')
    setPinError('')
    setPinModalOpen(true)
  }, [])

  const closePin = useCallback(() => {
    pinModeRef.current = null
    pinTargetRef.current = null
    pinSetFirstRef.current = ''
    setPinModalOpen(false)
    setPinBuffer('')
    setPinMode(null)
    setPinTarget(null)
    setPinSetFirst('')
  }, [])

  const shakePinBox = useCallback(() => {
    setPinShake(true)
    setTimeout(() => setPinShake(false), 350)
  }, [])

  const handlePinComplete = useCallback(
    async (bufferOverride) => {
      const buf = bufferOverride ?? pinBuffer
      const mode = pinModeRef.current
      const target = pinTargetRef.current

      if (mode === 'set') {
        if (!pinSetFirstRef.current) {
          pinSetFirstRef.current = buf
          setPinSetFirst(buf)
          setPinBuffer('')
          setPinTitle('Confirm your PIN')
          setPinSub('Enter the same PIN again to confirm.')
        } else if (buf === pinSetFirstRef.current) {
          setWalletPins((prev) => ({ ...prev, [target]: buf }))
          closePin()
          await doAddWallet(target, currentChain, mnemonic)
        } else {
          shakePinBox()
          setPinError('PINs do not match. Try again.')
          pinSetFirstRef.current = ''
          setPinSetFirst('')
          setPinBuffer('')
          setPinTitle('Set a 4-digit PIN')
          setPinSub('This PIN will protect your private key.')
        }
      } else if (mode === 'verify') {
        if (buf === walletPins[target]) {
          setWalletPrivVisible((prev) => ({ ...prev, [target]: true }))
          closePin()
        } else {
          shakePinBox()
          setPinError('Wrong PIN. Try again.')
          setPinBuffer('')
        }
      }
    },
    [pinBuffer, walletPins, currentChain, mnemonic, closePin, doAddWallet, shakePinBox],
  )

  const pinInput = useCallback(
    (digit) => {
      setPinBuffer((buf) => {
        if (buf.length >= 4) return buf
        const next = buf + digit
        setPinError('')
        if (next.length === 4) {
          setTimeout(() => handlePinComplete(next), 120)
        }
        return next
      })
    },
    [handlePinComplete],
  )

  const pinDelete = useCallback(() => {
    setPinBuffer((buf) => (buf.length === 0 ? buf : buf.slice(0, -1)))
    setPinError('')
  }, [])

  const generateWallet = useCallback(async () => {
    if (!currentChain) {
      showToast('Select a chain first', '⚠')
      return
    }
    const phrase = await generateMnemonic(phraseLength)
    setMnemonic(phrase)
    setMnemonicInput(phrase)
    setShowMnemonic(false)
    resetWalletState()
    openPinSet(0)
  }, [currentChain, phraseLength, showToast, resetWalletState, openPinSet])

  const importFromPhrase = useCallback(async () => {
    const val = mnemonicInput.trim()
    const words = val.split(/\s+/)
    if (words.length !== 12 && words.length !== 24) {
      showToast('Enter a 12 or 24 word phrase', '✕')
      return
    }
    try {
      validateMnemonic(val)
    } catch {
      showToast('Invalid mnemonic phrase', '✕')
      return
    }
    setMnemonic(val)
    setShowMnemonic(false)
    resetWalletState()
    openPinSet(0)
  }, [mnemonicInput, showToast, resetWalletState, openPinSet])

  const addWallet = useCallback(() => {
    if (!mnemonic) {
      showToast('Generate a wallet first', '⚠')
      return
    }
    openPinSet(walletIndex)
  }, [mnemonic, walletIndex, showToast, openPinSet])

  const toggleCard = useCallback((idx) => {
    setWalletCollapsed((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }, [])

  const togglePriv = useCallback(
    (idx) => {
      if (walletPrivVisible[idx]) {
        setWalletPrivVisible((prev) => ({ ...prev, [idx]: false }))
      } else {
        openPinVerify(idx)
      }
    },
    [walletPrivVisible, openPinVerify],
  )

  const removeWallet = useCallback(
    (idx) => {
      setWallets((prev) => prev.filter((w) => w.idx !== idx))
      setWalletPins((prev) => {
        const next = { ...prev }
        delete next[idx]
        return next
      })
      setWalletPrivVisible((prev) => {
        const next = { ...prev }
        delete next[idx]
        return next
      })
      setWalletCollapsed((prev) => {
        const next = { ...prev }
        delete next[idx]
        return next
      })
      showToast('Wallet removed', '✓')
    },
    [showToast],
  )

  return {
    currentChain,
    mnemonic,
    mnemonicInput,
    wallets,
    showMnemonic,
    walletPrivVisible,
    walletCollapsed,
    phraseLength,
    toast,
    pinModalOpen,
    pinBuffer,
    pinError,
    pinTitle,
    pinSub,
    pinShake,
    selectChain,
    toggleChain,
    handlePhraseLength,
    handleMnemonicInputChange,
    toggleMnemonicVisibility,
    copyMnemonic,
    copyKey,
    generateWallet,
    importFromPhrase,
    addWallet,
    toggleCard,
    togglePriv,
    removeWallet,
    closePin,
    pinInput,
    pinDelete,
  }
}
