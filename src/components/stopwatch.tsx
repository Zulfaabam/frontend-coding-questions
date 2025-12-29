import React, { useRef, useState } from 'react'

function Stopwatch() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const intervalRef = useRef<number | null>(null)

  function start() {
    if (intervalRef.current) return

    setIsRunning(true)

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1)
    }, 1000)
  }

  function stop() {
    setIsRunning(false)

    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  function reset() {
    setIsRunning(false)
    setTime(0)
  }

  return (
    <div className='flex gap-2 items-center'>
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md'
        onClick={start}
        disabled={isRunning}
      >
        Start
      </button>
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md'
        onClick={stop}
        disabled={!isRunning}
      >
        Stop
      </button>
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md'
        onClick={reset}
      >
        Reset
      </button>
      <div>
        {Math.floor(time / 3600)
          .toString()
          .padStart(2, '0')}
        :{(Math.floor(time / 60) % 60).toString().padStart(2, '0')}:
        {(time % 60).toString().padStart(2, '0')}
      </div>
    </div>
  )
}

export default Stopwatch
