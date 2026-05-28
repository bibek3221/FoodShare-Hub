import * as React from "react"
import { cn } from "./lib/utils"

const InputOTP = React.forwardRef(({ className, value, onChange, maxLength = 4, ...props }, ref) => {
  const [otp, setOTP] = React.useState(value || Array(maxLength).fill(""))
  const inputRefs = React.useRef([])

  React.useEffect(() => {
    if (onChange) {
      onChange(otp.join(""))
    }
  }, [otp, onChange])

  const handleChange = (index, digit) => {
    const newOTP = [...otp]
    newOTP[index] = digit
    setOTP(newOTP)

    // Move to next input if current field is filled
    if (digit !== "" && index < maxLength - 1) {
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1].focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text/plain").slice(0, maxLength)
    const newOTP = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      newOTP[i] = pastedData[i]
    }
    setOTP(newOTP)
  }

  return (
    <div {...props} ref={ref} className={cn("flex gap-2", className)}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          pattern="\d*"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="w-10 h-12 text-center text-2xl border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ))}
    </div>
  )
})
InputOTP.displayName = "InputOTP"

const InputOTPGroup = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center", className)} {...props} />
))
InputOTPGroup.displayName = "InputOTPGroup"

const InputOTPSlot = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative w-10 h-12 text-center text-2xl border rounded-md focus-within:border-blue-500",
      className
    )}
    {...props}
  >
    <input
      className="absolute inset-0 w-full h-full text-center text-2xl focus:outline-none"
      type="text"
      inputMode="numeric"
      pattern="\d*"
      maxLength={1}
    />
  </div>
))
InputOTPSlot.displayName = "InputOTPSlot"

export { InputOTP, InputOTPGroup, InputOTPSlot }

