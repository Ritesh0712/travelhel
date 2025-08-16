import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ textAlign: 'center', marginTop: 50 }}>
        <h1>Find Trusted Travel Guides Worldwide</h1>
        <Link href="/explore">
          <button style={{ marginTop: 20, padding: '10px 20px' }}>Explore Guides</button>
        </Link>
      </main>
      <Footer />
    </>
  );
}
