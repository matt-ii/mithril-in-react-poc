import { useState } from 'react'
import { MithrilWrapper } from './MithrilWrapper'
import { Hello, Counter, NestedDemo } from 'mithril-app'
import './App.css'

function App() {
  const [name, setName] = useState('React User')
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header>
        <h1>React ↔ Mithril Integration</h1>
        <p>Two-way data binding demo</p>
      </header>
      
      <section className="react-section">
        <h2>⚛️ React State</h2>
        
        <div className="control-group">
          <label htmlFor="name-input">Name:</label>
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        
        <div className="control-group">
          <label htmlFor="count-input">Count:</label>
          <input
            id="count-input"
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </div>
        
        <div className="state-display">
          name = "{name}", count = {count}
        </div>
      </section>

      <section className="mithril-section">
        <h2>🔷 Mithril Components</h2>
        
        <div className="component-demo">
          <h3>Hello (One-way)</h3>
          <MithrilWrapper component={Hello} attrs={{ name }} />
        </div>
        
        <div className="component-demo">
          <h3>Counter (Two-way)</h3>
          <MithrilWrapper 
            component={Counter} 
            attrs={{ count, onCountChange: setCount }} 
          />
        </div>
        
        <div className="component-demo">
          <h3>Nested Components</h3>
          <MithrilWrapper 
            component={NestedDemo} 
            attrs={{ title: 'JSX Nesting Demo', initialCount: 100 }} 
          />
        </div>
      </section>
    </div>
  )
}

export default App
