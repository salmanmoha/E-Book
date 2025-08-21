/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
    	keyframes: {
  			anim1: {
  				'0%': {
  					transform: 'Rotate(-300deg)'
  				},
  				'100%': {
  					transform: 'Rotate(0)'
  				}
  			}
  		},
  		animation: {
  			anim: 'anim 1s'
  		},

   keyframes:{
    anims: {
      '0%':{
       transform: 'translateX(700px)'
      },

      '100%':{
        transform: 'translateX(0)'
       }
    }
  },
   animation:{
    anims: 'anims 5s'
   }

    },
  },
  plugins: [],
}

