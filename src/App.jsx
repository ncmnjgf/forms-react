import { useState } from 'react'
import './App.css'

function App() {
  const [name, setname] = useState("");
  const [age, setage] = useState();
  const [text, settext] = useState("");
  const [payment, setpayment] = useState("");
  const [shipping, setshipping] = useState("Delivery")

  const namehandle = (e) => setname(e.target.value);
  const agehandle = (e) => setage(e.target.value);
  const texthandle = (e) => settext(e.target.value);
  const paymenthandle = (e) => setpayment(e.target.value);
  const radiohandle = (e) => setshipping(e.target.value);

  return (
    <div className="form-container">
      <h1>Today we are Learning About Form & Onchange</h1>

      <label>Enter Your Name:</label>
      <input type='text' value={name} onChange={namehandle} />
      <h2>Name: {name}</h2>

      <label>Quantity:</label>
      <input type='number' value={age} onChange={agehandle} />
      <h2>Quantity: {age}</h2>

      <label>Comment:</label>
      <textarea value={text} onChange={texthandle} />
      <h2>Comment: {text}</h2>

      <label>Payment:</label>
      <select value={payment} onChange={paymenthandle}>
        <option value="">Select payment method</option>
        <option value="UPI">UPI</option>
        <option value="Master Card">Master Card</option>
        <option value="Visa">Visa</option>
      </select>
      <h2>Payment: {payment}</h2>

      <label>Shipping:</label>
      <div className="radio-group">
        <label>
          <input
            type='radio'
            value="pick up"
            checked={shipping === "pick up"}
            onChange={radiohandle}
          />
          PickUp
        </label>
        <label>
          <input
            type="radio"
            value="delivery"
            checked={shipping === "delivery"}
            onChange={radiohandle}
          />
          Delivery
        </label>
      </div>
      <h2>Shipping: {shipping}</h2>
    </div>
  );
}

export default App;
