# 🎲 Cube

A CLI tool that renders a beautiful 3D wireframe cube rotating across all three axes directly in your terminal.

![Cube Animation](https://via.placeholder.com/600x300/1a1a2e/16213e?text=3D+Rotating+Cube)

## Features

- 🎯 **Smooth Animation** - 30-60 FPS rendering with double buffering
- 🔄 **Multi-axis Rotation** - Simultaneous X, Y, and Z axis rotation
- 🎨 **Color Support** - Multiple ANSI colors to choose from
- 📐 **Perspective Projection** - True 3D to 2D perspective rendering
- ⚡ **Zero Dependencies** - Pure Bun/TypeScript implementation
- 🖥️ **Terminal Adaptive** - Auto-detects and adapts to terminal size

## Installation

Make sure you have [Bun](https://bun.sh) installed:

```bash
curl -fsSL https://bun.sh/install | bash
```

Then run the cube:

```bash
# Clone or download the project
cd cube

# Run directly
bun run src/index.ts

# Or use the start script
bun start
```

## Usage

```bash
cube [options]
```

### Options

| Flag | Alias | Description | Default |
|------|-------|-------------|---------|
| `--speed` | `-s` | Rotation speed multiplier | `1.0` |
| `--size` | `-z` | Cube size multiplier | `1.0` |
| `--fps` | `-f` | Target frames per second | `30` |
| `--color` | `-c` | Edge color | `cyan` |
| `--char` | | Rendering character | `█` |
| `--ascii` | `-a` | ASCII art mode with directional chars | `false` |
| `--help` | `-h` | Show help message | |
| `--version` | `-v` | Show version | |

### Available Colors

- `white`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`
- Bright variants: `bright_white`, `bright_red`, `bright_green`, `bright_yellow`, `bright_blue`, `bright_magenta`, `bright_cyan`

### Examples

```bash
# Default animation
bun start

# Faster rotation with larger cube
bun start -- -s 2.0 -z 1.5

# Slow magenta cube
bun start -- -s 0.5 -c magenta

# High frame rate with custom character
bun start -- -f 60 --char ●

# Retro ASCII art mode
bun start -- --ascii

# Matrix-style ASCII cube
bun start -- -a -c bright_green
```

## Controls

- **Ctrl+C** - Exit the animation gracefully

## How It Works

### 3D Mathematics

The cube is defined by 8 vertices and 12 edges. Each frame:

1. **Rotation** - Apply rotation matrices for X, Y, and Z axes
2. **Projection** - Convert 3D coordinates to 2D using perspective projection
3. **Rasterization** - Draw lines using Bresenham's algorithm
4. **Rendering** - Output to terminal using ANSI escape sequences

### Rotation Matrices

The cube rotates using standard 3D rotation matrices applied in sequence (X → Y → Z).

### Perspective Projection

Points are projected using: `x' = x * fov / (z + distance)`

This creates a realistic depth effect where objects further from the camera appear smaller.

## Project Structure

```
cube/
├── src/
│   ├── index.ts          # CLI entry point
│   ├── animation.ts      # Animation loop controller
│   ├── cube.ts           # Cube geometry definitions
│   ├── math.ts           # 3D math utilities
│   ├── projection.ts     # 3D to 2D projection
│   └── renderer.ts       # Terminal rendering
├── package.json
├── tsconfig.json
├── README.md
└── PRD.md
```

## Development

```bash
# Run with hot reload
bun run dev

# Run directly
bun run src/index.ts
```

## License

MIT

