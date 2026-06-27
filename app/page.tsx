import Image from "next/image";

export default function Home() {
  return (
      <div className="relative min-h-screen bg-[#A8B3C1] text-black font-sans overflow-x-hidden select-none">

        <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-6 z-30">
          <div className="text-2xl font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
            HP<span className="text-black">.</span>
          </div>

          <div className="flex gap-8 text-sm font-medium text-black/70">
            <a href="#services" className="hover:text-black transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-black after:rounded-full after:opacity-0 hover:after:opacity-100">Servicios</a>
            <a href="#works" className="hover:text-black transition-colors">Proyectos</a>
            <a href="#blogs" className="hover:text-black transition-colors">Blog</a>
          </div>
        </nav>

        {/* 2. CONTENIDO PRINCIPAL (Grid para alinear elementos de fondo y frente) */}
        <main className="max-w-7xl mx-auto min-h-screen px-8 md:px-16 flex flex-col justify-center relative z-10">

          {/* Grid de dos columnas para pantallas grandes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center pt-20 pb-10 gap-8">

            {/* COLUMNA IZQUIERDA: Nombre Gigante */}
            <div className="lg:col-span-5 z-20 order-2 lg:order-1 mt-6 lg:mt-0">
              <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none text-white drop-shadow-sm">
                Hector<br />Paulo.
              </h1>
              {/* Línea de acento minimalista en negro */}
              <div className="w-16 h-1.5 bg-black mt-6 rounded-full"></div>
            </div>

            {/* COLUMNA DERECHA: Introducción corta */}
            <div className="lg:col-span-7 lg:pl-24 z-20 order-3 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-widest text-black/50 mb-2 block">— Presentación</span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-black leading-snug">
                Software & Salesforce Developer,<br />basado en México.
              </h2>
              <p className="text-sm md:text-base text-black/80 max-w-sm leading-relaxed mb-6">
                Soy un desarrollador apasionado por crear soluciones web robustas y escalables. Si tienes un gran proyecto en mente, soy la persona indicada.
              </p>
              <a href="#story" className="group flex items-center gap-2 font-bold text-sm text-black hover:opacity-70 transition-opacity w-fit">
                Mi historia
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>

          </div>
        </main>

        {/* 3. TU FOTOGRAFÍA (Posicionada de forma absoluta detrás del texto secundario pero al frente del fondo) */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:right-[15%] lg:translate-x-0 w-[320px] sm:w-[450px] md:w-[550px] lg:w-[600px] aspect-square z-10 pointer-events-none flex items-end justify-center">
          <Image
              src="/me.png"
              alt="Hector Paulo"
              width={600}
              height={600}
              priority
              className="object-contain max-h-[75vh] md:max-h-[85vh]"
          />
        </div>

        {/* 4. REDES SOCIALES (Abajo a la izquierda) */}
        <footer className="absolute bottom-6 left-8 md:left-16 flex gap-6 z-30 text-sm font-semibold text-black/60">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">LN</a>
          <a href="https://github.com/HectorPaulo" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">GH</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">IG</a>
        </footer>

      </div>
  );
}