export default function ShopifyFAQ() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 space-y-4">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
        Frequently Asked Questions
      </h2>

      {/* FAQ ITEM */}
      <div className="border-b pb-4">
        <input type="checkbox" id="faq1" className="peer hidden" />

        <label
          htmlFor="faq1"
          className="flex justify-between items-center cursor-pointer py-4 hover:text-gray-900 text-gray-800"
        >
          <span className="text-lg font-medium">What is your return policy?</span>

          {/* Plus → Minus */}
          <span className="text-2xl font-light transition-all peer-checked:rotate-45">
            +
          </span>
        </label>

        <div
          className="max-h-0 overflow-hidden peer-checked:max-h-40 transition-all duration-300 ease-out"
        >
          <p className="text-gray-600 mt-2 leading-relaxed">
            We accept returns within 30 days for unworn items in original packaging.
          </p>
        </div>
      </div>

      {/* FAQ ITEM */}
      <div className="border-b pb-4">
        <input type="checkbox" id="faq2" className="peer hidden" />

        <label
          htmlFor="faq2"
          className="flex justify-between items-center cursor-pointer py-4 hover:text-gray-900 text-gray-800"
        >
          <span className="text-lg font-medium">Do you ship internationally?</span>

          <span className="text-2xl font-light transition-all peer-checked:rotate-45">
            +
          </span>
        </label>

        <div className="max-h-0 overflow-hidden peer-checked:max-h-40 transition-all duration-300 ease-out">
          <p className="text-gray-600 mt-2 leading-relaxed">
            Yes, we ship globally. Shipping fees are calculated at checkout.
          </p>
        </div>
      </div>

      {/* FAQ ITEM */}
      <div className="border-b pb-4">
        <input type="checkbox" id="faq3" className="peer hidden" />

        <label
          htmlFor="faq3"
          className="flex justify-between items-center cursor-pointer py-4 hover:text-gray-900 text-gray-800"
        >
          <span className="text-lg font-medium">How do I contact support?</span>

          <span className="text-2xl font-light transition-all peer-checked:rotate-45">
            +
          </span>
        </label>

        <div className="max-h-0 overflow-hidden peer-checked:max-h-40 transition-all duration-300 ease-out">
          <p className="text-gray-600 mt-2 leading-relaxed">
            Our support team is available 24/7 via email and live chat.
          </p>
        </div>
      </div>

    </div>
  );
}
