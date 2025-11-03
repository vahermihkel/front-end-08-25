import { useEffect, useState } from "react"

function Books() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch('https://api.itbook.store/1.0/search/react?page=' + page)
      .then(response => response.json())            
      .then(body => setProducts(body.books))
  }, [page]);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Buy</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => 
            <tr key={product.isbn13}>
              <td>{product.isbn13}</td>
              <td>{product.title}</td>
              <td>{product.price}</td>
              <td>{product.subtitle}</td>
              <td><img className="pilt" src={product.image} alt="" /></td>
              <td><a href={product.url}>Buy</a></td>
            </tr>
          )}
        </tbody>
      </table>
      <button disabled={page === 1} onClick={() => setPage(prev => prev - 1)}>Prev</button>
      <span>{page}</span>
      <button onClick={() => setPage(prev => prev + 1)}>Next</button>
    </div>
  )
}

export default Books