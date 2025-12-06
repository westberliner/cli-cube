// 3D Math utilities for rotation and transformation

export type Vec3 = [number, number, number];
export type Matrix3x3 = [Vec3, Vec3, Vec3];

/**
 * Multiply a 3x3 matrix by a 3D vector
 */
export function multiplyMatrixVector(matrix: Matrix3x3, vec: Vec3): Vec3 {
  return [
    matrix[0][0] * vec[0] + matrix[0][1] * vec[1] + matrix[0][2] * vec[2],
    matrix[1][0] * vec[0] + matrix[1][1] * vec[1] + matrix[1][2] * vec[2],
    matrix[2][0] * vec[0] + matrix[2][1] * vec[1] + matrix[2][2] * vec[2],
  ];
}

/**
 * Multiply two 3x3 matrices
 */
export function multiplyMatrices(a: Matrix3x3, b: Matrix3x3): Matrix3x3 {
  const result: Matrix3x3 = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      result[i][j] = a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j];
    }
  }

  return result;
}

/**
 * Create rotation matrix around X axis
 */
export function rotationX(angle: number): Matrix3x3 {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [
    [1, 0, 0],
    [0, cos, -sin],
    [0, sin, cos],
  ];
}

/**
 * Create rotation matrix around Y axis
 */
export function rotationY(angle: number): Matrix3x3 {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [
    [cos, 0, sin],
    [0, 1, 0],
    [-sin, 0, cos],
  ];
}

/**
 * Create rotation matrix around Z axis
 */
export function rotationZ(angle: number): Matrix3x3 {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [
    [cos, -sin, 0],
    [sin, cos, 0],
    [0, 0, 1],
  ];
}

/**
 * Combine X, Y, Z rotations into a single transformation matrix
 */
export function combinedRotation(
  angleX: number,
  angleY: number,
  angleZ: number
): Matrix3x3 {
  const rx = rotationX(angleX);
  const ry = rotationY(angleY);
  const rz = rotationZ(angleZ);

  // Apply rotations: first X, then Y, then Z
  return multiplyMatrices(rz, multiplyMatrices(ry, rx));
}

