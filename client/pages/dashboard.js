import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/bookings/user/<USER_ID>`)
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <h2>Your Dashboard</h2>
      <div>
        {bookings.map(b => (
          <div key={b._id} style={{ border: '1px solid #ddd', margin: 10, padding: 10 }}>
            <p>Guide: {b.guide.name}</p>
            <p>Date: {b.date}</p>
            <p>Time: {b.time}</p>
            {b.call_link && (
              <a href={b.call_link} target="_blank" rel="noreferrer">
                <button>Join Video Call</button>
              </a>
            )}
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
