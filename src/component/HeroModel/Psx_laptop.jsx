
import React from 'react'
import { useGLTF } from '@react-three/drei'

export function Psx_laptop(props) {
  const { nodes, materials } = useGLTF('/models/psx_laptop.glb')
  return (
    <group {...props} dispose={null}>
      <group scale={1}>          <mesh 
          geometry={nodes.LaptopKeyboard_M_Laptop_0.geometry} 
          material={materials.M_Laptop} 
          rotation={[-Math.PI / 2, 0, 0]} 
          scale={1}  
        />
        <mesh 
          geometry={nodes.LaptopScreen_M_Laptop_0.geometry} 
          material={materials.M_Laptop} 
          position={[0, 3.25, -17.5]} 
          rotation={[-Math.PI / 2, 0, 0]} 
          scale={1}  
        />
      </group>
    </group>
  )
}


