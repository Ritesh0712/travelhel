import Link from 'next/link';

export default function GuideCard({ guide }) {
  return (
    <div className="border p-4 rounded shadow">
      <img src={guide.image} alt={guide.expertise} className="w-full h-48 object-cover rounded" />
      <h2 className="text-lg font-bold mt-2">{guide.expertise}</h2>
      <p>{guide.city}</p>
      <p>₹{guide.pricing}</p>
      <Link href={`/guide/${guide._id}`}>
        <button className="bg-blue-500 text-white px-4 py-2 mt-2 rounded">View Profile</button>
      </Link>
    </div>
  );
}
