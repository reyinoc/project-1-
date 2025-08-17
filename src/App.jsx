import './style.css'
import CompanyTable from './components/ProductCard.jsx';
function App() {
  const companyData = [
  {
    id: 1,
    image: "/images/GAMINGHEADSET.jpg",
    name: "Razer BlackShark V2",
    price: "₱5,499",
    description: "A premium esports gaming headset with advanced noise cancellation, 50mm drivers, and ultra-soft memory foam ear cushions for maximum comfort during long gaming sessions.",
  },
  {
    id: 2,
    image: "/images/GAMINGHEADSET2.webp",
    name: "Logitech G733 Lightspeed",
    price: "₱7,299",
    description: "A wireless RGB gaming headset offering up to 29 hours of battery life, lightweight design, and immersive DTS Headphone:X surround sound for crystal-clear audio.",
  },
];


  
  return (
    <div>
      <CompanyTable companyData={companyData} />
    </div>
  )
}

export default App
