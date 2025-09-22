// Cart Management with LocalStorage
let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');
  const checkoutButton = document.getElementById('checkout');
  const modal = document.getElementById('modal');
  const modalMessage = document.getElementById('modal-message');
  const modalClose = document.getElementById('modal-close');
  const modalContent = document.getElementById('modal-content');
  const speechBubble = document.getElementById('speech-bubble');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutFormSubmit = document.getElementById('checkout-form-submit');

  // Function to show modal with message
  function showModal(message, showCheckoutForm = false) {
    modalMessage.textContent = message;
    modalMessage.classList.toggle('hidden', showCheckoutForm);
    checkoutForm.classList.toggle('hidden', !showCheckoutForm);
    modal.classList.remove('hidden');
    modalContent.classList.add('animate__animated', 'animate__zoomIn');
  }

  // Close modal
  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
    modalContent.classList.remove('animate__animated', 'animate__zoomIn');
    modalMessage.classList.remove('hidden');
    checkoutForm.classList.add('hidden');
  });

  // Add to Cart with confetti and modal
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.getAttribute('data-name');
      const price = parseFloat(button.getAttribute('data-price'));
      const existingItem = cartItems.find(item => item.name === name);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push({ name, price, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cartItems));
      triggerConfetti();
      showModal(`¡${name} añadido al carrito!`);
      button.classList.add('animate__animated', 'animate__rubberBand');
      setTimeout(() => button.classList.remove('animate__animated', 'animate__rubberBand'), 1000);
      updateCart();
    });
  });

  // Update Cart Display with animations
  function updateCart() {
    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = '';
      if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-gray-600 text-center animate__animated animate__fadeIn">Tu carrito está vacío.</p>';
      } else {
        const table = document.createElement('table');
        table.classList.add('w-full', 'text-left', 'animate__animated', 'animate__fadeIn');
        table.innerHTML = '<thead><tr><th class="p-4 text-pink-700">Producto</th><th class="p-4 text-pink-700">Cantidad</th><th class="p-4 text-pink-700">Precio</th><th class="p-4 text-pink-700">Acción</th></tr></thead><tbody></tbody>';
        const tbody = table.querySelector('tbody');
        cartItems.forEach((item, index) => {
          const tr = document.createElement('tr');
          tr.classList.add('animate__animated', 'animate__fadeInUp', 'border-b', 'border-gray-200');
          tr.style.animationDelay = `${index * 0.1}s`;
          tr.innerHTML = `
            <td class="p-4 text-gray-800">${item.name}</td>
            <td class="p-4"><input type="number" value="${item.quantity}" min="1" class="quantity-input w-16 p-2 border border-pink-300 rounded focus:outline-none focus:ring-2 focus:ring-pink-500 animate__animated animate__fadeIn" data-index="${index}"></td>
            <td class="p-4 text-gray-800">$${(item.price * item.quantity).toFixed(2)}</td>
            <td class="p-4"><button class="remove-item text-red-500 hover:text-red-700 hover:animate__animated hover:animate__tada transition-all" data-index="${index}">Eliminar</button></td>
          `;
          tbody.appendChild(tr);
        });
        cartItemsContainer.appendChild(table);

        // Quantity Change
        document.querySelectorAll('.quantity-input').forEach(input => {
          input.addEventListener('change', (e) => {
            const index = e.target.getAttribute('data-index');
            cartItems[index].quantity = parseInt(e.target.value) || 1;
            localStorage.setItem('cart', JSON.stringify(cartItems));
            updateCart();
            showModal('Cantidad actualizada');
          });
        });

        // Remove Item with animation
        document.querySelectorAll('.remove-item').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const index = e.target.getAttribute('data-index');
            const row = e.target.closest('tr');
            row.classList.add('animate__animated', 'animate__fadeOut');
            setTimeout(() => {
              cartItems.splice(index, 1);
              localStorage.setItem('cart', JSON.stringify(cartItems));
              updateCart();
              showModal('Item eliminado del carrito');
            }, 500);
          });
        });
      }
      const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      if (cartTotal) cartTotal.textContent = total.toFixed(2);
    }
  }

  // Initial cart update
  updateCart();

  // Real-time cart update on storage change
  window.addEventListener('storage', (e) => {
    if (e.key === 'cart') {
      cartItems = JSON.parse(e.newValue) || [];
      updateCart();
    }
  });

  // Checkout Simulation with form
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      if (cartItems.length > 0) {
        showModal('', true); // Show checkout form
      } else {
        showModal('El carrito está vacío');
      }
    });
  }

  // Handle checkout form submission
  if (checkoutFormSubmit) {
    checkoutFormSubmit.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('checkout-name').value;
      const email = document.getElementById('checkout-email').value;
      const address = document.getElementById('checkout-address').value;
      if (name && email && address) {
        showModal('¡Pago confirmado! Gracias por tu compra.');
        setTimeout(() => {
          cartItems = [];
          localStorage.setItem('cart', JSON.stringify(cartItems));
          updateCart();
          modal.classList.add('hidden');
          modalContent.classList.remove('animate__animated', 'animate__zoomIn');
          modalMessage.classList.remove('hidden');
          checkoutForm.classList.add('hidden');
        }, 2000);
      } else {
        showModal('Por favor, completa todos los campos.');
      }
    });
  }

  // Newsletter Form (simulation) with modal
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showModal('¡Suscrito exitosamente!');
    });
  }

  // Contact Form (simulation) with modal
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showModal('Mensaje enviado!');
    });
  }

  // Dark Mode Toggle with animation
  const darkModeToggle = document.createElement('button');
  darkModeToggle.textContent = 'Modo Oscuro';
  darkModeToggle.classList.add('fixed', 'bottom-4', 'right-4', 'bg-purple-500', 'text-white', 'px-4', 'py-2', 'rounded', 'hover:animate__animated', 'hover:animate__pulse');
  document.body.appendChild(darkModeToggle);
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkModeToggle.classList.add('animate__animated', 'animate__rotateIn');
    setTimeout(() => darkModeToggle.classList.remove('animate__animated', 'animate__rotateIn'), 1000);
  });

  // Enhanced 3D Character with Larger Size and Speech Bubble on Click
  const characterContainer = document.getElementById('threejs-character');
  if (characterContainer) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, characterContainer.clientWidth / characterContainer.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(characterContainer.clientWidth, characterContainer.clientHeight);
    characterContainer.appendChild(renderer.domElement);

    // Enable pointer events for click interaction
    characterContainer.style.pointerEvents = 'auto';
    characterContainer.style.cursor = 'pointer';

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Character Group
    const characterGroup = new THREE.Group();
    characterGroup.scale.set(1.5, 1.5, 1.5); // Larger character
    scene.add(characterGroup);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.5, 64, 64);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0xffd700, shininess: 100 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.5;
    characterGroup.add(head);

    // Hat
    const hatBaseGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.1, 32);
    const hatBaseMaterial = new THREE.MeshPhongMaterial({ color: 0xff69b4 });
    const hatBase = new THREE.Mesh(hatBaseGeometry, hatBaseMaterial);
    hatBase.position.y = 2.0;
    characterGroup.add(hatBase);

    const hatTopGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
    const hatTop = new THREE.Mesh(hatTopGeometry, hatBaseMaterial);
    hatTop.position.y = 2.25;
    characterGroup.add(hatTop);

    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.4, 0.3, 1, 32, 1, false, 0, Math.PI * 2);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x00bfff, shininess: 50 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    characterGroup.add(body);

    // Arms
    const armGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.8, 32);
    const armMaterial = new THREE.MeshPhongMaterial({ color: 0xff4500, shininess: 30 });
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.5, 0.8, 0);
    leftArm.rotation.z = Math.PI / 4;
    characterGroup.add(leftArm);

    const rightArmGroup = new THREE.Group();
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0, 0, 0);
    rightArmGroup.add(rightArm);
    rightArmGroup.position.set(0.5, 0.8, 0);
    rightArmGroup.rotation.z = -Math.PI / 4;
    characterGroup.add(rightArmGroup);

    // Lollipop in right hand (corrected orientation)
    const stickGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.6, 32);
    const stickMaterial = new THREE.MeshPhongMaterial({ color: 0x8b4513 });
    const stick = new THREE.Mesh(stickGeometry, stickMaterial);
    stick.position.set(0, 0.5, 0);
    rightArm.add(stick);

    const candyGeometry = new THREE.SphereGeometry(0.2, 32, 32);
    const candyMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000, shininess: 100 });
    const candy = new THREE.Mesh(candyGeometry, candyMaterial);
    candy.position.set(0, 0.9, 0);
    rightArm.add(candy);

    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 32);
    const legMaterial = new THREE.MeshPhongMaterial({ color: 0x228b22, shininess: 20 });
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.2, -0.4, 0);
    characterGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.2, -0.4, 0);
    characterGroup.add(rightLeg);

    // Eyes with a happy expression
    const eyeGeometry = new THREE.SphereGeometry(0.1, 32, 32);
    const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000, shininess: 100 });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.15, 1.7, 0.45);
    characterGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.15, 1.7, 0.45);
    characterGroup.add(rightEye);

    // Happy Mouth (wider and more curved)
    const mouthGeometry = new THREE.TorusGeometry(0.2, 0.05, 16, 100, Math.PI * 1.2);
    const mouthMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 });
    const mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
    mouth.position.set(0, 1.3, 0.45);
    mouth.rotation.x = Math.PI / 2;
    characterGroup.add(mouth);

    camera.position.z = 3.5;

    let waveAngle = 0;
    let bounceTime = 0;
    function animate() {
      requestAnimationFrame(animate);
      // Wave animation for right arm
      waveAngle += 0.05;
      rightArmGroup.rotation.z = -Math.PI / 4 + Math.sin(waveAngle) * 0.5;
      // Happy bounce for character
      bounceTime += 0.05;
      characterGroup.position.y = Math.sin(bounceTime) * 0.1;
      renderer.render(scene, camera);
    }
    animate();

    // Click interaction for speech bubble
    characterContainer.addEventListener('click', () => {
      console.log('Character clicked, showing speech bubble');
      speechBubble.classList.remove('hidden');
      speechBubble.classList.add('animate__animated', 'animate__fadeInUp');
      characterGroup.scale.set(1.6, 1.6, 1.6); // Slightly larger pop for larger character
      setTimeout(() => {
        characterGroup.scale.set(1.5, 1.5, 1.5);
        speechBubble.classList.remove('animate__animated', 'animate__fadeInUp');
        speechBubble.classList.add('animate__animated', 'animate__fadeOutDown');
        setTimeout(() => {
          speechBubble.classList.remove('animate__animated', 'animate__fadeOutDown');
          speechBubble.classList.add('hidden');
        }, 500);
      }, 3000); // Speech bubble visible for 3 seconds
    });

    // Resize handler
    window.addEventListener('resize', () => {
      camera.aspect = characterContainer.clientWidth / characterContainer.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(characterContainer.clientWidth, characterContainer.clientHeight);
    });
  }
});

// Confetti Effect
function triggerConfetti() {
  const canvas = document.createElement('canvas');
  canvas.id = 'confetti-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confetti = [];
  for (let i = 0; i < 200; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 1,
      d: Math.random() * 100 + 1,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      tilt: Math.random() * 10 - 10,
      tiltAngle: 0
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach((c, i) => {
      c.tiltAngle += 0.1;
      c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
      c.tilt = Math.sin(c.tiltAngle) * 15;
      if (c.y > canvas.height) confetti.splice(i, 1);
      ctx.beginPath();
      ctx.lineWidth = c.r;
      ctx.strokeStyle = c.color;
      ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
      ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 4);
      ctx.stroke();
    });
    if (confetti.length > 0) requestAnimationFrame(draw);
    else {
      canvas.remove();
    }
  }
  draw();
}