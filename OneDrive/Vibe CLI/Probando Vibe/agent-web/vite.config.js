/**
 * @file vite.config.js
 * @description Configuracion de Vite para el widget agent-web
 * @author agent-web
 */

import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Punto de entrada
  entry: {
    'agent-web': './src/index.js'
  },
  
  // Configuracion de build
  build: {
    // Salida
    outDir: 'dist',
    
    // Nombre del archivo de salida
    rollupOptions: {
      output: {
        // Formato UMD para compatibilidad
        format: 'esm',
        
        // Nombre del archivo
        entryFileNames: 'agent-web.min.js',
        
        // No añadir hash al nombre del archivo
        assetFileNames: '[name].[ext]'
      }
    },
    
    // Minificar
    minify: true,
    
    // Tamaño objetivo < 50KB
    target: 'es2020',
    
    // Copy public assets
    assetsDir: 'assets'
  },
  
  // Resolver paths
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@core': fileURLToPath(new URL('./src/core', import.meta.url)),
      '@ui': fileURLToPath(new URL('./src/ui', import.meta.url)),
      '@utils': fileURLToPath(new URL('./src/utils', import.meta.url))
    }
  },
  
  // Servidor de desarrollo
  server: {
    port: 3001,
    host: true,
    open: false
  },
  
  // Optimizaciones
  optimizeDeps: {
    include: []
  },
  
  // Plugins (futuro)
  plugins: []
});
