
const affiliateLink =
  'https://04ec1wndu618wf1hrlik7cvldi.hop.clickbank.net'

function App() {
  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#252525]">

      <header className="bg-white border-b border-gray-200 py-5 px-6">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <span className="font-bold text-xl">
            Pineal Guardian X
          </span>

          <span className="text-sm text-gray-500">
            Product Information
          </span>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-6 py-20 text-center">

        <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
          PRODUCT OVERVIEW
        </span>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-6">
          Discover What You Should Know About Pineal Guardian X
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
          Explore the product information, review the
          manufacturer's details, and learn what to consider
          before making your decision.
        </p>

        <a
          href="#product"
          className="inline-block mt-9 bg-green-700 hover:bg-green-800 text-white font-bold px-9 py-4 rounded-lg transition"
        >
          Explore the Product
        </a>

        <p className="text-xs text-gray-500 mt-4">
          Please review all product details before purchasing.
        </p>
      </section>

      <section id="product" className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-8">
            About Pineal Guardian X
          </h2>

          <p className="text-gray-600 leading-relaxed text-lg">
            Pineal Guardian X is a product marketed as a
            dietary supplement. If you are considering it,
            take time to review the official product
            information, ingredients, suggested use, and
            applicable warnings.
          </p>

          <div className="mt-8 bg-[#f8f7f3] rounded-xl p-6">
            <h3 className="font-bold text-xl mb-3">
              Things to Review Before Buying
            </h3>

            <ul className="space-y-3 text-gray-600">
              <li>• Read the complete ingredient list.</li>
              <li>• Check the recommended use and warnings.</li>
              <li>• Review the price and refund policy.</li>
              <li>• Consult a healthcare professional if needed.</li>
            </ul>
          </div>

          <div className="text-center mt-10">
            <a
              href={affiliateLink}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold px-9 py-4 rounded-lg transition"
            >
              Visit the Official Website
            </a>

            <p className="text-xs text-gray-500 mt-4">
              This link may generate a commission at no
              additional cost to you.
            </p>
          </div>

        </div>
      </section>

      <footer className="max-w-4xl mx-auto px-6 py-10 text-center text-sm text-gray-500">
        <p>
          This website is an independent promotional page
          and is not the official website of Pineal Guardian X.
        </p>

        <p className="mt-3">
          Affiliate Disclosure: We may earn a commission
          when you purchase through links on this page.
        </p>

        <p className="mt-3">
          © 2026 - All rights reserved.
        </p>
      </footer>

    </main>
  )
}

export default App
