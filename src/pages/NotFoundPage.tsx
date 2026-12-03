import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>Looks like this page took a different route.</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button-primary" to="/">Back to homepage</Link>
    </main>
  );
}