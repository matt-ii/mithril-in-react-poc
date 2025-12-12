# Sausage Services

A monorepo demonstrating React ↔ Mithril integration with TypeScript and JSX.

## Structure

- **mithril-app** - Mithril component library with JSX support
- **react-app** - React app consuming Mithril components

## Quick Start

```bash
# Install dependencies
npm install

# Build Mithril library
npm run build:mithril

# Run React app
npm run dev:react
```

## Available Scripts

- `npm run dev:react` - Start React app
- `npm run dev:mithril` - Start Mithril app standalone
- `npm run build:mithril` - Build Mithril library
- `npm run build:react` - Build React app
- `npm run build:all` - Build both packages

## Key Features

### JSX in Mithril

Components extend `MithrilTsxComponent<Props>` to enable JSX syntax:

```tsx
export class Counter extends MithrilTsxComponent<CounterProps> {
  view(vnode: m.Vnode<CounterProps, this>) {
    return (
      <div>
        <p>Count: {vnode.attrs.count}</p>
        <button onclick={() => /* ... */}>Increment</button>
      </div>
    )
  }
}
```

### Nested Components

Use JSX tag syntax for nested Mithril components:

```tsx
<div>
  <Hello name="World" />
  <Counter count={5} onCountChange={handleChange} />
</div>
```

### React Integration

The `MithrilWrapper` component embeds Mithril components in React:

```tsx
<MithrilWrapper 
  component={Counter} 
  attrs={{ count, onCountChange: setCount }} 
/>
```

### Two-Way Binding

Pass React state updaters as props for bidirectional data flow:

```tsx
const [count, setCount] = useState(0)

<MithrilWrapper 
  component={Counter} 
  attrs={{ count, onCountChange: setCount }} 
/>
```

## How It Works

1. `MithrilTsxComponent` base class with `__tsx_attrs` property enables TypeScript JSX recognition
2. TypeScript configured with `jsxFactory: "m"` transforms JSX to `m()` calls
3. Global JSX namespace defined in `jsx.d.ts` with `ElementAttributesProperty`
4. `MithrilWrapper` uses `m.mount()` to embed Mithril components in React's virtual DOM

## Tech Stack

- TypeScript
- Mithril.js
- React
- Vite
- npm Workspaces
