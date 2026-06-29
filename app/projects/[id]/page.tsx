"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useParams, notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import Link from "next/link";

export default function ProjectDetail() {
    const container = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const params = useParams();

    const projectId = params?.id as string;
    const project = projectsData.find((p) => p.id === projectId);

    if (!project) {
        notFound();
    }

    // Fuerza la recarga del video al cambiar de proyecto de forma dinámica
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load();
        }
    }, [projectId]);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

        tl.from(".anim-nav", { y: -20, opacity: 0, stagger: 0.1 })
            .from(".anim-title", { y: 50, opacity: 0 }, "-=0.6")
            .from(".anim-line", { width: 0, opacity: 0 }, "-=0.8")
            .from(".anim-meta", { y: 20, opacity: 0, stagger: 0.1 }, "-=0.6")
            .from(".anim-content", { y: 30, opacity: 0, stagger: 0.15 }, "-=0.7")
            .from(".anim-image", { scale: 1.02, opacity: 0, duration: 1.2 }, "-=1");

    }, { scope: container, dependencies: [projectId] });

    return (
        <div ref={container} className="relative min-h-screen bg-gradient-to-t from-blue-100 to-gray-500 text-black font-sans overflow-x-hidden select-none">

            {/* NAVEGACIÓN */}
            <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-6 z-30">
                <Link href="/" className="anim-nav text-3xl text-white font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
                    HP<span className="text-white">.</span>
                </Link>

                <div className="flex gap-8 text-sm font-medium text-white/70">
                    <Link href="/technologies" className="anim-nav hover:text-black transition-colors">Tech</Link>
                    <Link href="/projects" className="anim-nav text-black font-bold relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-black after:rounded-full">Projects</Link>
                    <Link href="#blogs" className="anim-nav hover:text-black transition-colors">Blog</Link>
                </div>
            </nav>

            {/* CONTENIDO PRINCIPAL DINÁMICO */}
            <main className="max-w-7xl mx-auto min-h-screen px-8 md:px-16 pt-32 pb-20 flex flex-col justify-center relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* COLUMNA IZQUIERDA (Datos Dinámicos) */}
                    <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
                        <div>
                            <span className="anim-meta text-xs font-mono uppercase tracking-widest text-black/60 block mb-2">
                                — Caso de Estudio
                            </span>
                            <h1 className="anim-title text-5xl md:text-6xl font-black tracking-tight leading-none text-white drop-shadow-sm">
                                {project.title}
                            </h1>
                            <div className="anim-line w-16 h-1.5 bg-black mt-6 rounded-full"></div>
                        </div>

                        <div className="anim-meta grid grid-cols-2 gap-4 pt-4 border-t border-black/10 text-sm">
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-black/50 font-bold">Rol</span>
                                <span className="font-medium text-white drop-shadow-sm">{project.role}</span>
                            </div>
                            <div>
                                <span className="block text-xs uppercase tracking-wider text-black/50 font-bold">Año</span>
                                <span className="font-mono text-white drop-shadow-sm">{project.year}</span>
                            </div>
                            <div className="col-span-2">
                                <span className="block text-xs uppercase tracking-wider text-black/50 font-bold">Stack Utilizado</span>
                                <span className="font-medium text-gray-200">{project.stack}</span>
                            </div>
                        </div>

                        {project.github && (
                            <div className="anim-meta pt-2">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group inline-flex items-center gap-2 font-bold text-sm text-black hover:opacity-70 transition-opacity"
                                >
                                    Ver Repositorio
                                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                </a>
                            </div>
                        )}
                    </div>

                    {/* COLUMNA DERECHA (Descripciones Dinámicas y Media Preview) */}
                    <div className="lg:col-span-7 lg:pl-12 space-y-12">

                        {/* PANTALLA DINÁMICA DE PREVIEW */}
                        <div className="anim-image w-full aspect-video bg-black/10 rounded-lg overflow-hidden border border-white/10 shadow-lg relative flex items-center justify-center">
                            {project.mediaType === "video" && project.mediaUrl ? (
                                <video
                                    ref={videoRef}
                                    src={project.mediaUrl}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    className="w-full h-full object-cover absolute inset-0"
                                />
                            ) : project.mediaType === "image" && project.mediaUrl ? (
                                <Image
                                    src={project.mediaUrl}
                                    alt={`Preview de ${project.title}`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    priority
                                    className="object-cover"
                                />
                            ) : (
                                <div className="text-white/20 font-black text-xl tracking-widest">
                                    PROJECT PREVIEW
                                </div>
                            )}
                        </div>

                        <div className="space-y-8 text-gray-200">
                            <div className="anim-content space-y-3">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-black/60">— El Reto</h3>
                                <p className="text-sm md:text-base text-gray-900 leading-relaxed font-medium">
                                    {project.challenge}
                                </p>
                            </div>

                            <div className="anim-content space-y-3">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-black/60">— Solución e Impacto</h3>
                                <p className="text-sm md:text-base text-gray-100 leading-relaxed">
                                    {project.solution}
                                </p>
                            </div>

                            <div className="anim-content pt-6">
                                <Link href="/projects" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black hover:opacity-60 transition-opacity">
                                    ← Volver al índice de proyectos
                                </Link>
                            </div>
                        </div>

                    </div>

                </div>
            </main>

        </div>
    );
}