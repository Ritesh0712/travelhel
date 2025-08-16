import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Explore() {
  const [guides, setGuides] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/guides`)
      .then(res => setGuides(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      <Navbar />
      <h2 style={{ textAlign: 'center', marginTop: 20 }}>Available Guides</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {guides.map(guide => (
          <div key={guide._id} style={{ border: '1px solid #ddd', margin: 10, padding: 20 }}>
            <h3>{guide.user.name}</h3>
            <p>{guide.city}</p>
            <Link href={`/guide/${guide._id}`}>
              <button>View Profile</button>
            </Link>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
