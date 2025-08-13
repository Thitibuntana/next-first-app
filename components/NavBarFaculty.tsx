import Link from "next/link";
export default function NavBarFaculty() {
  return (
    <nav>
      <div className="flex justify-center gap-4 py-5 bg-gray-500">
        <Link href="/faculty/artandsci">Art & Science</Link>
        <Link href="/faculty/engineer">Engineering</Link>
        <Link href="/faculty/business">Business</Link>
        <Link href="/faculty/law">Law</Link>
      </div>
    </nav>
  );
}
