import { useRef, useState } from 'react'

function Countdown() {
  const [time, setTime] = useState(0)
  const [inputTime, setInputTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const intervalRef = useRef<number | null>(null)

  function start() {
    if (time <= 0) return
    if (intervalRef.current) return

    setIsRunning(true)

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev - 1)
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
    setInputTime(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  return (
    <div className='flex gap-2 items-center'>
      <input
        className='border-slate-100 border w-32 rounded-md px-2 py-1'
        type='number'
        placeholder='seconds'
        value={inputTime}
        onChange={(e) => {
          setInputTime(parseInt(e.target.value))
          setTime(parseInt(e.target.value))
        }}
      />
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md cursor-pointer disabled:bg-slate-100/70'
        onClick={start}
        disabled={isRunning || time <= 0}
      >
        Start
      </button>
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md cursor-pointer disabled:bg-slate-100/70'
        onClick={stop}
        disabled={!isRunning}
      >
        Stop
      </button>
      <button
        className='bg-slate-100 text-slate-900 px-2 py-1 rounded-md cursor-pointer disabled:bg-slate-100/70'
        onClick={reset}
        disabled={time === 0 && !isRunning}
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

export default Countdown
