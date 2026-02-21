import React, { useRef, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';

export default function Product3DCard({ product, position, index }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const imgSrc = product.image || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600';
  const texture = useLoader(THREE.TextureLoader, imgSrc);

  const hasSale = !!product.sale_price;
  const discountPercentage =
    hasSale && product.price
      ? Math.round(((Number(product.price) - product.effective_price) / Number(product.price)) * 100)
      : 0;

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(time * 0.5 + index) * 0.1;
    meshRef.current.position.y = position[1] + Math.sin(time * 2 + index) * 0.1;
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => setClicked(!clicked)}
    >
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 3, 0.2]} />
        <meshStandardMaterial
          color={hovered ? '#c8a97e' : '#1a1a1a'}
          emissive={hovered ? '#332211' : '#000000'}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      <mesh position={[0, 0, 0.11]}>
        <boxGeometry args={[2.15, 2.95, 0.02]} />
        <meshStandardMaterial color="#c8a97e" emissive="#332211" />
      </mesh>

      <mesh position={[0, 0.2, 0.2]}>
        <planeGeometry args={[2, 2.5]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      <Text position={[0, -1.2, 0.2]} fontSize={0.15} color="white" anchorX="center" anchorY="middle" maxWidth={2}>
        {product.name}
      </Text>

      <Text position={[0, -1.5, 0.2]} fontSize={0.15} color="#c8a97e" anchorX="center" anchorY="middle">
        Rs {product.effective_price?.toLocaleString?.() ?? product.effective_price}
      </Text>

      {hasSale && (
        <group position={[0.8, 1.2, 0.3]}>
          <mesh>
            <circleGeometry args={[0.3, 32]} />
            <meshStandardMaterial color="#ff4444" emissive="#440000" />
          </mesh>
          <Text position={[0, 0, 0.1]} fontSize={0.1} color="white" anchorX="center" anchorY="middle">
            -{discountPercentage}%
          </Text>
        </group>
      )}

      {hovered && (
        <group>
          {[...Array(5)].map((_, i) => (
            <mesh
              key={i}
              position={[Math.sin(i * 1.2) * 1.5, Math.cos(i * 1.2) * 1.5, 0.5]}
            >
              <sphereGeometry args={[0.03, 8]} />
              <meshStandardMaterial color="#c8a97e" emissive="#c8a97e" />
            </mesh>
          ))}
        </group>
      )}

      {clicked && (
        <Html
          position={[0, -2, 0.5]}
          center
          style={{
            background: 'rgba(0,0,0,0.8)',
            color: 'white',
            padding: '10px',
            borderRadius: '10px',
            border: '1px solid #c8a97e',
            pointerEvents: 'none',
            width: '200px',
            textAlign: 'center',
          }}
        >
          <div>Quick View</div>
          <div style={{ fontSize: '12px', marginTop: '5px' }}>Click card to close</div>
        </Html>
      )}
    </group>
  );
}
