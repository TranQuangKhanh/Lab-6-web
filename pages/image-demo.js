import Link from "next/link";
import Image from "next/image";

export default function ImageDemo() {
  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Image Optimization Demo</h1>

      <section style={{ marginTop: 24 }}>
        <h2>
          1) Standard &lt;img&gt; (no width/height) — may cause layout shift
        </h2>
        <div style={{ border: "1px solid #ddd", padding: 12 }}>
          <img
            src="/large-photo.svg"
            alt="Large demo"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <p style={{ color: "#555" }}>
          The &lt;img&gt; above does not reserve image dimensions explicitly, so
          it can cause a layout shift when loading.
        </p>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>
          2) &lt;Image&gt; from <code>next/image</code> (with width/height) — no
          layout shift
        </h2>
        <div style={{ border: "1px solid #ddd", padding: 12 }}>
          <Image
            src="/large-photo.svg"
            alt="Large demo"
            width={1200}
            height={800}
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>
        <p style={{ color: "#555" }}>
          The <code>Image</code> component reserves the space for the image
          using the provided width/height and optimizes delivery (format
          conversion, lazy loading, etc.).
        </p>
      </section>

      <p style={{ marginTop: 24 }}>
        <Link href="/">Back home</Link>
      </p>
    </main>
  );
}
