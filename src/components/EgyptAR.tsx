
import { useEffect, useRef, useState } from "react";
import type { ComponentType, Ref, ReactNode } from "react";

import "@google/model-viewer";
import "./EgyptAR.css";

interface ModelViewerElement extends HTMLElement {
  canActivateAR: boolean;
  activateAR: () => Promise<void>;
}

interface ViewerProps {
  ref?: Ref<ModelViewerElement>;
  src: string;
  alt: string;
  ar?: boolean;
  "ar-modes"?: string;
  "ar-placement"?: string;
  "ar-scale"?: string;
  "camera-controls"?: boolean;
  "shadow-intensity"?: string;
  "auto-rotate"?: boolean;
  children?: ReactNode;
}

const ModelViewer =
  "model-viewer" as unknown as ComponentType<ViewerProps>;

export default function EgyptAR() {
  const viewerRef = useRef<ModelViewerElement>(null);

  const [loaded, setLoaded] = useState(false);
  const [arAvailable, setArAvailable] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    const handleLoad = () => {
      setLoaded(true);
      setArAvailable(viewer.canActivateAR);
    };

    const handleError = () => {
      setError("Unable to load the Egyptian 3D scene.");
    };

    viewer.addEventListener("load", handleLoad);
    viewer.addEventListener("error", handleError);

    return () => {
      viewer.removeEventListener("load", handleLoad);
      viewer.removeEventListener("error", handleError);
    };
  }, []);

  const openCamera = async () => {
    const viewer = viewerRef.current;

    if (!viewer || !loaded) return;

    if (!viewer.canActivateAR) {
      setError(
        "AR is not supported on this device or browser."
      );
      return;
    }

    try {
      setError("");
      await viewer.activateAR();
    } catch {
      setError("Could not launch AR. Please try again.");
    }
  };

  return (
    <main className="egypt-ar">

      <header className="egypt-ar__header">
        <span>DISCOVER EGYPT</span>
        <h1>Egypt Comes to Life.</h1>
        <p>
          Bring the wonders of ancient Egypt into your
          surroundings with augmented reality.
        </p>
      </header>

      <div className="egypt-ar__viewer">

        <ModelViewer
          ref={viewerRef}
          src="/models/egypt-scene.glb"
          alt="Egyptian pyramids and flag"
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-placement="floor"
          ar-scale="auto"
          camera-controls
          auto-rotate
          shadow-intensity="1.2"
          camera-orbit="0deg 75deg 105%"
          field-of-view="30deg"
        />

        <div className="egypt-ar__overlay">

          <button
            className="egypt-ar__camera"
            onClick={openCamera}
            disabled={!loaded}
          >
            <span>◎</span>
            {loaded ? "OPEN CAMERA & EXPLORE" : "LOADING MODEL..."}
          </button>

          <p>
            Place the Egyptian scene in front of you.
          </p>

        </div>
      </div>

      {error && (
        <p className="egypt-ar__error" role="alert">
          {error}
        </p>
      )}

    </main>
  );
}
