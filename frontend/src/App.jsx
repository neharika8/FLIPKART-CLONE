import { useEffect, useState } from "react";
import axios from "axios";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

/* GLOBAL STYLES */
const styles = {
  page: {
    background: "#f1f3f6",
    minHeight: "100vh",
    fontFamily: "Arial"
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  btn: {
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  primary: {
    background: "#fb641b",
    color: "white"
  },
  secondary: {
    background: "#ff9f00"
  }
};

/* NAVBAR */
function Navbar({ cart, wishlist }) {
  return (
    <div style={{
      background: "#2874f0",
      padding: "12px 40px",
      display: "flex",
      justifyContent: "space-between",
      color: "white"
    }}>
      <h2>Flipkart Clone</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/wishlist" style={{ color: "white" }}>❤️ {wishlist.length}</Link>
        <Link to="/cart" style={{ color: "white" }}>🛒 {cart.length}</Link>
        <Link to="/orders" style={{ color: "white" }}>Orders</Link>
      </div>
    </div>
  );
}

/* HOME */
function Home({ products, addToCart, addToWishlist }) {
  return (
    <div style={{ padding: "30px" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
        gap: "20px"
      }}>
        {products.map(p => (
          <div key={p._id} style={styles.card}>
            <Link to={`/product/${p._id}`}>
              <img
                src={p.image}
                style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "6px" }}
              />
            </Link>

            <h4>{p.name}</h4>
            <p style={{ color: "gray" }}>{p.description}</p>

            <h3>₹{p.price}</h3>

            <p style={{ color: p.stock > 0 ? "green" : "red" }}>
              {p.stock > 0 ? "In Stock" : "Out of Stock"}
            </p>

            <button
              onClick={() => addToCart(p)}
              style={{ ...styles.btn, ...styles.secondary, width: "100%" }}
            >
              Add to Cart
            </button>

            <button
              onClick={() => addToWishlist(p)}
              style={{ ...styles.btn, marginTop: "8px", width: "100%" }}
            >
              ❤️ Wishlist
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* PRODUCT PAGE */
function ProductPage({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data));
  }, []);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ display: "flex", padding: "40px", gap: "40px" }}>
      <img src={product.image} style={{ width: "320px", borderRadius: "10px" }} />

      <div style={styles.card}>
        <h2>{product.name}</h2>
        <h2 style={{ color: "#2874f0" }}>₹{product.price}</h2>

        <p>{product.description}</p>

        <h4>Specifications</h4>
        <ul>
          <li>Category: {product.category}</li>
          <li>Stock: {product.stock}</li>
        </ul>

        <button
          onClick={() => addToCart(product)}
          style={{ ...styles.btn, ...styles.secondary, marginRight: "10px" }}
        >
          Add to Cart
        </button>

        <button
          onClick={() => { addToCart(product); navigate("/checkout"); }}
          style={{ ...styles.btn, ...styles.primary }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

/* CART */
function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const increase = i => {
    const updated = [...cart];
    updated[i].qty++;
    setCart(updated);
  };

  const decrease = i => {
    const updated = [...cart];
    if (updated[i].qty > 1) updated[i].qty--;
    setCart(updated);
  };

  return (
    <div style={{ display: "flex", padding: "40px", gap: "20px" }}>
      <div style={{ flex: 3 }}>
        {cart.map((item, i) => (
          <div key={i} style={{ ...styles.card, marginBottom: "15px", display: "flex" }}>
            <img src={item.image} style={{ width: "120px" }} />

            <div style={{ marginLeft: "20px" }}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <button onClick={() => decrease(i)}>-</button>
              {item.qty}
              <button onClick={() => increase(i)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...styles.card, flex: 1 }}>
        <h3>Price Details</h3>
        <h2>Total: ₹{total}</h2>

        <Link to="/checkout">
          <button style={{ ...styles.btn, ...styles.primary, width: "100%" }}>
            Place Order
          </button>
        </Link>
      </div>
    </div>
  );
}

/* CHECKOUT */
function Checkout({ cart, setCart }) {
  const navigate = useNavigate();
  const [address, setAddress] = useState("");

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = async () => {
    const res = await axios.post("http://localhost:5000/api/orders", {
      items: cart,
      total,
      address
    });

    alert("Order placed + email sent (simulated)");

    setCart([]);
    navigate(`/confirmation/${res.data._id || "12345"}`);
  };

  return (
    <div style={{ padding: "40px" }}>
      <div style={{ ...styles.card, maxWidth: "600px", margin: "auto" }}>
        <h2>Shipping Address</h2>

        <textarea
          onChange={e => setAddress(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />

        <h3>Order Summary</h3>

        {cart.map((item, i) => (
          <p key={i}>{item.name} x {item.qty}</p>
        ))}

        <h2>Total: ₹{total}</h2>

        <button
          onClick={placeOrder}
          style={{ ...styles.btn, ...styles.primary, width: "100%" }}
        >
          Place Order
        </button>
      </div>
    </div>
  );
}

/* CONFIRMATION */
function Confirmation() {
  const { id } = useParams();

  return (
    <div style={{ textAlign: "center", padding: "100px" }}>
      <h1>🎉 Order Successful</h1>
      <h3>Order ID: {id}</h3>
      <Link to="/">Go Home</Link>
    </div>
  );
}

/* ORDERS */
function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/orders")
      .then(res => setOrders(res.data));
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Orders</h2>

      {orders.map(o => (
        <div key={o._id} style={styles.card}>
          <p>Total: ₹{o.total}</p>
        </div>
      ))}
    </div>
  );
}

/* WISHLIST */
function Wishlist({ wishlist, addToCart }) {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Wishlist</h2>

      {wishlist.map(item => (
        <div key={item._id} style={styles.card}>
          <p>{item.name} - ₹{item.price}</p>
          <button onClick={() => addToCart(item)}>Move to Cart</button>
        </div>
      ))}
    </div>
  );
}

/* APP */
export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  const addToCart = product => {
    const exists = cart.find(p => p._id === product._id);

    if (exists) {
      setCart(cart.map(p =>
        p._id === product._id ? { ...p, qty: p.qty + 1 } : p
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const addToWishlist = product => {
    if (!wishlist.find(p => p._id === product._id)) {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar cart={cart} wishlist={wishlist} />

      <Routes>
        <Route path="/" element={<Home products={products} addToCart={addToCart} addToWishlist={addToWishlist} />} />
        <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
        <Route path="/confirmation/:id" element={<Confirmation />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/wishlist" element={<Wishlist wishlist={wishlist} addToCart={addToCart} />} />
      </Routes>
    </div>
  );
}