import React, { useState } from 'react'

function Shopping() {
    const [products, setProducts] = useState([]);
    const [inputProductName, setInputProductName] = useState("");
    const [inputPrice, setInputPrice] = useState("");

    const addToCart = () => {
        // Cheking if input value is Empty or not
        if (inputProductName.trim() !== "" && inputPrice.trim() !== "") {
            // new object
            const newProduct = {
                id: crypto.randomUUID(),
                name: inputProductName,
                price: Number(inputPrice),
                quantity: 1
            };

            //  ku dar object-tiga cusub
            setProducts([...products, newProduct])
            console.log(products);

            // clear inputs
            setInputProductName("")
            setInputPrice("")
        }
    }

    // function Increase-ka ah wye
    function increaseQ(id) {
        const quantityUpdated = products.map(product => product.id === id ? { ...product, quantity: product.quantity + 1 } : product);

        // Updated products
        setProducts(quantityUpdated)
    };


    // Waa Function Remove-ka
    function removeItem(id) {
        const removeItems = products.filter(product => product.id !== id);
        setProducts(removeItems)
    }

    //  Waa Function Decrease-ka ah 
    function decreaseQ(id) {
        const quantityUpdated = products.map((product) => product.id === id && product.quantity > 1 ? { ...product, quantity: product.quantity - 1 } : product)
        setProducts(quantityUpdated)
    };

    //  Waa Function-ka Xisabiyaha Guud Dhmmann Wadarta
    function calculateTotal() {
        const totalPrice = products.reduce((total, product) => total + product.price * product.quantity, 0);

        return totalPrice;
    }

    // resul-tiga inta ku keydsade si anVarible ahn Lee u istcmaLo

    const reuslt = calculateTotal()



    return (
        <div>
            <h1>Simple Shopping Cart</h1>
            <h2>Add a product</h2>
            <input type="text" placeholder='Product Name' value={inputProductName} onChange={(e) => setInputProductName(e.target.value)} />
            <input type="number" placeholder='Price' value={inputPrice} onChange={(e) => setInputPrice(e.target.value)} />
            <button onClick={addToCart}>Add to cart</button>
            {products.length > 0 ?

                <div>
                    <h1>Products in Cart</h1>

                    {products.map((product) => (
                        <ul key={product.id}>
                            <li><strong>{product.name} - ${product.price.toFixed(2)}</strong></li>
                            <div>
                                Quantity:
                                <button onClick={() => decreaseQ(product.id)}>-</button>
                                {product.quantity}
                                <button onClick={() => increaseQ(product.id)}>+</button>

                            </div>
                            <button onClick={() => removeItem(product.id)}>Remove</button>


                        </ul>
                    ))}
                    <h1>Total Price: ${reuslt.toFixed(2)}</h1>
                </div> : <h2>The Cart Is Empty..</h2>


            }

        </div>
    )
}

export default Shopping;