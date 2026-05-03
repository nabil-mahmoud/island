# Procedural Generation Basics

Procedural generation is a method of creating data algorithmically as opposed to manually. 

## Using Seeds

By using a **seed**, you can ensure that the random generation produces the exact same results every time it runs. This is crucial for games and experiences where you want a unique but consistent world.

- Generate terrain heightmaps using Perlin or Simplex noise.
- Scatter objects (trees, rocks) using seeded Math.random().
- Define paths and structures dynamically.
