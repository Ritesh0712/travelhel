import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function GuideProfile() {
  const router = useRouter();
  const { id } = router.query;
  const [guide, setGuide] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/guides/${id}`)
        .then(res => setGuide(res.data))
        .catch(err => console.log(err));
    }
  }, [id]);

  if (!guide) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <h1>{guide.user.name}</h1>
      <p>{guide.bio}</p>
      <p>Expertise: {guide.expertise}</p>
      <p>City: {guide.city}</p>
      <p>Pricing: ₹{guide.pricing}</p>
      <Link href={`/book/${guide._id}`}>
        <button>Book Now</button>
      </Link>
      <Footer />
    </>
  );
}
