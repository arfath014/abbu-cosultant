import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found | Abbu Rexine Work And Auto Consultant"
        description="The requested page could not be found."
        path="/404"
      />
      <section className="flex min-h-[60vh] items-center justify-center bg-[#0b0c0e] px-4 py-24 text-center">
        <div className="max-w-lg border border-white/10 bg-[#121418] p-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
            404 • Route Not Found
          </span>
          <h1 className="mt-3 font-display text-5xl font-bold uppercase text-[#f5f3ee]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-[#9ea4b0]">
            The page you are looking for does not exist or may have moved.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 bg-[#d9822b] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#0b0c0e] hover:bg-[#e89b48]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back To Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
