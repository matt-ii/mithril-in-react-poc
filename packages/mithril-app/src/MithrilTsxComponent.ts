import m from 'mithril'

export default abstract class MithrilTsxComponent<A = {}> implements m.ClassComponent<A> {
  public __tsx_attrs!: A & { key?: string | number }
  public abstract view(vnode: m.Vnode<A, this>): m.Vnode<any, any> | null | void
}
