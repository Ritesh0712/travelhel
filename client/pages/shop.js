import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Shop() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <h2>Travel Essentials Shop</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {products.map(p => (
          <div key={p._id} style={{ border: '1px solid #ddd', margin: 10, padding: 20 }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>₹{p.price}</p>
            <a href={p.affiliate_link} target="_blank" rel="noreferrer">
              <button>Buy Now</button>
            </a>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
