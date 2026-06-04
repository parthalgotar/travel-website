import React from 'react'
import ung1 from './assets/pexels-photo-1008155.jpeg'
import ung2 from './assets/pexels-photo-1252500 (1).jpeg'
import './Guidnce.css'

const Guidnce = () => {
  return (
    <div>
      <div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card  opop ">
      <img src={ung1} alt="" height={200} />
      <div class="card-body">
        <p>March 15, 2024</p>
        <h5 class="card-title"><b>10 Essential Travel Tips for First-Time Travelers</b></h5>
        <p class="card-text">Everything you need to know before your first international trip...</p>
        <p className='read'>Read More <i class="bi bi-arrow-right"></i></p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card opop">
      <img src={ung2} alt="" height={200} />
      <div class="card-body">
        <p> <p>March 15, 2024</p></p>
        <h5 class="card-title"><b>Best Time to Visit Popular Destinations</b></h5>
        <p class="card-text">Plan your trips according to the best weather and seasons....</p>
        <p className='read'>Read More <i class="bi bi-arrow-right"></i></p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card opop">
     <img src={ung1} alt="" height={200} />
      <div class="card-body">
        <p>March 5, 2024</p>
        <h5 class="card-title"><b>How to Pack Smart for Any Trip</b></h5>
        <p class="card-text">Maximize your luggage space with these proven packing techniques....</p>
         <p className='read'>Read More <i class="bi bi-arrow-right"></i></p>
      </div>
    </div>
  </div>

</div>
    </div>
  )
}

export default Guidnce;
