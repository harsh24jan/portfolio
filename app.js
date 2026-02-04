// Loading Screen
 window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loading').classList.add('hidden');
            }, 1500);
        });

        // Custom Cursor
        const cursorDot = document.getElementById('cursor-dot');
        const cursorOutline = document.getElementById('cursor-outline');

        document.addEventListener('mousemove', (e) => {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            cursorOutline.style.left = e.clientX + 'px';
            cursorOutline.style.top = e.clientY + 'px';
        });

        document.addEventListener('mousedown', () => {
            cursorDot.style.transform = 'scale(2)';
            cursorOutline.style.transform = 'scale(0.8)';
        });

        document.addEventListener('mouseup', () => {
            cursorDot.style.transform = 'scale(1)';
            cursorOutline.style.transform = 'scale(1)';
        });

        // Three.js Scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ 
            antialias: true, 
            alpha: true,
            powerPreference: 'high-performance'
        });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        document.getElementById('canvas-container').appendChild(renderer.domElement);

        // Create Particle System
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 8000;
        const posArray = new Float32Array(particlesCount * 3);
        const colorArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i += 3) {
            posArray[i] = (Math.random() - 0.5) * 150;
            posArray[i + 1] = (Math.random() - 0.5) * 150;
            posArray[i + 2] = (Math.random() - 0.5) * 150;

            // Color variation (purple to pink)
            colorArray[i] = 0.5 + Math.random() * 0.5;
            colorArray[i + 1] = 0.2 + Math.random() * 0.3;
            colorArray[i + 2] = 0.8 + Math.random() * 0.2;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.08,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            sizeAttenuation: true
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // Create Geometric Shapes
        const torusGeometry = new THREE.TorusGeometry(12, 4, 16, 100);
        const octahedronGeometry = new THREE.OctahedronGeometry(10, 0);
        const icosahedronGeometry = new THREE.IcosahedronGeometry(10, 0);

        const wireframeMaterial = new THREE.MeshPhongMaterial({
            color: 0x8b5cf6,
            wireframe: true,
            transparent: true,
            opacity: 0.15,
            emissive: 0x8b5cf6,
            emissiveIntensity: 0.2
        });

        const torus = new THREE.Mesh(torusGeometry, wireframeMaterial);
        const octahedron = new THREE.Mesh(octahedronGeometry, wireframeMaterial.clone());
        const icosahedron = new THREE.Mesh(icosahedronGeometry, wireframeMaterial.clone());

        torus.position.set(-35, 0, -40);
        octahedron.position.set(0, 0, -45);
        icosahedron.position.set(35, 0, -40);

        scene.add(torus, octahedron, icosahedron);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
        scene.add(ambientLight);

        const pointLight1 = new THREE.PointLight(0x8b5cf6, 1.5, 100);
        pointLight1.position.set(25, 25, 25);
        scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xec4899, 1.5, 100);
        pointLight2.position.set(-25, -25, 25);
        scene.add(pointLight2);

        camera.position.z = 60;

        // Mouse Movement
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        });

        // Scroll Animation
        let scrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            scrollY = window.scrollY;
        });

        // Animation Loop
        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            // Rotate particles
            particlesMesh.rotation.y = elapsedTime * 0.05;
            particlesMesh.rotation.x = elapsedTime * 0.03;

            // Animate shapes
            torus.rotation.x = elapsedTime * 0.3;
            torus.rotation.y = elapsedTime * 0.2;
            torus.position.y = Math.sin(elapsedTime * 0.5) * 8;

            octahedron.rotation.x = elapsedTime * 0.25;
            octahedron.rotation.y = elapsedTime * 0.35;
            octahedron.position.y = Math.cos(elapsedTime * 0.6) * 8;

            icosahedron.rotation.x = elapsedTime * 0.2;
            icosahedron.rotation.y = elapsedTime * 0.3;
            icosahedron.position.y = Math.sin(elapsedTime * 0.7) * 8;

            // Animate lights
            pointLight1.position.x = Math.sin(elapsedTime * 0.5) * 30;
            pointLight1.position.y = Math.cos(elapsedTime * 0.5) * 30;
            pointLight2.position.x = Math.cos(elapsedTime * 0.5) * 30;
            pointLight2.position.y = Math.sin(elapsedTime * 0.5) * 30;

            // Mouse interaction with smoothing
            targetX = mouseX * 8;
            targetY = mouseY * 8;
            camera.position.x += (targetX - camera.position.x) * 0.05;
            camera.position.y += (targetY - camera.position.y) * 0.05;

            // Scroll effect
            camera.position.z = 60 + scrollY * 0.008;
            camera.rotation.z = scrollY * 0.00005;

            renderer.render(scene, camera);
        }

        animate();

        // Responsive
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar scroll effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Active nav link
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        });

        // Scroll Reveal Animation
        const revealElements = document.querySelectorAll('.reveal');

        const revealOnScroll = () => {
            const windowHeight = window.innerHeight;
            revealElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const revealPoint = 100;

                if (elementTop < windowHeight - revealPoint) {
                    element.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // Initial check

        // Parallax effect for hero content
        window.addEventListener('scroll', () => {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                const scrolled = window.pageYOffset;
                heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
                heroContent.style.opacity = 1 - scrolled / 600;
            }
        });

        // Stats counter animation
        const animateValue = (element, start, end, duration) => {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                element.textContent = value + (element.dataset.suffix || '');
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(stat => {
                        const finalValue = parseInt(stat.textContent);
                        stat.textContent = '0';
                        animateValue(stat, 0, finalValue, 2000);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }