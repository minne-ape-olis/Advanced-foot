import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="container-custom text-center py-20">
        <div className="text-8xl font-bold text-primary-100 mb-4">404</div>
        <h1 className="text-3xl font-bold text-navy-950 mb-4">Page Not Found</h1>
        <p className="text-navy-900/60 mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let us help you find what you need.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4 mr-2" /> Go Home
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
