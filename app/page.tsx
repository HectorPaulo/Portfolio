import Image from "next/image";

export default function Home() {
  return (
      <div className="relative min-h-screen bg-gradient-to-t from-blue-100 to-gray-500 text-black font-sans overflow-x-hidden select-none">

        <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-6 z-30">
          <div className="text-3xl text-white font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
            HP<span className="text-white">.</span>
          </div>

          <div className="flex gap-8 text-sm font-medium text-white/70">
            <a href="/technologies" className="hover:text-black transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-black after:rounded-full after:opacity-0 hover:after:opacity-100">Tech</a>
            <a href="/projects" className="hover:text-black transition-colors">Projects</a>
            <a href="#blogs" className="hover:text-black transition-colors">Blog</a>
          </div>
        </nav>

        <main className="max-w-7xl mx-auto min-h-screen px-8 md:px-16 flex flex-col justify-center relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center pt-20 pb-10 gap-8">

            <div className="lg:col-span-5 z-20 order-2 lg:order-1 mt-6 lg:mt-0">
              <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none text-white drop-shadow-sm">
                Hector<br />Paulo.
              </h1>

              <div className="w-16 h-1.5 bg-black mt-6 rounded-full"></div>
                <div className="mt-5 left-8 md:left-16 flex gap-20 z-30 text-sm font-semibold text-black/60">
                    <a href="https://www.linkedin.com/in/h%C3%A9ctor-paulo-807795281/" target="_blank" rel="noreferrer" className="hover:text-black transition-colors hover:animate-pulse">LN</a>
                    <a href="https://github.com/HectorPaulo" target="_blank" rel="noreferrer" className="hover:text-black transition-colors hover:animate-pulse">GH</a>
                    <a href="https://www.instagram.com/dn.paulo/" target="_blank" rel="noreferrer" className="hover:text-black transition-colors hover:animate-pulse">IG</a>
                </div>
            </div>

            <div className="lg:col-span-7 lg:pl-72 z-20 order-3 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-widest text-black/60 mb-2 block">— Summary</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-gray-200 leading-snug drop-shadow-sm">
                Software & Salesforce Engineer<br />
              </h2>
              <p className="text-sm md:text-base text-gray-200 max-w-sm leading-relaxed mb-6">
                Soy un desarrollador apasionado por crear soluciones web robustas y escalables. Si tienes un gran proyecto en mente, soy la persona indicada.
              </p>
              <a href="https://github.com/HectorPaulo?tab=repositories" className="group flex items-center gap-2 font-bold text-sm text-black hover:opacity-70 transition-opacity w-fit">
                Mis repositorios
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

          </div>
        </main>

          <div className="absolute inset-0 flex items-end justify-center lg:justify-center z-0 pointer-events-none">
              <div className="w-[320px] sm:w-[450px] md:w-[550px] lg:w-[800px] aspect-square flex items-end justify-center">
                  <Image
                      src="/0029.PNG"
                      alt="Hector Paulo"
                      width={800}
                      height={800}
                      priority
                      className="object-contain max-h-[70vh] md:max-h-[80vh]"
                  />
              </div>
          </div>
      </div>
  );
}