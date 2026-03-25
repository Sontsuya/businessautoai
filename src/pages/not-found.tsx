import { Link } from "wouter";
import { Button } from "@/components/Shared";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-black text-slate-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-6">Page Not Found</h2>
      <p className="text-slate-600 max-w-md mx-auto mb-8">
        We couldn't find the page you're looking for. It might have been moved or deleted.
      </p>
      <Button as={Link} href="/" variant="primary">
        Return to Homepage
      </Button>
    </div>
  );
}
