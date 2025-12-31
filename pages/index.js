import Link from "next/link";

export default function Home({ posts }) {
  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Lab 6 — Dynamic Blog</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.id} style={{ margin: "8px 0" }}>
            <Link href={`/blog/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export async function getStaticProps() {
  const posts = await import("../data/posts.json").then((m) => m.default);
  return { props: { posts } };
}
