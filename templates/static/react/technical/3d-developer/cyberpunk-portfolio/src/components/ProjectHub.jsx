import { useState } from "react";
import ProjectGalaxy from "./ProjectGalaxy";
import ProjectGrid from "./ProjectGrid";

const ProjectHub = () => {
  const [viewType, setViewType] = useState("grid"); // galaxy, grid

  return (
    <div className="flex-1 relative flex flex-col h-full overflow-hidden">
      {/* View Controls */}
      <div className="absolute top-4 right-4 md:right-6 z-20 flex items-center gap-1 md:gap-2 bg-black/60 backdrop-blur rounded border border-white/10 p-1">
        <button
          onClick={() => setViewType("galaxy")}
          className={`p-2 rounded hover:bg-white/10 transition-colors ${viewType === "galaxy" ? "text-primary bg-white/5 shadow-[0_0_10px_rgba(0,240,255,0.4)]" : "text-gray-400"}`}
          title="Galaxy View"
        >
          <span className="material-symbols-outlined text-sm">hub</span>
        </button>
        <button
          onClick={() => setViewType("grid")}
          className={`p-2 rounded hover:bg-white/10 transition-colors ${viewType === "grid" ? "text-primary bg-white/5 shadow-[0_0_10px_rgba(0,240,255,0.4)]" : "text-gray-400"}`}
          title="Grid View"
        >
          <span className="material-symbols-outlined text-sm">grid_view</span>
        </button>
      </div>

      <div className="px-4 py-3 md:px-6 md:py-4 border-b border-primary/20 relative z-10 shrink-0 bg-black/40 backdrop-blur-sm pr-20 md:pr-6">
        <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">
          ACTIVE_SYSTEMS
        </h2>
        <p className="text-xs text-primary/60 font-mono tracking-wider">
          // NAVIGATING PROJECT GALAXY
        </p>
      </div>

      {/* VIEWS */}
      {viewType === "galaxy" ? (
        <ProjectGalaxy />
      ) : (
        <ProjectGrid />
      )}
    </div>
  );
};

export default ProjectHub;
