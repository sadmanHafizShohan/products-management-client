import React, { use, useState } from 'react';

const Products = ({promiseProducts}) => {
    const initialProducts = use(promiseProducts)
    const [products, setProducts]  = useState(initialProducts)
    
    const handleSubmit = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const product = {name, price};
        // console.log(product)

        fetch('http://localhost:5000/Products',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body: JSON.stringify(product)

        })
        .then(res => res.json())
        .then(data=>{
            // console.log('product after post', data)
            const newProducts = [...products, data]
            setProducts(newProducts);
            e.target.reset();
        })
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='products name' />
                <input type="number" name='price' placeholder='products price' />
                <input type="submit" value="Add Product" />
            </form>
            {
                products.map(product => <p key={product.id}>{product.name}: {product.price}</p>)
            }
        </div>
    );
};

export default Products;