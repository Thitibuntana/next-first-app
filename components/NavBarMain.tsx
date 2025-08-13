import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav>
      <div className="flex justify-center gap-4 py-5 bg-gray-500">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/faculty/artandsci">Art & Science</Link>
      </div>
    </nav>
  );
}
