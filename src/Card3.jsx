import React from 'react'
import img33 from './assets/pexels-photo-1624496.webp'
import img44 from './assets/pexels-photo-1024993.jpeg'
import img55 from './assets/pexels-photo-1320684.jpeg'
import img66 from './assets/pexels-photo-271643.jpeg'
import img77 from './assets/pexels-photo-1309644.jpeg'
import './Card3.css'

const Card3 = () => {
  return (
    <div>
      <div class="row row-cols-1 row-cols-md-3 g-4 ">
  <div class="col">
    <div class="card ptpt  ">
      <img src={img33} alt="" height={250}  />
      <div class="card-img-overlay text-white d-flex flex-column justify-content-end ">
        <h5 class="card-title"><h3><b>Adventure Tours</b></h3></h5>
        <p class="card-text">Thrilling adventures for the bold at heart</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card ptpt">
      <img src={img44} alt="" height={250}  />
      <div class="card-img-overlay text-white d-flex flex-column justify-content-end ">
        <h5 class="card-title"><h3><b>Honeymoon Packages</b></h3></h5>
        <p class="card-text">Romantic getaways for couples</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card ptpt">
      <img src={img55} alt="" height={250} />
      <div class="card-img-overlay text-white d-flex flex-column justify-content-end ">
        <h5 class="card-title"><h3><b>Family Holidays</b></h3></h5>
        <p class="card-text">Fun-filled trips for the whole family</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card ptpt">
      <img src={img66} alt="" height={250} c />
      <div class="card-img-overlay text-white d-flex flex-column justify-content-end ">
        <h5 class="card-title"><h3><b>Hotel Booking</b></h3></h5>
        <p class="card-text">Comfortable accommodations worldwide</p>
      </div>
    </div>
  </div>
   <div class="col">
    <div class="card ptpt">
      <img src={img77} alt="" height={250} c />
      <div class="card-img-overlay text-white d-flex flex-column justify-content-end ">
        <h5 class="card-title"><h3><b>Flight Booking</b></h3></h5>
        <p class="card-text">Easy flight reservations at best prices</p>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}

export default Card3
