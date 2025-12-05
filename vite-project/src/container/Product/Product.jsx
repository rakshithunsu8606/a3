import React, { useEffect, useState } from 'react';

function Product(props) {
    const [data, setData] = useState([]);
    // console.log(data);


    // useEffect(() => {
    //     // setData(data);

    //         fakeData()
    // })

    const fakeData = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        // console.log(response);

        const data = await response.json()
        // console.log(data);

        setData(data)

    }

    fakeData()

    return (
        <div className="product-grid">
            {data.map((v) => (
                <div className="product-card" key={v.id}>
                    <img src={v.image} alt={v.name} className="product-image" />
                    <h2 className="product-name">{v.title}</h2>
                    <p className="product-price">{v.price}</p>
                </div>
            ))}
        </div>
    );
}

export default Product;