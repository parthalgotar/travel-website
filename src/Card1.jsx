import React from 'react'
import img1 from './assets/download (3)-Bwz3nVRI.jpg'
import img2 from './assets/download (1)-CkFhgojB.jpg'
import img3 from './assets/download (2)-lu8jpSMS.jpg'
import img4 from './assets/download (5)-BhYhy1R9.jpg'
import './Card1.css'

const Card1 = () => {
  return (
       <div className='container-fluid '>
        <div class="row row-cols-1 row-cols-md-2 g-4">
  <div class="col">
    <div class="card text-white part ">
      <img src={img1} alt="" className='' height={300} />
      <div class="card-img-overlay   ">
        <h5 class="card-title  "><h1><b>DUBAI,UAE</b></h1></h5>
        <p class="card-text">43 Tours</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card text-white part">
     <img src={img2} alt="" height={300} />
      <div class="card-img-overlay ">
        <h5 class="card-title "><h1><b>TOKYO,JAPAN</b></h1></h5>
        <p class="card-text">64 tours</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card text-white part">
     <img src={img3} alt="" height={300} />
      <div class="card-img-overlay ">
        <h5 class="card-title"><h1><b>SYDNEY,AUS</b></h1></h5>
        <p class="card-text">68 Tours</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card text-white part">
      <img src={img4} alt="" height={300} />
      <div class="card-img-overlay ">
        <h5 class="card-title"><h1><b>LONDEN,UK</b></h1></h5>
        <p class="card-text">54 Tours</p>
      </div>
    </div>
  </div>
</div>
       </div>                                 
  )
}

export default Card1;
