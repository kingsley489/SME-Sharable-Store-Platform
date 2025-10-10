/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      colors: {
        "primary": "#13a4ec",
        "background-light": "#f6f7f8",
        "foreground-light": "#111827",
        "subtle-light": "#6b7280",
        "border-light": "#e5e7eb",
      },
      fontFamily: {
        "display": ["Work Sans", "sans-serif"]
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}