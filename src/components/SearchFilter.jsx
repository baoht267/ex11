import { useMemo, useState } from 'react'
import '../styles/SearchFilter.css'

const products = [
  'Apple iPhone 15',
  'Samsung Galaxy S24',
  'Dell XPS 13',
  'MacBook Air',
  'Sony WH-1000XM5',
  'Logitech MX Master 3S',
  'Apple Watch Series 9',
  'Kindle Paperwhite',
]

function SearchFilter() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase()

    if (!keyword) {
      return products
    }

    return products.filter((product) => product.toLowerCase().includes(keyword))
  }, [searchTerm])

  return (
    <section className="panel">
      <div className="section-heading">
        <span className="eyebrow">Exercise 3</span>
        <h2>Search filter</h2>
      </div>

      <input
        type="text"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search products"
        aria-label="Search products"
      />

      <ul className="search-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <li key={product}>{product}</li>)
        ) : (
          <li className="empty">No matching products found</li>
        )}
      </ul>
    </section>
  )
}

export default SearchFilter
