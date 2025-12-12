/** @jsx m */
import m from 'mithril'
import MithrilTsxComponent from './MithrilTsxComponent'
import { Hello, Counter } from './components.tsx'

class App extends MithrilTsxComponent {
  private count = 0
  
  view() {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Mithril App (Standalone)</h1>
        <Hello name="Mithril Developer" />
        <Counter 
          count={this.count} 
          onCountChange={(newCount) => {
            this.count = newCount
          }}
        />
      </div>
    )
  }
}

m.mount(document.getElementById('app')!, App)
