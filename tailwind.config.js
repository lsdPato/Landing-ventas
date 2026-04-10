/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				dark: {
					900: '#0a0a0f',
					800: '#12121a',
					700: '#1a1a2e',
					600: '#222236'
				},
				purple: {
					400: '#c084fc',
					500: '#a855f7',
					600: '#9333ea',
					700: '#7c3aed'
				},
				whatsapp: '#25D366'
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif']
			},
			backgroundImage: {
				'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
				'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(124, 58, 237, 0.3), transparent)'
			},
			animation: {
				'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'float': 'float 6s ease-in-out infinite',
				'typing': 'typing 1.5s steps(30) infinite alternate'
			},
			keyframes: {
				float: {
					'0%, 100%': { transform: 'translateY(0px)' },
					'50%': { transform: 'translateY(-10px)' }
				}
			}
		}
	},
	plugins: []
};
