"use client";

import React from "react";
import Navbar from "@/components/navbar/navbar";
import { motion } from "motion/react";

const colors = {
    background: "#A8B3C1",
    primary: "#1A202C",
    textSecondary: "#4A5568",
    textTertiary: "#718096",
};

export default function technologies() {
    const techCategories = [
        {
            title: "Frontend & UI/UX",
            skills: [
                "React",
                "Angular",
                "Flutter",
                "React Native",
                "Avalonia UI",
                "TailwindCSS",
                "Figma",
            ]
        },
        {
            title: "Backend & Automation",
            skills: [
                "COBOL",
                "Python",
                "C#",
                "C++",
                ".NET",
                "Apex",
                "Linux Architecture",
                "Bash/Shell Scripting",
                "CCNA: Switching, Routing, and Wireless",
            ]
        },
        {
            title: "Cloud & Ecosystems",
            skills: [
                "Salesforce Platform",
                "AWS Integrations",
                "Google Cloud Computing"
            ]
        },
        {
            title: "Artificial Intelligence & Tools",
            skills: [
                "Whisper & Wav2Vec 2.0 Fine-Tuning",
                "Speech & Phonetic Recognition Models",
                "Cursor AI",
                "VS Code",
                "Visual Studio",
                "JetBrains IDE Suite"
            ]
        }
    ];

    return (
        <>
        <Navbar />
        <section
            id="tech"
            className="bg-linear-to-t from-blue-100 to-gray-500 min-h-screen min-w-screen mx-auto px-10 md:px-20 flex flex-col justify-center relative z-20 py-24 border-t border-[#1A202C]/10"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                <motion.div
                    className="lg:col-span-5 sticky top-32"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                  <span className="text-xs font-black uppercase tracking-widest text-gray-100 mb-3 block">
                    — Stack
                  </span>
                    <h2 className="text-6xl md:text-7xl font-black tracking-tight leading-[0.9] text-[#1A202C]">
                        Tech<br />Core.
                    </h2>
                    <div className="w-16 h-1.5 bg-[#1A202C] mt-8 rounded-full"></div>

                    <p className="text-sm md:text-base text-[#4A5568] max-w-md mt-8 leading-relaxed">
                        Herramientas y arquitecturas robustas que utilizo para transformar código en procesos empresariales eficientes, autónomos y de alta escalabilidad.
                    </p>
                </motion.div>

                <motion.div
                    className="lg:col-span-7 lg:pl-16 ml-25 space-y-12 pt-4 lg:pt-16"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {techCategories.map((category, idx) => (
                        <div
                            key={idx}
                            className="border-b border-[#1A202C]/10 pb-8 last:border-none group hover:border-[#1A202C]/30 transition-colors"
                        >
                            {/* Categoría */}
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#718096] mb-4">
                                {category.title}
                            </h3>

                            <ul className="space-y-3">
                                {category.skills.map((tech, techIdx) => (
                                    <li
                                        key={techIdx}
                                        className="text-xl md:text-2xl font-bold text-[#1A202C] flex items-center gap-3 tracking-tight"
                                    >
                                        <span className="w-2 h-2 rounded-full bg-[#1A202C] scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                                        {tech}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
        </>
    );
}
