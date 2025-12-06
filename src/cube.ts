// Cube geometry definitions

import type { Vec3 } from "./math";

/**
 * 8 vertices of a unit cube centered at origin
 * Coordinates range from -1 to 1
 */
export const VERTICES: Vec3[] = [
  [-1, -1, -1], // 0: back-bottom-left
  [1, -1, -1], // 1: back-bottom-right
  [1, 1, -1], // 2: back-top-right
  [-1, 1, -1], // 3: back-top-left
  [-1, -1, 1], // 4: front-bottom-left
  [1, -1, 1], // 5: front-bottom-right
  [1, 1, 1], // 6: front-top-right
  [-1, 1, 1], // 7: front-top-left
];

/**
 * 12 edges connecting the vertices
 * Each edge is defined by two vertex indices
 */
export const EDGES: [number, number][] = [
  // Back face
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  // Front face
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  // Connecting edges (back to front)
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

/**
 * Scale vertices by a given factor
 */
export function scaleVertices(vertices: Vec3[], scale: number): Vec3[] {
  return vertices.map(([x, y, z]) => [x * scale, y * scale, z * scale]);
}

