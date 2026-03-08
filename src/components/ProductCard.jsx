

function ProductCard({ data, addToCart }) {

  return (
    <div className="product-Card">
      <div className="img-box">
        <img src={data.image} alt={data.title} />
      </div>

      <div className="tittle-name"> 
        <h3>{data.title.substring(0, 18)}...</h3>
        <p>${data.price}</p>
        <button onClick={() => addToCart(data)}>
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;