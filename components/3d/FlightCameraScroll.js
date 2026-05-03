'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

export default function FlightCameraScroll({ articles }) {
  const scroll = useScroll();
  const groupRef = useRef();

  // Create a path from the intro position to the last island
  const points = [
    new THREE.Vector3(0, 5, 10), // Intro position
    ...articles.map(a => new THREE.Vector3(a.position[0], a.position[1] + 2, a.position[2] + 5)),
    // End position slightly past the last island
    new THREE.Vector3(articles[articles.length - 1].position[0], articles[articles.length - 1].position[1] + 2, articles[articles.length - 1].position[2] - 10)
  ];

  // We can use a CatmullRomCurve3 for smooth path interpolation
  const curve = new THREE.CatmullRomCurve3(points);

  useFrame((state, delta) => {
    if (!scroll) return;

    // Offset goes from 0 to 1 as you scroll down
    const offset = scroll.offset;

    // Determine target position on the curve
    const targetPosition = curve.getPointAt(offset);

    // Determine where the camera should look using the curve's tangent
    const tangent = curve.getTangent(offset);
    const targetLookAt = targetPosition.clone().add(tangent);

    // Smoothly damp camera position
    state.camera.position.lerp(targetPosition, 5 * delta);

    // Smoothly damp camera rotation (by looking at the target)
    // We create a dummy object to calculate the target quaternion
    const dummy = new THREE.Object3D();
    dummy.position.copy(state.camera.position);
    dummy.lookAt(targetLookAt);
    
    state.camera.quaternion.slerp(dummy.quaternion, 5 * delta);
  });

  return <group ref={groupRef} />;
}
