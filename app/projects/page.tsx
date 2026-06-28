"use client";

import { motion } from "motion/react";
import React, { useState } from "react";
import Navbar from "@/components/navbar/navbar";

const colors = {
    background: "#A8B3C1",
    primary: "#1A202C",
    textSecondary: "#4A5568",
    textTertiary: "#718096",
};

export default function projects() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filters = ["All", "Automation", "Salesforce", "AI & Voice", "Fullstack"];

    const allProjects = [
        {
            title: "Phonetic Recognition Motor & Whisper Tuning",
            category: "AI & Voice",
            description: "Modelo Whisper optimizado con datasets locales para la evaluación de lenguaje en TDL.",
            year: "2026",
            link: "#"
        },
        {
            title: "Salesforce Cloud Integration (AWS EventBridge)",
            category: "Salesforce",
            description: "Automatización de solicitudes de servicio integrando AgentScript y Apex Invocable Methods.",
            year: "2026",
            link: "#"
        },
        {
            title: "Voice Evaluation Mobile App (Flutter)",
            category: "AI & Voice",
            description: "Aplicación móvil nativa conectada a APIs de reconocimiento fonético especializado.",
            year: "2026",
            link: "#"
        },
        {
            title: "Network Configuration Engine (Python)",
            category: "Automation",
            description: "Consola de automatización de topologías y comandos Cisco IOS para PTBuilder.",
            year: "2025",
            link: "#"
        },
        {
            title: "Residential Management CRUD (Avalonia UI & C#)",
            category: "Fullstack",
            description: "Sistema de escritorio con arquitectura escalable y cumplimiento nativo de accesibilidad (WCAG).",
            year: "2025",
            link: "#"
        },
        {
            title: "Shell as a Hobby",
            category: "Automation",
            description: "Aplicaciones para terminal que me sirvieron para mejorar mi lógica de programación y conocer el lenguaje de C++.",
            year: "2020",
            link: "#"
        }
    ];

    const filteredProjects = activeFilter === "All"
        ? allProjects
        : allProjects.filter(p => p.category === activeFilter);

    return (
        <>
            <Navbar />
        <section
            id="projects"
            className="min-h-screen max-w-screen mx-auto px-10 md:px-20 flex flex-col justify-center relative z-20 py-24 border-t border-[#1A202C]/10 bg-linear-to-t from-blue-100 to-gray-500"
        >

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                {/*Sección de la columna izquierda*/}
                <motion.div
                    className="lg:col-span-5 lg:sticky lg:top-32 space-y-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 block">
                          — Portfolio
                        </span>
                        <h2 className="text-6xl md:text-7xl font-black tracking-tight leading-[0.9] text-[#1A202C]">
                            Works<br />Index.
                        </h2>
                        <div className="w-16 h-1.5 bg-[#1A202C] mt-8 rounded-full"></div>
                    </div>

                    <p className="text-sm md:text-base text-[#4A5568] max-w-xs leading-relaxed">
                        Un registro extenso de soluciones de software desarrolladas. Usa los filtros para navegar entre automatizaciones, IA y desarrollo de ecosistemas cloud.
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-4">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`text-xs font-bold uppercase tracking-wider transition-all border-b-2 py-1 ${
                                    activeFilter === filter
                                        ? "border-[#1A202C] text-[#1A202C]"
                                        : "border-transparent text-[#718096] hover:text-[#1A202C]"
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    <div className="text-xs font-mono text-[#718096]">
                        Mostrando {filteredProjects.length} de {allProjects.length} proyectos
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-7 lg:pl-16 space-y-1"
                >
                    <div className="max-h-[70vh] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-[#1A202C]/20 custom-scroll">
                        {filteredProjects.map((project, idx) => (
                            <a
                                key={idx}
                                href={project.link}
                                className="group flex flex-col md:flex-row md:items-center justify-between py-6 border-b border-[#1A202C]/10 hover:border-[#1A202C] transition-colors gap-4"
                            >
                                <div className="max-w-xl">
                                    <h3 className="text-xl md:text-2xl font-bold text-[#1A202C] group-hover:opacity-70 transition-opacity tracking-tight">
                                        {project.title}
                                    </h3>
                                    <p className="text-xs md:text-sm text-[#4A5568] mt-1 line-clamp-1 group-hover:line-clamp-none transition-all">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-6 md:text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#718096] bg-[#1A202C]/5 px-2 py-1 rounded">
                    {project.category}
                  </span>
                                    <span className="text-sm font-mono text-[#4A5568] w-10">
                    {project.year}
                  </span>
                                    <span className="text-xl text-[#1A202C] transform group-hover:translate-x-1 transition-transform hidden md:inline">
                    →
                  </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
        </>
    );
}
