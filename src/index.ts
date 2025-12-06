#!/usr/bin/env bun

// 3D Rotating Cube CLI
// A terminal animation of a wireframe cube rotating on all axes

import { CubeAnimation, type AnimationConfig } from "./animation";
import { COLORS } from "./renderer";

const VERSION = "1.0.0";

const HELP = `
  ██████╗██╗   ██╗██████╗ ███████╗
 ██╔════╝██║   ██║██╔══██╗██╔════╝
 ██║     ██║   ██║██████╔╝█████╗  
 ██║     ██║   ██║██╔══██╗██╔══╝  
 ╚██████╗╚██████╔╝██████╔╝███████╗
  ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝

  A 3D rotating cube animation for your terminal

  Usage: cube [options]

  Options:
    -s, --speed <n>    Rotation speed multiplier (default: 1.0)
    -z, --size <n>     Cube size multiplier (default: 1.0)
    -f, --fps <n>      Target frames per second (default: 30)
    -c, --color <c>    Edge color (default: cyan)
                       Colors: white, red, green, yellow, blue, magenta, cyan
                       Bright variants: bright_white, bright_red, etc.
    --char <c>         Character for rendering (default: █)
    -a, --ascii        ASCII art mode with directional characters
                       Uses + - | / \\ for a retro terminal look
    -h, --help         Show this help message
    -v, --version      Show version number

  Examples:
    cube                        Run with default settings
    cube -s 2.0 -z 1.5          Faster rotation, larger cube
    cube -c magenta --char ●    Magenta cube with circle character
    cube -f 60                  High frame rate animation
    cube --ascii                Retro ASCII art style
    cube -a -c bright_green     Matrix-style ASCII cube

  Controls:
    Ctrl+C             Exit the animation

`;

/**
 * Parse command line arguments
 */
function parseArgs(args: string[]): Partial<AnimationConfig> {
  const config: Partial<AnimationConfig> = {};

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    const next = args[i + 1];

    switch (arg) {
      case "-h":
      case "--help":
        console.log(HELP);
        process.exit(0);

      case "-v":
      case "--version":
        console.log(`cube v${VERSION}`);
        process.exit(0);

      case "-s":
      case "--speed":
        config.speed = parseFloat(next);
        i++;
        break;

      case "-z":
      case "--size":
        config.size = parseFloat(next);
        i++;
        break;

      case "-f":
      case "--fps":
        config.fps = parseInt(next, 10);
        i++;
        break;

      case "-c":
      case "--color":
        if (next && COLORS[next]) {
          config.color = next;
        } else {
          console.error(`Unknown color: ${next}`);
          console.error(`Available colors: ${Object.keys(COLORS).join(", ")}`);
          process.exit(1);
        }
        i++;
        break;

      case "--char":
        config.char = next;
        i++;
        break;

      case "-a":
      case "--ascii":
        config.ascii = true;
        break;

      default:
        if (arg.startsWith("-")) {
          console.error(`Unknown option: ${arg}`);
          console.error("Use --help for usage information");
          process.exit(1);
        }
    }
  }

  return config;
}

/**
 * Main entry point
 */
function main(): void {
  const args = process.argv.slice(2);
  const config = parseArgs(args);

  // Validate config
  if (config.speed !== undefined && (isNaN(config.speed) || config.speed <= 0)) {
    console.error("Speed must be a positive number");
    process.exit(1);
  }

  if (config.size !== undefined && (isNaN(config.size) || config.size <= 0)) {
    console.error("Size must be a positive number");
    process.exit(1);
  }

  if (config.fps !== undefined && (isNaN(config.fps) || config.fps < 1 || config.fps > 120)) {
    console.error("FPS must be between 1 and 120");
    process.exit(1);
  }

  // Create and start animation
  const animation = new CubeAnimation(config);

  // Handle graceful shutdown
  const cleanup = () => {
    animation.stop();
    process.exit(0);
  };

  process.on("SIGINT", cleanup);
  process.on("SIGTERM", cleanup);

  // Start the show!
  animation.start();
}

main();

