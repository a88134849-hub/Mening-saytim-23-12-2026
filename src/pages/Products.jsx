import { useEffect, useState } from "react";
import Rating from "@mui/material/Rating";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";

export default function Products() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setData(data.products);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="sarlavha">Mahsulotlar</h1>

      <div className="mahsulotlar">
        {data.map((item) => (
          <div className="karta" key={item.id}>
            <img className="img" src={item.images[0]} alt={item.title} />
            <span className="category">{item.category}</span>
            <h2 className="nomi">{item.title}</h2>
            <Rating
              name="half-rating-read"
              value={item.rating}
              precision={0.1}
              readOnly
              size="small"
            />

            <p className="narx">${item.price}</p>
            <p className="qoldi">{item.stock} left in stock</p>
            {item.brand && <p className="brend">{item.brand}</p>}
            <button className="AddButton">
              <ShoppingCartCheckoutIcon />
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
