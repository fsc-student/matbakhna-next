import { notFound } from "next/navigation";

// Any unknown path under /ar or /en shows our translated 404 page.
export default function CatchAll() {
  notFound();
}
