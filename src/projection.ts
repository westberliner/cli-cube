// 3D to 2D projection utilities

import type { Vec3 } from "./math";

export interface ProjectionConfig {
  fov: number; // Field of view multiplier
  distance: number; // Camera distance from origin
  aspectRatio: number; // Terminal character aspect ratio (height/width)
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Default projection configuration
 */
export const DEFAULT_PROJECTION: ProjectionConfig = {
  fov: 1,
  distance: 4,
  aspectRatio: 2, // Terminal chars are roughly 2x taller than wide
};

/**
 * Project a 3D point to 2D screen coordinates using perspective projection
 */
export function project3Dto2D(
  point: Vec3,
  config: ProjectionConfig = DEFAULT_PROJECTION
): Point2D {
  const [x, y, z] = point;
  const { fov, distance, aspectRatio } = config;

  // Perspective division
  const scale = fov / (z + distance);

  return {
    x: x * scale * aspectRatio, // Correct for terminal aspect ratio
    y: y * scale,
  };
}

/**
 * Convert normalized coordinates (-1 to 1) to screen coordinates
 */
export function toScreenCoords(
  point: Point2D,
  width: number,
  height: number,
  scale: number = 1
): Point2D {
  const centerX = Math.floor(width / 2);
  const centerY = Math.floor(height / 2);

  // Scale determines how much of the screen the cube fills
  const screenScale = Math.min(width, height) * 0.3 * scale;

  return {
    x: Math.round(centerX + point.x * screenScale),
    y: Math.round(centerY - point.y * screenScale), // Invert Y for screen coords
  };
}

