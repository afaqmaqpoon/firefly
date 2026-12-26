
import * as THREE from "../../node_modules/three/build/three.module.js";

export class HotspotManager {
  constructor({ camera, sceneManager, hud, onInteract, playerController }) {
    this.camera = camera;
    this.sceneManager = sceneManager;
    this.hud = hud;
    this.onInteract = onInteract;
    this.playerController = playerController;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.center = new THREE.Vector2(0, 0);
    this.worldPosition = new THREE.Vector3();
    this.forward = new THREE.Vector3();

    this.visibleHotspots = [];
    this.hoveredHotspot = null;
    this.pointerOnCanvas = false;
    this.pointerX = 0;
    this.pointerY = 0;
    this.interactionDistance = 2.8;

    this.tooltip = document.createElement("div");
    this.tooltip.className = "ff-hotspot-tooltip hidden";
    this.tooltip.innerHTML = `
      <span class="ff-hotspot-key" data-hotspot-key>E</span>
      <span data-hotspot-text>Interact</span>
    `;

    this.tooltipText = this.tooltip.querySelector("[data-hotspot-text]");
    this.tooltipKey = this.tooltip.querySelector("[data-hotspot-key]");
    document.body.appendChild(this.tooltip);

    this.onPointerMove = (event) => {
      this.pointerOnCanvas = event.target?.tagName === "CANVAS";
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      this.pointer.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );
    };

    this.onPointerClick = (event) => {
      if (this.isBlocked() || event.target?.tagName !== "CANVAS") return;

      this.pointer.set(
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      );

      const hit = this.findHit(this.pointer);
      if (hit) this.onInteract?.(hit.userData.hotspot);
    };

    window.addEventListener("mousemove", this.onPointerMove);
    window.addEventListener("click", this.onPointerClick);
  }

isBlocked() {
  if (window.__inputBlocked) return true;

  return Boolean(document.querySelector(
    ".dialogue-overlay:not(.hidden), " +
    ".desktop-overlay:not(.hidden), " +
    ".pc-overlay:not(.hidden), " +
    ".phone-overlay:not(.hidden), " +
    ".debug-overlay:not(.hidden), " +
    ".library-overlay:not(.hidden), " +
    ".mission-complete-overlay.visible, " +
    ".malware-overlay.visible, " +
    ".ff-pause-overlay:not(.hidden)"
  ));
}
  refresh() {
    this.clearHotspots();

    const active = this.sceneManager.getActiveScene();
    if (!active?.group || !active.hotspots) return;

    for (const hotspot of active.hotspots) {
      const radius = (hotspot.radius || 0.4) * 1.5;

      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 12, 12),
        new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          depthWrite: false
        })
      );

      mesh.position.set(
        hotspot.position.x,
        hotspot.position.y,
        hotspot.position.z
      );

      mesh.userData.hotspot = hotspot;
      active.group.add(mesh);
      this.visibleHotspots.push(mesh);
    }
  }

  clearHotspots() {
    for (const mesh of this.visibleHotspots) {
      mesh.parent?.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }

    this.visibleHotspots = [];
    this.hideTooltip();
  }

  isEligible(mesh) {
    if (!this.playerController) return true;

    const player = this.playerController.getPosition();
    mesh.getWorldPosition(this.worldPosition);

    const dx = this.worldPosition.x - player.x;
    const dz = this.worldPosition.z - player.z;
    const distance = Math.hypot(dx, dz);

    if (distance > this.interactionDistance) return false;
    if (distance < 0.85) return true;

    this.camera.getWorldDirection(this.forward);

    const forwardLength =
      Math.hypot(this.forward.x, this.forward.z) || 1;

    const facing = (
      (dx / distance) * this.forward.x +
      (dz / distance) * this.forward.z
    ) / forwardLength;

    return facing > -0.2;
  }

  findHit(position) {
    if (this.visibleHotspots.length === 0) return null;

    this.raycaster.setFromCamera(position, this.camera);

    const hits = this.raycaster.intersectObjects(
      this.visibleHotspots,
      false
    );

    for (const hit of hits) {
      if (this.isEligible(hit.object)) {
        return hit.object;
      }
    }

    return null;
  }

  hideTooltip() {
    this.hoveredHotspot = null;
    this.tooltip.classList.add("hidden");
    document.body.style.cursor = "";
  }

  update() {
    if (this.isBlocked()) {
      this.hideTooltip();
      return;
    }

    const mouseHit = this.pointerOnCanvas
      ? this.findHit(this.pointer)
      : null;

    const centerHit = this.findHit(this.center);
    const hit = mouseHit || centerHit;

    if (!hit) {
      this.hideTooltip();
      return;
    }

    this.hoveredHotspot = hit;

    const hotspot = hit.userData.hotspot;

    this.tooltipText.textContent =
      typeof hotspot.getLabel === "function"
        ? hotspot.getLabel()
        : (hotspot.label || "Interact");

    this.tooltipKey.textContent = mouseHit ? "CLICK" : "E";

    this.tooltip.style.left = mouseHit
      ? `${this.pointerX}px`
      : "50%";

    this.tooltip.style.top = mouseHit
      ? `${this.pointerY - 12}px`
      : "calc(50% - 22px)";

    this.tooltip.classList.remove("hidden");

    document.body.style.cursor = mouseHit
      ? "pointer"
      : "";
  }

  interactWithHovered() {
    if (this.isBlocked()) return false;

    // E always uses the center of the camera.
    const hit = this.findHit(this.center);

    if (!hit) return false;

    this.onInteract?.(hit.userData.hotspot);
    return true;
  }

  destroy() {
    this.clearHotspots();

    window.removeEventListener(
      "mousemove",
      this.onPointerMove
    );

    window.removeEventListener(
      "click",
      this.onPointerClick
    );

    this.tooltip.remove();
  }
}
