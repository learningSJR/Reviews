import { useState } from 'react'
import './App.css'
import people from './data'
import { FaChevronRight, FaChevronLeft, FaQuoteRight } from 'react-icons/fa'
const App = () => {
  const [index, setIndex] = useState(0)
  const { name, job, image, text } = people[index]
  const nextPerson = () => {
    setIndex((prev) => (prev === people.length - 1 ? 0 : prev + 1))
  }
  const prevPerson = () => {
    setIndex((prev) => (prev === 0 ? people.length - 1 : prev - 1))
  }
  return (
    <main>
      <article className="review">
        <div className="img-container">
          <img src={image} alt={name} className="person-img" />
          <span className="quote-icon">
            <FaQuoteRight />
          </span>
        </div>
        <h4 className="author">{name}</h4>
        <p className="job">{job}</p>
        <p className="info">{text}</p>
        <div className="btn-container">
          <button
            type="button"
            className="prev-btn"
            disabled={index === 0}
            onClick={() => prevPerson()}
          >
            <FaChevronLeft
              color={index === 0 ? 'gray' : 'var(--primary-700)'}
            />
          </button>
          <button
            type="button"
            className="next-btn"
            disabled={index === people.length - 1}
            onClick={() => nextPerson()}
          >
            <FaChevronRight
              color={
                index === people.length - 1 ? 'gray' : 'var(--primary-700)'
              }
            />
          </button>
          {index === people.length - 1 ? 'Reached' : ''}
        </div>
      </article>
    </main>
  )
}
export default App
