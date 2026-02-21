import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function FloatingShape({ position, color, args }: { position: [number, number, number]; color: string; args: [number, number, number] }) {
    const mesh = useRef<THREE.Mesh>(null);
    return (
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
            <mesh ref={mesh} position={position} castShadow receiveShadow>
                <boxGeometry args={args} />
                <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
            </mesh>
        </Float>
    );
}

function FloatingRing({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
    return (
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
            <mesh position={position} rotation={[Math.PI / 2, 0, 0]} scale={scale}>
                <torusGeometry args={[1.2, 0.05, 16, 32]} />
                <meshStandardMaterial color="#DC5960" metalness={0.6} roughness={0.3} emissive="#DC5960" emissiveIntensity={0.25} />
            </mesh>
        </Float>
    );
}

function SpinningCylinder({ position }: { position: [number, number, number] }) {
    const mesh = useRef<THREE.Mesh>(null);
    return (
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
            <mesh ref={mesh} position={position}>
                <cylinderGeometry args={[0.3, 0.35, 1.2, 32]} />
                <meshStandardMaterial color="#DC5960" metalness={0.5} roughness={0.4} emissive="#8b7355" emissiveIntensity={0.15} />
            </mesh>
        </Float>
    );
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={0.9} />
            <pointLight position={[-10, -10, -5]} color="#DC5960" intensity={0.4} />
            <pointLight position={[5, 5, 2]} color="#DC5960" intensity={0.2} />
            <FloatingShape position={[-4, 1.5, -4]} color="#DC5960" args={[0.9, 0.9, 0.9]} />
            <FloatingShape position={[4, -0.8, -5]} color="#2a2a2a" args={[0.7, 0.7, 0.7]} />
            <FloatingShape position={[-2, 2.5, -6]} color="#1a1a1a" args={[0.5, 0.5, 0.5]} />
            <FloatingShape position={[3, 1.2, -4]} color="#3d3d3d" args={[0.5, 0.5, 0.5]} />
            <FloatingRing position={[3.5, 0.5, -3]} scale={1.2} />
            <FloatingRing position={[-3.5, -0.8, -4]} scale={0.9} />
            <FloatingRing position={[0, 2, -5]} scale={0.7} />
            <SpinningCylinder position={[-1, -1.5, -5]} />
            <SpinningCylinder position={[2, 0, -6]} />
        </>
    );
}

export default function Hero3DScene() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
                dpr={[1, 1.5]}
            >
                <color attach="background" args={['transparent']} />
                <Scene />
            </Canvas>
        </div>
    );
}
