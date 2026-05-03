# Mastering Camera Animation

Moving the camera smoothly is essential for a good user experience.

## Scroll Controls

Libraries like `@react-three/drei` provide `ScrollControls`, which allows you to tie animation progress to the browser's native scrollbar.

This means the user controls the pacing of the experience, providing an interactive and engaging journey.

You can use `useScroll()` inside a `useFrame` hook to read the current scroll offset (from 0 to 1) and interpolate the camera's position and rotation along a predefined path or curve.
