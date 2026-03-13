export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Understanding Corporate Tax Compliance in Ghana",
      excerpt: "A comprehensive guide to navigating corporate tax requirements and deadlines in Ghana for local and foreign businesses.",
      date: "January 15, 2025",
      category: "Tax Services",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Starting Your Business in Ghana: Complete Registration Guide",
      excerpt: "Everything you need to know about company registration, from choosing business structure to obtaining necessary permits.",
      date: "January 10, 2025",
      category: "Business Registration",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Payroll Management Best Practices for Growing Businesses",
      excerpt: "Streamline your payroll processes with these proven strategies and avoid common compliance pitfalls.",
      date: "January 5, 2025",
      category: "Payroll",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Financial Planning Strategies for Small Businesses",
      excerpt: "Essential financial planning tips to help your small business achieve sustainable growth and profitability.",
      date: "December 28, 2024",
      category: "Financial Planning",
      readTime: "7 min read"
    }
  ]

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-max-width">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
              Business Insights & Updates
            </h1>
            <p className="text-xl text-secondary-600 max-w-3xl mx-auto">
              Stay informed with the latest business trends, tax updates, and financial insights 
              from our team of experts at Arilyd & Associates.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-white">
        <div className="container-max-width">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                      {post.category}
                    </span>
                    <span className="text-secondary-500 text-sm">{post.readTime}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-secondary-800 mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-secondary-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-secondary-500 text-sm">{post.date}</span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                      Read More →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="btn-primary">
              Load More Articles
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section-padding bg-secondary-800 text-white">
        <div className="container-max-width">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Stay Updated with Business Insights
            </h2>
            <p className="text-secondary-300 mb-8">
              Subscribe to our newsletter for the latest business tips, tax updates, and financial advice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-secondary-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export const metadata = {
  title: 'Blog | Arilyd & Associates',
  description: 'Read the latest business insights, tax updates, and financial advice from our team of experts at Arilyd & Associates.',
}
