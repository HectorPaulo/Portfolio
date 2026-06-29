"use client";

import Image from "next/image";
import Navbar from "@/components/navbar/navbar";

export default function Home() {
    return (
        // Corregimos la clase del gradiente a la sintaxis estándar compatible (bg-gradient-to-t)
        <div className="relative min-h-screen bg-gradient-to-t from-blue-100 to-gray-500 text-black font-sans overflow-x-hidden select-none">

            <Navbar />

            <main className="max-w-7xl mx-auto min-h-screen px-8 md:px-16 flex flex-col justify-center relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center pt-20 pb-10 gap-8">

                    <div className="lg:col-span-5 z-20 order-2 lg:order-1 mt-6 lg:mt-0">
                        <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none text-white drop-shadow-sm">
                            Hector<br />Paulo.
                        </h1>

                        <div className="w-16 h-1.5 bg-black mt-6 rounded-full"></div>
                        <div className="mt-5 flex gap-20 text-sm font-semibold text-black/60">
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
                        <a href="https://github.com/HectorPaulo?tab=repositories" className="group flex items-center gap-2 font-bold text-sm text-white drop-shadow-md hover:opacity-70 transition-opacity w-fit">
                            Mis repositorios
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                        </a>
                    </div>

                </div>
            </main>

            {/* Cambiamos el contenedor absoluto a z-0 para que el degradado no la cubra por debajo */}
            <div className="absolute inset-0 flex items-end justify-center lg:justify-center z-0 pointer-events-none">
                <div className="w-[320px] sm:w-[450px] md:w-[550px] lg:w-[800px] aspect-square flex items-end justify-center relative h-full">
                    <Image
                        src="/0029.PNG"
                        alt="Hector Paulo"
                        fill // Usar fill en lugar de width/height fijos ayuda a Next.js a calcular el espacio absoluto
                        priority
                        className="object-contain object-bottom"
                    />
                </div>
            </div>
        </div>
    );
}