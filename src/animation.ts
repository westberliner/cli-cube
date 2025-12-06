// Animation loop and timing

import { VERTICES, EDGES, scaleVertices } from "./cube";
import { combinedRotation, multiplyMatrixVector, type Vec3 } from "./math";
import { project3Dto2D, toScreenCoords, type ProjectionConfig } from "./projection";
import {
  ScreenBuffer,
  getTerminalSize,
  initTerminal,
  restoreTerminal,
  writeFrame,
} from "./renderer";

export interface AnimationConfig {
  speed: number; // Rotation speed multiplier
  size: number; // Cube size multiplier
  fps: number; // Target frames per second
  color: string; // Edge color
  char: string; // Render character
  ascii: boolean; // ASCII art mode
}

export const DEFAULT_CONFIG: AnimationConfig = {
  speed: 1.0,
  size: 1.0,
  fps: 30,
  color: "cyan",
  char: "█",
  ascii: false,
};

/**
 * Main animation controller
 */
export class CubeAnimation {
  private config: AnimationConfig;
  private buffer: ScreenBuffer;
  private running: boolean = false;
  private angleX: number = 0;
  private angleY: number = 0;
  private angleZ: number = 0;
  private projectionConfig: ProjectionConfig;

  constructor(config: Partial<AnimationConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };

    const { width, height } = getTerminalSize();
    this.buffer = new ScreenBuffer(
      width,
      height,
      this.config.ascii ? "+" : this.config.char,
      this.config.ascii ? "green" : this.config.color,
      this.config.ascii
    );

    this.projectionConfig = {
      fov: 1,
      distance: 4,
      aspectRatio: 2,
    };
  }

  /**
   * Start the animation loop
   */
  start(): void {
    this.running = true;
    initTerminal();

    // Handle terminal resize
    process.stdout.on("resize", () => {
      const { width, height } = getTerminalSize();
      this.buffer.resize(width, height);
    });

    // Start the render loop
    this.loop();
  }

  /**
   * Stop the animation
   */
  stop(): void {
    this.running = false;
    restoreTerminal();
  }

  /**
   * Main animation loop
   */
  private loop(): void {
    if (!this.running) return;

    const frameTime = 1000 / this.config.fps;
    const startTime = performance.now();

    this.update();
    this.render();

    const elapsed = performance.now() - startTime;
    const delay = Math.max(0, frameTime - elapsed);

    setTimeout(() => this.loop(), delay);
  }

  /**
   * Update rotation angles
   */
  private update(): void {
    const speed = this.config.speed * 0.02;

    // Different rotation speeds for each axis for interesting motion
    this.angleX += speed * 1.0;
    this.angleY += speed * 0.7;
    this.angleZ += speed * 0.5;
  }

  /**
   * Render the current frame
   */
  private render(): void {
    this.buffer.clear();

    // Get the combined rotation matrix
    const rotationMatrix = combinedRotation(
      this.angleX,
      this.angleY,
      this.angleZ
    );

    // Scale vertices
    const scaledVertices = scaleVertices(VERTICES, this.config.size);

    // Transform all vertices
    const transformedVertices: Vec3[] = scaledVertices.map((vertex) =>
      multiplyMatrixVector(rotationMatrix, vertex)
    );

    // Project vertices to 2D
    const projectedVertices = transformedVertices.map((vertex) =>
      project3Dto2D(vertex, this.projectionConfig)
    );

    // Convert to screen coordinates
    const screenVertices = projectedVertices.map((point) =>
      toScreenCoords(
        point,
        this.buffer.getWidth(),
        this.buffer.getHeight(),
        this.config.size
      )
    );

    // Draw all edges
    for (const [i, j] of EDGES) {
      this.buffer.drawLine(screenVertices[i], screenVertices[j]);
    }

    // Output the frame
    writeFrame(this.buffer.render());
  }
}

