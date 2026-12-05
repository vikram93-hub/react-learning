import React, {useState} from 'react';

function MyComponent() {
    const[name, setName] = useState();
    const[quantity, setQuantity] = useState(1);
    const[payment, setPayment] = useState();
    const[shipping, setShipping] = useState();

    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleQuantityChange(event) {
        setQuantity(event.target.value);
    }

    function handlePaymentChange(event) {
        setPayment(event.target.value);
    }

    function handleShippingChange(event) {
        setShipping(event.target.value);
    }

    return(<div>

       <input value={name} onChange={handleNameChange} />
       <p>Name: {name}</p>;


       <input value={quantity} onChange={handleQuantityChange} type="number" />
       <p>Quantity: {quantity}</p>;


      <select value={payment} onChange={handlePaymentChange}>
        <option value="">Select Payment Method</option>
        <option value="credit">Credit Card</option>
        <option value="paypal">PayPal</option>
        <option value="bitcoin">Bitcoin</option>
      </select>
      <p>Payment Method: {payment}</p>


      <label>
        <input type="radio" value="pick up" checked={shipping === "pickup"} onChange={handleShippingChange} />
        Pick Up
      </label><br/>
      <label>
        <input type="radio" value="delivery" checked={shipping === "delivery"} onChange={handleShippingChange} />
        Delivery
      </label>
        <p>Shipping Method: {shipping}</p>

    </div>);
}

export default MyComponent;