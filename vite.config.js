import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { decisionSupportPlugin } from './src/sensorGatewayPlugin.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (!process.env.TAVILY_API_KEY && env.TAVILY_API_KEY) process.env.TAVILY_API_KEY = env.TAVILY_API_KEY;
  return {
  plugins: [react(), decisionSupportPlugin({ root: process.cwd() })],
  server: { host: '0.0.0.0', cors: true },
  preview: { host: '0.0.0.0' },
  };
});
