
const affiliateLink =
  "https://04ec1wndu618wf1hrlik7cvldi.hop.clickbank.net";

const ingredients = [
  "Yamabushitake (Lion’s Mane)",
  "Premium Spirulina",
  "Moringa Extract",
  "Heritage Tamarind Extract",
  "French Maritime Pine Bark Extract",
  "Pure Chlorella",
  "Elder Mahogany Neem",
  "Ginkgo Biloba",
  "Bacopa Monnieri",
];

function App() {
  return (
    <div className="min-h-screen bg-[#f8faf7] text-[#24352b]">
      {/* HEADER */}
      <header className="border-b border-green-900/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-green-900"
          >
            Pineal Guardian X
          </a>

          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            Discover More
          </a>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section
          id="home"
          className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24"
        >
          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-800">
              Product Overview
            </span>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-green-950 md:text-5xl">
              A Closer Look at Pineal Guardian X
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Discover Pineal Guardian X, a liquid dietary supplement
              featuring a blend of botanical ingredients and extracts.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Explore its ingredients, learn more about the product, and
              visit the official website for additional information.
            </p>

            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-green-800 px-8 py-4 font-semibold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-1 hover:bg-green-900"
            >
              Visit Official Website
              <span className="ml-2">→</span>
            </a>

            <p className="mt-4 text-xs text-gray-500">
              Individual results may vary. See the official website for
              product details.
            </p>
          </div>

          <div className="flex justify-center rounded-3xl bg-white p-6 shadow-xl shadow-green-950/5">
            <img
              src="/images/pineal%20guardian%20oficial%20image.avif"
              alt="Pineal Guardian X official product image"
              className="max-h-[480px] w-full object-contain"
            />
          </div>
        </section>

        {/* PRODUCT OVERVIEW */}
        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="flex justify-center">
              <img
                src="/images/pineal%20guardian%20individual%20image.avif"
                alt="Pineal Guardian X product presentation"
                className="max-h-[420px] w-full rounded-2xl object-contain"
              />
            </div>

            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-green-700">
                About the product
              </span>

              <h2 className="mt-3 text-3xl font-bold text-green-950 md:text-4xl">
                Getting to Know Pineal Guardian X
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Pineal Guardian X is presented as a liquid dietary
                supplement containing a combination of botanical
                ingredients and plant extracts.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                If you are considering this product, take a closer look
                at its ingredient list, directions, and information
                provided by the manufacturer.
              </p>

              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex rounded-full border border-green-800 px-7 py-3 font-semibold text-green-800 transition hover:bg-green-800 hover:text-white"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* INGREDIENTS */}
        <section className="bg-[#f1f6f0] py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-green-700">
                Product composition
              </span>

              <h2 className="mt-3 text-3xl font-bold text-green-950 md:text-4xl">
                A Look at the Ingredients
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
                The product information lists a selection of botanical
                ingredients and extracts. Here are some of the ingredients
                featured in its formulation.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {ingredients.map((ingredient, index) => (
                <div
                  key={ingredient}
                  className="flex items-center gap-4 rounded-xl border border-green-900/10 bg-white p-5 shadow-sm"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 font-semibold text-green-800">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-medium text-gray-700">
                    {ingredient}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
              Please check the official product label for the complete
              and most up-to-date ingredient information.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-green-950 px-6 py-20 text-center text-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold md:text-4xl">
              Want to Learn More About Pineal Guardian X?
            </h2>

            <p className="mt-5 leading-7 text-green-100/80">
              Visit the official website to review the product details,
              available options, and additional information.
            </p>

            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-white px-9 py-4 font-bold text-green-950 transition hover:-translate-y-1 hover:bg-green-100"
            >
              Visit Official Website →
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-5 border-b border-gray-200 pb-7 text-center md:flex-row md:text-left">
            <span className="text-lg font-bold text-green-900">
              Pineal Guardian X
            </span>

            <nav className="flex flex-wrap justify-center gap-5 text-sm text-gray-500">
              <a href="/privacy.html" className="hover:text-green-800">
                Privacy Policy
              </a>

              <a
                href="/disclaimer.html"
                className="hover:text-green-800"
              >
                Disclaimer
              </a>

              <a
                href="/affiliate-disclosure.html"
                className="hover:text-green-800"
              >
                Affiliate Disclosure
              </a>
            </nav>
          </div>

          <div className="pt-7 text-center text-xs leading-6 text-gray-500">
            <p>
              This website is an independent affiliate page and is not
              the official Pineal Guardian X website.
            </p>

            <p className="mt-2">
              As an affiliate, we may earn a commission from qualifying
              purchases made through links on this page.
            </p>

            <p className="mt-2">
              This product is not intended to diagnose, treat, cure,
              or prevent any disease. Always consult a qualified
              healthcare professional before using dietary supplements.
            </p>

            <p className="mt-5">
              © {new Date().getFullYear()} Pineal Guardian X. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
