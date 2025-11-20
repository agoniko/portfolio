"use client";

import { motion } from "framer-motion";
import { PROJECTS } from "@/app/data";
import { Card } from "./ui/Card";
import { ExternalLink } from "lucide-react";

export const BentoGrid = () => {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto" id="projects">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-3xl md:text-5xl font-bold mb-12 text-center"
      >
        Selected Projects
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={index === 0 || index === 3 ? "md:col-span-2" : ""}
          >
            <Card 
              className="h-full flex flex-col justify-between group cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => window.open(project.link, "_blank")}
            >
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink size={20} />
              </div>
              
              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10 text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-auto pt-4 border-t border-white/5">
                <p className="text-sm text-gray-500 font-medium">
                  Key Outcome: <span className="text-gray-300">{project.outcome}</span>
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
