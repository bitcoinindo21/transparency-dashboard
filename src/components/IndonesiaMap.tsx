import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from "react-simple-maps";
import { useMapData } from "@/hooks/useDashboardData";
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { useMemo, useState, useCallback } from "react";

const INDONESIA_GEO_URL = "https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia.geojson";

// === FUTURISTIC CYBERPUNK COLORS ===
const MAP_BG = "hsl(220 25% 8%)"; // Deep space black
const MAP_FILL = "hsl(220 30% 12%)"; // Dark base
const MAP_STROKE = "hsl(180 100% 40%)"; // Cyan grid lines
const MAP_HOVER = "hsl(220 30% 12%)"; // Brighter cyan fill on hover

const CENTER: [number, number] = [118, -2];

// Neon marker colors - high saturation, glowing effect
function getTypeColor(type: string, index: number): string {
  const colors = [
    "hsl(280, 100%, 65%)", // Electric Purple
    "hsl(35, 100%, 55%)", // Neon Orange
    "hsl(180, 100%, 50%)", // Cyber Cyan
    "hsl(120, 100%, 45%)", // Matrix Green
    "hsl(320, 100%, 60%)", // Hot Pink
    "hsl(55, 100%, 50%)", // Electric Yellow
    "hsl(200, 100%, 55%)", // Neon Blue
    "hsl(0, 100%, 60%)", // Laser Red
  ];
  return colors[index % colors.length];
}

export function IndonesiaMap() {
  const { locations, legendTypes, loading } = useMapData();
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

  const typeColorMap = useMemo(() => {
    const map: Record<string, string> = {};
    legendTypes.forEach((type, index) => {
      map[type] = getTypeColor(type, index);
    });
    return map;
  }, [legendTypes]);

  if (loading) {
    return (
      <div className="w-full h-[350px] bg-card rounded-xl flex items-center justify-center">
        <Skeleton className="w-full h-full rounded-xl" />
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={0}>
      <div
        className="w-full h-[350px] rounded-xl overflow-hidden relative border border-cyan-500/30"
        style={{
          background: `linear-gradient(180deg, ${MAP_BG} 0%, hsl(220 30% 5%) 100%)`,
          boxShadow: "0 0 40px hsla(180, 100%, 50%, 0.15), inset 0 0 60px hsla(180, 100%, 50%, 0.05)",
        }}
      >
        {/* Scan lines overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-20 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, hsla(180, 100%, 50%, 0.5) 2px, hsla(180, 100%, 50%, 0.5) 4px)",
          }}
        />

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-cyan-500/50 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-cyan-500/50 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-cyan-500/50 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-cyan-500/50 pointer-events-none" />

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-cyan-950/80 border-cyan-500/50 text-cyan-400 hover:text-cyan-300 backdrop-blur-sm"
            onClick={handleZoomIn}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-cyan-950/80 border-cyan-500/50 text-cyan-400 hover:text-cyan-300 backdrop-blur-sm"
            onClick={handleZoomOut}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-black/60 hover:bg-cyan-950/80 border-cyan-500/50 text-cyan-400 hover:text-cyan-300 backdrop-blur-sm"
            onClick={handleReset}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Status indicator */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-xs text-cyan-400/80 font-mono">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          LIVE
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
              const color = typeColorMap[location.type] || "hsl(280, 100%, 65%)";
              return (
                <Marker key={location.id} coordinates={location.coordinates}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <g className="cursor-pointer" style={{ pointerEvents: "all" }}>
                        {/* Outer glow ring */}
                        <circle r={16} fill={color} fillOpacity={0.15} className="animate-marker-pulse" />
                        {/* Mid ring */}
                        <circle r={10} fill={color} fillOpacity={0.3} />
                        {/* Core marker with glow */}
                        <circle
                          r={5}
                          fill={color}
                          stroke={color}
                          strokeWidth={2}
                          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
                        />
                        {/* Center dot */}
                        <circle r={2} fill="white" fillOpacity={0.9} />
                      </g>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      sideOffset={12}
                      className="bg-black/90 text-cyan-300 border-cyan-500/50 backdrop-blur-md font-mono text-xs px-3 py-2"
                      style={{ boxShadow: "0 0 20px hsla(180, 100%, 50%, 0.3)" }}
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
          className="absolute bottom-4 left-4 rounded-lg p-3 border border-cyan-500/30 max-h-[150px] overflow-y-auto backdrop-blur-md"
          style={{
            background: "linear-gradient(135deg, hsla(220, 30%, 8%, 0.95) 0%, hsla(220, 30%, 5%, 0.95) 100%)",
            boxShadow: "0 0 20px hsla(180, 100%, 50%, 0.1)",
          }}
        >
          <div className="space-y-1.5 text-xs font-mono">
            {legendTypes.map((type, index) => (
              <div key={type} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: getTypeColor(type, index),
                    boxShadow: `0 0 8px ${getTypeColor(type, index)}`,
                  }}
                />
                <span className="text-cyan-300/80">{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Coordinates display */}
        <div className="absolute bottom-4 right-4 text-[10px] text-cyan-500/60 font-mono">
          {position.coordinates[0].toFixed(1)}°E {Math.abs(position.coordinates[1]).toFixed(1)}°S
        </div>
      </div>
    </TooltipProvider>
  );
}
