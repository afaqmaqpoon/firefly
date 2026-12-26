const modelNames = {
  playerMale: "player_male",
  playerFemale: "player_female",
  npcMain: "npc_main",
  npcBackground: "npc_background",
  personalPc: "personal_pc",
  workPc: "work_pc",
  phone: "phone",
  printer: "printer",
  usb: "usb",
  bed: "bed"
};

export function getAssetPath(assetName, graphicsQuality = "low") {
  const quality = graphicsQuality === "high" ? "high" : "low";
  const baseName = modelNames[assetName] ?? assetName;
  return `./assets/models/${quality}/${baseName}_${quality}.glb`;
}

export async function assetExists(assetName, graphicsQuality = "low") {
  try {
    const response = await fetch(getAssetPath(assetName, graphicsQuality), { method: "HEAD" });
    return response.ok || response.status === 0;
  } catch {
    return false;
  }
}

export function createPlaceholderAsset(THREE, assetName, graphicsQuality = "low") {
  const detail = graphicsQuality === "high" ? 24 : 12;
  const geometry = new THREE.SphereGeometry(0.35, detail, detail);
  const material = new THREE.MeshStandardMaterial({ color: 0x67d7ff });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = `${assetName} placeholder`;
  return mesh;
}

export const plannedModelFiles = [
  "player_male_low.glb",
  "player_male_high.glb",
  "player_female_low.glb",
  "player_female_high.glb",
  "npc_main_low.glb",
  "npc_main_high.glb",
  "npc_background_low.glb",
  "npc_background_high.glb",
  "personal_pc_low.glb",
  "personal_pc_high.glb",
  "work_pc_low.glb",
  "work_pc_high.glb",
  "phone_low.glb",
  "phone_high.glb",
  "printer_low.glb",
  "printer_high.glb",
  "usb_low.glb",
  "usb_high.glb",
  "bed_low.glb",
  "bed_high.glb"
];

// Low models are for weak laptops and should use simple geometry, lower triangle counts,
// and mostly 512px textures with 1K reserved for important objects.
// High models are for final demos on stronger laptops and can use optimized hero assets
// with 1K-2K textures. Avoid 4K textures unless there is a clear capstone need.
// Real models should be optimized in Blender and exported as .glb before being placed
// in assets/models/low or assets/models/high with names like personal_pc_low.glb.
// Until GLB files are present, scenes should keep using readable placeholder geometry.
