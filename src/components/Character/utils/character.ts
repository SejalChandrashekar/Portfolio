import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";
import { decryptFile } from "./decrypt";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const encryptedBlob = await decryptFile(
          "/models/character.enc",
          "Character3D#@"
        );
        const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));

        loader.load(
          "/models/female_character.glb",
          async (femaleGltf) => {
            loader.load(
              blobUrl,
              async (gltf) => {
                // Transfer animations from the original character model to the female character model
                femaleGltf.animations = gltf.animations;

                let character = femaleGltf.scene;
                
                // Let's adjust scale and position slightly if needed
                character.scale.set(1.0, 1.0, 1.0);
                
                await renderer.compileAsync(character, camera, scene);
                character.traverse((child: any) => {
                  if (child.isMesh) {
                    const mesh = child as THREE.Mesh;
                    child.castShadow = true;
                    child.receiveShadow = true;
                    mesh.frustumCulled = true;
                  }
                });
                
                resolve(femaleGltf);
                setCharTimeline(character, camera);
                setAllTimeline();
                
                const footR = character.getObjectByName("footR");
                if (footR) footR.position.y = 3.36;
                const footL = character.getObjectByName("footL");
                if (footL) footL.position.y = 3.36;
                
                dracoLoader.dispose();
              },
              undefined,
              (error) => {
                console.error("Error loading animation source model:", error);
                reject(error);
              }
            );
          },
          undefined,
          (error) => {
            console.error("Error loading female GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
