import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')

  useEffect(() => {
    async function load() {
      try {
        const bust = Date.now().toString()
        const res = await fetch(`/data.json?t=${bust}`, { cache: 'no-store' })
        const data = await res.json()
        setItems(data)
      } catch (err) {
        // In a real app, report error to monitoring
        console.error('Failed to load data.json', err)
      }
    }
    load()
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category)))
    return ['All', ...unique]
  }, [items])

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return items
    return items.filter((i) => i.category === selectedCategory)
  }, [items, selectedCategory])

  return (
    <>
      <Header />
      <main className="page-container">
        <section className="controls-row">
          <div className="control">
            <label htmlFor="category">篩選類別</label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="list-container">
          <div className="list-header" role="row">
            <div className="col col--name" role="columnheader">名稱</div>
            <div className="col col--category" role="columnheader">類別</div>
          </div>
          <div className="list-body" role="rowgroup">
            {filteredItems.map((item) => (
              <div key={item.id} className="list-row" role="row">
                <div className="col col--name" role="cell">{item.name}</div>
                <div className="col col--category" role="cell">{item.category}</div>
              </div>
            ))}
            {filteredItems.length === 0 && (
              <div className="list-empty">沒有符合條件的資料</div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}

export default App
