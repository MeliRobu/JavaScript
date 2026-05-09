import './style.css'
// import javascriptLogo from './assets/javascript.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import { setupCounter } from './counter.js'
const coders = [
    {
      "id": "1",
      "name": "jaider",
      "age": 15,
      "status": "training",
      "isActive": true
    },
    {
      "name": "Joshua",
      "status": "retired",
      "age": 17,
      "id": "v7iqA0jAylg",
      "isActive": true
    },
    {
      "name": "Emanuel",
      "status": "training",
      "age": 18,
      "isActive": true,
      "id": "7qDJ1-FE8XM"
    },
    {
      "name": "Nando",
      "status": "training",
      "age": 23,
      "isActive": true,
      "id": "u69yG3WWXy4"
    },
    {
      "name": "Joiner",
      "status": "training",
      "age": 23,
      "isActive": true,
      "id": "g1MHyQzL49o"
    },
    {
      "name": "Arley",
      "status": "training",
      "age": 27,
      "isActive": true,
      "id": "9mrY8BFqpFI"
    },
    {
      "name": "Francisco",
      "status": "training",
      "age": 24,
      "isActive": true,
      "id": "xdiF85j288o"
    },
    {
      "name": "Andres G",
      "status": "training",
      "age": 19,
      "isActive": true,
      "id": "Kh2PRvXSA6o"
    },
    {
      "name": "Kevin",
      "status": "training",
      "age": 25,
      "isActive": true,
      "id": "8V02t1uw-90"
    },
    {
      "name": "Jhonatan M",
      "status": "training",
      "age": 23,
      "isActive": true,
      "id": "RRYWvoyBPuw"
    },
    {
      "name": "Ibrahim",
      "status": "training",
      "age": 28,
      "isActive": true,
      "id": "wWQzWIMi88Q"
    },
    {
      "name": "Erick",
      "status": "training",
      "age": 20,
      "isActive": true,
      "id": "_k6YYOLtuMA"
    },
    {
      "name": "Andrea",
      "status": "training",
      "age": 25,
      "isActive": true,
      "id": "QVbTrOh4XMs"
    },
    {
      "name": "Melissa",
      "status": "training",
      "age": 21,
      "isActive": true,
      "id": "123456"
    },
    {
      "name": "Maria Clara",
      "status": "training",
      "age": 29,
      "isActive": true,
      "id": "AyS9tFSFzA8"
    },
    {
      "name": "Samuel",
      "status": "training",
      "age": 24,
      "isActive": true,
      "id": "hm2xQX5yt7A"
    },
    {
      "name": "Gabriel",
      "status": "training",
      "age": 19,
      "isActive": true,
      "id": "ckLrkunYNus"
    },
    {
      "name": "Andres",
      "status": "training",
      "age": 23,
      "isActive": true,
      "id": "ZpAr7gpwgzY"
    },
    {
      "name": "Daniel",
      "status": "training",
      "age": 25,
      "isActive": true,
      "id": "0iAMfhRi9_Y"
    },
    {
      "name": "Josue",
      "status": "training",
      "age": 25,
      "isActive": true,
      "id": "W33ruxde0X0"
    },
    {
      "name": "Josue",
      "status": "training",
      "age": 22,
      "isActive": true,
      "id": "AbVlA_BHMJI"
    },
    {
      "name": "emmanuel",
      "status": "training",
      "age": 17,
      "isActive": true,
      "id": "ni1vY3658rA"
    }
  ]

const coderRetired = coders.filter((coder) => coder.status === "retired")

console.log(coderRetired);

cosnt form = document.querySelector('#form_select_status')
const select = document.querySelector('#searchCoder')

forma.addEventListener('submit', (e)=> {
  e.preventDefault()//previene que la pagina se este recargando todo el tiempo 
  console.log({e});
  console.log(e.target.value);

})