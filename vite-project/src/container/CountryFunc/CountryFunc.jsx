import React, { useState } from 'react';
import State1 from '../State1/State1';

function CountryFunc(props) {

    const [name, setName] = useState('India')
    const [population, setPopulation] = useState('140 Billons')


    const handleclick = (props) => {
        console.log("ddd");

        setName('USA')
        setPopulation('20 Billons')

    }

    return (
        <div>
            <h2>My Country Name is:{name}</h2>
            <p>Our Country Population:{population}</p>

            <State1 currentCountry={name} />

            <button onClick={handleclick}>Click Here</button>
        </div>
    );
}

export default CountryFunc;


