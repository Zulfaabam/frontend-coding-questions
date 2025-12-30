import './App.css'
import Countdown from './components/countdown'
import InlineDivs from './components/inline-divs'
import Stopwatch from './components/stopwatch'
import { flattenArray } from './ts/flatten-array'
import { sumWithoutFor } from './ts/sum-number-without-for'

const QUESTIONS = [
  {
    id: 1,
    question:
      'Flatten an Array without Array.flat( Input: [1,2,3,[4,5,6,[7,8,[10,1 1]11,9]]] - Output: [1,2,3,4,5,6,7,8,10,11,9]',
    fn: JSON.stringify(flattenArray([1, 2, 3, [4, 5, 6, [7, 8, [10, 11], 9]]])),
  },
  {
    id: 2,
    question:
      'Find sum of numbers without a for loop. Input: [1, 2, 3, 4, 100] (Hint: reduce() / recursion)',
    fn: JSON.stringify(sumWithoutFor([1, 2, 3, 4, 100])),
  },
  {
    id: 3,
    question: 'Stopwatch Implementation (Start, Stop, Reset)',
    fn: <Stopwatch />,
  },
  {
    id: 4,
    question:
      'Inline 5 divs in a row without flex/margin, padding (Hint: display: inline-block)',
    fn: <InlineDivs />,
  },
  {
    id: 5,
    question: 'Countdown Implementation (Input, Start, Stop, Reset)',
    fn: <Countdown />,
  },
]

function App() {
  console.log()

  return (
    <div className='px-4 sm:px-0 max-w-5xl mx-auto py-8'>
      <h1 className='text-3xl font-medium'>Frontend Coding Questions</h1>
      <h2>Gathered by: Abam</h2>
      <div className='my-8 space-y-10'>
        {QUESTIONS.map((q) => (
          <div key={q.id} className=''>
            <p>
              {q.id}. {q.question}
            </p>
            <div className='mt-4 ml-4'>{q.fn}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
