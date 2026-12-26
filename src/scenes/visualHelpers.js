export function createMaterial(THREE, color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.72,
    metalness: options.metalness ?? 0.04,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1
  });
}

export function createBox(THREE, size, color, position, options = {}) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(size.x, size.y, size.z),
    createMaterial(THREE, color, options)
  );
  mesh.position.copy(position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = options.receiveShadow ?? true;
  return mesh;
}

export function createCylinder(THREE, radiusTop, radiusBottom, height, color, position, options = {}) {
  const segments = options.segments ?? 16;
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
    createMaterial(THREE, color, options)
  );
  mesh.position.copy(position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = options.receiveShadow ?? true;
  return mesh;
}

export function createHumanPlaceholder(THREE, name, position, options = {}) {
  const group = new THREE.Group();
  group.name = name;
  group.position.copy(position);

  const shirt = options.shirt ?? 0x2f6f74;
  const trousers = options.trousers ?? 0x1f2937;
  const skin = options.skin ?? 0xc9966b;
  const highDetail = options.quality === "high";
  const segments = highDetail ? 20 : 10;

  const body = createCylinder(
    THREE,
    0.18,
    0.24,
    0.78,
    shirt,
    new THREE.Vector3(0, 0.05, 0),
    { segments, castShadow: highDetail }
  );
  group.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, segments, segments),
    createMaterial(THREE, skin, { roughness: 0.65 })
  );
  head.position.set(0, 0.58, 0);
  head.castShadow = highDetail;
  group.add(head);

  const leftArm = createBox(
    THREE,
    new THREE.Vector3(0.09, 0.52, 0.09),
    skin,
    new THREE.Vector3(-0.28, 0.05, 0),
    { castShadow: highDetail }
  );
  leftArm.rotation.z = 0.15;
  group.add(leftArm);

  const rightArm = createBox(
    THREE,
    new THREE.Vector3(0.09, 0.52, 0.09),
    skin,
    new THREE.Vector3(0.28, 0.05, 0),
    { castShadow: highDetail }
  );
  rightArm.rotation.z = -0.15;
  group.add(rightArm);

  const leftLeg = createBox(
    THREE,
    new THREE.Vector3(0.11, 0.58, 0.11),
    trousers,
    new THREE.Vector3(-0.1, -0.62, 0),
    { castShadow: highDetail }
  );
  group.add(leftLeg);

  const rightLeg = createBox(
    THREE,
    new THREE.Vector3(0.11, 0.58, 0.11),
    trousers,
    new THREE.Vector3(0.1, -0.62, 0),
    { castShadow: highDetail }
  );
  group.add(rightLeg);

  group.userData.idlePhase = Math.random() * Math.PI * 2;
  group.userData.idleBaseY = group.position.y;
  return group;
}

export function updateHumanIdle(character, elapsedTime) {
  character.position.y = character.userData.idleBaseY + Math.sin(elapsedTime * 2 + character.userData.idlePhase) * 0.015;
}

/**
 * Adds a polished lighting rig to the scene.
 * mood: "home" (warm, soft) | "office" (cool, crisp)
 */
export function addSceneLighting(THREE, group, quality, mood = "home") {
  const high = quality === "high";
  const warm = mood === "home";

  //   1. Ambient (base fill, no shadows)  
  const ambientColor = warm ? 0xffe8cc : 0xd6e8ff;
  const ambientIntensity = warm ? (high ? 0.55 : 0.7) : (high ? 0.5 : 0.65);
  const ambient = new THREE.AmbientLight(ambientColor, ambientIntensity);
  group.add(ambient);

  //   2. Hemisphere (sky / ground gradient — adds depth)  
  const skyColor = warm ? 0xfff4e0 : 0xe7f3ff;
  const groundColor = warm ? 0x6b4f3a : 0x2a3646;
  const hemiIntensity = warm ? 0.35 : 0.4;
  const hemi = new THREE.HemisphereLight(skyColor, groundColor, hemiIntensity);
  hemi.position.set(0, 3, 0);
  group.add(hemi);

  //   3. Key light (main sun / directional, casts shadows)  
  const keyColor = warm ? 0xffdfb0 : 0xe7f6ff;
  const keyIntensity = warm ? (high ? 1.0 : 0.7) : (high ? 1.15 : 0.8);
  const sun = new THREE.DirectionalLight(keyColor, keyIntensity);
  sun.position.set(warm ? -3 : 4, 5, warm ? 4 : 2.5);
  sun.castShadow = high;

  if (high) {
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 30;
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
  }

  group.add(sun);

  //   4. Fill light (opposite side, soft, no shadow)  
  const fillColor = warm ? 0xffd9a0 : 0x9fc4ff;
  const fillIntensity = warm ? 0.25 : 0.3;
  const fill = new THREE.DirectionalLight(fillColor, fillIntensity);
  fill.position.set(warm ? 4 : -4, 3, warm ? -3 : -3);
  fill.castShadow = false;
  group.add(fill);

  //   5. Rim light (subtle backlight to pop objects off the wall)  
  const rimColor = warm ? 0xffb87a : 0xa5d4ff;
  const rimIntensity = warm ? 0.2 : 0.25;
  const rim = new THREE.DirectionalLight(rimColor, rimIntensity);
  rim.position.set(0, 2.5, warm ? -6 : -6);
  rim.castShadow = false;
  group.add(rim);

  return { ambient, hemi, sun, fill, rim };
}