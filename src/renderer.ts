// Terminal rendering and buffer management

import type { Point2D } from "./projection";

// ANSI escape sequences
export const ANSI = {
  CLEAR: "\x1b[2J",
  HOME: "\x1b[H",
  HIDE_CURSOR: "\x1b[?25l",
  SHOW_CURSOR: "\x1b[?25h",
  RESET: "\x1b[0m",
  position: (row: number, col: number) => `\x1b[${row};${col}H`,
};

// ASCII art character sets
export const ASCII_CHARS = {
  horizontal: "-",
  vertical: "|",
  diagonal1: "/",
  diagonal2: "\\",
  corner: "+",
  dot: ".",
};

// ANSI color codes
export const COLORS: Record<string, string> = {
  white: "\x1b[37m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  bright_white: "\x1b[97m",
  bright_red: "\x1b[91m",
  bright_green: "\x1b[92m",
  bright_yellow: "\x1b[93m",
  bright_blue: "\x1b[94m",
  bright_magenta: "\x1b[95m",
  bright_cyan: "\x1b[96m",
};

/**
 * Screen buffer for double-buffering
 */
export class ScreenBuffer {
  private buffer: string[][];
  private width: number;
  private height: number;
  private char: string;
  private color: string;
  private asciiMode: boolean;

  constructor(
    width: number,
    height: number,
    char: string = "*",
    color: string = "white",
    asciiMode: boolean = false
  ) {
    this.width = width;
    this.height = height;
    this.char = char;
    this.color = COLORS[color] || COLORS.white;
    this.asciiMode = asciiMode;
    this.buffer = this.createEmptyBuffer();
  }

  private createEmptyBuffer(): string[][] {
    return Array.from({ length: this.height }, () =>
      Array.from({ length: this.width }, () => " ")
    );
  }

  /**
   * Clear the buffer
   */
  clear(): void {
    this.buffer = this.createEmptyBuffer();
  }

  /**
   * Set a pixel at the given coordinates
   */
  setPixel(x: number, y: number): void {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      this.buffer[y][x] = this.char;
    }
  }

  /**
   * Get ASCII character based on line direction
   */
  private getAsciiChar(dx: number, dy: number): string {
    if (!this.asciiMode) return this.char;

    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    // Determine line direction and pick appropriate character
    if (absDy < absDx * 0.3) {
      // Mostly horizontal
      return ASCII_CHARS.horizontal;
    } else if (absDx < absDy * 0.3) {
      // Mostly vertical
      return ASCII_CHARS.vertical;
    } else if ((dx > 0 && dy > 0) || (dx < 0 && dy < 0)) {
      // Diagonal: top-left to bottom-right
      return ASCII_CHARS.diagonal2;
    } else {
      // Diagonal: top-right to bottom-left
      return ASCII_CHARS.diagonal1;
    }
  }

  /**
   * Set a pixel with a specific character (for ASCII mode)
   */
  setPixelChar(x: number, y: number, char: string): void {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      // In ASCII mode, corners/intersections get special treatment
      if (this.asciiMode && this.buffer[y][x] !== " ") {
        this.buffer[y][x] = ASCII_CHARS.corner;
      } else {
        this.buffer[y][x] = char;
      }
    }
  }

  /**
   * Draw a line between two points using Bresenham's algorithm
   */
  drawLine(p1: Point2D, p2: Point2D): void {
    let x0 = Math.round(p1.x);
    let y0 = Math.round(p1.y);
    const x1 = Math.round(p2.x);
    const y1 = Math.round(p2.y);

    const dx = x1 - x0;
    const dy = y1 - y0;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = absDx - absDy;

    // Get the character for this line direction
    const lineChar = this.getAsciiChar(dx, dy);

    while (true) {
      if (this.asciiMode) {
        this.setPixelChar(x0, y0, lineChar);
      } else {
        this.setPixel(x0, y0);
      }

      if (x0 === x1 && y0 === y1) break;

      const e2 = 2 * err;
      if (e2 > -absDy) {
        err -= absDy;
        x0 += sx;
      }
      if (e2 < absDx) {
        err += absDx;
        y0 += sy;
      }
    }
  }

  /**
   * Render the buffer to a string
   */
  render(): string {
    const lines = this.buffer.map((row) => row.join(""));
    return (
      ANSI.HOME +
      this.color +
      lines.join("\n") +
      ANSI.RESET
    );
  }

  /**
   * Update buffer dimensions
   */
  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.buffer = this.createEmptyBuffer();
  }

  /**
   * Set ASCII mode
   */
  setAsciiMode(enabled: boolean): void {
    this.asciiMode = enabled;
  }

  getWidth(): number {
    return this.width;
  }

  getHeight(): number {
    return this.height;
  }
}

/**
 * Get terminal dimensions
 */
export function getTerminalSize(): { width: number; height: number } {
  return {
    width: process.stdout.columns || 80,
    height: process.stdout.rows || 24,
  };
}

/**
 * Initialize the terminal for animation
 */
export function initTerminal(): void {
  process.stdout.write(ANSI.HIDE_CURSOR);
  process.stdout.write(ANSI.CLEAR);
}

/**
 * Restore the terminal to normal state
 */
export function restoreTerminal(): void {
  process.stdout.write(ANSI.CLEAR);
  process.stdout.write(ANSI.HOME);
  process.stdout.write(ANSI.SHOW_CURSOR);
  process.stdout.write(ANSI.RESET);
}

/**
 * Write to stdout without newline
 */
export function writeFrame(content: string): void {
  process.stdout.write(content);
}

