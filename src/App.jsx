
const affiliateLink =
  'https://04ec1wndu618wf1hrlik7cvldi.hop.clickbank.net'

const ingredients = [
  'Yamabushitake (Lion’s Mane)',
  'Premium Spirulina',
  'Moringa Extract',
  'Heritage Tamarind Extract',
  'French Maritime Pine Bark Extract',
  'Pure Chlorella',
  'Elder Mahogany Neem',
  'Ginkgo Biloba',
  'Bacopa Monnieri',
]

function App() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] text-[#252820]">

      <header className="border-b border-[#e8e6dc] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="#" className="text-xl font-bold tracking-tight">
            Pineal Guardian <span className="text-[#71815c]">X</span>
          </a>

          <a href="#overview" className="text-sm font-medium text-gray-600 hover:text-black">
            Product Overview
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#71815c]">
              Independent Product Review
            </span>

            <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
              A Closer Look at Pineal Guardian X
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
              Exploring the formula, ingredients, product
              information and important considerations before
              making a purchase.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#overview"
                className="rounded-lg bg-[#526746] px-7 py-4 font-semibold text-white transition hover:bg-[#405438]"
              >
                Explore the Product
              </a>

              <a
                href="#ingredients"
                className="rounded-lg border border-[#526746] px-7 py-4 font-semibold text-[#526746] transition hover:bg-white"
              >
                View Ingredients
              </a>
            </div>

            <p className="mt-5 text-xs text-gray-500">
              Independent information. Not medical advice.
            </p>
          </div>

          <div className="flex min-h-[320px] items-center justify-center rounded-3xl bg-[#e9eadf] p-10">
            <div className="max-w-sm text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-4xl shadow-sm">
                ✦
              </div>
              <p className="mt-6 text-2xl font-semibold">
                Pineal Guardian X
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Liquid dietary supplement
              </p>
              <p className="mt-5 text-xs text-gray-500">
                Product details should be checked against the
                manufacturer's current information.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section id="overview" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6">

          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#71815c]">
              Product Information
            </span>

            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              What Is Pineal Guardian X?
            </h2>
          </div>

          <p className="mx-auto mt-7 max-w-3xl text-center leading-8 text-gray-600">
            According to the seller, Pineal Guardian X is a
            liquid dietary supplement featuring a blend of
            plant-based and mushroom ingredients. The product
            is marketed for adults interested in general
            wellness.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f7f6f2] p-6 text-center">
              <p className="text-sm text-gray-500">Product format</p>
              <p className="mt-2 font-semibold">Liquid drops</p>
            </div>

            <div className="rounded-2xl bg-[#f7f6f2] p-6 text-center">
              <p className="text-sm text-gray-500">Bottle size</p>
              <p className="mt-2 font-semibold">2 fl oz / 60 mL</p>
            </div>

            <div className="rounded-2xl bg-[#f7f6f2] p-6 text-center">
              <p className="text-sm text-gray-500">Listed formula</p>
              <p className="mt-2 font-semibold">9 ingredients</p>
            </div>
          </div>

        </div>
      </section>

      <section id="ingredients" className="py-20">
        <div className="mx-auto max-w-5xl px-6">

          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#71815c]">
              Formula Overview
            </span>

            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Ingredients Listed by the Seller
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              These are the nine ingredients identified in the
              seller's published product information.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ingredients.map((ingredient, index) => (
              <div
                key={ingredient}
                className="flex items-center gap-4 rounded-xl border border-[#e8e6dc] bg-white p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e9eadf] font-semibold text-[#526746]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="font-medium">{ingredient}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm leading-relaxed text-gray-500">
            Note: Individual ingredient amounts are not clearly
            disclosed in the product information reviewed.
            Check the product label for complete details.
          </p>

        </div>
      </section>

      <section className="bg-[#e9eadf] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#526746]">
            Before You Buy
          </span>

          <h2 className="mt-4 text-3xl font-semibold">
            Make an Informed Decision
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-700">
            Review the complete ingredient list, serving
            instructions, current pricing and refund terms
            before placing an order.
          </p>

          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="mt-8 inline-block rounded-lg bg-[#526746] px-9 py-4 font-semibold text-white transition hover:bg-[#405438]"
          >
            Visit the Official Website
          </a>

          <p className="mt-4 text-xs text-gray-600">
            This is an affiliate link. We may earn a commission
            if you make a purchase, at no additional cost to you.
          </p>

        </div>
      </section>

      <footer className="bg-[#252820] px-6 py-12 text-center text-sm text-gray-300">
        <p className="font-semibold text-white">
          Pineal Guardian X — Independent Information
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-6">
          <a href="/privacy.html" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="/disclaimer.html" className="hover:text-white">
            Disclaimer
          </a>
          <a href="/affiliate-disclosure.html" className="hover:text-white">
            Affiliate Disclosure
          </a>
        </div>

        <p className="mx-auto mt-7 max-w-3xl text-xs leading-6 text-gray-400">
          This website is independently operated and is not
          affiliated with or endorsed by the product manufacturer.
          Dietary supplements are not intended to diagnose,
          treat, cure or prevent any disease. Individual results
          may vary. Consult a qualified healthcare professional
          before using supplements.
        </p>

        <p className="mt-6 text-xs text-gray-500">
          © 2026 Pineal Guardian X Information. All rights reserved.
        </p>
      </footer>

    </main>
  )
}

export default App
