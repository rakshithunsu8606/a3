import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function Product1(props) {
    const [ProductData, setProductData] = useState([])
    const [Search, setSearch] = useState("")

    const getData = async () => {
        const response = await fetch("https://fakestoreapi.com/products")
        const data = await response.json()

        setProductData(data)
    }

    const handleSearch = (e) => {
        console.log(e.target.value);

        const Search = setSearch(e.target.value)
    }


    const handleFilter = () => {
        const search = ProductData.filter((v, i) => v.title === Search)

        console.log(search);
    }


    useEffect(() => {
        getData()
        handleFilter()
    }, [])

    console.log(ProductData);


    return (
        <Container>
            <Row>
                {
                    ProductData.length === 0 ?
                        <p>Loading...</p> : <p></p>
                }
                <h2 style={{ textAlign: 'center', marginTop: '40px', marginBottom: '20px' }}>Product</h2>
                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                        <Form.Label>Search</Form.Label>
                        <Form.Control type="text" placeholder="Search" style={{ width: '32%' }} onChange={handleSearch} />
                    </Form.Group>
                </Form>
                {
                    ProductData.map((v, i) => (
                        <Col lg='4'>
                            <Card style={{ marginBottom: '20px' }}>
                                <Card.Img variant="top" style={{ height: '250px', objectFit: 'contain' }} src={v.image} />
                                <Card.Body>
                                    <Card.Title>
                                        {
                                            v.title.length > 20 ?
                                                v.title.substring(0, 21) + '...' : v.title
                                        }
                                    </Card.Title>
                                    <Card.Text>
                                        {v.price}
                                    </Card.Text>
                                    <Button variant="primary">Go somewhere</Button>
                                </Card.Body>
                            </Card>
                        </Col>

                    ))
                }
            </Row>
        </Container>
    );
}

export default Product1;