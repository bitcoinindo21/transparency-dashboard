import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from "react-simple-maps";
import { useMFBMapData } from "@/hooks/useDashboardData";
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { useState, useCallback } from "react";

const INDONESIA_GEO_URL = "https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia.geojson";

// === FUTURISTIC CYBERPUNK COLORS ===
const MAP_BG = "hsl(270 25% 8%)"; // Deep purple-black
const MAP_FILL = "hsl(270 30% 12%)"; // Dark purple base
const MAP_STROKE = "hsl(270 100% 60%)"; // Purple grid lines
const MAP_HOVER = "hsl(270 30% 12%)"; // Brighter purple fill on hover

const MFB_PURPLE = "hsl(280, 100%, 65%)"; // Electric purple for cohorts
const ONLINE_CYAN = "hsl(180, 100%, 50%)"; // Cyber cyan for online

const CENTER: [number, number] = [118, -2];

export function MFBMap() {
  const { locations, loading } = useMFBMapData();
  const [position, setPosition] = useState({ coordinates: CENTER, zoom: 1 });

  const handleZoomIn = useCallback(() => {
    if (position.zoom >= 8) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom * 1.5 }));
  }, [position.zoom]);

  const handleZoomOut = useCallback(() => {
    if (position.zoom <= 0.5) return;
    setPosition((pos) => ({ ...pos, zoom: pos.zoom / 1.5 }));
  }, [position.zoom]);

  const handleReset = useCallback(() => {
    setPosition({ coordinates: CENTER, zoom: 1 });
  }, []);

  const handleMoveEnd = useCallback((position: { coordinates: [number, number]; zoom: number }) => {
    setPosition(position);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[400px] bg-card rounded-xl flex items-center justify-center">
        <Skeleton className="w-full h-full rounded-xl" />
      </div>
    );
  }

  const hasOnline = locations.some((loc) => loc.name.toLowerCase() === "online");

  return (
    <TooltipProvider delayDuration={0}>
      <div
        className="w-full h-[400px] rounded-xl overflow-hidden relative border border-purple-500/30"
        style={{
          background: `linear-gradient(180deg, ${MAP_BG} 0%, hsl(270 30% 5%) 100%)`,
          boxShadow: "0 0 40px hsla(270, 100%, 50%, 0.15), inset 0 0 60px hsla(270, 100%, 50%, 0.05)",
        }}
      >
        {/* Scan lines overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, hsla(270, 100%, 60%, 0.5) 2px, hsla(270, 100%, 60%, 0.5) 4px)",
          }}
        />

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-purple-500/50 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-purple-500/50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-purple-500/50 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-purple-500/50 pointer-events-none" />

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-purple-950/80 border-purple-500/50 text-purple-400 hover:text-purple-300 backdrop-blur-sm"
            onClick={handleZoomIn}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-purple-950/80 border-purple-500/50 text-purple-400 hover:text-purple-300 backdrop-blur-sm"
            onClick={handleZoomOut}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-purple-950/80 border-purple-500/50 text-purple-400 hover:text-purple-300 backdrop-blur-sm"
            onClick={handleReset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Status indicator */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-xs text-purple-400/80 font-mono">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          MFB NETWORK
        </div>

        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 1400, center: CENTER }}
          style={{ width: "100%", height: "100%" }}
        >
          <ZoomableGroup zoom={position.zoom} center={position.coordinates} onMoveEnd={handleMoveEnd}>
            <Geographies geography={INDONESIA_GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={MAP_FILL}
                    stroke={MAP_STROKE}
                    strokeWidth={0.3}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: MAP_HOVER, outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {locations.map((location) => {
              const isOnline = location.name.toLowerCase() === "online";
              const color = isOnline ? ONLINE_CYAN : MFB_PURPLE;

              return (
                <Marker key={location.id} coordinates={location.coordinates}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <g className="cursor-pointer" style={{ pointerEvents: "all" }}>
                        {/* Outer glow ring */}
                        <circle r={18} fill={color} fillOpacity={0.15} className="animate-marker-pulse" />
                        {/* Mid ring */}
                        <circle r={12} fill={color} fillOpacity={0.3} />
                        {/* Core marker with glow */}
                        <circle
                          r={6}
                          fill={color}
                          stroke={color}
                          strokeWidth={2}
                          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
                        />
                        {/* Center dot */}
                        <circle r={2.5} fill="white" fillOpacity={0.9} />
                      </g>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      sideOffset={14}
                      className="bg-black/90 text-purple-300 border-purple-500/50 backdrop-blur-md font-mono text-xs px-3 py-2"
                      style={{ boxShadow: "0 0 20px hsla(270, 100%, 50%, 0.3)" }}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                        />
                        <span className="font-semibold">{location.name}</span>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </Marker>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>

        {/* Legend */}
        <div
          className="absolute bottom-4 left-4 rounded-lg p-3 border border-purple-500/30 backdrop-blur-md"
          style={{
            background: "linear-gradient(135deg, hsla(270, 30%, 8%, 0.95) 0%, hsla(270, 30%, 5%, 0.95) 100%)",
            boxShadow: "0 0 20px hsla(270, 100%, 50%, 0.1)",
          }}
        >
          <div className="space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: MFB_PURPLE, boxShadow: `0 0 8px ${MFB_PURPLE}` }}
              />
              <span className="text-purple-300/80">MFB Cohort Location</span>
            </div>

            {hasOnline && (
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: ONLINE_CYAN, boxShadow: `0 0 8px ${ONLINE_CYAN}` }}
                />
                <span className="text-purple-300/80">MFB Online Cohort</span>
              </div>
            )}
          </div>
        </div>

        {/* Coordinates display */}
        <div className="absolute bottom-4 right-4 text-[10px] text-purple-500/60 font-mono">
          {position.coordinates[0].toFixed(1)}°E {Math.abs(position.coordinates[1]).toFixed(1)}°S
        </div>
      </div>
    </TooltipProvider>
  );
}
