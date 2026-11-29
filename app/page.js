import Link from "next/link";

export default function Home() {
  return (
    <div className="text-white">
      {/* Split Hero Section */}
      <div className="max-w-5xl mx-auto px-4 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side: Heading, Tagline, Buttons */}
        <div className="space-y-5">
          <span className="inline-block bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-medium px-3 py-1 rounded-full">
            ☕ Simple Creator Crowdfunding
          </span>

          <h1 className="font-bold text-4xl md:text-5xl leading-tight">
            Get Me A{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Chai
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-md">
            A simple crowdfunding space where fans and friends can support your work by buying you a virtual cup of chai.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/login">
              <button className="text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 font-semibold rounded-lg text-sm px-6 py-2.5">
                Start Here
              </button>
            </Link>

            <a href="#about">
              <button className="text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 font-medium rounded-lg text-sm px-6 py-2.5">
                Read More
              </button>
            </a>
          </div>
        </div>

        {/* Right Side: Simple Preview Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl">
                🫖
              </div>
              <div>
                <p className="font-semibold text-sm">@studentdev</p>
                <p className="text-xs text-slate-400">Building open-source projects</p>
              </div>
            </div>
            <span className="text-xs bg-slate-800 text-amber-400 px-2.5 py-1 rounded-md border border-slate-700">
              ₹50 raised
            </span>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 flex justify-between items-center">
              <span>Rohan &bull; &ldquo;Great tutorial!&rdquo;</span>
              <span className="font-bold text-amber-400">₹30</span>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 flex justify-between items-center">
              <span>Ananya &bull; &ldquo;Have a chai ☕&rdquo;</span>
              <span className="font-bold text-amber-400">₹20</span>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <span className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-300">
              Pay ₹10
            </span>
            <span className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-300">
              Pay ₹20
            </span>
            <span className="bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-300">
              Pay ₹30
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-slate-800 h-px w-full"></div>

      {/* Your fans can buy you a chai section */}
      <div id="about" className="max-w-5xl mx-auto px-4 py-16">
        <div className="mb-10">
          <p className="text-amber-400 text-sm font-medium mb-1">How it works</p>
          <h2 className="text-2xl md:text-3xl font-bold">
            Your fans can buy you a chai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center">
                💻
              </span>
              <span className="text-xs font-mono text-slate-500">01</span>
            </div>
            <h3 className="font-bold text-lg">Fans want to help</h3>
            <p className="text-slate-400 text-sm">
              Share your personal chai link so your audience can easily cheer you on.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center">
                🪙
              </span>
              <span className="text-xs font-mono text-slate-500">02</span>
            </div>
            <h3 className="font-bold text-lg">Fans want to contribute</h3>
            <p className="text-slate-400 text-sm">
              Supporters send small tips starting from ₹10 directly through Razorpay.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl bg-slate-800 w-12 h-12 rounded-lg flex items-center justify-center">
                🤝
              </span>
              <span className="text-xs font-mono text-slate-500">03</span>
            </div>
            <h3 className="font-bold text-lg">Fans want to collaborate</h3>
            <p className="text-slate-400 text-sm">
              Read supporter messages on your page and grow a closer creator community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
