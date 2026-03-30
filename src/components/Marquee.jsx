import '../styles/marquee.css'

const ITEMS = ['Trending Now', 'Curated For You', 'Editor Picks', 'New Arrivals', 'Top Creators', 'Most Loved', 'Staff Favorites', 'Just Dropped']

export default function Marquee() {
  const content = ITEMS.map((text, i) => (
    <span key={i} className="marquee__item">
      {text}
      <span className="marquee__separator" aria-hidden="true">&#x2022;</span>
    </span>
  ))

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <div className="marquee__content">{content}</div>
        <div className="marquee__content">{content}</div>
      </div>
    </div>
  )
}
