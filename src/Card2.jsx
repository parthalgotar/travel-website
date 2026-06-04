import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import './Card2.css'

function Card2(props) {
  return (
    <Card className='opop' >
     
     <img src={props.data.img} alt="" height={150} />
      <Card.Body>
        <div className='d-flex align-items-center justify-content-center justify-content-between  '>
          <h3>${props.data.rupees}</h3>
           <h5><i class="bi bi-star"></i>4.9</h5>
        </div>
        <div>
            <h2><b>{props.data.name}</b></h2>
            <p>{props.data.desc}</p>
           </div>   
           <div className='d-flex justify-content-between '>
            <p>14 Days</p>

        <Button className='btn' variant="primary">Go somewhere</Button>
           </div>
      </Card.Body>
    </Card>
  );
}

export default Card2;