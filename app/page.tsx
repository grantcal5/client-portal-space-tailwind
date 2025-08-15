
import Link from "next/link";
export default function Home() {
  return (
    <main className="space-y-4">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p><Link className="text-brand underline" href="/projects">Go to Projects</Link></p>
    </main>
  );
}
