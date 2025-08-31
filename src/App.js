import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <header className="w-full border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <h1 className="text-xl font-bold text-purple-600">Promptly</h1>
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 rounded-lg px-3 py-1 text-sm w-1/2"
        />
      </header>

      <section className="w-full">
        <img
          src="https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1200&q=80"
          alt="Cover"
          className="w-full h-48 object-cover"
        />
      </section>

      <nav className="flex-1 px-6 py-6 space-y-3">
        {["App Download","Image to Image","Text to Image","Image to Video","Text to Video","Creator Prompt","AI News"].map((item) => (
          <Link
            key={item}
            to={`/${item.toLowerCase().replace(/ /g, "-")}`}
            className="block w-full bg-gray-100 rounded-lg px-4 py-3 text-left text-gray-700 font-medium hover:bg-purple-50 hover:text-purple-600"
          >
            {item}
          </Link>
        ))}
      </nav>

      <section className="px-6 py-6 border-t border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold mb-4">Latest AI News</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <article
              key={i}
              className="bg-white p-4 rounded-lg shadow-sm border border-gray-100"
            >
              <h3 className="font-semibold text-sm">AI breakthrough headline {i}</h3>
              <p className="text-xs text-gray-500 mt-1">
                Short description of the latest AI news goes here...
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-gray-500 py-4">
        © {new Date().getFullYear()} Promptly. All rights reserved.
      </footer>
    </div>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
      <h1 className="text-2xl font-bold mb-2">{title}</h1>
      <p className="text-gray-500">This page is under construction. 🚧</p>
      <Link to="/" className="mt-4 text-purple-600 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/app-download" element={<PlaceholderPage title="App Download" />} />
        <Route path="/image-to-image" element={<PlaceholderPage title="Image to Image" />} />
        <Route path="/text-to-image" element={<PlaceholderPage title="Text to Image" />} />
        <Route path="/image-to-video" element={<PlaceholderPage title="Image to Video" />} />
        <Route path="/text-to-video" element={<PlaceholderPage title="Text to Video" />} />
        <Route path="/creator-prompt" element={<PlaceholderPage title="Creator Prompt" />} />
        <Route path="/ai-news" element={<PlaceholderPage title="AI News" />} />
      </Routes>
    </Router>
  );
}
