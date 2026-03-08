
function Success({ setPage, setCart }) {
  
  return (
    
    <div className="success">
      <h2>🎉 Payment Successful!</h2>
      <p>Thank you for shopping.</p>

      <button
        onClick={() => {
          setCart([]);      
          setPage("shop");  
        }}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default Success;