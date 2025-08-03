const THREE = window.MINDAR.IMAGE.THREE;
import { loadGLTF, loadAudio } from "./libs/loader.js";

document.addEventListener('DOMContentLoaded', () => {
	const start = async () => {
		const mindarThree = new window.MINDAR.IMAGE.MindARThree({
			container: document.body,
			imageTargetSrc: './abc.mind',
			maxTrack: 4
		});

		const { renderer, scene, camera } = mindarThree;

		const light = new THREE.HemisphereLight(0xffffbb, 0x080820, 1);
		scene.add(light);


		const airListener = new THREE.AudioListener();
		camera.add(airListener);

		const airplane = await loadGLTF("./airplane/scene.gltf"); 
		airplane.scene.scale.set(0.5, 0.5, 0.5);
		const airplaneMixer = new THREE.AnimationMixer(airplane.scene);
		const airplaneAction = airplaneMixer.clipAction(airplane.animations[0]);
		airplaneAction.play();

		const airplaneAclip = await loadAudio("./sound/airplane.mp3");
		const airplaneAudio = new THREE.PositionalAudio(airListener);
		airplaneAudio.setRefDistance(100);
		airplaneAudio.setBuffer(airplaneAclip);
		airplaneAudio.setLoop(true);

		const airplaneAnchor = mindarThree.addAnchor(0);
		airplaneAnchor.group.add(airplane.scene);
		airplaneAnchor.group.add(airplaneAudio);
		airplaneAnchor.onTargetFound = () => {
			airplaneAudio.play();
		};
		airplaneAnchor.onTargetLost = () => {
			airplaneAudio.pause();
		};

		const ball = await loadGLTF("./ball/scene.gltf"); 
		ball.scene.scale.set(0.3, 0.3, 0.3);
		const ballMixer = new THREE.AnimationMixer(ball.scene);
		const ballAction = ballMixer.clipAction(ball.animations[0]);
		ballAction.play();

		const ballAclip = await loadAudio("./sound/ball.mp3");
		const ballAudio = new THREE.PositionalAudio(airListener);
		ballAudio.setRefDistance(100);
		ballAudio.setBuffer(ballAclip);
		ballAudio.setLoop(true);

		const ballAnchor = mindarThree.addAnchor(1);
		ballAnchor.group.add(ball.scene);
		ballAnchor.group.add(ballAudio);
		ballAnchor.onTargetFound = () => {
			ballAudio.play();
		};
		ballAnchor.onTargetLost = () => {
			ballAudio.pause();
		};

		const car = await loadGLTF("./car/scene.gltf"); 
		car.scene.scale.set(0.4, 0.4, 0.4);
		const carMixer = new THREE.AnimationMixer(car.scene);
		const carAction = carMixer.clipAction(car.animations[0]);
		carAction.play();

		const carAclip = await loadAudio("./sound/car.mp3");
		const carAudio = new THREE.PositionalAudio(airListener);
		carAudio.setRefDistance(100);
		carAudio.setBuffer(carAclip);
		carAudio.setLoop(true);

		const carAnchor = mindarThree.addAnchor(2);
		carAnchor.group.add(car.scene);
		carAnchor.group.add(carAudio);
		carAnchor.onTargetFound = () => {
			carAudio.play();
		};
		carAnchor.onTargetLost = () => {
			carAudio.pause();
		};

		const dog = await loadGLTF("./dog/scene.gltf"); 
		dog.scene.scale.set(1, 1, 1);
		dog.scene.position.set(0, -0.5, 0);

		const dogAclip = await loadAudio("./sound/dog.mp3");
		const dogAudio = new THREE.PositionalAudio(airListener);
		dogAudio.setRefDistance(100);
		dogAudio.setBuffer(dogAclip);
		dogAudio.setLoop(true);

		const dogAnchor = mindarThree.addAnchor(3);
		dogAnchor.group.add(dog.scene);
		dogAnchor.group.add(dogAudio);
		dogAnchor.onTargetFound = () => {
			dogAudio.play();
		};
		dogAnchor.onTargetLost = () => {
			dogAudio.pause();
		};

		const clock = new THREE.Clock();
		await mindarThree.start();

		renderer.setAnimationLoop(() => {
			const delta = clock.getDelta();
			airplaneMixer.update(delta);
			ballMixer.update(delta);
			carMixer.update(delta);
			car.scene.rotation.set(0, car.scene.rotation.y + delta, 0);
			renderer.render(scene, camera);
		});
	};

	start();
});
