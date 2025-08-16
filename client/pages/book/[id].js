import { useRouter } from 'next/router';
import { useState } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Book() {
  const router = useRouter();
  const { id } = router.query;

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleBooking = async () => {
    try {
      // 1. Create booking entry first (optional to create after payment)
      const bookingRes = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/bookings/create`, {
        user: "<YOUR_USER_ID>",
        guide: id,
        date,
        time
      });

      const bookingId = bookingRes.data._id;

      // 2. Create Razorpay order
      const orderRes = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/payments/create-order`, {
        amount: 500, // replace with guide pricing dynamically
        currency: "INR",
        receipt: bookingId
      });

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderRes.data.amount,
        currency: orderRes.data.currency,
        order_id: orderRes.data.id,
        name: "Travhelp",
        description: "Guide Booking Payment",
        handler: function (response) {
          alert("Payment successful!");
          router.push('/dashboard');
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />
      <h2>Book Guide</h2>
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input type="time" value={time} onChange={e => setTime(e.target.value)} />
      <button onClick={handleBooking}>Pay & Confirm Booking</button>
      <Footer />
    </>
  );
}
