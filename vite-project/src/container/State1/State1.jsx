import React from 'react'

export default function State1(props) {
    return (
        <div>
            <h3>
                Our State:{
                    props.currentCountry === 'India' ?
                        'Gujarat,Rajsthan' :
                        'California ,Colorado'
                }
            </h3>
        </div>    
    )
}
