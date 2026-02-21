import React, { Suspense, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import Product3DCard from './Product3DCard';

export default function Product3DGallery({ products = [], onToggleView, className = '' }) {
  const groupRef = useRef();
  const productList = Array.isArray(products) ? products : products?.data ?? [];

  // Arrange products in a circular grid
  const getPosition = (index, total) => {
    const radius = 8;
    const angle = (index / total) * Math.PI * 2;
    return [
      Math.cos(angle) * radius,
      Math.sin(index * 2) * 2, // Vertical variation
      Math.sin(angle) * radius
    ];
  };

  return (
    <div className={`relative w-full h-screen bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] overflow-hidden ${className}`}>
      {/* Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <h1 className="text-[15vw] font-bold text-white transform rotate-12">
          RANGLA CHARKHA
        </h1>
      </div>

      {/* 3D Canvas */}
      <Canvas
        shadows
        gl={{ antialias: true }}
        className="w-full h-full"
      >
        {/* Camera */}
        <PerspectiveCamera makeDefault position={[0, 2, 15]} fov={50} />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 3, -5]} intensity={0.5} />
        <spotLight
          position={[0, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={0.8}
          castShadow
        />

        {/* Background Stars Effect */}
        <group ref={groupRef}>
          {[...Array(200)].map((_, i) => (
            <mesh
              key={i}
              position={[
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 50 - 20
              ]}
            >
              <sphereGeometry args={[0.05 + Math.random() * 0.1, 4]} />
              <meshStandardMaterial
                color={Math.random() > 0.7 ? "#c8a97e" : "#ffffff"}
                emissive={Math.random() > 0.7 ? "#332211" : "#111111"}
              />
            </mesh>
          ))}
        </group>

        {/* Suspense for loading */}
        <Suspense fallback={null}>
          {/* Environment map for reflections */}
          <Environment preset="city" />
          
          {/* Ground plane with subtle reflection */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color="#111" emissive="#0a0a0a" roughness={0.8} metalness={0.2} />
          </mesh>

          {/* Product Cards */}
          {productList.map((product, index) => (
            <Product3DCard
              key={product.id}
              product={product}
              position={getPosition(index, productList.length)}
              index={index}
            />
          ))}
        </Suspense>

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={1}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={0}
          rotateSpeed={0.5}
        />
      </Canvas>

      {/* Floating Navigation Dots */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {productList.map((_, i) => (
          <button
            key={i}
            className="w-2 h-2 rounded-full bg-white/30 hover:bg-[#c8a97e] transition-all duration-300"
            onClick={() => {
              // Optional: scroll to specific product
            }}
          />
        ))}
      </div>

      {/* 2D/3D Toggle */}
      {onToggleView ? (
        <button
          onClick={onToggleView}
          className="absolute top-6 left-6 px-4 py-2 bg-black/50 backdrop-blur rounded-full text-white text-sm hover:bg-[#c8a97e]/80 transition-all duration-300 z-10 border border-white/10"
        >
          ← Back to Grid View
        </button>
      ) : (
        <Link
          href="/products"
          className="absolute top-6 left-6 px-4 py-2 bg-black/50 backdrop-blur rounded-full text-white text-sm hover:bg-[#c8a97e]/80 transition-all duration-300 z-10 border border-white/10"
        >
          ← Back to Products
        </Link>
      )}
    </div>
  );
}
