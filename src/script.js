import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
const gui = new dat.GUI()
const canvas = document.querySelector('canvas.webgl')
const scene = new THREE.Scene()

/**
 * Models
 */
const gltfLoader = new GLTFLoader()
let mixer = null
let currentModel = null

/**
 * Load Fox Model
 */
gltfLoader.load(
    '/models/Fox/glTF/Fox.gltf',
    (gltf) => {
        console.log('Fox loaded successfully')
        console.log('Available animations:', gltf.animations.length)
        
        currentModel = gltf.scene
        
        // Scale and position the fox
        currentModel.scale.set(0.02, 0.02, 0.02)
        currentModel.position.set(0, 0, 0)
        
        scene.add(currentModel)
        
        // Create animation mixer and play animation
        mixer = new THREE.AnimationMixer(currentModel)
        
        if (gltf.animations.length > 0) {
            // Play the first animation
            const action = mixer.clipAction(gltf.animations[0])
            action.play()
            console.log('Fox animation started:', gltf.animations[0].name)
            
            // Set animation to loop
            action.loop = THREE.LoopRepeat
            
            // Log all available animations
            gltf.animations.forEach((anim, index) => {
                console.log(`Animation ${index}: ${anim.name} (duration: ${anim.duration}s)`)
            })
        } else {
            console.warn('No animations found in fox model')
        }
    },
    (progress) => {
        console.log('Fox loading:', (progress.loaded / progress.total * 100).toFixed(2) + '%')
    },
    (error) => {
        console.error('Error loading fox:', error)
    }
)

/**
 * Debug GUI
 */
const debugObject = {}

debugObject.loadFox = () => {
    // Clear previous model and animation
    if (currentModel) {
        scene.remove(currentModel)
    }
    if (mixer) {
        mixer.stopAllAction()
        mixer = null
    }
    
    gltfLoader.load(
        '/models/Fox/glTF/Fox.gltf',
        (gltf) => {
            console.log('Fox loaded successfully')
            console.log('Available animations:', gltf.animations.length)
            
            currentModel = gltf.scene
            currentModel.scale.set(0.02, 0.02, 0.02)
            currentModel.position.set(0, 0, 0)
            scene.add(currentModel)
            
            mixer = new THREE.AnimationMixer(currentModel)
            
            if (gltf.animations.length > 0) {
                const action = mixer.clipAction(gltf.animations[0])
                action.play()
                action.loop = THREE.LoopRepeat
                console.log('Fox animation started:', gltf.animations[0].name)
            }
        }
    )
}

// Animation controls for testing different animations
debugObject.testAnimation1 = () => {
    if (mixer && currentModel) {
        mixer.stopAllAction()
        gltfLoader.load(
            '/models/Fox/glTF/Fox.gltf',
            (gltf) => {
                if (gltf.animations.length > 0) {
                    const action = mixer.clipAction(gltf.animations[0])
                    action.play()
                    console.log('Playing animation 1:', gltf.animations[0].name)
                }
            }
        )
    }
}

debugObject.testAnimation2 = () => {
    if (mixer && currentModel) {
        mixer.stopAllAction()
        gltfLoader.load(
            '/models/Fox/glTF/Fox.gltf',
            (gltf) => {
                if (gltf.animations.length > 1) {
                    const action = mixer.clipAction(gltf.animations[1])
                    action.play()
                    console.log('Playing animation 2:', gltf.animations[1].name)
                }
            }
        )
    }
}

debugObject.testAnimation3 = () => {
    if (mixer && currentModel) {
        mixer.stopAllAction()
        gltfLoader.load(
            '/models/Fox/glTF/Fox.gltf',
            (gltf) => {
                if (gltf.animations.length > 2) {
                    const action = mixer.clipAction(gltf.animations[2])
                    action.play()
                    console.log('Playing animation 3:', gltf.animations[2].name)
                }
            }
        )
    }
}

// Add GUI controls
gui.add(debugObject, 'loadFox').name('Load Fox (Animated)')

// Animation testing folder
const animationFolder = gui.addFolder('Test Animations')
animationFolder.add(debugObject, 'testAnimation1').name('Animation 1')
animationFolder.add(debugObject, 'testAnimation2').name('Animation 2')
animationFolder.add(debugObject, 'testAnimation3').name('Animation 3')
animationFolder.open()

/**
 * Floor
 */
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshStandardMaterial({
        color: '#444444',
        metalness: 0,
        roughness: 0.5
    })
)
floor.receiveShadow = true
floor.rotation.x = - Math.PI * 0.5
scene.add(floor)

/**
 * Lights
 */
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6)
directionalLight.castShadow = true
directionalLight.shadow.mapSize.set(1024, 1024)
directionalLight.shadow.camera.far = 15
directionalLight.shadow.camera.left = -7
directionalLight.shadow.camera.top = 7
directionalLight.shadow.camera.right = 7
directionalLight.shadow.camera.bottom = -7
directionalLight.position.set(5, 5, 5)
scene.add(directionalLight)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(2, 2, 2)
scene.add(camera)

const controls = new OrbitControls(camera, canvas)
controls.target.set(0, 0.75, 0)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()
let previousTime = 0

const tick = () => {
    const elapsedTime = clock.getElapsedTime()
    const deltaTime = elapsedTime - previousTime
    previousTime = elapsedTime

    // Update animations
    if (mixer) {
        mixer.update(deltaTime)
    }

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()