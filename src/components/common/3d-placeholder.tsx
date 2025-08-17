"use client";

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface ThreeSceneProps {
  modelType?: 'knot' | 'sphere' | 'cube' | 'torus' | 'octahedron' | 'icosahedron' | 'dodecahedron' | 'cylinder';
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ modelType = 'knot' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2(0x0a0a1a, 0.04);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 4, 12);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    currentMount.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 5;
    controls.maxDistance = 25;
    controls.maxPolarAngle = Math.PI / 2;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x4040ff, 0.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2.0);
    directionalLight.position.set(8, 15, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    scene.add(directionalLight);
    
    const spotLight = new THREE.SpotLight(0x00ffff, 3.5, 40, Math.PI / 5, 0.3, 1);
    spotLight.position.set(-10, 15, 10);
    spotLight.castShadow = true;
    scene.add(spotLight);
    
    // Main Geometry
    const getGeometry = () => {
        switch (modelType) {
            case 'sphere':
                return new THREE.SphereGeometry(3, 32, 32);
            case 'cube':
                return new THREE.BoxGeometry(4, 4, 4);
            case 'torus':
                return new THREE.TorusGeometry(3, 1, 16, 100);
            case 'octahedron':
                return new THREE.OctahedronGeometry(3);
            case 'icosahedron':
                return new THREE.IcosahedronGeometry(3.5);
            case 'dodecahedron':
                return new THREE.DodecahedronGeometry(3.5);
            case 'cylinder':
                return new THREE.CylinderGeometry(2, 2, 4, 32);
            case 'knot':
            default:
                return new THREE.TorusKnotGeometry(2.5, 0.7, 256, 32);
        }
    };
    
    const mainGeometry = getGeometry();
    const mainMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x00aaff, 
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.2,
        sheen: 0.5,
        sheenColor: new THREE.Color(0xffffff),
    });
    const mainMesh = new THREE.Mesh(mainGeometry, mainMaterial);
    mainMesh.castShadow = true;
    mainMesh.receiveShadow = true;
    mainMesh.position.y = 3;
    scene.add(mainMesh);

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(50, 50);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x080812,
        metalness: 0.8,
        roughness: 0.4,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid Helper
    const grid = new THREE.GridHelper(50, 50, 0x00ffff, 0x444444);
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
    scene.add(grid);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 8000;
    const posArray = new Float32Array(particlesCount * 3);
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 40;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x00ffff,
        transparent: true,
        blending: THREE.AdditiveBlending,
    });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);


    // Handle Resize
    const handleResize = () => {
        if (currentMount) {
            const width = currentMount.clientWidth;
            const height = currentMount.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    };
    window.addEventListener('resize', handleResize);

    // Animation loop
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      mainMesh.rotation.y += .002;
      mainMesh.rotation.x += .001;

      particleMesh.rotation.y = -.02 * elapsedTime;
      
      controls.update();
      
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
        window.removeEventListener('resize', handleResize);
        if (currentMount) {
            currentMount.removeChild(renderer.domElement);
        }
        mainGeometry.dispose();
        mainMaterial.dispose();
        floorGeometry.dispose();
        floorMaterial.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        grid.geometry.dispose();
        grid.material.dispose();
        controls.dispose();
        renderer.dispose();
    };
  }, [modelType]);

  return <div ref={mountRef} className="w-full h-full min-h-[300px] md:min-h-[400px] rounded-lg overflow-hidden cursor-grab active:cursor-grabbing" />;
};

export default ThreeScene;
