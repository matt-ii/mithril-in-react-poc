import m from 'mithril'

// Define Mithril JSX types for MithrilTsxComponent pattern
declare global {
  namespace JSX {
    interface Element extends m.Vnode<any, any> {}
    
    interface IntrinsicElements {
      [elementName: string]: any
    }
    
    interface ElementAttributesProperty {
      __tsx_attrs: any
    }
    
    interface ElementChildrenAttribute {
      children: any
    }
    
    interface ElementClass extends m.ClassComponent<any> {
      __tsx_attrs: any
    }
  }
}

export {}
