import React from 'react'
import './Gallary.css'
import ing1 from './assets/pexels-photo-1266810.jpeg'
import ing2 from './assets/pexels-photo-1450340.webp'
import ing3 from'./assets/pexels-photo-1371360 (1).jpeg'
import ing4 from './assets/pexels-photo-1591447.jpeg'

const Gallary = () => {
  return (
    <div>
      <div class="row row-cols-1 row-cols-md-4 g-4">
  <div class="col ">
    <div class="card">
      <img src={ing1} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
      <img src={ing3} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
      <img src={ing2} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
    <img src={ing4} alt="" height={250} />
      
    </div>
  </div>
</div>
<br />
<div class="row row-cols-1 row-cols-md-4 g-4">
  <div class="col ptpn">
    <div class="card">
      <img src={ing1} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
      <img src={ing3} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
      <img src={ing2} alt="" height={250} />
      
    </div>
  </div>
  <div class="col ptpn">
    <div class="card">
    <img src={ing4} alt="" height={250} />
      
    </div>
  </div>
</div>
    </div>
  )
}

export default Gallary
