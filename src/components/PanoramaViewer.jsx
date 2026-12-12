import React, { useEffect, useRef, useState, useCallback } from 'react';
import Marzipano from 'marzipano';
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Compass,
  Navigation,
  Info,
  X,
  RotateCcw,
  Loader2,
} from 'lucide-react';

/**
 * Interactive 360° Panorama Viewer powered by Marzipano.
 * Supports equirectangular panoramas and multi-resolution cube tiles,
 * arrow hotspots, info hotspots, zoom, fullscreen, auto-rotate,
 * viewport pause/resume, ResizeObserver, keyboard controls,
 * mobile gyroscope, loading poster, and WebGL error fallback.
 */
export default function PanoramaViewer({
  scenes = [],
  initialSceneId,
  heroMode = false,
  className = '',
  autoRotateDefault = true,
}) {
  const containerRef = useRef(null);
  const panoRef = useRef(null);
  const viewerRef = useRef(null);
  const sceneMapRef = useRef({});
  const autorotateRef = useRef(null);

  const [activeSceneId, setActiveSceneId] = useState(
    initialSceneId || (scenes[0] ? scenes[0].id : null)
  );
  const [isAutorotating, setIsAutorotating] = useState(autoRotateDefault);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [gyroSupported, setGyroSupported] = useState(false);
  const [activeInfo, setActiveInfo] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [inViewport, setInViewport] = useState(true);

  const activeScene = scenes.find((s) => s.id === activeSceneId) || scenes[0];

  // Detect gyroscope availability
  useEffect(() => {
    if (typeof window !== 'undefined' && 'DeviceOrientationEvent' in window) {
      setGyroSupported(true);
    }
  }, []);

  // Track viewport visibility to pause rendering/rotation when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { rootMargin: '120px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Switch scene helper
  const switchToScene = useCallback((sceneId) => {
    const entry = sceneMapRef.current[sceneId];
    if (!entry) return;
    setActiveInfo(null);
    entry.scene.switchTo({ transitionDuration: 800 });
    entry.view.setParameters(entry.data.initialViewParameters);
    setActiveSceneId(sceneId);
  }, []);

  // Initialize Marzipano Viewer
  useEffect(() => {
    if (!panoRef.current || !scenes.length) return;

    setIsLoaded(false);
    setHasError(false);

    let viewer;
    try {
      viewer = new Marzipano.Viewer(panoRef.current, {
        controls: {
          mouseViewMode: 'drag',
          scrollZoom: false,
        },
      });
    } catch {
      setHasError(true);
      return;
    }

    // Preserve smooth vertical page scrolling on mouse wheel and touch screens
    try {
      viewer.controls().disableMethod('scrollZoom');
      viewer.controls().disableMethod('pinch');
      panoRef.current.style.touchAction = 'pan-y';
    } catch {
      // Ignore if control method is unavailable
    }
    viewerRef.current = viewer;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const autorotate = Marzipano.autorotate({
      yawSpeed: heroMode ? 0.032 : 0.042,
      targetPitch: 0,
      targetFov: Math.PI / 2,
    });
    autorotateRef.current = autorotate;

    const builtScenes = {};

    scenes.forEach((sceneData) => {
      let source;
      let geometry;

      if (sceneData.type === 'equirect') {
        source = Marzipano.ImageUrlSource.fromString(sceneData.imageUrl);
        geometry = new Marzipano.EquirectGeometry([{ width: sceneData.width || 4096 }]);
      } else {
        source = Marzipano.ImageUrlSource.fromString(sceneData.tileUrlPattern, {
          cubeMapPreviewUrl: sceneData.previewUrl,
        });
        geometry = new Marzipano.CubeGeometry(sceneData.levels);
      }

      const limiter = Marzipano.RectilinearView.limit.traditional(
        sceneData.faceSize || sceneData.width || 4096,
        (100 * Math.PI) / 180,
        (120 * Math.PI) / 180
      );
      const view = new Marzipano.RectilinearView(sceneData.initialViewParameters, limiter);

      const scene = viewer.createScene({
        source,
        geometry,
        view,
        pinFirstLevel: true,
      });

      // Room-to-Room Arrow Hotspots
      if (!heroMode && Array.isArray(sceneData.linkHotspots)) {
        sceneData.linkHotspots.forEach((hotspot) => {
          const el = document.createElement('button');
          el.type = 'button';
          el.className =
            'relative -translate-x-1/2 -translate-y-1/2 w-11 h-11 p-0 bg-transparent border-0 flex items-center justify-center transition-transform hover:scale-110 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full';
          el.title = hotspot.tooltip || 'Next view';
          el.setAttribute('aria-label', hotspot.tooltip || 'Switch room view');
          const rot = typeof hotspot.rotation === 'number' ? hotspot.rotation : 0;
          el.innerHTML = `<img src="/img/link.png" alt="" class="w-11 h-11 block object-contain pointer-events-none drop-shadow-lg" style="transform: rotate(${rot}rad);" />`;
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            switchToScene(hotspot.target);
          });
          scene.hotspotContainer().createHotspot(el, {
            yaw: hotspot.yaw,
            pitch: hotspot.pitch,
          });
        });
      }

      // Info Hotspots
      if (!heroMode && Array.isArray(sceneData.infoHotspots)) {
        sceneData.infoHotspots.forEach((info) => {
          const el = document.createElement('button');
          el.type = 'button';
          el.className =
            'w-10 h-10 rounded-full bg-slate-900/85 border-2 border-white/90 text-white flex items-center justify-center shadow-lg hover:scale-110 hover:bg-[#2563EB] transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500';
          el.setAttribute('aria-label', info.title || 'View space details');
          el.innerHTML = `<span style="font-weight:700;font-size:14px;">i</span>`;
          el.addEventListener('click', (e) => {
            e.stopPropagation();
            setActiveInfo(info);
          });
          scene.hotspotContainer().createHotspot(el, {
            yaw: info.yaw,
            pitch: info.pitch,
          });
        });
      }

      builtScenes[sceneData.id] = { scene, view, data: sceneData };
    });

    sceneMapRef.current = builtScenes;

    const firstId = initialSceneId && builtScenes[initialSceneId] ? initialSceneId : scenes[0].id;
    const firstSceneData = builtScenes[firstId].data;

    // Preload initial panorama image to provide clean loading state & error handling
    const loaderUrl =
      firstSceneData.type === 'equirect'
        ? firstSceneData.imageUrl
        : firstSceneData.previewUrl || firstSceneData.thumbnail;

    if (loaderUrl) {
      const probe = new Image();
      probe.onload = () => setIsLoaded(true);
      probe.onerror = () => {
        setIsLoaded(true);
        setHasError(true);
      };
      probe.src = loaderUrl;
    } else {
      setIsLoaded(true);
    }

    builtScenes[firstId].scene.switchTo({ transitionDuration: 0 });
    setActiveSceneId(firstId);

    if (autoRotateDefault && !prefersReducedMotion) {
      viewer.startMovement(autorotate);
      viewer.setIdleMovement(3000, autorotate);
    } else if (prefersReducedMotion) {
      setIsAutorotating(false);
    }

    // ResizeObserver for responsive / orientation changes
    const ro = new ResizeObserver(() => {
      try {
        viewer.updateSize();
      } catch {
        // Ignore if destroyed
      }
    });
    if (containerRef.current) ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      try {
        viewer.destroy();
      } catch {
        // Ignore
      }
      viewerRef.current = null;
      sceneMapRef.current = {};
    };
  }, [scenes, initialSceneId, heroMode, autoRotateDefault, switchToScene]);

  // Pause auto-rotation when scrolled outside viewport
  useEffect(() => {
    const viewer = viewerRef.current;
    const autorotate = autorotateRef.current;
    if (!viewer || !autorotate) return;

    if (!inViewport) {
      viewer.stopMovement();
      viewer.setIdleMovement(Infinity);
    } else if (isAutorotating) {
      viewer.startMovement(autorotate);
      viewer.setIdleMovement(3000, autorotate);
    }
  }, [inViewport, isAutorotating]);

  // Toggle Autorotate
  const toggleAutorotate = () => {
    const viewer = viewerRef.current;
    const autorotate = autorotateRef.current;
    if (!viewer || !autorotate) return;

    if (isAutorotating) {
      viewer.stopMovement();
      viewer.setIdleMovement(Infinity);
      setIsAutorotating(false);
    } else {
      viewer.startMovement(autorotate);
      viewer.setIdleMovement(3000, autorotate);
      setIsAutorotating(true);
    }
  };

  // Zoom Controls
  const handleZoom = useCallback(
    (direction) => {
      const entry = sceneMapRef.current[activeSceneId];
      if (!entry) return;
      const currentFov = entry.view.fov();
      const factor = direction === 'in' ? 0.8 : 1.22;
      const nextFov = Math.min(Math.max(currentFov * factor, 0.45), 1.85);
      entry.view.setFov(nextFov);
    },
    [activeSceneId]
  );

  // Reset View
  const handleResetView = useCallback(() => {
    const entry = sceneMapRef.current[activeSceneId];
    if (!entry) return;
    entry.view.setParameters(entry.data.initialViewParameters);
  }, [activeSceneId]);

  // Keyboard Navigation
  const handleKeyDown = (e) => {
    const entry = sceneMapRef.current[activeSceneId];
    if (!entry) return;
    if (e.key === 'Escape' && activeInfo) {
      setActiveInfo(null);
      return;
    }
    const step = 0.14;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      entry.view.offsetYaw(-step);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      entry.view.offsetYaw(step);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      entry.view.offsetPitch(-step * 0.7);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      entry.view.offsetPitch(step * 0.7);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      handleZoom('in');
    } else if (e.key === '-') {
      e.preventDefault();
      handleZoom('out');
    }
  };

  // Fullscreen Toggle (with Safari webkit fallback)
  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          el.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    } catch {
      // Ignore if fullscreen is blocked
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      const fs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      setIsFullscreen(fs);
      if (viewerRef.current) {
        try {
          if (fs) {
            viewerRef.current.controls().enableMethod('pinch');
            if (panoRef.current) panoRef.current.style.touchAction = 'none';
          } else {
            viewerRef.current.controls().disableMethod('pinch');
            if (panoRef.current) panoRef.current.style.touchAction = 'pan-y';
          }
          viewerRef.current.updateSize();
        } catch {
          // Ignore
        }
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  // Mobile Gyroscope Toggle
  const toggleGyroscope = async () => {
    if (!gyroEnabled) {
      if (
        typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission === 'function'
      ) {
        try {
          const perm = await DeviceOrientationEvent.requestPermission();
          if (perm !== 'granted') return;
        } catch {
          return;
        }
      }
      setGyroEnabled(true);
    } else {
      setGyroEnabled(false);
    }
  };

  useEffect(() => {
    if (!gyroEnabled) return;
    let lastAlpha = null;
    let lastBeta = null;

    const handleOrientation = (e) => {
      if (e.alpha == null || e.beta == null) return;
      const entry = sceneMapRef.current[activeSceneId];
      if (!entry) return;

      if (lastAlpha !== null && lastBeta !== null) {
        const dYaw = ((lastAlpha - e.alpha) * Math.PI) / 180;
        const dPitch = ((e.beta - lastBeta) * Math.PI) / 180;
        if (Math.abs(dYaw) < 0.5 && Math.abs(dPitch) < 0.5) {
          entry.view.offsetYaw(dYaw);
          entry.view.offsetPitch(dPitch);
        }
      }
      lastAlpha = e.alpha;
      lastBeta = e.beta;
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [gyroEnabled, activeSceneId]);

  const fallbackImg = activeScene?.thumbnail || activeScene?.previewUrl || '/panoramas/hotel_room_thumb.jpg';

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label={`Interactive 360° virtual tour: ${activeScene?.name || 'Space preview'}. Use arrow keys or drag to look around.`}
      className={`relative overflow-hidden bg-slate-900 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${className}`}
    >
      {/* Lightweight Fallback / Loading Poster */}
      {(!isLoaded || hasError) && (
        <div className="absolute inset-0 z-10">
          <img
            src={fallbackImg}
            alt={activeScene?.name || '360° Space preview'}
            className="w-full h-full object-cover"
          />
          {!hasError ? (
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-[#1B1B1A] text-xs font-semibold shadow-md">
                <Loader2 className="w-4 h-4 animate-spin text-[#2563EB]" />
                <span>Loading 360° View...</span>
              </div>
            </div>
          ) : (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto px-4 py-2 rounded-xl bg-white/95 text-[#1B1B1A] text-xs font-medium shadow-md">
              Showing static preview (interactive 360° view requires WebGL).
            </div>
          )}
        </div>
      )}

      {/* Marzipano Canvas Mount */}
      <div ref={panoRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Interactive Overlay Controls (Hidden in Hero background mode) */}
      {!heroMode && !hasError && (
        <>
          {/* Top Bar: Control Buttons (44px accessible touch targets) */}
          <div className="pointer-events-none absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-end gap-3 z-10">
            <div className="pointer-events-auto flex items-center gap-1 p-1 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-md">
              <button
                type="button"
                onClick={toggleAutorotate}
                title={isAutorotating ? 'Pause auto-rotate' : 'Start auto-rotate'}
                aria-label={isAutorotating ? 'Pause auto-rotate' : 'Start auto-rotate'}
                aria-pressed={isAutorotating}
                className={`min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  isAutorotating
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isAutorotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => handleZoom('in')}
                title="Zoom in"
                aria-label="Zoom in"
                className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleZoom('out')}
                title="Zoom out"
                aria-label="Zoom out"
                className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleResetView}
                title="Reset camera view"
                aria-label="Reset camera view"
                className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {gyroSupported && (
                <button
                  type="button"
                  onClick={toggleGyroscope}
                  title="Toggle mobile gyroscope"
                  aria-label="Toggle mobile gyroscope"
                  aria-pressed={gyroEnabled}
                  className={`min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg transition-colors cursor-pointer ${
                    gyroEnabled
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                className="min-w-[40px] min-h-[40px] sm:min-w-[44px] sm:min-h-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Active Info Hotspot Card */}
          {activeInfo && (
            <div
              role="dialog"
              aria-label={activeInfo.title}
              className="absolute top-20 right-3 sm:right-4 max-w-xs z-20 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 text-[#2563EB] font-semibold text-sm">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{activeInfo.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInfo(null)}
                  aria-label="Close hotspot details"
                  className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{activeInfo.text}</p>
            </div>
          )}

          {/* Bottom Scene Thumbnail Switcher */}
          {scenes.length > 1 && (
            <div className="pointer-events-none absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex justify-center z-10">
              <div className="pointer-events-auto flex items-center gap-2 p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg overflow-x-auto max-w-full">
                {scenes.map((scene) => {
                  const isActive = scene.id === activeSceneId;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => switchToScene(scene.id)}
                      aria-pressed={isActive}
                      className={`group flex items-center gap-2.5 pr-3 pl-1.5 py-1.5 min-h-[44px] rounded-xl border transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md'
                          : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                      }`}
                    >
                      <img
                        src={scene.thumbnail || scene.previewUrl}
                        alt={scene.name}
                        loading="lazy"
                        className="w-10 h-10 rounded-lg object-cover border border-black/10"
                      />
                      <div className="text-left">
                        <p className="text-xs font-semibold leading-tight flex items-center gap-1">
                          <Navigation className={`w-3 h-3 ${isActive ? 'text-white' : 'text-[#2563EB]'}`} />
                          {scene.name}
                        </p>
                        <p className={`text-[10px] ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                          {isActive ? 'Viewing now' : 'Click to enter'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
