export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center bg-gradient-to-br from-slate-900 to-blue-900">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold">
              Hi, I'm <span className="text-sky-400">Naba Ilyas</span>
            </h1>

            <p className="text-2xl text-slate-300">
              Mechanical Engineer ⚙️ | AI Developer
            </p>

            <p className="text-lg text-slate-400 max-w-lg">
              Exploring AI + Aerospace <br />
              Building intelligent systems & smart machines.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#contact"
                className="bg-sky-500 hover:bg-sky-600 px-8 py-3 rounded-full font-medium transition"
              >
                Get In Touch
              </a>

              <a
                href="#projects"
                className="border border-slate-400 hover:border-white px-8 py-3 rounded-full font-medium transition"
              >
                View Projects
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="naba.pi.jpeg"
              alt="Naba Ilyas"
              className="w-80 h-80 object-cover rounded-3xl border-4 border-purple-500 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-3">
                AI-Powered Digital Stethoscope
              </h3>
              <p className="text-slate-400">
                Raspberry Pi + Machine Learning based heart sound analysis
                system.
              </p>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-3">
                Automatic Radar Missile Launcher
              </h3>
              <p className="text-slate-400">
                Final-year project demonstrating an automated targeting
                mechanism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 bg-slate-950 border-t border-slate-800"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>

          <div className="space-y-4 text-lg">
            <p>
              <span className="text-sky-400 font-semibold">Mobile:</span>{" "}
              0326-5686484
            </p>

            <p>
              <span className="text-sky-400 font-semibold">Email:</span>{" "}
              nabailyas02@gmail.com
            </p>
          </div>

          <p className="mt-12 text-slate-400">
            Open to opportunities in Mechanical Design, Manufacturing, and
            AI-driven Engineering.
          </p>
        </div>
      </section>
    </main>
  );
}