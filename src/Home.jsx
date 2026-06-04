import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Navbar1 from './Navbar1';
import Backgroudimg from './Backgroudimg';
import Card1 from './Card1';
import Card2 from './Card2';
import Fake from './Fake';
import Card3 from './Card3';
import Client from './Client';
import Gallary from './Gallary';
import Guidnce from './Guidnce';
import "./Home.css"








function Home() {

  return (
    
    
    <div>
      <Navbar1 />
      <div >
      <Backgroudimg />
      </div>
      <br />
      <div className='text-center'>
        <h1><b>Popular Destination</b>s</h1>
        <h3>Discover amazing places around the world</h3>
      </div>
      <br />
      <div className='container'>
        <Card1 />

      </div>
      <br />
      <br />
       <div className='text-center p-5'>
        <h1><b>Featured Tour Packages</b></h1>
        <h3>Hand-picked tours for the best experiences</h3>
      </div>
      
        <div className="container">
         
          <Fake />
        </div>
        <br />
        
        <div className='text-center p-5'>
        <h1><b>Our Services</b></h1>
        <h3>Complete travel solutions for every need</h3>
      </div>

      <div className="container">
        <Card3 />
      </div>

       <div className='text-center p-5'>
        <h1><b>What Our Clients Say</b></h1>
        <h3>Real experiences from real travelers</h3>
      </div>

      <div className="container">
        <Client />
      </div>

       <div className='text-center p-5'>
        <h1><b>Travel Gallery</b></h1>
        <h3>Stunning moments captured from our tours</h3>
      </div>

      <div className="container">
        <Gallary />
      </div>
       <div className='text-center p-5'>
        <Button >View Full Gallery --</Button>
      </div>

       <div className='text-center p-5'>
        <h1><b>Travel Tips & Guides</b></h1>
        <h3>Expert advice for better travel experiences</h3>
      </div>

      <div className="container">
        <Guidnce />
      </div>
      <br />

       <div className='text-center p-5 pert'>
        <h1><b>Stay Updated</b></h1>
        <h3>Subscribe to our newsletter for travel deals and tips</h3>
        <div>
         <button className='popoo' ><i class="bi bi-envelope-at"></i> Enter E-mail</button>
          
        </div>
      </div>



       <div className='text-center p-5'>
        <h1><b>Ready to Start Your Journey?</b></h1>
        <h5>Let us help you create unforgettable memories</h5>
        <div className='d-flex justify-content-center gap-2 col-lg-12 col-md-12 col-sm-12 '>
        <div ><button className='pto'>Explore Tours</button></div>
        <div ><button className='pto'>Contact Us</button></div>
        </div>
      </div>

      
      </div>

      

  
    
  );
}

export default Home;