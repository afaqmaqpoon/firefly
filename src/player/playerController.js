import * as THREE from "../../node_modules/three/build/three.module.js";

export class PlayerController {
  constructor({ THREE: _THREE, scene, camera, gameState }) {
    this.scene = scene;
    this.camera = camera;
    this.gameState = gameState;

    // Player position (kept in sync with camera)
    this.position = new THREE.Vector3(0, 1.6, 0);

    // Player dimensions for collision
    this.radius = 0.3;
    this.height = 1.6; // eye level

    // Movement
    this.velocity = new THREE.Vector3();
    this.moveSpeed = 3.0;
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;

    // Camera orientation (yaw + pitch, in radians)
    this.yaw = 0;
    this.pitch = 0;
    this.minPitch = -Math.PI / 4;
    this.maxPitch = Math.PI / 4;
    this.mouseSensitivity = 0.0025;
    
    // Edge-scroll cursor tracking
    this.cursorX = 0;
    this.cursorY = 0;
    this.edgeScrollActive = false;

    // Dead zone (central 40% of screen = ±0.6 on each side of NDC)
    this.edgeDeadZone = 0.6;

    // Maximum rotation speed (radians per second) at the very edge
    this.maxYawSpeed = Math.PI * 2 / 4;   // 1 full rotation per 4 seconds
    this.maxPitchSpeed = Math.PI / 3;     // faster pitch for responsiveness

    // Colliders from active scene
    this.colliders = [];

    // Room bounds (set per scene)
    this.roomBounds = null;

    this._bindInputs();
  }

  /**
   * Called when a new scene loads. Sets colliders and room bounds.
   */

setSceneData({
  colliders = [],
  roomBounds = null,
  spawnPosition = null
}) {
  this.colliders = colliders;
  this.roomBounds = roomBounds;

  // Clear movement when switching scenes.
  this.moveForward = false;
  this.moveBackward = false;
  this.moveLeft = false;
  this.moveRight = false;

  this.velocity.set(0, 0, 0);

  if (spawnPosition) {
    this.position.set(
      spawnPosition.x,
      spawnPosition.y ?? this.height,
      spawnPosition.z
    );

    this.camera.position.copy(this.position);
  }

  console.log("[PlayerController] Scene initialized", {
    position: this.position.toArray(),
    colliderCount: this.colliders.length,
    roomBounds: this.roomBounds,
    inputBlocked: window.__inputBlocked
  });

  if (this._collides(this.position.x, this.position.z)) {
    console.error(
      "[PlayerController] Player spawned inside a collider!",
      this.position.toArray()
    );
  }

  if (this.roomBounds) {
    const b = this.roomBounds;
    const p = this.position;

    if (
      p.x < b.minX + this.radius ||
      p.x > b.maxX - this.radius ||
      p.z < b.minZ + this.radius ||
      p.z > b.maxZ - this.radius
    ) {
      console.error(
        "[PlayerController] Spawn is outside room bounds."
      );
    }
  }
}


  /**
   * Reset orientation (yaw = 0, pitch = 0) without moving position.
   */
  resetOrientation() {
    this.yaw = 0;
    this.pitch = 0;
    this.applyCameraOrientation();
  }

  /**
   * Force position reset to a specific point.
   */
  teleport(x, y, z, yaw = 0) {
    this.position.set(x, y ?? this.height, z);
    this.camera.position.copy(this.position);
    this.yaw = yaw;
    this.pitch = 0;
    this.applyCameraOrientation();
  }

  _bindInputs() {
    window.addEventListener("keydown", (e) => this._onKeyDown(e));
    window.addEventListener("keyup", (e) => this._onKeyUp(e));
    window.addEventListener("mousemove", (e) => this._onMouseMove(e));
  }


_onKeyDown(e) {
  const tag = document.activeElement?.tagName;

  if (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    document.activeElement?.isContentEditable
  ) {
    return;
  }

  // Don't move while a real game dialog is open.
  if (window.__inputBlocked === true) {
    if (["KeyW", "KeyA", "KeyS", "KeyD"].includes(e.code)) {
      console.warn(
        "[PlayerController] Movement blocked by UI.",
        "Check window.__inputBlocked."
      );
    }
    return;
  }

  switch (e.code) {
    case "KeyW":
      this.moveForward = true;
      break;

    case "KeyS":
      this.moveBackward = true;
      break;

    case "KeyA":
      this.moveLeft = true;
      break;

    case "KeyD":
      this.moveRight = true;
      break;
  }
}

_onKeyUp(e) {
  // ALWAYS release movement keys, even when a UI opens.
  switch (e.code) {
    case "KeyW":
      this.moveForward = false;
      break;

    case "KeyS":
      this.moveBackward = false;
      break;

    case "KeyA":
      this.moveLeft = false;
      break;

    case "KeyD":
      this.moveRight = false;
      break;
  }
}


_onMouseMove(e) {
    // Don't rotate while typing
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    // Don't rotate when the mouse is over a UI overlay (only canvas counts)
    if (e.target.tagName !== "CANVAS") {
      this.edgeScrollActive = false;
      return;
    }

    // Remember cursor position in NDC (-1 to +1)
    this.cursorX = (e.clientX / window.innerWidth) * 2 - 1;
    this.cursorY = -(e.clientY / window.innerHeight) * 2 + 1;
    this.edgeScrollActive = true;
  }

  applyCameraOrientation() {
    // Build a look direction from yaw + pitch
    const dir = new THREE.Vector3(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      Math.sin(this.pitch),
      -Math.cos(this.yaw) * Math.cos(this.pitch)
    );
    const lookAt = this.position.clone().add(dir);
    this.camera.lookAt(lookAt);
  }

  /**
   * Called each frame.
   */
update(deltaTime) {

const panelOpen = Boolean(document.querySelector(
  ".desktop-overlay:not(.hidden), " +
  ".pc-overlay:not(.hidden), " +
  ".phone-overlay:not(.hidden), " +
  ".library-overlay:not(.hidden), " +
  ".dialogue-overlay:not(.hidden), " +
  ".debug-overlay:not(.hidden), " +
  ".mission-complete-overlay.visible, " +
  ".malware-overlay.visible, " +
  ".ff-pause-overlay:not(.hidden)"
));

if (window.__inputBlocked || panelOpen) {
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.edgeScrollActive = false;
    return;
  }

  // 1. Get camera's forward direction on the floor plane

    const camDir = new THREE.Vector3();
    this.camera.getWorldDirection(camDir);
    camDir.y = 0;
    camDir.normalize();

    const forward = camDir.clone();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    // 2. Build movement vector from WASD
    const move = new THREE.Vector3();
    if (this.moveForward) move.add(forward);
    if (this.moveBackward) move.sub(forward);
    if (this.moveRight) move.add(right);
    if (this.moveLeft) move.sub(right);

    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(this.moveSpeed * deltaTime);
    }

    // 3. Edge-scroll rotation (runs EVERY frame, not just when moving)
    if (this.edgeScrollActive) {
      const dz = this.edgeDeadZone;

      // Horizontal (yaw)
      let yawInput = 0;
      if (this.cursorX < -dz) {
        yawInput = (this.cursorX + dz) / (1 - dz);
      } else if (this.cursorX > dz) {
        yawInput = (this.cursorX - dz) / (1 - dz);
      }

      // Vertical (pitch)
      let pitchInput = 0;
      if (this.cursorY < -dz) {
        pitchInput = (this.cursorY + dz) / (1 - dz);
      } else if (this.cursorY > dz) {
        pitchInput = (this.cursorY - dz) / (1 - dz);
      }

      if (yawInput !== 0) {
        this.yaw += Math.sign(yawInput) * Math.pow(Math.abs(yawInput), 2) * this.maxYawSpeed * deltaTime;
      }
      if (pitchInput !== 0) {
        this.pitch += Math.sign(pitchInput) * Math.pow(Math.abs(pitchInput), 2) * this.maxPitchSpeed * deltaTime;
        this.pitch = Math.max(this.minPitch, Math.min(this.maxPitch, this.pitch));
      }
    }

    // 4. Try movement — X and Z separately so we slide along walls
    const nextX = this.position.x + move.x;
    const nextZ = this.position.z + move.z;

    if (!this._collides(nextX, this.position.z)) {
      this.position.x = nextX;
    }
    if (!this._collides(this.position.x, nextZ)) {
      this.position.z = nextZ;
    }

    // 5. Clamp to room bounds
    if (this.roomBounds) {
      const b = this.roomBounds;
      this.position.x = Math.max(b.minX + this.radius, Math.min(b.maxX - this.radius, this.position.x));
      this.position.z = Math.max(b.minZ + this.radius, Math.min(b.maxZ - this.radius, this.position.z));
    }

    // 6. Update camera position
    this.position.y = this.height;
    this.camera.position.copy(this.position);

    // 7. Always apply orientation — this is what makes edge rotation work every frame
    this.applyCameraOrientation();
  }

  /**
   * Check if the player circle at (x, z) overlaps any collider.
   * Simple AABB vs circle test on the XZ plane.
   */
  _collides(x, z) {
    for (const box of this.colliders) {
      // box: { minX, maxX, minZ, maxZ }
      const closestX = Math.max(box.minX, Math.min(x, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));
      const dx = x - closestX;
      const dz = z - closestZ;
      if (dx * dx + dz * dz < this.radius * this.radius) {
        return true;
      }
    }
    return false;
  }

  /**
   * Get current player position (used by hotspot manager for facing checks).
   */
  getPosition() {
    return this.position;
  }

  getYaw() {
    return this.yaw;
  }

  getPitch() {
    return this.pitch;
  }
}