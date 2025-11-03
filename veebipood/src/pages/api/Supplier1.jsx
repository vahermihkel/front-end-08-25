import { useEffect, useState } from "react"
import { Spinner } from "react-bootstrap";

function Supplier1() {
  const [products, setProducts] = useState([]);

  // console.log(products);
// tehakse 1x käima minemisel ja mitte rohkem
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res=>res.json())            
      .then(json=>setProducts(json))
  }, []);

  if (products.length === 0) {
    return <div className="centered"><Spinner /></div>
  } 

  return (
    <div>
      <div>Tarnija toodete arv kokku: {products.length}</div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Price</th>
            <th>Description</th>
            <th>Category</th>
            <th>Image</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => 
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.description}</td>
              <td>{product.category}</td>
              <td><img className="pilt" src={product.image} alt="" /></td>
              <td>{product.rating.rate} / {product.rating.count}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Supplier1