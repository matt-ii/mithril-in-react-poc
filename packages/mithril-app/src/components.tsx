/** @jsx m */
import m from 'mithril'
import MithrilTsxComponent from './MithrilTsxComponent'

export interface HelloProps {
  name?: string
}

export class Hello extends MithrilTsxComponent<HelloProps> {
  view(vnode: m.Vnode<HelloProps, this>) {
    const name = vnode.attrs.name || 'World'
    return (
      <div style={{ padding: '20px', border: '2px solid #4CAF50', borderRadius: '8px' }}>
        <h1 style={{ color: '#4CAF50' }}>Hello from Mithril!</h1>
        <p>Greeting: {name}</p>
      </div>
    )
  }
}

export interface CounterProps {
  count?: number
  onCountChange?: (newCount: number) => void
}

export class Counter extends MithrilTsxComponent<CounterProps> {
  view(vnode: m.Vnode<CounterProps, this>) {
    const count = vnode.attrs.count ?? 0
    const onCountChange = vnode.attrs.onCountChange
    
    return (
      <div style={{ padding: '20px', border: '2px solid #2196F3', borderRadius: '8px', marginTop: '20px' }}>
        <h2 style={{ color: '#2196F3' }}>Mithril Counter</h2>
        <p>Count: {count}</p>
        <button 
          onclick={() => { 
            if (onCountChange) {
              onCountChange(count + 1)
            }
          }}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', marginRight: '10px' }}
        >
          Increment
        </button>
        <button 
          onclick={() => { 
            if (onCountChange) {
              onCountChange(count - 1)
            }
          }}
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Decrement
        </button>
      </div>
    )
  }
}

// Nested component example using JSX tag syntax
export interface NestedDemoProps {
  title?: string
  initialCount?: number
}

export class NestedDemo extends MithrilTsxComponent<NestedDemoProps> {
  private count = 0

  oninit(vnode: m.Vnode<NestedDemoProps, this>) {
    this.count = vnode.attrs.initialCount ?? 0
  }

  view(vnode: m.Vnode<NestedDemoProps, this>) {
    const title = vnode.attrs.title || 'Nested Component Demo'
    
    return (
      <div style={{ padding: '20px', border: '3px solid #9C27B0', borderRadius: '8px', marginTop: '20px' }}>
        <h2 style={{ color: '#9C27B0' }}>{title}</h2>
        <p style={{ fontStyle: 'italic' }}>✨ Using JSX tag syntax for nested Mithril components!</p>
        
        <h3 style={{ fontSize: '14px', marginTop: '15px' }}>Nested with &lt;ComponentName /&gt; syntax:</h3>
        <Hello name={`JSX Tag Style (Count: ${this.count})`} />
        
        <Counter 
          count={this.count}
          onCountChange={(newCount) => {
            this.count = newCount
          }}
        />
        
        <p style={{ marginTop: '10px', color: '#666', fontWeight: 'bold' }}>
          ✓ Full JSX tag syntax working!
        </p>
      </div>
    )
  }
}

export function mountComponent(element: Element, component: m.ComponentTypes, attrs?: any) {
  m.mount(element, {
    view: () => m(component, attrs)
  })
}

export function unmountComponent(element: Element) {
  m.mount(element, null)
}
