import { useRouter } from "next/router";

export default function Post({ post }) {
  const router = useRouter();
  if (router.isFallback) return <div style={{ padding: 24 }}>Loading...</div>;
  if (!post) return <div style={{ padding: 24 }}>Post not found</div>;
  return (
    <article style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}

export async function getStaticPaths() {
  const posts = await import("../../data/posts.json").then((m) => m.default);
  const paths = posts.map((p) => ({ params: { id: String(p.id) } }));
  // fallback: true to allow adding new posts without restarting dev server
  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const posts = await import("../../data/posts.json").then((m) => m.default);
  const post = posts.find((p) => String(p.id) === params.id);
  if (!post) return { notFound: true };
  return { props: { post } };
}
