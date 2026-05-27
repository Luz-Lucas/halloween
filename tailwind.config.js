/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        void: '#0a0a0a',
        void2: '#1a1a1a',
        void3: '#2d2d2d',
        fog: '#3d4a52',
        fog2: '#4a5f6d',
        coal: '#1f1f1f',
        swamp: '#2d3d34',
        swamp2: '#3a4d3f',
        ember: '#8b4513',
        ember2: '#a0522d',
        pumpkin: '#ff8800',
        pumpkin2: '#ffaa33',
        pumpkinBright: '#ff6600',
        candle: '#ffdd00',
        candle2: '#ffff33',
        candleBright: '#ffee00',
        bone: '#f5f5dc',
        bone2: '#faf8f3',
        blood: '#ff3333',
        blood2: '#ff6666',
        bloodBright: '#ff0000',
        moon: '#e8e8e8',
        mist: '#c9ccc8',
        crypt: '#2a2a3e',
        grave: '#4a5568',
        ritual: '#3d1a3d',
        toxic: '#33ff00',
        toxicBright: '#66ff00',
        cyan: '#00ffff',
        cyanBright: '#33ffff'
      },
      fontSize: {
        '7xl': '5rem',
        '8xl': '6rem',
        '9xl': '7rem',
        'display': ['7rem', { lineHeight: '0.9', letterSpacing: '-0.02em', fontWeight: '900' }],
        'display-lg': ['8rem', { lineHeight: '0.85', letterSpacing: '-0.03em', fontWeight: '900' }]
      },
      fontFamily: {
        display: ['Bebas Neue', 'ui-serif', 'serif'],
        body: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'sans-serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'sans-serif']
      },
      spacing: {
        '128': '32rem',
        '144': '36rem'
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        'frame': '2.5rem',
        'lg-frame': '3rem'
      },
      boxShadow: {
        'cinematic': '0 25px 50px rgba(0, 0, 0, 0.9), 0 0 100px rgba(255, 107, 0, 0.2)',
        'cinematic-cold': '0 25px 50px rgba(0, 0, 0, 0.9), 0 0 100px rgba(0, 212, 255, 0.1)',
        'glow-pumpkin': '0 0 30px rgba(255, 136, 0, 0.6), 0 0 60px rgba(255, 102, 0, 0.4)',
        'glow-candle': '0 0 40px rgba(255, 221, 0, 0.5), 0 0 80px rgba(255, 255, 51, 0.3)',
        'glow-blood': '0 0 25px rgba(255, 51, 51, 0.6), 0 0 50px rgba(255, 0, 0, 0.3)',
        'glow-toxic': '0 0 30px rgba(102, 255, 0, 0.7), 0 0 60px rgba(51, 255, 0, 0.4)',
        'glow-cyan': '0 0 35px rgba(51, 255, 255, 0.6), 0 0 70px rgba(0, 255, 255, 0.3)',
        'inner-glow': 'inset 0 0 60px rgba(0, 0, 0, 0.8)',
        'comic-thick': '0 4px 0px rgba(0, 0, 0, 0.8), 0 8px 0px rgba(0, 0, 0, 0.4)'
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px'
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'drift': 'drift 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(5px)' }
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      backgroundImage: {
        'gradient-void': 'radial-gradient(circle at top right, rgba(45, 61, 50, 0.3), rgba(10, 10, 10, 0.95))',
        'gradient-fog': 'linear-gradient(to bottom, rgba(61, 74, 82, 0.2), rgba(10, 10, 10, 0.95))',
        'gradient-candle': 'radial-gradient(circle at center, rgba(201, 87, 26, 0.3), rgba(10, 10, 10, 0.95))',
        'gradient-ritual': 'radial-gradient(ellipse at center, rgba(61, 26, 61, 0.3), rgba(10, 10, 10, 0.95))'
      }
    }
  },
  plugins: [],
}
