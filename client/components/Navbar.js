import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 shadow">
      <Link href="/"><h1 className="font-bold text-xl">Travhelp</h1></Link>
      <div>
        <Link href="/login">Login</Link>
        <Link href="/signup" className="ml-4">Signup</Link>
      </div>
    </nav>
  );
}
