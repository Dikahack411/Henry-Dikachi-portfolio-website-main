import Link from "next/link";

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable Web Applications with Next.js",
      excerpt:
        "Learn how to create performant and scalable web applications using Next.js, TypeScript, and modern development practices.",
      category: "Web Development",
      date: "March 15, 2024",
      readTime: "8 min read",
      featured: true,
    },
    {
      id: 2,
      title: "The Future of Frontend Development: What's Next?",
      excerpt:
        "Exploring emerging trends in frontend development, from AI-powered tools to new frameworks and technologies.",
      category: "Technology",
      date: "March 10, 2024",
      readTime: "6 min read",
      featured: false,
    },
    {
      id: 3,
      title: "Optimizing React Performance: Best Practices",
      excerpt:
        "Discover proven techniques to improve React application performance, from code splitting to memoization strategies.",
      category: "React",
      date: "March 5, 2024",
      readTime: "10 min read",
      featured: false,
    },
    {
      id: 4,
      title: "Getting Started with TypeScript in 2024",
      excerpt:
        "A comprehensive guide to TypeScript for developers looking to add type safety to their JavaScript projects.",
      category: "TypeScript",
      date: "February 28, 2024",
      readTime: "12 min read",
      featured: false,
    },
    {
      id: 5,
      title: "Design Systems: Building Consistent UI Components",
      excerpt:
        "How to create and maintain a design system that ensures consistency across your entire application.",
      category: "UI/UX",
      date: "February 20, 2024",
      readTime: "7 min read",
      featured: false,
    },
    {
      id: 6,
      title: "Deploying Next.js Applications to Production",
      excerpt:
        "Step-by-step guide to deploying your Next.js applications with best practices for performance and reliability.",
      category: "DevOps",
      date: "February 15, 2024",
      readTime: "9 min read",
      featured: false,
    },
  ];

  const categories = [
    "All",
    "Web Development",
    "React",
    "TypeScript",
    "UI/UX",
    "Technology",
    "DevOps",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <section className="bg-white dark:bg-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Blog
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Thoughts, tutorials, and insights about web development,
              technology, and the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Featured Post
          </h2>
          {blogPosts
            .filter((post) => post.featured)
            .map((post) => (
              <div
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"
              >
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">
                      {post.date}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 text-sm">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    Read more
                    <svg
                      className="ml-2 w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            All Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts
              .filter((post) => !post.featured)
              .map((post) => (
                <article
                  key={post.id}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded">
                        {post.category}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        {post.date}
                      </span>
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
                      >
                        Read more →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-blue-100">
            Get notified when I publish new articles about web development and
            technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
