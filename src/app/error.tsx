'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-err-bg border border-err-edge flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl text-err font-mono font-bold">!</span>
        </div>
        <h2 className="text-lg font-display font-bold text-txt mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-txt-muted mb-6">
          An unexpected error occurred. Your data is safe in your browser.
        </p>
        <button onClick={reset} className="btn-primary">
          Try again
        </button>
      </div>
    </div>
  );
}
