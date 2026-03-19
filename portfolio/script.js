const typingElement = document.getElementById('typing')
const words = ['Web Developer', 'Frontend Developer', 'Full Stack Developer', 'UI Designer']
let wordIndex = 0
let charIndex = 0
let isDeleting = false

function typeEffect() {
  const currentWord = words[wordIndex]

  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex--)
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex++)
  }

  if (!isDeleting && charIndex === currentWord.length + 1) {
    isDeleting = true
    setTimeout(typeEffect, 1000)
    return
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false
    wordIndex = (wordIndex + 1) % words.length
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100)
}

typeEffect()

const themeToggle = document.getElementById('themeToggle')
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark')
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙'
})

const menuToggle = document.getElementById('menuToggle')
const navLinks = document.getElementById('navLinks')

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show')
})

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('show')
  })
})

const contactForm = document.getElementById('contactForm')
const formMessage = document.getElementById('formMessage')

contactForm.addEventListener('submit', function (e) {
  e.preventDefault()
  const name = document.getElementById('name').value.trim()
  formMessage.textContent = `Thank you, ${name}! Your message has been sent successfully.`
  contactForm.reset()
  setTimeout(() => {
    formMessage.textContent = ''
  }, 3000)
})
