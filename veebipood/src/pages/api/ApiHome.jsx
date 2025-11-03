import { Link } from "react-router-dom"

function ApiHome() {
  return (
    <div>
      <Link to="/books">
        <button className="nupp">Books</button>
      </Link>

      <Link to="/cars">
        <button>Cars</button>
      </Link>

      <Link to="/supplier1">
        <button className="nupp">Supplier1</button>
      </Link>

      <Link to="/supplier2">
        <button className="nupp">Supplier2</button>
      </Link>

      <Link to="/supplier3">
        <button className="nupp">Supplier3</button>
      </Link>

      <Link to="/vocabulary">
        <button className="nupp">Vocabulary</button>
      </Link>
    </div>
  )
}

export default ApiHome