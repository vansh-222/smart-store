function Checkout({ cart, total, setPage, setPaymentDone }) {

  const generateQR = () => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Pay $${total}`;
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {cart.map((item, index) => (
        <p key={index} className="checkout-page-item">
          {item.title.substring(0, 20)} - ${item.price}</p>
      ))}

      <h3>Total: ${total.toFixed(2)}</h3>

      <div className="qr-section">
        <img src={generateQR()} alt="QR Code"/>
        <p>Scan to Pay</p>
      </div>

      <div className="button-group">
        <button onClick={() => {
            setPaymentDone(true);
            setPage("success");
          }}>

          I Have Paid
        </button>

        <button onClick={() => setPage("shop")}>

          Back to Shop
        </button>
      </div>
    </div>
  );
}

export default Checkout;