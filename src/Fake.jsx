import React from 'react'
import Card2 from './Card2';
import img9 from './assets/pexels-photo-1823484.jpeg'
import img10 from './assets/pexels-photo-1371360 (1).jpeg'
import img11 from './assets/pexels-photo-631292 (1).jpeg'

const Fake = () => {
    const data=[
        {
            id:1,
            name:"Europian Grand trip",
            Rating:4.8,
            rupees:2999,
            desc:"Explore the best of Europe including Paris, Rome, and Barcelona",
            img:img9,
            Days:10
            
        },
        {
            id:2,
            name:"Asian Adventure",
            Rating:4.9,
            rupees:3999,
            desc:"Discover the wonders of Thailand, Vietnam, and Cambodia",
            img:img10
            
        },
            {
            id:4,
            name:"Safari Experience",
            Rating:4.7,
            rupees:3499,
            desc:"Ultimate African safari with wildlife viewing and luxury lodges",
            img:img11
            
        }

    ]
  return (
    <div> 
        <div className='container'>
            <div className="row">
                {
                    data.map((item)=>(
                        <div className="col-lg-4 col-md-6 col-sm-12 p-2" key={item.id}>
                            <Card2 data={item} />
                        </div>
                    ))
                }
            </div>
        </div>
      
    </div>
  )
}

export default Fake;
