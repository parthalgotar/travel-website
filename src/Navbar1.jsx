import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './Navbar.css'


function Navbar1() {
  return (
    
    <Navbar expand="lg" className="parth22">
      <Container>
        
        
        <Navbar.Brand className='logo' href="#home"><b><i className="bi bi-airplane fs-3 mx-1 "></i>Travelpro</b></Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">




          <Nav className="ms-auto gap-2">

            <div className='text1 d-flex flex-lg-row flex-md-row flex-column   gap-3'>
              <button className='text'>Home</button>
              <button className='text'>Destination</button>
              <button className='text'>Tour Package</button>
              <button className='text'>Gallary</button>
              <button className='text'>About</button>
            </div>
            <div className='d-flex justify-content-center  gap-2'>

            <button className='rounded parth'> <i class="bi bi-journal-check"></i> Book Now</button>
            <button className='rounded parth1'> <i class="bi bi-person-fill-add"></i>Login</button>
            </div>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbar1;