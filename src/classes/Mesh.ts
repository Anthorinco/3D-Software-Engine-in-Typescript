import { Vector3 } from "../lib/babylon.math";

export class Mesh {
    name: string;
  Position: Vector3;
  Rotation: Vector3;
  Vertices: Vector3[];
  constructor(name: string, verticesCount: number) {
    this.name = name;

    this.Vertices = new Array(verticesCount);
    this.Rotation = Vector3.Zero();
    this.Position = Vector3.Zero();
  }
}
