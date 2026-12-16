import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#080D17', panel: '#0D1523', line: '#1C2A3D', muted: '#8B9AAF', accent: '#75B9F7' } } }, plugins: [] };
export default config;
