"use client";

import { useState } from "react";
import { motion } from "motion/react";

const images = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1635336064061-49931cc3244c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523598-c3132e67df13?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523011-8f49ffc73908?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80&w=800",
];

const ExpandOnHover = () => {
  const [expandedImage, setExpandedImage] = useState(4);

  const getImageWidth = (index: number) => {
    const isExpanded = index === expandedImage;
    // On small screens, we allow less images or smaller non-expanded widths
    return isExpanded ? "clamp(10rem, 60vw, 28rem)" : "clamp(1.5rem, 5vw, 6rem)";
  };

  return (
    <div className="w-full bg-[#0D0D0D] py-20 px-2 md:px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center">
        <div className="w-full overflow-hidden">
          <div className="flex w-full items-center justify-center gap-0.5 md:gap-2">
            {images.map((src, idx) => (
              <motion.div
                key={idx}
                className="relative cursor-pointer overflow-hidden rounded-xl md:rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{
                   width: getImageWidth(idx + 1),
                   height: "clamp(20rem, 50vh, 32rem)",
                }}
                onMouseEnter={() => setExpandedImage(idx + 1)}
                onClick={() => setExpandedImage(idx + 1)}
              >
                <img
                  className={`w-full h-full object-cover transition-all duration-700 ${idx + 1 === expandedImage ? 'grayscale-0' : 'grayscale opacity-30'}`}
                  src={src}
                  alt={`Project ${idx + 1}`}
                />
                {idx + 1 === expandedImage && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white z-10 pr-4"
                    >
                        <span className="text-[8px] md:text-[10px] uppercase tracking-widest font-bold opacity-60">Featured Project</span>
                        <h3 className="text-xl md:text-3xl font-extrabold uppercase tracking-tighter mt-1 md:mt-2 truncate">Nexo Digital {idx + 1}</h3>
                    </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpandOnHover;
