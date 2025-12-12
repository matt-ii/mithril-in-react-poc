// Minimal Mithril type definitions for use without @types/mithril
declare module 'mithril' {
  namespace m {
    export interface Vnode<Attrs = {}, State extends object = {}> {
      tag: any
      key?: string | number
      attrs: Attrs
      children?: any
      text?: string | number | boolean
      dom?: Element
      domSize?: number
      state: State
      events?: any
      instance?: any
    }

    export interface Component<Attrs = {}, State extends object = {}> {
      view(vnode: Vnode<Attrs, State>): Vnode<any, any> | null | void
      oninit?(vnode: Vnode<Attrs, State>): void
      oncreate?(vnode: Vnode<Attrs, State>): void
      onupdate?(vnode: Vnode<Attrs, State>): void
      onbeforeremove?(vnode: Vnode<Attrs, State>): Promise<any> | void
      onremove?(vnode: Vnode<Attrs, State>): void
      onbeforeupdate?(vnode: Vnode<Attrs, State>, old: Vnode<Attrs, State>): boolean | void
    }

    export interface ClassComponent<Attrs = {}> {
      view(vnode: Vnode<Attrs, this>): Vnode<any, any> | null | void
      oninit?(vnode: Vnode<Attrs, this>): void
      oncreate?(vnode: Vnode<Attrs, this>): void
      onupdate?(vnode: Vnode<Attrs, this>): void
      onbeforeremove?(vnode: Vnode<Attrs, this>): Promise<any> | void
      onremove?(vnode: Vnode<Attrs, this>): void
      onbeforeupdate?(vnode: Vnode<Attrs, this>, old: Vnode<Attrs, this>): boolean | void
    }

    export type ComponentTypes<Attrs = {}, State extends object = {}> =
      | Component<Attrs, State>
      | { new(vnode: Vnode<Attrs>): ClassComponent<Attrs> }

    export type Children = Vnode<any, any> | string | number | boolean | null | undefined | Children[]
  }

  interface Static {
    <Attrs>(component: m.ComponentTypes<Attrs>, attrs?: Attrs, ...children: any[]): m.Vnode<Attrs>
    (selector: string, ...children: any[]): m.Vnode<any>
    (selector: string, attrs: any, ...children: any[]): m.Vnode<any>
    fragment(attrs: any, children: any[]): m.Vnode<any>
    mount(element: Element | null, component: m.ComponentTypes<any> | null): void
  }

  const m: Static
  export = m
}
