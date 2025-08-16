import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [guides, setGuides] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/users`).then(res => setUsers(res.data));
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/guides`).then(res => setGuides(res.data));
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/bookings`).then(res => setBookings(res.data));
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/products`).then(res => setProducts(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <h2 style={{ textAlign: 'center', marginTop: 20 }}>Admin Panel</h2>

      <section style={{ padding: 20 }}>
        <h3>All Users</h3>
        {users.map(u => <p key={u._id}>{u.name} ({u.email})</p>)}
      </section>

      <section style={{ padding: 20 }}>
        <h3>All Guides</h3>
        {guides.map(g => <p key={g._id}>{g.user.name} – {g.city}</p>)}
      </section>

      <section style={{ padding: 20 }}>
        <h3>All Bookings</h3>
        {bookings.map(b => <p key={b._id}>{b.guide.user.name} booked by {b.user.name} on {b.date}</p>)}
      </section>

      <section style={{ padding: 20 }}>
        <h3>Affiliate Products</h3>
        {products.map(p => <p key={p._id}>{p.name} – ₹{p.price}</p>)}
      </section>

      <Footer />
    </>
  );
}
