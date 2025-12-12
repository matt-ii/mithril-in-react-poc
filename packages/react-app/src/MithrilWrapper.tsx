import { useEffect, useRef } from 'react'
import { mountComponent, unmountComponent } from 'mithril-app'

interface MithrilWrapperProps {
  component: any
  attrs?: any
}

export function MithrilWrapper({ component, attrs }: MithrilWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      mountComponent(containerRef.current, component, attrs)
    }

    return () => {
      if (containerRef.current) {
        unmountComponent(containerRef.current)
      }
    }
  }, [component, attrs])

  return <div ref={containerRef}></div>
}
