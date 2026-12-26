import { setLocation } from "../core/gameState.js";
import { createHomeScene } from "./homeScene.js";
import { createOfficeScene } from "./officeScene.js";

export class SceneManager {
  constructor({ THREE, scene, gameState, hud }) {
    this.THREE = THREE;
    this.scene = scene;
    this.gameState = gameState;
    this.hud = hud;
    this.activeScene = null;
    this.activeSceneType = null;
  }

  init() {
    this.loadHome();
  }

  loadHome() {
    this.loadScene("home", createHomeScene(this.THREE, this.gameState), "home");
  }

  loadOffice() {
    this.loadScene("office", createOfficeScene(this.THREE, this.gameState), "office");
  }

  loadScene(location, nextScene, sceneType) {
    if (this.activeScene && this.activeScene.group) {
      this.scene.remove(this.activeScene.group);
    }

    this.activeScene = nextScene;
    this.activeSceneType = sceneType;
    this.scene.add(this.activeScene.group);
    setLocation(location);
    this.hud.update(this.gameState);
  }

  getActiveScene() {
    return this.activeScene;
  }

  getSceneType() {
    return this.activeSceneType;
  }

 update(deltaTime = 0.016, elapsedTime = 0) {
  if (this.activeScene && typeof this.activeScene.update === "function") {
    this.activeScene.update(deltaTime, elapsedTime);
  }
}

}

