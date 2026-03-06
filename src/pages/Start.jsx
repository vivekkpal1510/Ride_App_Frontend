import { Link } from 'react-router'

const Start = () => {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
      className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/85 z-10" />
      <div className="relative z-20 h-full flex flex-col justify-between pt-10">
        <div className="px-8">
          <img
            className="w-16"
            src="https://cdn-assets-eu.frontify.com/s3/frontify-enterprise-files-eu/eyJwYXRoIjoid2VhcmVcL2ZpbGVcLzhGbTh4cU5SZGZUVjUxYVh3bnEyLnN2ZyJ9:weare:F1cOF9Bps96cMy7r9Y2d7affBYsDeiDoIHfqZrbcxAw?width=1200&height=417"
            alt="Uber Logo"
          />
        </div>
        <div className="px-8 mb-4">
          <p className="text-white/50 text-xs tracking-[0.25em] uppercase mb-3 font-light">
            Move with
          </p>
          <h1
            className="text-white font-black leading-none mb-3"
            style={{ fontSize: 'clamp(48px, 13vw, 76px)', letterSpacing: '-2px' }}
          >
            Confidence
          </h1>
          <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">
            Safe, reliable rides wherever you need to go.
          </p>
        </div>
        <div
          className="bg-white rounded-t-3xl px-6 pt-8 pb-12"
          style={{ boxShadow: '0 -20px 60px rgba(0,0,0,0.5)' }}
        >
          <Link
            to="/login"
            className="flex items-center justify-center w-full bg-black text-white font-bold py-4 rounded-2xl text-sm tracking-wide transition-all duration-200 active:scale-95"
          >
            Get Started
          </Link>
          <p className="text-center text-gray-400 text-xs mt-5 leading-relaxed">
            By continuing, you agree to our{' '}
            <span className="text-black font-medium underline underline-offset-2 cursor-pointer">
              Terms of Service
            </span>{' '}
            and{' '}
            <span className="text-black font-medium underline underline-offset-2 cursor-pointer">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Start