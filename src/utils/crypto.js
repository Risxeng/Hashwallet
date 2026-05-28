import { ethers } from 'ethers'

export async function generateMnemonic(phraseLength) {
  if (phraseLength === 24) {
    const entropy = ethers.randomBytes(32)
    const mn = ethers.Mnemonic.fromEntropy(entropy)
    return mn.phrase
  }
  const hdw = ethers.HDNodeWallet.createRandom()
  return hdw.mnemonic.phrase
}

export async function deriveEthWallet(phrase, index) {
  const idx = parseInt(index, 10)
  if (isNaN(idx) || idx < 0) throw new Error('Invalid wallet index: ' + index)

  // ethers v6: fromPhrase() defaults to m/44'/60'/0'/0/0 — use full path at creation
  const path = `m/44'/60'/0'/0/${idx}`
  const wallet = ethers.HDNodeWallet.fromPhrase(phrase, null, path)
  return { publicKey: wallet.address, privateKey: wallet.privateKey }
}

export async function deriveSolWallet(phrase, index) {
  const idx = parseInt(index, 10)
  if (isNaN(idx) || idx < 0) throw new Error('Invalid wallet index: ' + index)

  const path = `m/44'/501'/0'/0'/${idx}`
  const wallet = ethers.HDNodeWallet.fromPhrase(phrase, null, path)
  const privHex = wallet.privateKey.slice(2)
  const pubHex = wallet.publicKey.slice(4, 68)
  return {
    publicKey: hexToBase58(pubHex),
    privateKey: hexToBase58(privHex),
  }
}

export function hexToBase58(hex) {
  const AB = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
  if (!hex || hex.length === 0) return ''
  const bytes = []
  for (let i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.substr(i, 2), 16))
  let x = BigInt('0x' + hex)
  let r = ''
  while (x > 0n) {
    r = AB[Number(x % 58n)] + r
    x = x / 58n
  }
  for (const b of bytes) {
    if (b !== 0) break
    r = '1' + r
  }
  return r
}

export function validateMnemonic(phrase) {
  ethers.Mnemonic.fromPhrase(phrase)
}
