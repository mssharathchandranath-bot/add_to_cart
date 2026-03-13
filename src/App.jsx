import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from "./Components/Home"
import { Routes,Route } from 'react-router-dom'
import Nav from "./Components/Nav"
import Cart from "./Components/Cart"


function App() {
// const[Cartitems,setCartitems]= useState([])

// function AddtoCart  (product){
// const existingitems=Cartitems.find(item=>item.id===product.id)

// if(existingitems){
//   setCartitems(Cartitems.map(item=>
//     item.id===product.id?{...item,quantity:item.quantity+1}:item    

//   ))

// }else{
//   setCartitems([...Cartitems, {...product, quantity:1}])
// }
// }

// const [Cartitems,setCartitems]=useState([])

// function Addtocart (Product){
// const existingitem= Cartitems(item=>item.id===Product.id)

// if(existingitem){
//   setCartitems(Cartitems.map(stuff =>
//     stuff.id===Product.id?{...Cartitems,quantity:stuff.quantity+1}:stuff
//   ))
// }else{
//   setCartitems([...Cartitems,{...Product,quantity:1}])
// }

// const removefromcart = (ProductId)=>{
//   setCartitems(Cartitems.filter(item=>item.id!==ProductId))
// }

// const UpdateQuantity= (ProductId,quantity)=>{
//   if(quantity<=0){
//   removefromcart(ProductId)
//   }else{
//     setCartitems(Cartitems.map(stuf=>
//       stuf.id===Product.id?{...Cartitems,quantity}:stuf
//     ))
//   } 
// }

// }

const [ Cartitems, setCartitems ] = useState ([])

const Addtocart =(product) => {
  const existingitem =Cartitems.find(item=>item.id === product.id)

  if(existingitem){
    setCartitems(Cartitems.map(item=>
      item.id===quantity.id?{...item,quantity:item.quantity}:item
    ))
  }
  else{
    setCartitems([...Cartitems,{...product, quantity : 1}])
  }

  function removefromcart (){
    setCartitems(Cartitems.filter(item=>item.id!==product.id))
  }

  function updateQuantity () {
    if(quantity<0){
      removefromcart(product.id)
    }
    else {
      setCartitems(Cartitems.map(item=>
        item.id===product.id?{...item,quantity}:item
      ))
    }
  } 

  return (
    <>
     Welcome
     <Nav/>

     <Routes>

     <Route path="/" element={<Home Addtocart={Addtocart}/>}/>
     <Route path="/Cart"element={<Cart Cartitems={Cartitems} removefromcart={removefromcart} updateQuantity={updateQuantity}/>}/>
     
     </Routes>

    </>
  )
}
}
export default App
