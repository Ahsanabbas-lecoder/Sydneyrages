export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Sydney Rages</h1>
        <p className="text-xl text-gray-600">Your premier destination for second-hand clothing in Sydney</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-12">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Sydney Rages was born from a passion for sustainable fashion and a desire to make quality clothing
            accessible to everyone. We believe that great style shouldn't come at the expense of our planet.
          </p>
          <p className="text-gray-700 mb-4">
            Founded in Sydney, we've been curating the best second-hand pieces from local donors and fashion
            enthusiasts. Every item in our store has a story, and we're proud to give them a second life.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            We're committed to reducing textile waste and promoting sustainable consumption. By choosing
            second-hand clothing, you're not just saving money – you're making a positive impact on the environment.
          </p>
          <p className="text-gray-700 mb-4">
            Our carefully inspected pieces ensure you get quality fashion that lasts, while our affordable
            prices make sustainable style accessible to all.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8 mb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Sustainable</h3>
            <p className="text-gray-600 text-sm">Reducing textile waste one piece at a time</p>
          </div>

          <div className="text-center">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Affordable</h3>
            <p className="text-gray-600 text-sm">Quality fashion at prices everyone can afford</p>
          </div>

          <div className="text-center">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Quality Assured</h3>
            <p className="text-gray-600 text-sm">Every item is carefully inspected and cleaned</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Visit Us</h2>
        <p className="text-gray-700 mb-4">
          Located in the heart of Sydney, we're open Monday to Saturday.
          Come browse our collection and find your next favorite piece!
        </p>
        <div className="bg-white rounded-lg shadow-md p-6 inline-block">
          <p className="font-semibold text-gray-900">Sydney Rages</p>
          <p className="text-gray-600">123 Fashion Street, Sydney NSW 2000</p>
          <p className="text-gray-600">Mon-Sat: 10am - 6pm</p>
          <p className="text-gray-600">Phone: (02) 1234 5678</p>
        </div>
      </div>
    </div>
  );
}
