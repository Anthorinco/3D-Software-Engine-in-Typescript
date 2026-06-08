import { Vector3 } from "./lib/babylon.math";
import { Camera } from "./classes/Camera";
import { Mesh } from "./classes/Mesh";
import { Device } from "./classes/Device";

let canvas: HTMLCanvasElement;
let device: Device;
let mesh: Mesh;
let meshes: Mesh[] = [];
let camera: Camera;

document.addEventListener("DOMContentLoaded", init, false);

function init() {
  canvas = document.getElementById("frontBuffer") as HTMLCanvasElement;

  mesh = new Mesh("Cube", 8);
  meshes.push(mesh);
  camera = new Camera();
  device = new Device(canvas);

  mesh.Vertices[0] = new Vector3(-1, 1, 1);
  mesh.Vertices[1] = new Vector3(1, 1, 1);
  mesh.Vertices[2] = new Vector3(-1, -1, 1);
  mesh.Vertices[3] = new Vector3(-1, -1, -1);
  mesh.Vertices[4] = new Vector3(-1, 1, -1);
  mesh.Vertices[5] = new Vector3(1, 1, -1);
  mesh.Vertices[6] = new Vector3(1, -1, 1);
  mesh.Vertices[7] = new Vector3(1, -1, -1);

  camera.Position = new Vector3(0, 0, 10);
  camera.Target = new Vector3(0, 0, 0);

  requestAnimationFrame(drawingLoop);
}
function drawingLoop() {
  device.clear();

  mesh.Rotation.x += 0.01;
  mesh.Rotation.y += 0.01;

  device.render(camera, meshes);

  device.present();

  requestAnimationFrame(drawingLoop);
}
