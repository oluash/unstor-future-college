import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'plugin-inspect-react-code'

const githubPagesBase = process.env.GITHUB_PAGES === 'true' ? '/unstor-future-college/' : './';

// https://vite.dev/config/
export default defineConfig({
  base: githubPagesBase,
  plugins: [inspectAttr(), react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/scheduler/')) return 'vendor-react';
          if (id.includes('/@react-three/fiber/')) return 'vendor-r3f';
          if (id.includes('/@react-three/drei/')) return 'vendor-drei';
          if (id.includes('/@react-three/cannon/')) return 'vendor-physics';
          if (id.includes('/three/examples/')) return 'vendor-three-extras';
          if (id.includes('/three/')) return 'vendor-three-core';
          if (id.includes('/framer-motion/')) return 'vendor-motion';
          if (id.includes('/@radix-ui/') || id.includes('/lucide-react/') || id.includes('/class-variance-authority/') || id.includes('/tailwind-merge/') || id.includes('/clsx/')) return 'vendor-ui';
          if (id.includes('/react-router') || id.includes('/react-router-dom/')) return 'vendor-router';
          return 'vendor-misc';
        },
      },
    },
  },
});
