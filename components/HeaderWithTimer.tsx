"use client"

import { useEffect, useState } from "react"
import Star from "./Star"

export default function HeaderWithTimer() {
  const [secondsLeft, setSecondsLeft] = useState(120);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return

    const interval = setInterval(() => {
      setSecondsLeft(prev => Math.max(prev - 1, 0))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let flashInterval: NodeJS.Timeout | null = null
    if (secondsLeft <= 30 && secondsLeft > 0) {
      flashInterval = setInterval(() => setFlash(prev => !prev), 500)
    } else {
      setFlash(false)
    }
    return () => { flashInterval && clearInterval(flashInterval) }
  }, [secondsLeft])

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

  const timeUp = secondsLeft === 0

  const timerColor = timeUp
    ? "text-white"
    : flash
      ? "text-red-500"
      : "text-amber-400"

  const starColor = timeUp
    ? "fill-white"
    : secondsLeft <= 30
      ? "fill-red-500"
      : "fill-amber-400"

  return (
    <span className="
      sticky bg-emerald-800 top-0 z-50 
      h-16 w-full flex flex-col items-center 
      justify-center text-xl font-semibold
    ">
      <div className="text-white">Успейте открыть пробную неделю</div>
      <div className="flex items-center gap-2 mt-1">
        <Star className={timerColor} />
        <div className={`${timerColor}`}>
          {formattedTime}
        </div>
        <Star className={timerColor} />
      </div>
    </span>
  )
}
