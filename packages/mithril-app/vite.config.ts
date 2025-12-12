import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    dts({
      insertTypesEntry: true,
      exclude: ['src/jsx.d.ts', 'src/**/*.test.ts', 'src/**/*.spec.ts']
    })
  ],
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'MithrilApp',
      formats: ['es', 'umd'],
      fileName: (format) => `mithril-app.${format}.js`
    },
    rollupOptions: {
      external: ['mithril'],
      output: {
        globals: {
          mithril: 'm'
        }
      }
    }
  }
})
