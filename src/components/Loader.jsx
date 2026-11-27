import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();
  return (
    <Html
      as="div"
      center
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
    >
      <span className="canvas-loader" />
      <p
        style={{
          fontFamily: '"JetBrains Mono Variable", monospace',
          fontSize: 12,
          letterSpacing: "0.2em",
          color: "#e9e7ff",
        }}
      >
        LOADING {progress.toFixed(0)}%
      </p>
    </Html>
  );
};

export default CanvasLoader;
