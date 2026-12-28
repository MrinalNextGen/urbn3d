varying vec3 vWorld, vNormal;

void main() {
  vWorld = position;
  vNormal = normal;
  vWorld.y *= 1.0 - uMap; // the drawn map is flat
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
