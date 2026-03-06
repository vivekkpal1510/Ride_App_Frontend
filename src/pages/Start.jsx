import { Link } from "react-router";

const Start = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1619059558110-c45be64b73ae?q=80&w=2574&auto=format&fit=crop)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/20 via-transparent to-foreground/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-8">
        {/* Logo */}
        <div>
          <img
            className="w-20 drop-shadow-lg"
            src="https://cdn-assets-eu.frontify.com/s3/frontify-enterprise-files-eu/eyJwYXRoIjoid2VhcmVcL2ZpbGVcLzhGbTh4cU5SZGZUVjUxYVh3bnEyLnN2ZyJ9:weare:F1cOF9Bps96cMy7r9Y2d7affBYsDeiDoIHfqZrbcxAw?width=1200&height=417"
            alt="Uber logo"
          />
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl bg-background/95 backdrop-blur-xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Get Started with Uber
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ride, drive, or order — all from one app.
          </p>
          <Link
            to="/login"
            className="uber-btn mt-5 flex items-center justify-center rounded-xl text-center"
          >
            Continue
          </Link>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            By continuing, you agree to our{" "}
            <span className="underline">Terms of Service</span> and{" "}
            <span className="underline">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Start;
