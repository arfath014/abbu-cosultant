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
      <section className="flex min-h-[60vh] items-center justify-center bg-[#17212B] px-4 py-24 text-center">
        <div className="max-w-lg border border-[#343A40] bg-[#1D2936] p-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A6A]">
            404 • Route Not Found
          </span>
          <h1 className="mt-3 font-display text-5xl font-semibold uppercase text-[#F2EFE8]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm text-[#C2C7CE]">
            The page you are looking for does not exist or may have moved.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 bg-[#B69A6A] px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#17212B] hover:bg-[#C8AF82]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back To Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
