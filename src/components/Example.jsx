import axios from "axios"
import { useEffect, useState } from "react"

const Example =()=>{
const [products, setProduct] = useState([]);

useEffect(()=>{
    axios.get("https://fakestoreapi.com/products")
         .then((res)=>{
       setProduct(res.data)
    })
        .catch((err)=>{
            console.log(err);
            
        })
},[])
    console.log(products);
    
                         
   return (

    <div>
   <h1>Data here</h1>
   {
       products.length ===0? 
       <p>loading</p>:
       (
           products.map((product)=>(
               <div key={product.id}>
                <p>{product.title}</p>
                <p>{product.price}</p>
            </div>
        ))
 
    )
   }
   </div>
   )
}

export default Example