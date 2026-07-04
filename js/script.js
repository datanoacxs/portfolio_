function fixExtensionOrFallback(imgElement) {
        if (imgElement.src.endsWith('.png')) {
          imgElement.src = imgElement.src.replace('.png', '.jpg');
        } else if (imgElement.src.endsWith('.jpg')) {
          imgElement.src = imgElement.src.replace('.jpg', '.jpeg');
        } else {
          const parentContainer = imgElement.parentElement;
          if (parentContainer) {
            parentContainer.className = "gallery-img-placeholder";
            parentContainer.innerHTML = `<i class="fas fa-award" style="color: var(--accent);"></i>`;
          }
        }
      }


    
    function toggleTheme() {
    const body = document.body;
    const icon = document.querySelector("#themeToggle i");

    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
      localStorage.setItem("theme", "light");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
      localStorage.setItem("theme", "dark");
    }
  }

  // load saved theme
  window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");
    const icon = document.querySelector("#themeToggle i");

    if (savedTheme === "light") {
      document.body.classList.add("light-mode");
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    }
  });

    // Smooth Automatic Scroll Loop Config for Certificates Gallery
 const gallery = document.querySelector('.gallery-container');

/* MOBILE FRIENDLY SPEED */

let scrollSpeed =
window.innerWidth < 768 ? 1.5 : 5;

/* SCROLL DIRECTION */

let scrollDirection = 1;

    function autoScrollGallery() {
      if (!gallery) return;
      gallery.scrollLeft += scrollSpeed * scrollDirection;
      if (gallery.scrollLeft >= (gallery.scrollWidth - gallery.clientWidth) - 1) {
        scrollDirection = -1; 
      } else if (gallery.scrollLeft <= 0) {
        scrollDirection = 1;  
      }
    }

    let scrollInterval = setInterval(autoScrollGallery, 30);

    gallery.addEventListener('mouseenter', () => clearInterval(scrollInterval));
    gallery.addEventListener('mouseleave', () => scrollInterval = setInterval(autoScrollGallery, 30));
    gallery.addEventListener('touchstart', () => clearInterval(scrollInterval));
    gallery.addEventListener('touchend', () => scrollInterval = setInterval(autoScrollGallery, 30));

    // Chat engine configuration and interactive responses
    const chatPanel = document.getElementById('chatPanel');
    const chatDisplay = document.getElementById('chatDisplay');
    const chatInput = document.getElementById('chatInput');

    function toggleChatWindow() {
      if (chatPanel.style.display === 'flex') {
        chatPanel.style.display = 'none';
      } else {
        chatPanel.style.display = 'flex';
        chatDisplay.scrollTop = chatDisplay.scrollHeight;
      }
    }

    chatInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        sendChatMessage();
      }
    });

    function quickFillChat(text) {
      chatInput.value = text;
      sendChatMessage();
    }

function sendChatMessage() {
  const rawText = chatInput.value.trim();

  if (!rawText) return;

  appendBubble(rawText, 'user');
  chatInput.value = '';

  // Typing bubble
  const typingBubble = document.createElement('div');
  typingBubble.className = 'chat-msg bot typing-bubble';
  typingBubble.innerHTML = `
    <div class="typing-live">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  

  chatDisplay.appendChild(typingBubble);
  chatDisplay.scrollTop = chatDisplay.scrollHeight;

  setTimeout(() => {

    typingBubble.remove();

    const lowerText = rawText.toLowerCase();

    let replies = [];

if (
  lowerText.includes('hello') ||
  lowerText.includes('hi') ||
  lowerText.includes('hey') ||
  lowerText.includes('good morning') ||
  lowerText.includes('good afternoon') ||
  lowerText.includes('good evening')
) {

replies = [

"👋 Hello and welcome! I'm Jan, Janjan Dayta's virtual portfolio assistant. Feel free to ask about his skills, projects, certifications, professional experience, or career achievements.",

"😊 Hi there! I'm Jan, your portfolio guide. I can help you explore Janjan's technical background, featured projects, certifications, and career highlights.",

"🚀 Welcome! I'm here to help you discover Janjan Dayta's portfolio. Try asking about his projects, internship experience, technical skills, certifications, or career journey."

];


}

// CERTIFICATIONS
else if (
  lowerText.includes('certificate') ||
  lowerText.includes('certification') ||
  lowerText.includes('seminar')
) {

  replies = [

    "📜 Janjan has completed various certifications and training programs related to information technology, productivity tools, and professional development.",

    "🏆 His certifications demonstrate continuous learning and commitment to improving technical and workplace skills.",

    "🎓 You may view the Certifications section of the portfolio to explore his completed trainings and achievements."

  ];

}

// ABOUT JANJAN
else if (
  lowerText.includes('who are you') ||
  lowerText.includes('who is janjan') ||
  lowerText.includes('tell me about yourself')
) {

  replies = [

    "👨‍💻 Janjan Dayta is a BS Information Technology graduate with experience in web development, administrative support, records management, and digital solutions.",

    "🚀 He enjoys creating modern web applications, organized systems, and user-friendly digital experiences.",

    "💡 His portfolio showcases projects, certifications, technical skills, and professional achievements."

  ];

}

    // OJT
    else if (
      lowerText.includes('ojt') ||
      lowerText.includes('experience') ||
      lowerText.includes('pitakamo')
    ) {

      replies = [
        "Janjan completed a 486-hour internship at Pitakamo IT Solutions and Marketing Corp.",
        
        "During his OJT, he managed CRJ, GJ, and CDJ accounting records while verifying financial datasets carefully.",
        
        "His internship experience improved his workflow organization, document management, and data accuracy skills."
      ];

    }

    // SKILLS
    else if (
      lowerText.includes('skills') ||
      lowerText.includes('services') ||
      lowerText.includes('excel') ||
      lowerText.includes('canva') ||
      lowerText.includes('frontend')
    ) {

      replies = [
        "Janjan specializes in frontend development using HTML, CSS, and JavaScript.",
        
        "He also has strong experience in Excel data management, document formatting, and administrative support.",
        
        "His technical skills focus on clean UI design, structured workflows, and organized digital systems."
      ];

    }

    // CAPSTONE
    else if (
      lowerText.includes('capstone') ||
      lowerText.includes('project') ||
      lowerText.includes('restaurant')
    ) {

      replies = [
        "Janjan developed a Restaurant Management System for Kitchen One Bulan.",
        
        "The system includes inventory tracking, ordering management, and AI-based food recommendation logic.",
        
        "This project focused on improving operational efficiency and customer experience."
      ];

    }

    // CONTACT
    else if (
      lowerText.includes('contact') ||
      lowerText.includes('email') ||
      lowerText.includes('hire')
    ) {

      replies = [
        "You can contact Janjan through email or social platforms listed in the portfolio.",
        
        "He is open for IT support, frontend development, and administrative-related opportunities.",
        
        "Feel free to connect anytime using the social hub section or just email me."
      ];

    }

    // DEFAULT AI REPLY
    else {

      replies = [
        "That's an interesting question. Can you tell me more about what you'd like to know?",
        
        "I can help explain Janjan’s experience, technical skills, projects, certifications, and services.",
        
        "Try asking about his OJT, frontend projects, technical skills, or certifications."
      ];

    }

    // RANDOM HUMAN-LIKE RESPONSE
    const finalReply =
      replies[Math.floor(Math.random() * replies.length)];

    typeMessage(finalReply);

  }, 1200);
}

    function appendBubble(text, sender) {
      const div = document.createElement('div');
      div.className = `chat-msg ${sender}`;
      div.innerHTML = text;
      chatDisplay.appendChild(div);
      chatDisplay.scrollTop = chatDisplay.scrollHeight;
    }
    // IMAGE CLICK TO EXPAND
const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImage");
const closeModal = document.querySelector(".close-modal");

// get all images inside gallery
const images = document.querySelectorAll(".gallery-img-container img");

images.forEach(img => {
  img.addEventListener("click", function() {
    modal.style.display = "block";
    modalImg.src = this.src;
  });
});

// close modal
closeModal.onclick = function() {
  modal.style.display = "none";
};

// click outside image to close
modal.onclick = function(e) {
  if (e.target !== modalImg) {
    modal.style.display = "none";
  }
};

// SERVICE CLICK MODAL
const serviceChips = document.querySelectorAll(".service-chip");

const serviceModal = document.getElementById("serviceModal");
const serviceTitle = document.getElementById("serviceTitle");
const serviceDesc = document.getElementById("serviceDesc");
const serviceClose = document.querySelector(".close-btn");

serviceChips.forEach(service => {
  service.addEventListener("click", () => {
    serviceTitle.innerText = service.getAttribute("data-title");
    serviceDesc.innerText = service.getAttribute("data-desc");
    serviceModal.style.display = "block";
  });
});

serviceClose.onclick = () => {
  serviceModal.style.display = "none";
};

window.addEventListener("click", (e) => {
  if (e.target === serviceModal) {
    serviceModal.style.display = "none";
  }
});

const profilePic = document.getElementById("profilePic");

profilePic.addEventListener("click", function () {
  modal.style.display = "block";
  modalImg.src = this.src;
});

// =========================
// SCROLL ANIMATION ENGINE
// =========================

const animatedElements = document.querySelectorAll('.card, .profile-card, .gallery-item');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.15
});

animatedElements.forEach(el => observer.observe(el));

// =========================
// SOCIAL HUB
// =========================

const socialOverlay = document.getElementById("socialOverlay");

function openSocialMenu() {
  socialOverlay.style.display = "flex";
}

function closeSocialMenu() {
  socialOverlay.style.display = "none";
}

// CLICK OUTSIDE CLOSE
socialOverlay.addEventListener("click", (e) => {
  if (e.target === socialOverlay) {
    closeSocialMenu();
  }
});

function typeMessage(text) {

  const div = document.createElement('div');
  div.className = 'chat-msg bot';

  chatDisplay.appendChild(div);

  let index = 0;

  const typing = setInterval(() => {

    div.innerHTML += text.charAt(index);

    index++;

    chatDisplay.scrollTop = chatDisplay.scrollHeight;

    if (index >= text.length) {
      clearInterval(typing);
    }

  }, 18);
}

function openHighlightsModal() {
  document.getElementById("highlightsOverlay").style.display = "flex";
}

function closeHighlightsModal() {
  document.getElementById("highlightsOverlay").style.display = "none";
}

document.getElementById("highlightsOverlay").addEventListener("click", function(e) {
  if (e.target === this) {
    closeHighlightsModal();
  }
});

document.querySelectorAll(".highlight-header")
.forEach(header => {

    header.addEventListener("click", () => {

        const card = header.parentElement;

        document.querySelectorAll(".highlight-card")
        .forEach(item => {

            if(item !== card){
                item.classList.remove("active");
            }

        });

        card.classList.toggle("active");

    });

});


document.querySelectorAll('.proof-gallery img').forEach(img => {

    img.addEventListener('click', () => {

        if(img.classList.contains('expanded')){
            img.classList.remove('expanded');
        }else{
            img.classList.add('expanded');
        }

    });

});


const texts = [
  "Information Technology Graduate",
  "Data Encoding Specialist",
  "Records Management Support",
  "Administrative & Office Support"
];

let i = 0;
let j = 0;
let isDeleting = false;

function typeEffect() {
  const current = texts[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.getElementById("typing").textContent =
    current.substring(0, j);

  if (!isDeleting && j === current.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % texts.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 90);
}

typeEffect();



/* ======================
   TYPING EFFECT
====================== */

const words = [
 "Information Technology Graduate",
 "Frontend Developer",
 "Data Management Specialist",
 "Administrative Support"
];

let wordIndex = 0;
let charIndex = 0;

function typeHero(){

 const current = words[wordIndex];

 if(charIndex < current.length){

  document.getElementById("heroTyping")
  .textContent += current.charAt(charIndex);

  charIndex++;

  setTimeout(typeHero,80);

 }else{

  setTimeout(()=>{

   document.getElementById("heroTyping").textContent="";

   charIndex=0;

   wordIndex=(wordIndex+1)%words.length;

   typeHero();

  },1800);

 }

}

typeHero();


/* ======================
   ENTER PORTFOLIO
====================== */

document
.getElementById("enterPortfolio")
.addEventListener("click",()=>{

 document.getElementById("heroIntro")
 .style.transform="translateX(-100%)";

 document.getElementById("heroIntro")
 .style.transition="1s ease";

const hero = document.getElementById("heroIntro");

document.getElementById("enterPortfolio").addEventListener("click", () => {

  hero.classList.add("hidden");

});

});


/* ======================
   THREE JS OBJECT
====================== */

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer({
 canvas:document.getElementById("heroCanvas"),
 alpha:true,
 antialias:true
});

renderer.setSize(
document.querySelector(".hero-right").clientWidth,
document.querySelector(".hero-right").clientHeight
);

const geometry =
new THREE.IcosahedronGeometry(2,1);

const material =
new THREE.MeshBasicMaterial({
 color:0xa78bfa,
 wireframe:true
});

const shape =
new THREE.Mesh(
 geometry,
 material
);

scene.add(shape);

camera.position.z=5;

let isDragging = false;
let previousX = 0;
let previousY = 0;

let velocityX = 0;
let velocityY = 0;

/* MOUSE */

window.addEventListener("mousedown",(e)=>{

```
isDragging = true;

previousX = e.clientX;
previousY = e.clientY;
```

});

window.addEventListener("mouseup",()=>{

```
isDragging = false;
```

});

window.addEventListener("mousemove",(e)=>{

```
if(!isDragging) return;

const deltaX = e.clientX - previousX;
const deltaY = e.clientY - previousY;

velocityX = deltaX * 0.003;
velocityY = deltaY * 0.003;

shape.rotation.y += velocityX;
shape.rotation.x += velocityY;

previousX = e.clientX;
previousY = e.clientY;
```

});

/* MOBILE TOUCH */

window.addEventListener("touchstart",(e)=>{

```
isDragging = true;

previousX = e.touches[0].clientX;
previousY = e.touches[0].clientY;
```

});

window.addEventListener("touchend",()=>{

```
isDragging = false;
```

});

window.addEventListener("touchmove",(e)=>{

```
if(!isDragging) return;

const deltaX =
    e.touches[0].clientX - previousX;

const deltaY =
    e.touches[0].clientY - previousY;

velocityX = deltaX * 0.003;
velocityY = deltaY * 0.003;

shape.rotation.y += velocityX;
shape.rotation.x += velocityY;

previousX = e.touches[0].clientX;
previousY = e.touches[0].clientY;
```

});


function animate(){

 requestAnimationFrame(animate);

 shape.rotation.x += 0.003;
 shape.rotation.y += 0.004 + boost;

 renderer.render(scene,camera);

}

let boost = 0;

window.addEventListener("mousedown",()=>{

```
boost = 0.1;
```

});

window.addEventListener("mouseup",()=>{

```
boost = 0;
```

});


animate();


window.addEventListener("mousemove",(e)=>{

const x =
 (e.clientX/window.innerWidth)-0.5;

 const y =
 (e.clientY/window.innerHeight)-0.5;

 shape.rotation.y += x*0.02;
 shape.rotation.x += y*0.02;

});


window.addEventListener("resize",()=>{

 renderer.setSize(
 document.querySelector(".hero-right").clientWidth,
 document.querySelector(".hero-right").clientHeight
 );

 camera.aspect=
 window.innerWidth/window.innerHeight;

 camera.updateProjectionMatrix();

});



const galleryImages = [

    "src/assets/images_resto1.jpg",
    "src/assets/images_resto2.jpg",
    "src/assets/images_resto3.png",
    "src/assets/images_resto4.jpg",
    "src/assets/image_resto5.jpg",
    "src/assets/images_resto6.jpg"

];

let currentSlide = 0;

function openRestaurantProject(){

    document
    .getElementById("restaurantModal")
    .classList.add("active");

}

function closeRestaurantProject(){

    document
    .getElementById("restaurantModal")
    .classList.remove("active");

}

function updateGallery(){

    document.getElementById("mainGalleryImage").src =
    galleryImages[currentSlide];

    const dots = document.querySelectorAll(".dot");

    dots.forEach((dot,index)=>{

        dot.classList.remove("active-dot");

        if(index === currentSlide){
            dot.classList.add("active-dot");
        }

    });

}

function changeSlide(direction){

    currentSlide += direction;

    if(currentSlide < 0){
        currentSlide =
        galleryImages.length - 1;
    }

    if(currentSlide >= galleryImages.length){
        currentSlide = 0;
    }

    updateGallery();

}

function selectSlide(index){

    currentSlide = index;

    updateGallery();

}

window.addEventListener("click",(e)=>{

    const modal =
    document.getElementById(
        "restaurantModal"
    );

    if(e.target === modal){
        closeRestaurantProject();
    }

});

document.addEventListener(
    "keydown",
    (e)=>{

        if(e.key==="Escape"){
            closeRestaurantProject();
        }

        if(e.key==="ArrowLeft"){
            changeSlide(-1);
        }

        if(e.key==="ArrowRight"){
            changeSlide(1);
        }

    }
);

const homeDockBtn =
document.getElementById("homeDockBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        homeDockBtn.classList.add("show");

    }else{

        homeDockBtn.classList.remove("show");
    }

});

homeDockBtn.addEventListener("click",()=>{

    const hero =
    document.getElementById("heroIntro");

    hero.style.display = "flex";

    hero.style.transform = "translateX(0)";

    hero.style.opacity = "1";

    hero.style.transition = ".8s ease";

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

function openUrbanMindProject(){
  document.getElementById("urbanMindModal").classList.add("active");
}

function closeUrbanMindProject(){
  document.getElementById("urbanMindModal").classList.remove("active");
}