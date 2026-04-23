/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg:           '#0a0a0f',
        bg2:          '#111118',
        bg3:          '#18181f',
        card:         '#111118',
        border:       '#26262f',
        'text-main':  '#f0effe',
        'text-muted': '#9b98b8',
        purple:       '#7c5aff',
        'purple-light': '#9b7dff',
        green:        '#3dd68c',
        red:          '#ff6b6b',
        amber:        '#f5a623',
      },
      borderRadius: {
        card:   '8px',
        chip:   '20px',
        button: '12px',
      },
    },
  },
  plugins: [],
}
