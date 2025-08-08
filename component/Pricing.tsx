const pricingTiers = [
  {
    title: "Free",
    monthlyPrice: 0,
    buttonText: "Get started for free",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "2GB storage",
      "Integrations",
      "Basic support",
    ],
  },
  {
    title: "Pro",
    monthlyPrice: 9,
    buttonText: "Sign up now",
    popular: true,
    inverse: true,
    features: [
      "Up to 50 project members",
      "Unlimited tasks and projects",
      "50GB storage",
      "Integrations",
      "Priority support",
      "Advanced support",
      "Export support",
    ],
  },
  {
    title: "Business",
    monthlyPrice: 19,
    buttonText: "Sign up now",
    popular: false,
    inverse: false,
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "200GB storage",
      "Integrations",
      "Dedicated account manager",
      "Custom fields",
      "Advanced analytics",
      "Export capabilities",
      "API access",
      "Advanced security features",
    ],
  },
];

export const Pricing = () => {
  return (
    <div className="pt-10 overflow-clip flex flex-col justify-center items-center align-middle bg-gradient-to-bl from-white to-black min-h-screen">
      <div className="text-white text-center mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4">Pricing</h1>
        <p className="text-lg text-white ">Free forever. Upgrade for unlimited tasks, better security and exclusive features</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 pb-4 items-start">
        {pricingTiers.map((tier, index) => (
          <div
            key={tier.title}
            className={`relative rounded-2xl p-8 shadow-xl transition-transform hover:scale-105 h-fit ${
              tier.popular
                ? 'bg-gray-800 border-2 border-blue-500 text-white scale-105'
                : 'bg-white border border-gray-200 text-gray-900'
            }`}
          >
            {tier.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">{tier.title}</h3>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold">${tier.monthlyPrice}</span>
                <span className={`ml-1 ${tier.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  /month
                </span>
              </div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {tier.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start">
                  <svg
                    className={`w-5 h-5 mt-0.5 mr-3 flex-shrink-0 ${
                      tier.popular ? 'text-blue-400' : 'text-green-500'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className={`text-sm ${tier.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            
            <button
              className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
                tier.popular
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-900 hover:bg-gray-800 text-white'
              }`}
            >
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};