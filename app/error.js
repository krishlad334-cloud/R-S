"use client";

export default function ErrorPage({ reset }) {
  return (
    <div className="royal-maroon-surface flex min-h-screen flex-col items-center justify-center px-6 text-center text-ivory-white">
      <div className="max-w-md rounded-3xl border border-champagne-gold/45 bg-royal-maroon-dark/80 p-8 shadow-2xl">
        <h1 className="gold-gradient-text font-display text-2xl font-bold">
          Rohit ❤️ Sadhana
        </h1>
        <p className="mt-3 font-serif text-lg text-ivory-white/85">
          Something unexpected happened while displaying the wedding invitation.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="gold-shimmer-btn mt-6 cursor-pointer rounded-full px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.16em] text-royal-maroon-dark"
        >
          Reload Invitation
        </button>
      </div>
    </div>
  );
}
