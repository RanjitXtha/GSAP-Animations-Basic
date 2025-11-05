"use client"
import React, { useRef, useEffect } from 'react'
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';

import { a } from '@react-spring/three'


export function Keyboard(props: any) {

  const keyboardRef = useRef(null);
  const { scene , nodes, materials } = useGLTF('/models/keyboard.glb')
  return (
    <a.group {...props} ref={keyboardRef}>
      <group position={[0.011, 0.494, 0.797]} rotation={[-0.872, 0.526, 0.407]} scale={10.332}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube.geometry}
          material={materials['Material.008']}
          position={[-0.007, 0.012, -0.077]}
          scale={[0.097, 0.097, 0.076]}>
          <mesh
            castShadow
            receiveShadow
            geometry={nodes.Cube001.geometry}
            material={materials['Material.009']}
            position={[-0.05, 0, 0.067]}
            rotation={[0.009, 0, 0]}
            scale={[1.018, 1.062, 1]}
          />
          <group position={[0.031, 0.053, 1.016]} rotation={[0.021, 0, 0]} scale={[1, 1, 1.755]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube009.geometry}
              material={materials['Material.005']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube009_1.geometry}
              material={materials['Material.007']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube009_2.geometry}
              material={materials['Material.006']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube002.geometry}
              material={materials['Material.010']}
            />
            <group position={[0, -0.005, -0.186]}>
              <mesh
                castShadow
                receiveShadow
                geometry={nodes.Cube007.geometry}
                material={materials.Material}
              />
              <mesh
                castShadow
                receiveShadow
                geometry={nodes.Cube007_1.geometry}
                material={materials.Material}
              />
            </group>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Text.geometry}
              material={materials['Material.004']}
              position={[-4.786, 1.728, 0.107]}
              rotation={[1.566, 0, 0]}
              scale={[0.138, 0.007, 0.138]}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Text001.geometry}
              material={materials['Material.002']}
              position={[-3.253, -1.007, -0.035]}
              rotation={[1.576, 0, 0]}
              scale={[0.227, 0.165, 0.227]}
            />
          </group>
          <group
            position={[4.807, 1.78, 0.955]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.388, 0.353, 0.388]}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cylinder_1.geometry}
              material={materials['Material.011']}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cylinder_2.geometry}
              material={materials['Material.012']}
            />
          </group>
        </mesh>
      </group>
    </a.group>
  )
}

useGLTF.preload('/models/keyboard.glb')


export default Keyboard;