import { useState } from 'react'

function PhoneInput() {
  const [phone, setPhone] = useState<string>('')

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const isDigit = /^[0-9]$/.test(e.key)
    const isAllowedKey = e.key === 'Backspace' || e.key === 'Tab'

    if (!isDigit && !isAllowedKey) {
      e.preventDefault()
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Paste yoki boshqa yo'l bilan kirgan raqam bo'lmagan belgilarni olib tashlaydi
    setPhone(e.target.value.replace(/\D/g, ''))
  }

  return (
    <div className="card">
      <h3>8. Faqat raqam</h3>
      <input
        type="text"
        placeholder="Telefon raqam"
        value={phone}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  )
}

export default PhoneInput
