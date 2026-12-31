import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Its ESM files are not loadable by Node directly, so bundle it.
  ssr: { noExternal: ["react-syntax-highlighter"] },
})
