import React, { useState, useEffect } from "react";

/*
  Eyebrow and Shape - Single-file React component built with Tailwind CSS classes.

  How to use:
  1) This is a React component (default export). Drop it into a React app (Create React App, Vite, Next.js, etc.).
  2) Tailwind CSS must be enabled in your project for styles to work. If you don't want Tailwind,
     you can replace classes with your own CSS.
  3) To make edits in the browser, visit the page with ?edit=true appended to the URL.
     Edit mode will allow inline editing of text fields and will save changes to localStorage.
  4) Replace the FRESHA_BOOKING_LINK below with your Fresha booking URL when you have it.
  5) Replace placeholder images, address, phone, and pricing later as needed.

  Quick publishing options:
  - Netlify / Vercel: connect your repo and deploy (recommended for React apps)
  - GitHub Pages: if using CRA, build and publish the static site

  NOTE: The inline-edit feature stores editable fields in the viewer's browser localStorage.
  If you want persistent, shareable changes across devices, deploy the site and edit the source
  files in your repo (or ask me to help deploy and integrate a simple CMS).
*/

const DEFAULT_CONFIG = {
  businessName: "Eyebrow and Shape",
  tagline: "Precision threading for your best brows",
  heroText: "Beautiful brows, expert shaping.",
  about:
    "Welcome to Eyebrow and Shape — professional eyebrow threading with a gentle hand and an eye for symmetry. Book your session and leave feeling confident.",
  servicesIntro: "Click a service to book. Prices and exact services can be edited later.",
  freshaBookingLink: "https://your-fresha-link-here",
  address: "Your address goes here",
  phone: "(xxx) xxx-xxxx",
  instagram: "@yourhandle",
  facebook: "Your Facebook Page",
  heroImage:
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=60",
  gallery: [
    "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=60",
    "https://images.unsplash.com/photo-1520975698518-1d7c6e60b2b6?auto=format&fit=crop&w=800&q=60",
  ],
};

function useEditableConfig() {
  const key = "eyebrow_and_shape_config_v1";
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
    } catch (e) {
      return DEFAULT_CONFIG;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(config));
    } catch (e) {
      console.warn("Could not save config to localStorage", e);
    }
  }, [config]);

  return [config, setConfig];
}

export default function EyebrowAndShapeSite() {
  const urlParams = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
  const editMode = urlParams.get("edit") === "true";

  const [config, setConfig] = useEditableConfig();
  const [menuOpen, setMenuOpen] = useState(false);

  function onChangeField(key) {
    return (e) => {
      const val = e.target.innerText;
      setConfig((c) => ({ ...c, [key]: val }));
    };
  }

  function Editable({ field, tag: Tag = "div", className = "", fallback = "", ...rest }) {
    const content = config[field] || fallback;
    if (!editMode) return <Tag className={className} {...rest}>{content}</Tag>;
    return (
      <Tag
        className={className + " outline-none"}
        contentEditable
        suppressContentEditableWarning
        onBlur={onChangeField(field)}
      >
        {content}
      </Tag>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* NAV */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={config.gallery[0]} alt="logo" className="w-12 h-12 rounded-full object-cover" />
            <div>
              <Editable field="businessName" tag="h1" className="text-xl font-bold" />
              <Editable field="tagline" tag="p" className="text-sm text-gray-600" />
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <a
              href={config.freshaBookingLink}
              className="px-4 py-2 bg-gray-900 text-white rounded-md shadow-sm"
              target="_blank"
              rel="noreferrer"
            >
              Book Now
            </a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setMenuOpen((s) => !s)} className="p-2">
              ☰
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-6 py-4 flex flex-col gap-3">
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#gallery">Gallery</a>
              <a href="#contact">Contact</a>
              <a href={config.freshaBookingLink} target="_blank" rel="noreferrer" className="mt-2 bg-gray-900 text-white px-3 py-2 rounded">Book</a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-3"><Editable field="heroText" tag="span" className="block" /></h2>
            <p className="text-gray-700 mb-6"><Editable field="servicesIntro" tag="span" /></p>
            <a
              href={config.freshaBookingLink}
              target="_blank"
              rel="noreferrer"
              className="inline-block px-6 py-3 bg-gray-900 text-white rounded-md shadow"
            >
              Book Appointment
            </a>
            {editMode && (
              <p className="text-sm text-gray-500 mt-3">Edit mode: changes saved to your browser. To edit the source files, update the code in your project.</p>
            )}
          </div>

          <div className="rounded-lg overflow-hidden shadow">
            <img src={config.heroImage} alt="hero" className="w-full h-64 object-cover" />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mt-12">
          <h3 className="text-2xl font-bold mb-4">Services</h3>
          <p className="text-gray-600 mb-6"><Editable field="servicesIntro" tag="span" /></p>

          {/* Placeholder cards for services - edit in code or replace with dynamic data later */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Eyebrow Threading</h4>
              <p className="text-sm text-gray-600">Precision shaping and maintenance</p>
              <p className="mt-3 font-medium">Price: <span contentEditable={false}>—</span></p>
              <a href={config.freshaBookingLink} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-indigo-600 hover:underline">Book</a>
            </div>

            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Brow Tint</h4>
              <p className="text-sm text-gray-600">Add depth and definition</p>
              <p className="mt-3 font-medium">Price: <span contentEditable={false}>—</span></p>
              <a href={config.freshaBookingLink} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-indigo-600 hover:underline">Book</a>
            </div>

            <div className="p-4 bg-white rounded shadow-sm">
              <h4 className="font-semibold">Brow Lamination</h4>
              <p className="text-sm text-gray-600">Smooths and sets brows for fuller look</p>
              <p className="mt-3 font-medium">Price: <span contentEditable={false}>—</span></p>
              <a href={config.freshaBookingLink} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-indigo-600 hover:underline">Book</a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-12 bg-white p-6 rounded shadow-sm">
          <div className="md:flex gap-6 items-center">
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold mb-3">About</h3>
              <p className="text-gray-700"><Editable field="about" tag="span" /></p>
            </div>
            <div className="md:w-1/2 mt-6 md:mt-0 grid grid-cols-3 gap-2">
              {config.gallery.map((src, i) => (
                <img key={i} src={src} alt={`gallery-${i}`} className="w-full h-24 object-cover rounded" />
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section id="gallery" className="mt-12">
          <h3 className="text-2xl font-bold mb-4">Gallery</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {config.gallery.map((src, i) => (
              <div key={i} className="rounded overflow-hidden shadow-sm">
                <img src={src} alt={`g-${i}`} className="w-full h-48 object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-12 bg-white p-6 rounded shadow-sm">
          <h3 className="text-2xl font-bold mb-4">Contact & Location</h3>
          <div className="md:flex gap-6">
            <div className="md:w-1/2">
              <p className="mb-2"><strong>Address:</strong> <Editable field="address" tag="span" /></p>
              <p className="mb-2"><strong>Phone:</strong> <Editable field="phone" tag="span" /></p>
              <p className="mb-2"><strong>Social:</strong> <Editable field="instagram" tag="span" /> • <Editable field="facebook" tag="span" /></p>

              <div className="mt-4">
                <a href={config.freshaBookingLink} target="_blank" rel="noreferrer" className="px-4 py-2 bg-gray-900 text-white rounded">Book on Fresha</a>
              </div>
            </div>

            <div className="md:w-1/2 mt-6 md:mt-0">
              {/* Map placeholder: replace the src with a Google Maps iframe URL that includes your address */}
              <div className="w-full h-56 bg-gray-100 rounded flex items-center justify-center text-gray-500">
                Map preview — replace with a Google Maps embed iframe in the source code.
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© <Editable field="businessName" tag="span" /> — All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
