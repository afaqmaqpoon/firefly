import {
  addSceneLighting,
  createBox,
  createCylinder,
  createMaterial
} from "./visualHelpers.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

function logModelSize(THREE, name, model) {
  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  box.getSize(size);
  console.log(`[MODEL SIZE] ${name}:`, {
    width: size.x.toFixed(3),
    height: size.y.toFixed(3),
    depth: size.z.toFixed(3)
  });
}

export function createHomeScene(THREE, gameState = {}) {
  const group = new THREE.Group();
  group.name = "Home";

  const quality = gameState.graphicsQuality === "high" ? "high" : "low";
  const high = quality === "high";
  const animated = [];

  addSceneLighting(THREE, group, quality, "home");

  // Shared loader instance used by all model loads
  const loader = new GLTFLoader();

  function addMedievalPainting(prefix, position, yaw, limits = { width: 0.64, height: 0.56, depth: 0.08 }, name = prefix) {
    const holder = new THREE.Group();
    holder.name = name;
    holder.position.set(...position);
    holder.rotation.y = yaw;
    group.add(holder);

    loader.load(
      "./assets/models/high/free_medieval_paintings_pack.glb",
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);

        let selected = null;

        gltf.scene.traverse((child) => {
          if (!selected && child.isMesh && child.name.startsWith(prefix)) {
            selected = child;
          }
        });

        if (!selected) {
          console.warn("Home medieval painting not found:", prefix);
          return;
        }

        const geometry = selected.geometry.clone();
        geometry.applyMatrix4(selected.matrixWorld);

        const material = Array.isArray(selected.material)
          ? selected.material.map((mat) => mat.clone())
          : selected.material.clone();

        const mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = high;
        mesh.receiveShadow = true;

        const wrapper = new THREE.Group();
        wrapper.add(mesh);

        const box = new THREE.Box3().setFromObject(wrapper);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const scale = Math.min(
          limits.width / Math.max(size.x, 0.00001),
          limits.height / Math.max(size.y, 0.00001),
          limits.depth / Math.max(size.z, 0.00001)
        );

        wrapper.scale.setScalar(scale);
        wrapper.position.set(
          -center.x * scale,
          -center.y * scale,
          -center.z * scale
        );

        holder.add(wrapper);
      },
      undefined,
      (error) => console.error("Could not load home medieval painting:", error)
    );
  }

  //     Floor    
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 9),
    createMaterial(THREE, 0xbda987, { roughness: 0.92 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  group.add(floor);

  //     Ceiling    
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 9),
    createMaterial(THREE, 0x1e293b, { roughness: 0.85 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.0;
  group.add(ceiling);

  //     Ceiling light    
  const ceilingLightPanel = createBox(
    THREE,
    new THREE.Vector3(2.5, 0.04, 1.2),
    0xfffaed,
    new THREE.Vector3(0, 2.98, 0),
    { emissive: 0xfffaed, emissiveIntensity: 0.85 }
  );
  group.add(ceilingLightPanel);

  const ceilingLight = new THREE.PointLight(0xfffaed, 0.9, 8.0);
  ceilingLight.position.set(0, 2.85, 0);
  group.add(ceilingLight);

  //     Walls    
  const wallMaterial = createMaterial(THREE, 0x2a3646, { roughness: 0.88 });

  // Back Wall (split into 3 pieces to leave a hole exactly at doorFrameX = 3.5)
  // Left piece (covers from -5 to 3.0)
  const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(8.0, 3.0, 0.12), wallMaterial);
  wallLeft.position.set(-1.0, 1.5, -4.5);
  wallLeft.receiveShadow = true;
  group.add(wallLeft);

  // Right piece (covers from 4.0 to 5.0)
  const wallRight = new THREE.Mesh(new THREE.BoxGeometry(1.0, 3.0, 0.12), wallMaterial);
  wallRight.position.set(4.5, 1.5, -4.5);
  wallRight.receiveShadow = true;
  group.add(wallRight);

  // Top piece (above the door, from 3.0 to 4.0)
  const wallTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 0.12), wallMaterial);
  wallTop.position.set(3.5, 2.5, -4.5);
  wallTop.receiveShadow = true;
  group.add(wallTop);

    // Hallway view behind the door
   // Hallway view behind the door
  const textureLoader = new THREE.TextureLoader();
  const hallwayTexture = textureLoader.load("./assets/textures/hallway.jpg");
  
  const hallway = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 2.5),
    new THREE.MeshBasicMaterial({ 
      map: hallwayTexture,
      side: THREE.DoubleSide // Ensures it's visible from both sides
    })
  );
  hallway.position.set(3.5, 1.25, -4.6); // Placed just behind the wall hole
  group.add(hallway);

  // Skirting
  group.add(createBox(THREE, new THREE.Vector3(0.12, 0.2, 9), 0x9c876a, new THREE.Vector3(4.93, 0.1, 0)));
  group.add(createBox(THREE, new THREE.Vector3(0.12, 0.2, 9), 0x9c876a, new THREE.Vector3(-4.93, 0.1, 0)));
  group.add(createBox(THREE, new THREE.Vector3(10, 0.2, 0.12), 0x9c876a, new THREE.Vector3(0, 0.1, -4.43)));



  //     Home Door    
  const doorFrameWidth = 1.0;
  const doorFrameHeight = 2.0;
  const doorFrameX = 3.5;
  const doorFrameZ = -4.5;

  // Door frame trim (kept procedural so the wall opening reads cleanly)
  group.add(createBox(THREE, new THREE.Vector3(doorFrameWidth + 0.1, 0.08, 0.15), 0x5c4733, new THREE.Vector3(doorFrameX, doorFrameHeight, doorFrameZ)));
  group.add(createBox(THREE, new THREE.Vector3(0.08, doorFrameHeight, 0.15), 0x5c4733, new THREE.Vector3(doorFrameX - doorFrameWidth / 2 - 0.04, doorFrameHeight / 2, doorFrameZ)));
  group.add(createBox(THREE, new THREE.Vector3(0.08, doorFrameHeight, 0.15), 0x5c4733, new THREE.Vector3(doorFrameX + doorFrameWidth / 2 + 0.04, doorFrameHeight / 2, doorFrameZ)));

  // Door pivot stays so the swing animation keeps working
  const doorPivot = new THREE.Group();
  doorPivot.position.set(doorFrameX - doorFrameWidth / 2, 0, doorFrameZ);
  group.add(doorPivot);

  loader.load(
    "./assets/models/high/door_home.glb",
    (gltf) => {
      const doorModel = gltf.scene;
      doorModel.scale.set(1.1, 1, 1);
      doorModel.rotation.y = 0;
      doorModel.position.set(0.46, 0, 0);

      doorModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });

      logModelSize(THREE, "door_home", doorModel);
      doorPivot.add(doorModel);
    },
    undefined,
    (err) => console.error("Home door model failed to load:", err)
  );

  //     Desk (loaded from model)    
  const deskGroup = new THREE.Group();
  deskGroup.position.set(-1.4, 0.95, 0.25);
  deskGroup.name = "Home PC / desk";
  group.add(deskGroup);

  loader.load(
    "./assets/models/high/desk.glb",
    (gltf) => {
      const deskModel = gltf.scene;
      deskModel.scale.set(1, 1, 1);
      deskModel.rotation.y = 0;
      deskModel.position.set(0, 0, 0);

      deskModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });

      logModelSize(THREE, "desk", deskModel);
      deskGroup.add(deskModel);
    },
    undefined,
    (err) => console.error("Desk model failed to load:", err)
  );

  //     Monitor on Desk (loaded from model)    
  const monitorGroup = new THREE.Group();
  monitorGroup.position.set(-1.4, 0.98, 0.15);
  group.add(monitorGroup);

  let loadedMonitor = null;
  loader.load(
    "./assets/models/high/monitor.glb",
    (gltf) => {
      const model = gltf.scene;
      model.scale.set(1.2, 1.2, 1.2);
      model.rotation.y = Math.PI / 2;
      model.position.set(0, 0, 0);

      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });

      logModelSize(THREE, "monitor", model);
      monitorGroup.add(model);
      loadedMonitor = model;
    },
    undefined,
    (err) => console.error("Monitor model failed to load:", err)
  );

  //     Chair (loaded from model)    
  const chairGroup = new THREE.Group();
  chairGroup.position.set(-1.4, 0.95, 1.4);
  chairGroup.name = "Desk Chair";
  group.add(chairGroup);

  loader.load(
    "./assets/models/high/chair.glb",
    (gltf) => {
      const chairModel = gltf.scene;
      chairModel.scale.set(0.04, 0.04, 0.04);
      chairModel.rotation.y = -0.35;
      chairModel.position.set(0, 0, 0);

      chairModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });

      logModelSize(THREE, "chair", chairModel);
      chairGroup.add(chairModel);
    },
    undefined,
    (err) => console.error("Chair model failed to load:", err)
  );

  //     Bed (loaded from model)    
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-3.6, 0, -2.5);
  bedGroup.name = "Bed";
  group.add(bedGroup);

  loader.load(
    "./assets/models/high/bed.glb",
    (gltf) => {
      const bedModel = gltf.scene;
      bedModel.scale.set(1.1, 1.1, 1.1);
      bedModel.rotation.y = -Math.PI/2;
      bedModel.position.set(0, 0, -0.52);

      bedModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });
            logModelSize(THREE, "bed", bedModel);
      bedGroup.add(bedModel);
    },
    undefined,
    (err) => console.error("Bed model failed to load:", err)
  );

  //     Fridge (loaded from model)    
  const fridgeGroup = new THREE.Group();
  fridgeGroup.position.set(4.4, 0, 2.1);
  fridgeGroup.name = "Fridge";
  group.add(fridgeGroup);

  // The fridge model has no separate door pivot, so we rotate the whole group slightly to give visual feedback when opened.
  const fridgeDoorPivot = new THREE.Group();
  fridgeDoorPivot.position.set(0, 0, 0);
  fridgeGroup.add(fridgeDoorPivot);

  loader.load(
    "./assets/models/high/fridge.glb",
    (gltf) => {
      const fridgeModel = gltf.scene;
      fridgeModel.scale.set(0.005, 0.006, 0.006);
      fridgeModel.rotation.y = -Math.PI / 2;
      fridgeModel.position.set(-0.6, 1, 0);

      fridgeModel.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = high;
          child.receiveShadow = true;
        }
      });
      logModelSize(THREE, "fridge", fridgeModel);
      fridgeDoorPivot.add(fridgeModel);
    },
    undefined,
    (err) => console.error("Fridge model failed to load:", err)
  );

  //     Vault (kept procedural)    
  const vaultX = -4.92;
  const vaultY = 1.3;
  const vaultZ = 1.5;

  group.add(createBox(
    THREE,
    new THREE.Vector3(0.12, 0.6, 0.6),
    0x1f2937,
    new THREE.Vector3(vaultX, vaultY, vaultZ),
    { metalness: 0.6, roughness: 0.3 }
  ));

  const vaultPanelPivot = new THREE.Group();
  vaultPanelPivot.position.set(vaultX + 0.07, vaultY, vaultZ - 0.27);
  const vaultDoor = createBox(
    THREE,
    new THREE.Vector3(0.04, 0.55, 0.55),
    0x334155,
    new THREE.Vector3(0, 0, 0.275),
    { metalness: 0.7, roughness: 0.25 }
  );
  vaultPanelPivot.add(vaultDoor);

  const vaultHandle = createCylinder(
    THREE,
    0.04, 0.04, 0.06,
    0xffd166,
    new THREE.Vector3(0.06, 0, 0.4),
    { metalness: 0.9, roughness: 0.15 }
  );
  vaultHandle.rotation.z = Math.PI / 2;
  vaultPanelPivot.add(vaultHandle);

  const vaultDial = createCylinder(
    THREE,
    0.06, 0.06, 0.03,
    0x94a3b8,
    new THREE.Vector3(0.06, 0.15, 0.4),
    { metalness: 0.9, roughness: 0.15 }
  );
  vaultPanelPivot.add(vaultDial);

  group.add(vaultPanelPivot);

  //     Light Switch (kept procedural)    
  const switchX = 4.92;
  const switchY = 1.3;
  const switchZ = -2.25;

  group.add(createBox(THREE, new THREE.Vector3(0.04, 0.2, 0.12), 0xe5e7eb, new THREE.Vector3(switchX, switchY, switchZ)));

  const switchLever = createBox(
    THREE,
    new THREE.Vector3(0.03, 0.1, 0.06),
    0xfef08a,
    new THREE.Vector3(switchX - 0.03, switchY, switchZ),
    { emissive: 0xfef08a, emissiveIntensity: 0.3 }
  );
  group.add(switchLever);

// BOOKSHELF - FIXED USING THE ACTUAL GLB MODEL ANALYSIS

const bookshelfGroup = new THREE.Group();

// KEEPING YOUR ORIGINAL POSITION
bookshelfGroup.position.set(1.4, 0, 0.15);
bookshelfGroup.name = "Study Shelf";
group.add(bookshelfGroup);

loader.load(
  "./assets/models/high/bookshelf.glb",
  (gltf) => {
    const shelfModel = gltf.scene;

    // KEEPING YOUR ORIGINAL TRANSFORMS
    shelfModel.scale.set(1.5, 1.2, 1.5);
    shelfModel.rotation.y = Math.PI; // this is basically 2PI, so no effective rotation
    shelfModel.position.set(0, 0, 4);

    shelfModel.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = high;
        child.receiveShadow = true;
      }
    });

    bookshelfGroup.add(shelfModel);

    addBooksToBookshelf(shelfModel);
  },
  undefined,
  (err) => console.error("Bookshelf model failed to load:", err)
);

function addBooksToBookshelf(shelfModel) {
    // Remove old decorative books if this code re-runs
  
  const oldBooks = shelfModel.getObjectByName("ShelfBooks");
  if (oldBooks) shelfModel.remove(oldBooks);

  const booksRoot = new THREE.Group();
  booksRoot.name = "ShelfBooks";
  shelfModel.add(booksRoot);
  
// EXACT LOCAL DIMENSIONS FROM YOUR BOOKSHELF.GLB
const min = new THREE.Vector3(
  -0.9144,
  0,
  -0.19685
);

const max = new THREE.Vector3(
  0.9144,
  2.1336,
  0.19685
);

  const width = max.x - min.x;
  const height = max.y - min.y;
  const depth = max.z - min.z;

  
  // IMPORTANT:
  // Based on the GLB analysis, the shelf front is most likely +Z.
  // If the books appear hidden behind the shelf,
  // change OPEN_SIDE from 1 to -1.
  
  const OPEN_SIDE = 1;

  // Front face of the shelf
  const frontZ = OPEN_SIDE === 1 ? max.z : min.z;

  // Place books slightly inside the shelf opening
  function getBookZ(bookDepth) {
    const frontInset = depth * 0.6;
    return frontZ - OPEN_SIDE * (frontInset + bookDepth / 2);
  }

  
  // ACTUAL ROW OPENINGS FROM GLB ANALYSIS
  // Values below are normalized using the real model dimensions
  
  const rows = [
    // Bottom row
    {
      floor: 0.02381,
      ceiling: 0.21429,
      sections: [
        [0.02379, 0.46358],
        [0.54238, 0.97621]
      ]
    },

    // 2nd row
    {
      floor: 0.28571,
      ceiling: 0.46429,
      sections: [
        [0.02379, 0.33508],
        [0.41492, 0.97621]
      ]
    },

    // 3rd row
    {
      floor: 0.53571,
      ceiling: 0.71429,
      sections: [
        [0.02379, 0.33508],
        [0.41492, 0.97621]
      ]
    },

    // Top row
    {
      floor: 0.78571,
      ceiling: 0.97619,
      sections: [
        [0.02379, 0.46358],
        [0.54238, 0.97621]
      ]
    }
  ];

  
  // Book style
  
  const bookColors = [
    0x7b2d26, // dark red
    0x234e70, // blue
    0x2f5d50, // green
    0x7c5a3c, // brown
    0x8b6f47, // mustard
    0x5b4b8a, // purple
    0x456b74, // teal
    0x8d6748, // tan
    0x5c6166, // gray
    0x3d4348  // charcoal
  ];

  const pageMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8ddc5,
    roughness: 0.95
  });

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xc4a467,
    roughness: 0.55,
    metalness: 0.2
  });

  function makeCoverMaterial(color) {
    return new THREE.MeshStandardMaterial({
      color,
      roughness: 0.8,
      metalness: 0.0
    });
  }

  // Stable pseudo-random so books look the same every reload
  let seed = 94821;
  function rand() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  
  // Create one decorative book
  
  function createBook({
    x,
    yBottom,
    z,
    thickness,
    bookHeight,
    bookDepth,
    color,
    lean = 0
  }) {
    const book = new THREE.Group();

    const coverMaterial = makeCoverMaterial(color);

    // Main book body using multi-materials
    const geometry = new THREE.BoxGeometry(
      thickness,
      bookHeight,
      bookDepth
    );

    const body = new THREE.Mesh(geometry, [
      coverMaterial, // +x
      coverMaterial, // -x
      pageMaterial,  // +y
      pageMaterial,  // -y
      coverMaterial, // +z
      coverMaterial  // -z
    ]);

    body.castShadow = true;
    body.receiveShadow = true;
    book.add(body);

    // Spine direction faces the shelf opening
    const spineZ = OPEN_SIDE * (bookDepth / 2 + 0.002);

    // Gold spine bands
    [-0.32, 0.32].forEach((offset) => {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(
          thickness * 0.72,
          bookHeight * 0.014,
          0.004
        ),
        goldMaterial
      );

      stripe.position.set(0, offset * bookHeight, spineZ);
      book.add(stripe);
    });

    // Small title label
    const label = new THREE.Mesh(
      new THREE.BoxGeometry(
        thickness * 0.58,
        bookHeight * 0.11,
        0.003
      ),
      pageMaterial
    );

label.position.set(
  0,
  bookHeight * 0.08,
  spineZ + OPEN_SIDE * 0.001
);
    book.add(label);

    // Position upright on shelf floor
    book.position.set(x, yBottom + bookHeight / 2, z);
    book.rotation.z = lean;

    booksRoot.add(book);
  }

  
  // Fill shelves with books
  
  let totalBooks = 0;

  rows.forEach((row, rowIndex) => {
    const floorY = min.y + height * row.floor;
    const ceilingY = min.y + height * row.ceiling;
    const clearHeight = ceilingY - floorY;

    row.sections.forEach(([startFrac, endFrac], sectionIndex) => {
      const leftX = min.x + width * startFrac;
      const rightX = min.x + width * endFrac;

      const sectionWidth = rightX - leftX;
      const sidePadding = width * 0.012;

      let cursorX = leftX + sidePadding;
      const limitX = rightX - sidePadding;

      while (cursorX < limitX) {
        const thickness = width * lerp(0.018, 0.032, rand());
        const gap = width * lerp(0.003, 0.008, rand());

        if (cursorX + thickness > limitX) break;

        const bookHeight = clearHeight * lerp(0.62, 0.90, rand());
        const bookDepth = depth * lerp(0.16, 0.22, rand());
        const z = getBookZ(bookDepth);

        const color =
          bookColors[Math.floor(rand() * bookColors.length)];

        // Slight lean sometimes for realism
        let lean = 0;
        if (rand() > 0.82) {
          lean = lerp(-0.08, 0.08, rand());
        }

        createBook({
          x: cursorX + thickness / 2,
          yBottom: floorY + 0.004,
          z,
          thickness,
          bookHeight,
          bookDepth,
          color,
          lean
        });

        totalBooks++;
        cursorX += thickness + gap;
      }
  
    });
  });

  console.log(`Added ${totalBooks} books to the bookshelf.`);
}
  //     Ceiling Fan    
  const fan = new THREE.Group();
  fan.position.set(0, 2.75, 0);
  fan.add(createCylinder(THREE, 0.12, 0.12, 0.08, 0x64748b, new THREE.Vector3(0, 0, 0), { segments: high ? 20 : 12 }));
  fan.add(createBox(THREE, new THREE.Vector3(1.45, 0.04, 0.16), 0x64748b, new THREE.Vector3(0, 0, 0)));
  fan.add(createBox(THREE, new THREE.Vector3(0.16, 0.04, 1.45), 0x64748b, new THREE.Vector3(0, 0, 0)));
  group.add(fan);
  animated.push({ object: fan, speed: high ? 0.075 : 0.045 });

  
  // Medieval paintings in Home Scene
  // Use cuadro_1_ to cuadro_4_ only
  // Reduced by 25% for cleaner visuals
  

  addMedievalPainting(
    "cuadro_1_",
    [4.90, 1.85, -1.10],
    -Math.PI / 2,
    { width: 0.64, height: 0.56, depth: 0.08 },
    "Home medieval 1"
  );

addMedievalPainting(
  "cuadro_2_",
  [-4.82, 1.85, 2.65],
  Math.PI / 2,
  {
    width: 0.64,
    height: 0.56,
    depth: 0.08
  },
  "Home medieval 2"
);

  addMedievalPainting(
    "cuadro_3_",
    [-1.55, 1.85, 4.42],
    Math.PI,
    { width: 0.74, height: 0.66, depth: 0.10 },
    "Home medieval 3"
  );

  addMedievalPainting(
    "cuadro_4_",
    [1.15, 1.85, -4.42],
    0,
    { width: 0.64, height: 0.56, depth: 0.08 },
    "Home medieval 4"
  );

  // CAMERA AREAS
  const areas = {
    desk: {
      label: "Desk",
      position: { x: -1.4, y: 1.6, z: 3.2 },
      lookAt: { x: -1.4, y: 1.2, z: 0.3 }
    },
    living: {
      label: "Living Room",
      position: { x: 0, y: 1.6, z: 2.5 },
      lookAt: { x: 0, y: 1.0, z: -2 }
    },
    bed: {
      label: "Bed",
      position: { x: -2.0, y: 1.6, z: -1.5 },
      lookAt: { x: -3.6, y: 0.5, z: -2.5 }
    },
    fridge: {
      label: "Kitchen",
      position: { x: 2.0, y: 1.6, z: 1.5 },
      lookAt: { x: 4.4, y: 1.0, z: 2.1 }
    },
    entrance: {
      label: "Entrance",
      position: { x: 2.0, y: 1.6, z: -2.0 },
      lookAt: { x: 3.5, y: 1.2, z: -4.4 }
    },
    vault: {
      label: "Vault",
      position: { x: -3.5, y: 1.6, z: 1.5 },
      lookAt: { x: -4.9, y: 1.3, z: 1.5 }
    }
  };

  const defaultAreaId = "living";
 
    // HOTSPOTS
  const hotspots = [
    // Adjusted Y to 1.1 and radius to 0.3 so it hits the new monitor easily
    { 
      id: "home-pc", 
      label: "Use Computer", 
      position: { x: -1.4, y: 1.1, z: 0.15 }, 
      radius: 0.3 
    },
    
    { 
      id: "bed", 
      label: "Sleep", 
      position: { x: -3.6, y: 0.8, z: -2.5 }, 
      radius: 0.5 
    },
    
    // Dynamic Text for Door
    { 
      id: "home-door", 
      getLabel: () => state.doorOpen ? "Close Door" : "Open Door", 
      position: { x: 3.5, y: 1.0, z: -4.4 }, 
      radius: 0.3 
    },
    
    // Dynamic Text for Fridge
    { 
      id: "fridge", 
      getLabel: () => state.fridgeOpen ? "Close Fridge" : "Open Fridge", 
      position: { x: 3, y: 0.9, z: 2.1 }, 
      radius: 0.4 
    },
    
    // Dynamic Text for Vault (Position left untouched)
    { 
      id: "private-vault", 
      getLabel: () => state.vaultOpen ? "Close Vault" : "Open Vault", 
      position: { x: -4.5, y: 1.3, z: 1.5 }, 
      radius: 0.2 
    },
    
       // BOOKSHELF HOTSPOT
    { 
      id: "study-shelf", 
      label: "Browse Library", 
      position: { x: 1.4, y: 1.0, z: 4.15 }, 
      radius: 0.6 
    },

    { 
      id: "light-switch", 
      label: "Toggle Light", 
      position: { x: 4.85, y: 1.3, z: -2.25 }, 
      radius: 0.2 
    }
    
  ];

  // COLLIDERS + BOUNDS
  const colliders = [
    { minX: -2.65, maxX: -0.15, minZ: -0.35, maxZ: 0.85 }, // Desk
    { minX: -1.75, maxX: -1.05, minZ: 1.05, maxZ: 1.75 },  // Chair
    { minX: -4.45, maxX: -2.75, minZ: -3.65, maxZ: -1.35 },// Bed
    { minX: 4.0, maxX: 4.8, minZ: 1.75, maxZ: 2.45 },      // Fridge
    { minX: 0.6, maxX: 2.2, minZ: 4.0, maxZ: 4.3 },         // BOOKSHELF
  ];

  const roomBounds = { minX: -4.9, maxX: 4.9, minZ: -4.4, maxZ: 4.4 };
  const spawnPosition = { x: 0, y: 1.6, z: 2.5 };

  // STATE
  const state = {
    doorOpen: false,
    doorProgress: 0,
    doorTarget: 0,
    fridgeOpen: false,
    fridgeProgress: 0,
    fridgeTarget: 0,
    vaultOpen: false,
    vaultProgress: 0,
    vaultTarget: 0,
    lightOn: true,
    lightTargetIntensity: 0.9,
    lightCurrentIntensity: 0.9,
    switchLeverUp: true,
    switchProgress: 0,
    switchTarget: 0,
    pcScreenFlash: 0
  };

  const DOOR_MAX_ANGLE = Math.PI * 0.55;
  const FRIDGE_MAX_ANGLE = -Math.PI * 0.35;
  const VAULT_MAX_ANGLE = -Math.PI * 0.5;
  const ANIM_SPEED = 4.0;

  return {
    group,
    areas,
    defaultAreaId,
    hotspots,
    colliders,
    roomBounds,
    spawnPosition,

    toggleDoor() {
      state.doorOpen = !state.doorOpen;
      state.doorTarget = state.doorOpen ? -Math.PI * 0.55 : 0;
    },
    toggleFridge() {
      // Fridge model has no separate door mesh, so no visual animation
      state.fridgeOpen = !state.fridgeOpen;
    },
    toggleVault() {
      state.vaultOpen = !state.vaultOpen;
      state.vaultTarget = state.vaultOpen ? VAULT_MAX_ANGLE : 0;
    },
    toggleLight() {
      state.lightOn = !state.lightOn;
      state.lightTargetIntensity = state.lightOn ? 0.9 : 0.15;
      state.switchLeverUp = !state.switchLeverUp;
      state.switchTarget = state.switchLeverUp ? 0 : -0.06;
    },
    flashPcMonitor() {
      state.pcScreenFlash = 1.0;
    },
    getBedArea() {
      return areas.bed;
    },

    update(deltaTime = 0.016, elapsedTime = 0) {
      for (const item of animated) {
        item.object.rotation.y += item.speed;
      }

      if (Math.abs(state.doorProgress - state.doorTarget) > 0.001) {
        state.doorProgress += (state.doorTarget - state.doorProgress) * ANIM_SPEED * deltaTime;
        doorPivot.rotation.y = state.doorProgress;
      }

      if (Math.abs(state.vaultProgress - state.vaultTarget) > 0.001) {
        state.vaultProgress += (state.vaultTarget - state.vaultProgress) * ANIM_SPEED * deltaTime;
        vaultPanelPivot.rotation.y = state.vaultProgress;
      }

      if (Math.abs(state.lightCurrentIntensity - state.lightTargetIntensity) > 0.001) {
        state.lightCurrentIntensity += (state.lightTargetIntensity - state.lightCurrentIntensity) * ANIM_SPEED * deltaTime;
        ceilingLight.intensity = state.lightCurrentIntensity;
      }

      if (Math.abs(state.switchProgress - state.switchTarget) > 0.001) {
        state.switchProgress += (state.switchTarget - state.switchProgress) * ANIM_SPEED * deltaTime;
        switchLever.position.y = switchY + state.switchProgress;
      }

      if (state.pcScreenFlash > 0) {
        state.pcScreenFlash = Math.max(0, state.pcScreenFlash - deltaTime * 1.5);
        if (loadedMonitor) {
          const baseIntensity = high ? 0.72 : 0.35;
          loadedMonitor.traverse((child) => {
            if (child.isMesh && child.material && child.material.emissive) {
              child.material.emissiveIntensity = baseIntensity + state.pcScreenFlash * 0.9;
            }
          });
        }
      }
    }
  };
}