import './App.css'

function App() {
  return (
    <main className="page">
      <div className="bench">
        <article className="teacher-card">
          <img className="teacher-card__photo" src="/teacher.jpg" alt="" />
          <div className="teacher-card__body">
            <h2 className="teacher-card__name">Maya Okafor</h2>
            <p className="teacher-card__skill">Piano, beginner to grade 5</p>
            <p className="teacher-card__rating">4.9 from 38 reviews</p>
            <p className="teacher-card__price">$45 per lesson</p>
            <button type="button" className="teacher-card__action">
              See open times
            </button>
          </div>
        </article>

        <article className="teacher-card">
          <div className="teacher-card__photo teacher-card__photo--empty" aria-hidden="true">
            AK
          </div>
          <div className="teacher-card__body">
            <h2 className="teacher-card__name">Anastasiya Krishnamurthyvenkataraman</h2>
            <p className="teacher-card__skill">Classical guitar, flamenco and music theory for adults</p>
            <p className="teacher-card__rating">4.7 from 112 reviews</p>
            <p className="teacher-card__price">$60 per lesson</p>
            <button type="button" className="teacher-card__action">
              See open times
            </button>
          </div>
        </article>

        <article className="teacher-card">
          <img className="teacher-card__photo" src="/teacher.jpg" alt="" />
          <div className="teacher-card__body">
            <h2 className="teacher-card__name">Tomás Reyes</h2>
            <p className="teacher-card__skill">Drums, all levels</p>
            <p className="teacher-card__rating">0 reviews</p>
            <p className="teacher-card__price">$40 per lesson</p>
            <button type="button" className="teacher-card__action">
              See open times
            </button>
          </div>
        </article>
      </div>
    </main>
  )
}

export default App
