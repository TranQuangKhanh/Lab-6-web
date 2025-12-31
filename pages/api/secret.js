export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json({ secret: "Next.js is cool" });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
