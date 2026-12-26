
import {
  addSceneLighting,
  createBox,
  createMaterial
} from "./visualHelpers.js";

import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// ============================================================
// ORION STACK - OFFICE SCENE V4
// Corrected doors, reception seating, CEO seating,
// GLB utility furniture, nameplates and wall decorations.
// ============================================================

export function createOfficeScene(THREE, gameState = {}) {

  const group = new THREE.Group();
  group.name = "Office";

  const high = gameState.graphicsQuality === "high";
  const loader = new GLTFLoader();

  const WALL = 6.94;
  const ROOM_HALF = 7;
  const CEILING = 3.3;

  // Matched to the actual door_office.glb proportions.
  const DOOR_WIDTH = 1.08;
  const DOOR_HEIGHT = 2.25;

  const wallColor = 0x293949;
  const heads = [];

  const state = {
    doorOpen: false,
    doorProgress: 0,
    doorTarget: 0,

    ceoDoorOpen: false,
    ceoDoorProgress: 0,
    ceoDoorTarget: 0,

    pcScreenFlash: 0
  };

  addSceneLighting(
    THREE,
    group,
    high ? "high" : "low",
    "office"
  );


  // Medieval paintings pack in office
  // Home uses cuadro_1_ to cuadro_4_
  // Office starts from cuadro_5_ onward
  // Reduced by 25% for better visual quality


   
  // 1. SHARED HELPERS
   

  function anchor(name, x, y, z) {
    const result = new THREE.Group();

    result.name = name;
    result.position.set(x, y, z);

    group.add(result);
    return result;
  }

  function block(
    name,
    dimensions,
    color,
    position,
    options = {}
  ) {
    const result = createBox(
      THREE,
      new THREE.Vector3(...dimensions),
      color,
      new THREE.Vector3(...position),
      options
    );

    result.name = name;
    result.castShadow = high;

    group.add(result);
    return result;
  }

  function shadows(root) {
    root.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = high;
        child.receiveShadow = true;
      }
    });
  }

  // Uniform GLB fitting.
  // "floor" = model rests on the ground.
  // "wall" = model is centered at its wall anchor.

  function fitModel(
    model,
    parent,
    limits,
    yaw = 0,
    mounting = "floor"
  ) {
    const bounds = new THREE.Box3().setFromObject(model);

    if (bounds.isEmpty()) return null;

    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());

    const c = Math.abs(Math.cos(yaw));
    const s = Math.abs(Math.sin(yaw));

    const projectedWidth = size.x * c + size.z * s;
    const projectedDepth = size.x * s + size.z * c;

    const scale = Math.min(
      limits.width / Math.max(projectedWidth, 0.00001),
      limits.height / Math.max(size.y, 0.00001),
      limits.depth / Math.max(projectedDepth, 0.00001)
    );

    if (!Number.isFinite(scale) || scale <= 0) {
      return null;
    }

    model.scale.setScalar(scale);

    model.position.set(
      -center.x * scale,
      (
        mounting === "wall"
          ? -center.y
          : -bounds.min.y
      ) * scale,
      -center.z * scale
    );

    const turn = new THREE.Group();
    turn.rotation.y = yaw;
    turn.add(model);

    parent.add(turn);
    shadows(model);

    return {
      model,
      scale,
      size: size.clone().multiplyScalar(scale)
    };
  }

  function loadFitted(
    path,
    position,
    limits,
    yaw = 0,
    mounting = "floor",
    name = "Model"
  ) {
    const holder = anchor(name, ...position);

    loader.load(
      path,

      (gltf) => {
        const result = fitModel(
          gltf.scene,
          holder,
          limits,
          yaw,
          mounting
        );

        if (!result) {
          console.warn("GLB has empty bounds:", path);
        }
      },

      undefined,

      (error) => {
        console.error("Could not load:", path, error);
      }
    );

    return holder;
  }

   
  // 2. FLOOR AND CEILING
   

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    createMaterial(
      THREE,
      0xaebbc6,
      { roughness: 0.89 }
    )
  );

  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;

  group.add(floor);

  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    createMaterial(
      THREE,
      0x243142,
      { roughness: 0.9 }
    )
  );

  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = CEILING;

  group.add(ceiling);

   
  // 3. EXTERIOR WALLS
   

  block(
    "Back wall",
    [14, CEILING, 0.12],
    wallColor,
    [0, CEILING / 2, -WALL]
  );

  block(
    "Left wall",
    [0.12, CEILING, 14],
    wallColor,
    [-WALL, CEILING / 2, 0]
  );

  block(
    "Right wall",
    [0.12, CEILING, 14],
    wallColor,
    [WALL, CEILING / 2, 0]
  );

   
  // 4. LIGHTING PANELS
   

  for (const [x, z] of [
    [-4.3, -3.7],
    [3.5, -3.7],
    [-4.3, 2.6],
    [3.5, 2.6]
  ]) {
    block(
      "LED panel",
      [1.8, 0.035, 0.68],
      0xf6fbff,
      [x, CEILING - 0.025, z],
      {
        emissive: 0xffffff,
        emissiveIntensity: 0.7
      }
    );
  }

   
  // 5. MAIN ENTRANCE - EXACT DOOR OPENING
   

  const entranceZ = WALL;
  const halfDoor = DOOR_WIDTH / 2;

  const segmentWidth = ROOM_HALF - halfDoor;
  const segmentCenter = (ROOM_HALF + halfDoor) / 2;

  block(
    "Entrance left wall",
    [segmentWidth, CEILING, 0.12],
    wallColor,
    [-segmentCenter, CEILING / 2, entranceZ]
  );

  block(
    "Entrance right wall",
    [segmentWidth, CEILING, 0.12],
    wallColor,
    [segmentCenter, CEILING / 2, entranceZ]
  );

  block(
    "Entrance upper wall",
    [DOOR_WIDTH, CEILING - DOOR_HEIGHT, 0.12],
    wallColor,
    [
      0,
      (CEILING + DOOR_HEIGHT) / 2,
      entranceZ
    ]
  );

   
  // 6. OFFICE HALLWAY IMAGE
   

  const hallwayMaterial = new THREE.MeshBasicMaterial({
    color: 0x415162,
    side: THREE.DoubleSide
  });

  const hallway = new THREE.Mesh(
    new THREE.PlaneGeometry(
      DOOR_WIDTH - 0.025,
      DOOR_HEIGHT - 0.04
    ),
    hallwayMaterial
  );

  hallway.name = "Office hallway photo";

  hallway.position.set(
    0,
    DOOR_HEIGHT / 2,
    entranceZ + 0.36
  );

  group.add(hallway);

  new THREE.TextureLoader().load(
    "./assets/textures/office_hallway.jpg",

    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;

      hallwayMaterial.map = texture;
      hallwayMaterial.color.setHex(0xffffff);
      hallwayMaterial.needsUpdate = true;
    },

    undefined,

    (error) => {
      console.warn(
        "Office hallway image missing",
        error
      );
    }
  );

   
  // 7. CORRECT OFFICE DOOR LOADER
   

  // The door GLB contains a frame mesh named Object_4.
  // We separate the fixed frame from the moving door leaf.
  //
  // The same full-model bounds are used for both parts.
  // This prevents the leaf and frame from becoming offset.
  //
  // flipFace=true rotates the decorative side toward
  // the room and moves the hinge to the other edge.

  function installDoor(
    name,
    centerX,
    centerZ,
    flipFace
  ) {
    const frameAnchor = anchor(
      name + " frame",
      centerX,
      0,
      centerZ
    );

    const leafPivot = anchor(
      name + " hinge",
      centerX,
      0,
      centerZ
    );

    const leafCenter = new THREE.Group();
    leafPivot.add(leafCenter);

    loader.load(
      "./assets/models/high/door_office.glb",

      (gltf) => {
        const source = gltf.scene;

        const bounds =
          new THREE.Box3().setFromObject(source);

        if (bounds.isEmpty()) return;

        const sz = bounds.getSize(new THREE.Vector3());
        const mid = bounds.getCenter(new THREE.Vector3());

        const factor = Math.min(
          DOOR_WIDTH / sz.x,
          DOOR_HEIGHT / sz.y
        );

        const width = sz.x * factor;

        const hingeX =
          centerX + (
            flipFace ? width / 2 : -width / 2
          );

        leafPivot.position.x = hingeX;

        leafCenter.position.x =
          flipFace ? -width / 2 : width / 2;

        function subset(frameOnly) {
          const clone = source.clone(true);
          const remove = [];

          clone.traverse((node) => {
            if (
              node.isMesh &&
              (node.name === "Object_4") !== frameOnly
            ) {
              remove.push(node);
            }
          });

          for (const node of remove) {
            node.parent?.remove(node);
          }

          clone.scale.setScalar(factor);

          clone.position.set(
            -mid.x * factor,
            -bounds.min.y * factor,
            -mid.z * factor
          );

          shadows(clone);

          const facing = new THREE.Group();

          facing.rotation.y =
            flipFace ? Math.PI : 0;

          facing.add(clone);

          return facing;
        }

        frameAnchor.add(subset(true));
        leafCenter.add(subset(false));
      },

      undefined,

      (error) => {
        console.error(
          "Door GLB load failed",
          name,
          error
        );

        const hingeX =
          centerX + (
            flipFace ? halfDoor : -halfDoor
          );

        leafPivot.position.x = hingeX;

        leafCenter.position.x =
          flipFace ? -halfDoor : halfDoor;

        leafCenter.add(
          createBox(
            THREE,
            new THREE.Vector3(
              DOOR_WIDTH * 0.96,
              DOOR_HEIGHT * 0.98,
              0.07
            ),
            0x775138,
            new THREE.Vector3(
              0,
              DOOR_HEIGHT / 2,
              0
            )
          )
        );
      }
    );

    return leafPivot;
  }

  // TRUE = decorative side faces into the main office.
  const officeDoorPivot = installDoor(
    "Main office entrance",
    0,
    entranceZ,
    true
  );

   
  // 8. CEO OFFICE - SOLID PARTITIONS AND FITTED DOOR
   

  const ceoFrontZ = -3.55;
  const ceoDoorX = -3.60;

  const ceoLeftEdge = -WALL;
  const ceoRightEdge = -2.40;

  const openingLeft = ceoDoorX - halfDoor;
  const openingRight = ceoDoorX + halfDoor;

  block(
    "CEO partition left",
    [
      openingLeft - ceoLeftEdge,
      CEILING,
      0.12
    ],
    wallColor,
    [
      (ceoLeftEdge + openingLeft) / 2,
      CEILING / 2,
      ceoFrontZ
    ]
  );

  block(
    "CEO partition right",
    [
      ceoRightEdge - openingRight,
      CEILING,
      0.12
    ],
    wallColor,
    [
      (ceoRightEdge + openingRight) / 2,
      CEILING / 2,
      ceoFrontZ
    ]
  );

  block(
    "CEO upper wall",
    [
      DOOR_WIDTH,
      CEILING - DOOR_HEIGHT,
      0.12
    ],
    wallColor,
    [
      ceoDoorX,
      (CEILING + DOOR_HEIGHT) / 2,
      ceoFrontZ
    ]
  );

  block(
    "CEO side wall",
    [0.12, CEILING, 3.39],
    wallColor,
    [-2.40, CEILING / 2, -5.245]
  );

  const ceoDoorPivot = installDoor(
    "CEO office",
    ceoDoorX,
    ceoFrontZ,
    false
  );

   
  // 9. CEO DESK
   

  loadFitted(
    "./assets/models/high/ceo_desk.glb",
    [-5.32, 0, -5.52],
    {
      width: 1.83,
      height: 0.72,
      depth: 0.83
    },
    0,
    "floor",
    "CEO desk"
  );

   
  // 10. CEO CHAIR - CORRECT FACING DIRECTION
   

  // The desk is toward positive Z from this chair.
  // The Flexispot chair's front also faces positive Z.

  loadFitted(
    "./assets/models/high/flexispot_office_chair.glb",
    [-5.30, 0, -6.30],
    {
      width: 0.76,
      height: 1.16,
      depth: 0.74
    },
    0,
    "floor",
    "CEO chair facing desk"
  );

   
  // 11. CEO VISITOR CHAIR
   

  loadFitted(
    "./assets/models/high/flexispot_office_chair.glb",
    [-6.05, 0, -4.32],
    {
      width: 0.70,
      height: 1.05,
      depth: 0.69
    },
    Math.PI,
    "floor",
    "CEO visitor chair"
  );

   
  // 12. CEO MONITOR
   

  loadFitted(
    "./assets/models/high/monitor.glb",
    [-5.32, 0.70, -5.62],
    {
      width: 0.56,
      height: 0.48,
      depth: 0.37
    },
    -Math.PI / 2,
    "floor",
    "CEO monitor"
  );

   
  // 13. PRINTER AND CABINET
   

  loadFitted(
    "./assets/models/high/stationary_desk.glb",
    [-1.40, 0, -5.30],
    {
      width: 1.46,
      height: 0.82,
      depth: 0.90
    },
    0,
    "floor",
    "Printer cabinet"
  );

  loadFitted(
    "./assets/models/high/printer.glb",
    [-1.40, 0.82, -5.30],
    {
      width: 0.72,
      height: 0.44,
      depth: 0.70
    },
    Math.PI,
    "floor",
    "Printer"
  );

   
  // 14. POLICY BOARD
   

  block(
    "Policy board frame",
    [1.75, 1.12, 0.065],
    0x30566b,
    [1.45, 1.67, -6.83]
  );

  block(
    "Policy board surface",
    [1.60, 0.96, 0.012],
    0xe5eef4,
    [1.45, 1.67, -6.785]
  );

   
  // 15. RECEPTION - EXISTING GLB WITH BUILT-IN CHAIR
   

  const receptionZ = 2.72;

  loadFitted(
    "./assets/models/high/office_desk.glb",
    [0, 0, receptionZ],
    {
      width: 2.40,
      height: 1.04,
      depth: 1.65
    },
    0,
    "floor",
    "Reception with built-in chair"
  );

  // No separate reception chair is added.

   
  // 16. PHYSICAL DESK NAMEPLATES
   

  function makeNameplate(
    name,
    role,
    x,
    y,
    z,
    yaw = 0
  ) {
    const width = 0.62;
    const height = 0.17;

    const holder = anchor(
      name + " nameplate",
      x,
      y,
      z
    );

    holder.rotation.y = yaw;

    // Physical backing plate
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(
        width + 0.025,
        height + 0.025,
        0.025
      ),
      createMaterial(
        THREE,
        0x142b41,
        { roughness: 0.58 }
      )
    );

    holder.add(base);

    const canvas =
      document.createElement("canvas");

    canvas.width = 512;
    canvas.height = 160;

    const ctx = canvas.getContext("2d");

    if (ctx) {
      ctx.fillStyle = "#10283d";
      ctx.fillRect(0, 0, 512, 160);

      ctx.fillStyle = "#1eb6d7";
      ctx.fillRect(0, 0, 512, 8);

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "bold 37px Arial";

      ctx.fillText(
        String(name).toUpperCase().slice(0, 19),
        256,
        73
      );

      ctx.font = "25px Arial";
      ctx.fillStyle = "#b9d5e3";

      ctx.fillText(
        String(role).toUpperCase().slice(0, 26),
        256,
        124
      );
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide
      })
    );

    face.position.z = 0.015;
    holder.add(face);

    return holder;
  }

  // The plaque now sits against the front of reception
  // BELOW the desktop instead of floating above the desk.

  makeNameplate(
    "RECEPTION",
    "UZMA - HR",
    0,
    0.67,
    receptionZ + 0.82,
    0
  );

   
  // 17. MATCHING EMPLOYEE WORKSTATIONS
   

  const slots = [
    {
      name: gameState.playerName || "YOUR DESK",
      role: "SECURITY ANALYST",
      x: 4.40,
      z: -5.10,
      player: true
    },
    {
      name: "BILAL",
      role: "DEVELOPER",
      x: 4.40,
      z: -2.55
    },
    {
      name: "COWORKER 2",
      role: "OPERATIONS",
      x: 4.40,
      z: 0.00
    },
    {
      name: "COWORKER 3",
      role: "ANALYST",
      x: 4.40,
      z: 2.55
    }
  ];

  const packScale = 0.195;

  const workGlow = new THREE.PointLight(
    0x2cd1ff,
    0,
    1.3
  );

  workGlow.position.set(
    4.15,
    1.10,
    -5.30
  );

  group.add(workGlow);

  // Load the model once, then clone it four times.

  loader.load(
    "./assets/models/high/coworker_pack.glb",

    (gltf) => {
      const original = gltf.scene;

      const bounds =
        new THREE.Box3().setFromObject(original);

      const center = bounds.getCenter(
        new THREE.Vector3()
      );

      for (const slot of slots) {
        const station = anchor(
          "Workstation " + slot.name,
          slot.x,
          0,
          slot.z
        );

        const rotated = new THREE.Group();
        rotated.rotation.y = -Math.PI / 2;

        const copy = original.clone(true);

        copy.scale.setScalar(packScale);

        copy.position.set(
          -center.x * packScale,
          -bounds.min.y * packScale,
          -center.z * packScale
        );

        shadows(copy);

        rotated.add(copy);
        station.add(rotated);
      }
    },

    undefined,

    (error) => {
      console.error(
        "Could not load coworker pack",
        error
      );
    }
  );

  for (const slot of slots) {
    makeNameplate(
      slot.name,
      slot.role,
      slot.x - 0.94,
      0.83,
      slot.z - 0.20,
      -Math.PI / 2
    );
  }

   
  // 18. SEATED NPC HELPER
   

  function seatedNpc(
    name,
    x,
    z,
    yaw,
    shirtColor,
    seatY = 0.48
  ) {
    const npc = anchor(name, x, 0, z);
    npc.rotation.y = yaw;

    const shirt = createMaterial(
      THREE,
      shirtColor
    );

    const skin = createMaterial(
      THREE,
      0xc9966b
    );

    const pants = createMaterial(
      THREE,
      0x263649
    );

    const shoes = createMaterial(
      THREE,
      0x172331
    );

    function part(
      geometry,
      mat,
      px,
      py,
      pz
    ) {
      const mesh = new THREE.Mesh(
        geometry,
        mat
      );

      mesh.position.set(px, py, pz);
      mesh.castShadow = high;

      npc.add(mesh);
      return mesh;
    }

    // Upper body
    part(
      new THREE.CylinderGeometry(
        0.17,
        0.21,
        0.48,
        12
      ),
      shirt,
      0,
      seatY + 0.34,
      -0.05
    );

    // Head
    const head = part(
      new THREE.SphereGeometry(
        0.15,
        12,
        10
      ),
      skin,
      0,
      seatY + 0.75,
      -0.05
    );

    for (const side of [-1, 1]) {
      // Arms
      const arm = part(
        new THREE.BoxGeometry(
          0.09,
          0.36,
          0.09
        ),
        skin,
        side * 0.245,
        seatY + 0.23,
        0.08
      );

      arm.rotation.x = -0.3;

      // Upper legs
      part(
        new THREE.BoxGeometry(
          0.15,
          0.14,
          0.35
        ),
        pants,
        side * 0.115,
        seatY + 0.015,
        0.16
      );

      // Lower legs
      const shinHeight = Math.max(
        0.15,
        seatY - 0.08
      );

      part(
        new THREE.BoxGeometry(
          0.13,
          shinHeight,
          0.13
        ),
        pants,
        side * 0.115,
        0.09 + shinHeight / 2,
        0.32
      );

      // Shoes
      part(
        new THREE.BoxGeometry(
          0.15,
          0.10,
          0.23
        ),
        shoes,
        side * 0.115,
        0.05,
        0.40
      );
    }

    heads.push({
      head,
      initialY: head.position.y,
      phase: Math.random() * 6.28
    });

    return npc;
  }

   
  // 19. HR NPC - POSITIONED IN THE EXISTING CHAIR
   

  // The reception model's own chair is located approximately
  // 0.11 units right and 0.42 units behind its fitted center.
  //
  // This replaces the previous separate-chair setup.

  seatedNpc(
    "Uzma (HR)",
    0.11,
    receptionZ - 0.42,
    0,
    0x1684b5,
    0.38
  );

   
  // 20. THREE SEATED COWORKERS
   

  const coworkerNames = [
    "Bilal (Dev)",
    "Coworker 2",
    "Coworker 3"
  ];

  const coworkerColors = [
    0x445d75,
    0x367f76,
    0x7b597f
  ];

  slots
    .filter((slot) => !slot.player)
    .forEach((slot, i) => {
      seatedNpc(
        coworkerNames[i],
        slot.x - 0.40,
        slot.z + 0.43,
        Math.PI,
        coworkerColors[i],
        0.47
      );
    });

   
  // 21. CEO NPC - SITTING IN THE CORRECTLY ORIENTED CHAIR
   

  seatedNpc(
    "Imran (CEO)",
    -5.30,
    -6.30,
    0,
    0x425b73,
    0.54
  );

    
  // 22. FILE CABINET - IMPORTED GLB
   

  loadFitted(
    "./assets/models/high/sci-fi_furniture_pack_aaa_shelving_unit_c.glb",
    [-6.17, 0, 4.55],
    {
      width: 1.35,
      height: 2.45,
      depth: 2.20
    },
    Math.PI,
    "floor",
    "Filing cabinet"
  );

   
  // 23. WATER COOLER - IMPORTED GLB
   

  loadFitted(
    "./assets/models/high/water_cooler.glb",
    [-6.18, 0, 1.95],
    {
      width: 0.55,
      height: 1.48,
      depth: 0.55
    },
    -Math.PI / 2,
    "floor",
    "Water cooler"
  );

   
  // 24. TIGER HUNT PAINTING - CEO OFFICE ONLY
   

  loadFitted(
    "./assets/models/high/the_tiger_hunt_painting_photogrammetry.glb",
    [-4.30, 1.92, -6.79],
    {
      width: 4.44,
      height: 3.81,
      depth: 1.14
    },
    -Math.PI / 2,
    "wall",
    "CEO tiger hunt painting"
  );

   
  // 25. JAPANESE PAINTING - MAIN OFFICE
   

  loadFitted(
    "./assets/models/high/japanese_painting.glb",
    [-0.65, 2.04, -6.84],
    {
      width: 1.05,
      height: 1.45,
      depth: 0.08
    },
    Math.PI / 2,
    "wall",
    "Office Japanese painting"
  );

   
  // 26. WALL CLOCK - MAIN OFFICE
   

  loadFitted(
    "./assets/models/high/wall_clock.glb",
    [4.35, 2.35, -6.79],
    {
      width: 0.74,
      height: 0.74,
      depth: 0.15
    },
    0,
    "wall",
    "Office wall clock"
  );


   
  // OFFICE MEDIEVAL PAINTINGS - CORRECT WALL MOUNTING
   

  function loadMedievalPainting(prefix, wall, along, y, name) {

    const holder = anchor(name, 0, y, 0);

    // Position along the selected wall.
    if (wall === "left" || wall === "right") {
      holder.position.z = along;
    } else {
      holder.position.x = along;
    }

    // The original GLB artwork faces local +Z.
    // Rotate each painting to face INTO the room.
    const rotations = {
      left: Math.PI / 2,
      right: -Math.PI / 2,
      back: 0,
      front: Math.PI
    };

    const rotation = rotations[wall];

    loader.load(
      "./assets/models/high/free_medieval_paintings_pack.glb",

      (gltf) => {
        gltf.scene.updateMatrixWorld(true);

        let selected = null;

        gltf.scene.traverse((child) => {
          if (
            child.isMesh &&
            child.name.startsWith(prefix)
          ) {
            selected = child;
          }
        });

        if (!selected) {
          console.warn("Missing medieval painting:", prefix);
          return;
        }

        // Preserve the selected painting's GLB transforms.
        const geometry = selected.geometry.clone();
        geometry.applyMatrix4(selected.matrixWorld);

        const painting = new THREE.Mesh(
          geometry,
          selected.material
        );

        const paintingRoot = new THREE.Group();
        paintingRoot.add(painting);

        // Keep the previously requested smaller size.
        const fitted = fitModel(
          paintingRoot,
          holder,
          {
            width: 2.64,
            height: 2.56,
            depth: 0.8
          },
          rotation,
          "wall"
        );

        if (!fitted) return;

        // Measure the actual rotated painting.
        holder.updateWorldMatrix(true, true);

        const bounds = new THREE.Box3().setFromObject(holder);

        // Walls are centered at +/-6.94 with thickness 0.12.
        // Keep artwork 0.012 units away from the inner surface.
        const inside = WALL - 0.06 - 0.012;

        if (wall === "right") {
          holder.position.x += inside - bounds.max.x;
        }
        else if (wall === "left") {
          holder.position.x += -inside - bounds.min.x;
        }
        else if (wall === "back") {
          holder.position.z += -inside - bounds.min.z;
        }
        else if (wall === "front") {
          holder.position.z += inside - bounds.max.z;
        }
      },

      undefined,

      (error) => {
        console.error(
          "Medieval painting failed:",
          prefix,
          error
        );
      }
    );

    return holder;
  }

   
  // OFFICE MEDIEVAL PAINTING ARRANGEMENT
   

  // All paintings arranged at matching heights.
  // Paintings 1-4 are reserved for the Home Scene.

  const officeMedievalPaintings = [

    // RIGHT WALL - beside coworker workstations
    {
      id: 5,
      wall: "right",
      along: -5.40,
      y: 1.85
    },
    {
      id: 6,
      wall: "right",
      along: -3.55,
      y: 1.85
    },
    {
      id: 7,
      wall: "right",
      along: -1.70,
      y: 1.85
    },
    {
      id: 8,
      wall: "right",
      along: 0.15,
      y: 1.85
    },
    {
      id: 9,
      wall: "right",
      along: 2.00,
      y: 1.85
    },

    // LEFT WALL - no artwork behind water cooler/cabinet
    {
      id: 10,
      wall: "left",
      along: -2.70,
      y: 1.85
    },
    {
      id: 11,
      wall: "left",
      along: -1.15,
      y: 1.85
    },
    {
      id: 12,
      wall: "left",
      along: 0.40,
      y: 1.85
    },

    // FRONT WALL - either side of the entrance
    {
      id: 13,
      wall: "front",
      along: -4.60,
      y: 1.85
    },
    {
      id: 14,
      wall: "front",
      along: 4.60,
      y: 1.85
    }
  ];

  for (const item of officeMedievalPaintings) {

    loadMedievalPainting(
      `cuadro_${item.id}_`,
      item.wall,
      item.along,
      item.y,
      `Office medieval ${item.id}`
    );
  }


   
  // 27. CAMERA AREAS
   

  const areas = {
    desk: {
      label: "My Desk",
      position: {
        x: 2.15,
        y: 1.6,
        z: -4.65
      },
      lookAt: {
        x: 4.4,
        y: 1.05,
        z: -5.10
      }
    },

    entrance: {
      label: "Office Entrance",
      position: {
        x: 1.4,
        y: 1.6,
        z: 5.3
      },
      lookAt: {
        x: 0,
        y: 1.1,
        z: entranceZ
      }
    },

    reception: {
      label: "Reception",
      position: {
        x: 1.9,
        y: 1.6,
        z: 4.65
      },
      lookAt: {
        x: 0,
        y: 1.0,
        z: receptionZ
      }
    },

    printer: {
      label: "Printer",
      position: {
        x: 0.20,
        y: 1.6,
        z: -4.65
      },
      lookAt: {
        x: -1.40,
        y: 1.1,
        z: -5.30
      }
    },

    policy: {
      label: "Policy Board",
      position: {
        x: 0.30,
        y: 1.6,
        z: -4.5
      },
      lookAt: {
        x: 1.45,
        y: 1.67,
        z: -6.83
      }
    },

    ceo: {
      label: "CEO Office",
      position: {
        x: -3.65,
        y: 1.6,
        z: -4.35
      },
      lookAt: {
        x: -5.32,
        y: 1.0,
        z: -5.52
      }
    }
  };

   
  // 28. HOTSPOTS
   

  const hotspots = [
    {
      id: "work-pc",
      label: "Use Work PC",
      position: {
        x: 3.60,
        y: 1.10,
        z: -5.27
      },
      radius: 0.60
    },

    {
      id: "office-door",
      getLabel: () =>
        state.doorOpen
          ? "Close Door"
          : "Leave Office",
      position: {
        x: 0,
        y: 1.08,
        z: 6.55
      },
      radius: 0.56
    },

    {
      id: "ceo-door",
      getLabel: () =>
        state.ceoDoorOpen
          ? "Close CEO Door"
          : "Open CEO Door",
      position: {
        x: ceoDoorX,
        y: 1.12,
        z: -3.27
      },
      radius: 0.55
    },

    {
      id: "printer-tray",
      label: "Check Printer Tray",
      position: {
        x: -1.27,
        y: 1.17,
        z: -5.10
      },
      radius: 0.60
    },

    {
      id: "policy-board",
      label: "Read Policy Board",
      position: {
        x: 1.45,
        y: 1.67,
        z: -6.75
      },
      radius: 0.62
    }
  ];

   
  // 29. COLLISION BOXES
   

  const ceoDoorCollider = {
    minX: openingLeft,
    maxX: openingRight,
    minZ: ceoFrontZ - 0.08,
    maxZ: ceoFrontZ + 0.08
  };

  const colliders = [
    // Reception
    {
      minX: -1.25,
      maxX: 1.25,
      minZ: 1.84,
      maxZ: 3.59
    },

    // Four employee workstations
    ...slots.map((slot) => ({
      minX: slot.x - 1.02,
      maxX: slot.x + 1.02,
      minZ: slot.z - 0.90,
      maxZ: slot.z + 0.90
    })),

    // Printer cabinet
    {
      minX: -2.16,
      maxX: -0.64,
      minZ: -5.78,
      maxZ: -4.83
    },

    // CEO desk
    {
      minX: -6.28,
      maxX: -4.38,
      minZ: -6.00,
      maxZ: -5.08
    },

    // CEO chair
    {
      minX: -5.72,
      maxX: -4.88,
      minZ: -6.74,
      maxZ: -5.96
    },

    // Visitor chair
    {
      minX: -6.44,
      maxX: -5.68,
      minZ: -4.70,
      maxZ: -3.94
    },

    // CEO partition left
    {
      minX: ceoLeftEdge,
      maxX: openingLeft,
      minZ: -3.63,
      maxZ: -3.47
    },

    // CEO partition right
    {
      minX: openingRight,
      maxX: ceoRightEdge,
      minZ: -3.63,
      maxZ: -3.47
    },

    // CEO side wall
    {
      minX: -2.48,
      maxX: -2.32,
      minZ: -6.94,
      maxZ: -3.47
    },

    // Moving CEO door
    ceoDoorCollider,

    // Filing cabinet
{
  minX: -6.80,
  maxX: -5.54,
  minZ: 3.47,
  maxZ: 5.64
},

// Water cooler
{
      minX: -6.46,
      maxX: -5.90,
      minZ: 1.67,
      maxZ: 2.23
}
  ];

   
  // 30. ROOM BOUNDS AND SPAWN
   

  const roomBounds = {
    minX: -6.8,
    maxX: 6.8,
    minZ: -6.8,
    maxZ: 6.8
  };

  const spawnPosition = {
    x: 0,
    y: 1.6,
    z: 5.50
  };

   
  // 31. SCENE API
   

  return {
    group,
    areas,
    defaultAreaId: "reception",
    hotspots,
    colliders,
    roomBounds,
    spawnPosition,

    toggleDoor() {
      state.doorOpen = !state.doorOpen;

      // Flipped door: right-side hinge.
      state.doorTarget =
        state.doorOpen
          ? -Math.PI * 0.50
          : 0;
    },

    toggleCeoDoor() {
      state.ceoDoorOpen = !state.ceoDoorOpen;

      state.ceoDoorTarget =
        state.ceoDoorOpen
          ? Math.PI * 0.50
          : 0;
    },

    flashPcMonitor() {
      state.pcScreenFlash = 1;
    },

    runPrinter() {
      console.log("Printing...");
    },

    update(
      deltaTime = 0.016,
      elapsedTime = 0
    ) {
      const smooth = Math.min(
        1,
        5 * deltaTime
      );

      // Main office door
      state.doorProgress +=
        (
          state.doorTarget -
          state.doorProgress
        ) * smooth;

      officeDoorPivot.rotation.y =
        state.doorProgress;

      // CEO office door
      state.ceoDoorProgress +=
        (
          state.ceoDoorTarget -
          state.ceoDoorProgress
        ) * smooth;

      ceoDoorPivot.rotation.y =
        state.ceoDoorProgress;

      // Open CEO doorway collision when the door swings.
      if (Math.abs(state.ceoDoorProgress) > 0.65) {
        ceoDoorCollider.minX = 999;
        ceoDoorCollider.maxX = 1000;
      } else {
        ceoDoorCollider.minX = openingLeft;
        ceoDoorCollider.maxX = openingRight;
      }

      // Subtle seated NPC head movement.
      for (const npc of heads) {
        npc.head.position.y =
          npc.initialY +
          Math.sin(
            elapsedTime * 1.5 + npc.phase
          ) * 0.007;
      }

      // Work PC interaction glow.
      state.pcScreenFlash = Math.max(
        0,
        state.pcScreenFlash - 1.5 * deltaTime
      );

      workGlow.intensity =
        state.pcScreenFlash *
        (high ? 1.0 : 0.65);
    }
  };
}
