import { useContext } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { CartSumContext } from '../context/CartSumContext';
import { AuthContext } from '../context/AuthContext';

function Menu() {
  const {kogusumma} = useContext(CartSumContext);
  const {sisselogitud, setSisselogitud} = useContext(AuthContext);

  return (
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand as={Link} to="/">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/kaart">Kaart</Nav.Link>
            <Nav.Link as={Link} to="/kontakteeru">Kontakteeru</Nav.Link>
            <Nav.Link as={Link} to="/api-home">API</Nav.Link>
            {sisselogitud && <Nav.Link as={Link} to="/halda-home">Halda</Nav.Link>}
            <Nav.Link as={Link} to="/arrays-home">Arrays</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/kalkulaator">Kalkulaator</Nav.Link>
            <Nav.Link as={Link} to="/seaded">Seaded</Nav.Link>
            <Nav.Link as={Link} to="/ostukorv">Ostukorv</Nav.Link>
            <Nav.Link as={Link} to="/osta-kinkekaart">Kinkekaardid</Nav.Link>
            <span>{kogusumma} €</span>
            <button onClick={() => setSisselogitud(true)}>Logi sisse</button>
            <button onClick={() => setSisselogitud(false)}>Logi välja</button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;