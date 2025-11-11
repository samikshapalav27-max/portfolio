export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-black/40 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-2xl font-bold tracking-wide text-cyan-400 hover:scale-105 transition">Samiksha Palav</h1>
        <div className="flex space-x-6">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col justify-center items-center text-center py-32 px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Hi, I’m Samiksha 👋</h2>
        <p className="text-lg text-gray-300 max-w-2xl">
          A passionate BCA student exploring the world of coding, AI, and cybersecurity — one project at a time.
        </p>
        <div className="mt-6 flex space-x-4">
          <a
            href="mailto:samiksha.palav27@gmail.com"
            className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/samiksha-p-7b799a314/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black font-semibold transition"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-24 py-16">
        <h3 className="text-3xl font-semibold text-cyan-400 mb-4">About Me</h3>
        <p className="text-gray-300 leading-relaxed max-w-3xl">
          I’m a BCA student who loves solving problems through code. My interests span across
          web development, AI-driven tools, and ethical hacking. I enjoy learning new technologies
          and building projects that make a difference. When I’m not coding, I like exploring design ideas
          and learning languages.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-24 py-16 bg-gray-950/40">
        <h3 className="text-3xl font-semibold text-cyan-400 mb-8">Projects</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Example project cards */}
          <div className="p-6 bg-black/40 rounded-2xl shadow-md border border-gray-800 hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-2">AI Chatbot</h4>
            <p className="text-gray-400 text-sm mb-3">
              An intelligent chatbot that answers questions and adapts to user tone using NLP models.
            </p>
            <button className="text-cyan-400 hover:text-cyan-300">View Repo →</button>
          </div>

          <div className="p-6 bg-black/40 rounded-2xl shadow-md border border-gray-800 hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-2">Portfolio Website</h4>
            <p className="text-gray-400 text-sm mb-3">
              A personal portfolio showcasing my projects and skills with a clean, modern design.
            </p>
            <button className="text-cyan-400 hover:text-cyan-300">View Repo →</button>
          </div>

          <div className="p-6 bg-black/40 rounded-2xl shadow-md border border-gray-800 hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-2">Resume Scanner</h4>
            <p className="text-gray-400 text-sm mb-3">
              A resume analysis tool that uses AI to extract key skills and match job requirements.
            </p>
            <button className="text-cyan-400 hover:text-cyan-300">View Repo →</button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-24 py-16 text-center">
        <h3 className="text-3xl font-semibold text-cyan-400 mb-4">Contact</h3>
        <p className="text-gray-300 mb-6">
          I’m always open to new opportunities, collaborations, or discussions.
          Reach me via email or connect on LinkedIn!
        </p>
        <a
          href="mailto:samiksha.palav27@gmail.com"
          className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition"
        >
          samiksha.palav27@gmail.com
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 border-t border-gray-800 text-sm">
        © {new Date().getFullYear()} Samiksha Palav. All Rights Reserved.
      </footer>
    </div>
  );
}
