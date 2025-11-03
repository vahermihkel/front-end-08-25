import { useEffect, useState } from "react"
import Loader from "../../components/ui/Loader";

function Supplier2() {
  const [products, setProducts] = useState([]);

  // console.log(products);
// tehakse 1x käima minemisel ja mitte rohkem
  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products')
      .then(res=>res.json())            
      .then(json=>setProducts(json))
  }, []);

  if (products.length === 0) {
    return <div className="centered">
      <Loader />
    </div>
  } 

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Price</th>
            <th>Description</th>
            <th>Category</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => 
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
              <td>{product.category.name}</td>
              <td><img className="pilt" src={product.images} alt="" /></td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Supplier2