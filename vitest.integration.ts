import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	test: {
		globals: true,
		environment: 'jsdom',
		include: ['./tests/integration/**/*'],
		coverage: {
			reporter: ['text', 'json', 'html'],
		},
	},
});
