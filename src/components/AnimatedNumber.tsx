import { useMotionValueEvent, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Props {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
}

export function AnimatedNumber({ value, prefix = '', suffix = '', decimals = 0 }: Props) {
  const spring = useSpring(value, { stiffness: 140, damping: 24 })
  const [text, setText] = useState(() => value.toFixed(decimals))

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  useMotionValueEvent(spring, 'change', (v) => {
    setText(v.toFixed(decimals))
  })

  return (
    <span className="font-semibold tracking-tight text-dnx-text tabular-nums">
      {prefix}
      {text}
      {suffix}
    </span>
  )
}
