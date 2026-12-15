import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>
        <span className="badge badge-primary">New</span> 2026 Reamp 📀
      </h1>
      <p>
        New playlist for 2026, a year for EMO ROCK!{" "}
        <Link href="/2026">Read more</Link>
      </p>
      <div className="divider" />
      <h1>2025 Reamp 💿</h1>
      <p>
        My FIRST EVER playlist on this website, for the amazing 2025! It's a
        year of JAZZ! <Link href="/2025">Read more</Link>
      </p>
    </>
  );
}
