// DOM Elements
const codeEditor = document.getElementById("codeEditor")
const previewFrame = document.getElementById("previewFrame")
const lineNumbers = document.getElementById("lineNumbers")
const fileName = document.getElementById("fileName")
const cursorPosition = document.getElementById("cursorPosition")
const charCount = document.getElementById("charCount")
const consolePanel = document.getElementById("consolePanel")
const consoleOutput = document.getElementById("consoleOutput")
const templatesModal = document.getElementById("templatesModal")
const previewContainer = document.getElementById("previewContainer")
const toastContainer = document.getElementById("toastContainer")

// State
let currentTab = "html"
let isModified = false
const autoRunEnabled = true
let runTimeout = null

// Code storage for different tabs
const codeStorage = {
  html: `<!-- Welcome to HTML Compiler Pro! -->
<!-- This editor supports HTML, CSS, JavaScript, and Tailwind CSS -->

<div class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-8">
  <div class="max-w-2xl w-full">
    <!-- Hero Card -->
    <div class="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-violet-500 rounded-2xl mb-4 shadow-lg">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
          </svg>
        </div>
        <h1 class="text-4xl font-bold text-white mb-2">HTML Compiler Pro</h1>
        <p class="text-white/70">Build beautiful web pages with live preview</p>
      </div>
      
      <!-- Features -->
      <div class="grid grid-cols-2 gap-4 mb-8">
        <div class="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
          <div class="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span class="text-pink-400 text-xl">⚡</span>
          </div>
          <h3 class="text-white font-semibold mb-1">Live Preview</h3>
          <p class="text-white/50 text-sm">See changes instantly as you type</p>
        </div>
        <div class="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
          <div class="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span class="text-blue-400 text-xl">🎨</span>
          </div>
          <h3 class="text-white font-semibold mb-1">Tailwind CSS</h3>
          <p class="text-white/50 text-sm">Full Tailwind support built-in</p>
        </div>
        <div class="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
          <div class="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span class="text-green-400 text-xl">📦</span>
          </div>
          <h3 class="text-white font-semibold mb-1">Self-Contained</h3>
          <p class="text-white/50 text-sm">Export complete HTML files</p>
        </div>
        <div class="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group">
          <div class="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span class="text-yellow-400 text-xl">🔧</span>
          </div>
          <h3 class="text-white font-semibold mb-1">JS Console</h3>
          <p class="text-white/50 text-sm">Debug with built-in console</p>
        </div>
      </div>
      
      <!-- CTA Button -->
      <button onclick="handleGetStarted()" class="w-full py-4 bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-pink-500/25">
        Start Building →
      </button>
      
      <!-- Footer -->
      <p class="text-center text-white/40 text-sm mt-6">
        Press <kbd class="px-2 py-1 bg-white/10 rounded text-xs">Ctrl+Enter</kbd> to run your code
      </p>
    </div>
  </div>
</div>

<script>
function handleGetStarted() {
  console.log('🚀 Welcome to HTML Compiler Pro!');
  console.log('Start editing the code on the left to see live changes.');
}
</script>`,
  css: `/* Custom CSS Styles */
/* Add your custom styles here */

/* Example: Custom animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.float-animation {
  animation: float 3s ease-in-out infinite;
}

/* Example: Custom gradients */
.custom-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Example: Glass morphism */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}`,
  js: `// JavaScript Code
// Add your scripts here

// Example: Console logging
console.log('👋 Hello from HTML Compiler Pro!');

// Example: DOM manipulation
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ Document is ready!');
});

// Example: Event handling
function handleClick(message) {
  console.log('🖱️ Button clicked:', message);
  alert(message);
}

// Example: Fetch API
async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log('📦 Data received:', data);
    return data;
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}`,
}

// Templates
const templates = {
  blank: `<!-- Start your project here -->
<div class="min-h-screen bg-gray-100 flex items-center justify-center">
  <h1 class="text-4xl font-bold text-gray-800">Hello World!</h1>
</div>`,

  landing: `<div class="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
  <!-- Navigation -->
  <nav class="container mx-auto px-6 py-4">
    <div class="flex items-center justify-between">
      <div class="text-2xl font-bold text-white">Brand<span class="text-cyan-400">.</span></div>
      <div class="hidden md:flex items-center space-x-8">
        <a href="#" class="text-gray-300 hover:text-white transition">Features</a>
        <a href="#" class="text-gray-300 hover:text-white transition">Pricing</a>
        <a href="#" class="text-gray-300 hover:text-white transition">About</a>
        <button class="px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition">Get Started</button>
      </div>
    </div>
  </nav>
  
  <!-- Hero Section -->
  <div class="container mx-auto px-6 py-20">
    <div class="text-center max-w-4xl mx-auto">
      <div class="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm mb-6">
        ✨ Introducing our new platform
      </div>
      <h1 class="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
        Build something
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">amazing</span>
        today
      </h1>
      <p class="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
        The modern platform for building beautiful, responsive websites. 
        No coding required, just your imagination.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button class="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:opacity-90 transition shadow-lg shadow-cyan-500/25">
          Start Free Trial →
        </button>
        <button class="px-8 py-4 border border-gray-600 text-gray-300 font-semibold rounded-xl hover:border-gray-500 hover:text-white transition">
          Watch Demo
        </button>
      </div>
    </div>
    
    <!-- Stats -->
    <div class="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20 pt-10 border-t border-gray-700">
      <div class="text-center">
        <div class="text-4xl font-bold text-white">10K+</div>
        <div class="text-gray-500">Active Users</div>
      </div>
      <div class="text-center">
        <div class="text-4xl font-bold text-white">50M+</div>
        <div class="text-gray-500">Projects Created</div>
      </div>
      <div class="text-center">
        <div class="text-4xl font-bold text-white">99.9%</div>
        <div class="text-gray-500">Uptime</div>
      </div>
    </div>
  </div>
</div>`,

  dashboard: `<div class="min-h-screen bg-gray-950">
  <div class="flex">
    <!-- Sidebar -->
    <aside class="w-64 min-h-screen bg-gray-900 border-r border-gray-800 p-6">
      <div class="text-xl font-bold text-white mb-8">Dashboard</div>
      <nav class="space-y-2">
        <a href="#" class="flex items-center gap-3 px-4 py-3 bg-indigo-500/10 text-indigo-400 rounded-lg">
          <span>📊</span> Overview
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
          <span>👥</span> Users
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
          <span>📈</span> Analytics
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-800 rounded-lg transition">
          <span>⚙️</span> Settings
        </a>
      </nav>
    </aside>
    
    <!-- Main Content -->
    <main class="flex-1 p-8">
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-white">Welcome back, User!</h1>
        <p class="text-gray-500">Here's what's happening with your projects.</p>
      </div>
      
      <!-- Stats Grid -->
      <div class="grid grid-cols-4 gap-6 mb-8">
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div class="text-gray-500 text-sm mb-2">Total Revenue</div>
          <div class="text-2xl font-bold text-white">$45,231</div>
          <div class="text-green-400 text-sm mt-2">↑ 12% from last month</div>
        </div>
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div class="text-gray-500 text-sm mb-2">Active Users</div>
          <div class="text-2xl font-bold text-white">2,350</div>
          <div class="text-green-400 text-sm mt-2">↑ 8% from last month</div>
        </div>
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div class="text-gray-500 text-sm mb-2">New Orders</div>
          <div class="text-2xl font-bold text-white">1,247</div>
          <div class="text-red-400 text-sm mt-2">↓ 3% from last month</div>
        </div>
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div class="text-gray-500 text-sm mb-2">Conversion Rate</div>
          <div class="text-2xl font-bold text-white">3.2%</div>
          <div class="text-green-400 text-sm mt-2">↑ 0.5% from last month</div>
        </div>
      </div>
      
      <!-- Recent Activity -->
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
        <h2 class="text-lg font-semibold text-white mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <div class="flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg">
            <div class="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400">👤</div>
            <div class="flex-1">
              <div class="text-white">New user registered</div>
              <div class="text-gray-500 text-sm">john@example.com</div>
            </div>
            <div class="text-gray-500 text-sm">2 min ago</div>
          </div>
          <div class="flex items-center gap-4 p-4 bg-gray-800/50 rounded-lg">
            <div class="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">💰</div>
            <div class="flex-1">
              <div class="text-white">New sale completed</div>
              <div class="text-gray-500 text-sm">Order #12345 - $299.00</div>
            </div>
            <div class="text-gray-500 text-sm">15 min ago</div>
          </div>
        </div>
      </div>
    </main>
  </div>
</div>`,

  card: `<div class="min-h-screen bg-gradient-to-br from-violet-600 to-indigo-800 flex items-center justify-center p-8">
  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
    <!-- Card 1 -->
    <div class="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1">
      <div class="h-48 bg-gradient-to-br from-pink-400 to-rose-500"></div>
      <div class="p-6">
        <div class="inline-block px-3 py-1 bg-pink-100 text-pink-600 text-xs font-semibold rounded-full mb-3">Design</div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Beautiful Interfaces</h3>
        <p class="text-gray-600 text-sm mb-4">Create stunning user experiences with modern design principles.</p>
        <div class="flex items-center justify-between">
          <div class="flex -space-x-2">
            <div class="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-400 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-500 rounded-full border-2 border-white"></div>
          </div>
          <button class="text-pink-500 font-semibold text-sm hover:text-pink-600">Learn More →</button>
        </div>
      </div>
    </div>
    
    <!-- Card 2 -->
    <div class="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1">
      <div class="h-48 bg-gradient-to-br from-cyan-400 to-blue-500"></div>
      <div class="p-6">
        <div class="inline-block px-3 py-1 bg-cyan-100 text-cyan-600 text-xs font-semibold rounded-full mb-3">Development</div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Clean Code</h3>
        <p class="text-gray-600 text-sm mb-4">Write maintainable, scalable code that stands the test of time.</p>
        <div class="flex items-center justify-between">
          <div class="flex -space-x-2">
            <div class="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-400 rounded-full border-2 border-white"></div>
          </div>
          <button class="text-cyan-500 font-semibold text-sm hover:text-cyan-600">Learn More →</button>
        </div>
      </div>
    </div>
    
    <!-- Card 3 -->
    <div class="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 hover:-translate-y-1">
      <div class="h-48 bg-gradient-to-br from-amber-400 to-orange-500"></div>
      <div class="p-6">
        <div class="inline-block px-3 py-1 bg-amber-100 text-amber-600 text-xs font-semibold rounded-full mb-3">Performance</div>
        <h3 class="text-xl font-bold text-gray-800 mb-2">Lightning Fast</h3>
        <p class="text-gray-600 text-sm mb-4">Optimize everything for the best possible user experience.</p>
        <div class="flex items-center justify-between">
          <div class="flex -space-x-2">
            <div class="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-400 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-500 rounded-full border-2 border-white"></div>
            <div class="w-8 h-8 bg-gray-600 rounded-full border-2 border-white"></div>
          </div>
          <button class="text-amber-500 font-semibold text-sm hover:text-amber-600">Learn More →</button>
        </div>
      </div>
    </div>
  </div>
</div>`,

  form: `<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
  <div class="w-full max-w-md">
    <div class="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-white mb-2">Get in Touch</h2>
        <p class="text-gray-400">We'd love to hear from you</p>
      </div>
      
      <form class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
          <input type="text" placeholder="John Doe" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
          <input type="email" placeholder="john@example.com" class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition">
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Subject</label>
          <select class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition appearance-none cursor-pointer">
            <option value="" class="bg-slate-800">Select a topic</option>
            <option value="general" class="bg-slate-800">General Inquiry</option>
            <option value="support" class="bg-slate-800">Support</option>
            <option value="feedback" class="bg-slate-800">Feedback</option>
          </select>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-300 mb-2">Message</label>
          <textarea rows="4" placeholder="Your message..." class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition resize-none"></textarea>
        </div>
        
        <button type="submit" class="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/25">
          Send Message
        </button>
      </form>
      
      <div class="mt-8 pt-6 border-t border-white/10 text-center">
        <p class="text-gray-500 text-sm">Or reach us at</p>
        <a href="mailto:hello@example.com" class="text-purple-400 hover:text-purple-300 transition">hello@example.com</a>
      </div>
    </div>
  </div>
</div>`,

  navbar: `<div class="min-h-screen bg-gray-100">
  <!-- Navbar -->
  <nav class="bg-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-6">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center gap-2">
          <div class="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg"></div>
          <span class="text-xl font-bold text-gray-800">Brand</span>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#" class="text-indigo-600 font-medium">Home</a>
          <a href="#" class="text-gray-600 hover:text-indigo-600 transition">Products</a>
          <a href="#" class="text-gray-600 hover:text-indigo-600 transition">Solutions</a>
          <a href="#" class="text-gray-600 hover:text-indigo-600 transition">Pricing</a>
          <a href="#" class="text-gray-600 hover:text-indigo-600 transition">About</a>
        </div>
        
        <!-- CTA Buttons -->
        <div class="hidden md:flex items-center gap-4">
          <button class="text-gray-600 hover:text-indigo-600 font-medium transition">Sign In</button>
          <button class="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium">Get Started</button>
        </div>
        
        <!-- Mobile Menu Button -->
        <button class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition">
          <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>
  </nav>
  
  <!-- Hero Content -->
  <div class="container mx-auto px-6 py-20 text-center">
    <h1 class="text-5xl font-bold text-gray-800 mb-6">Beautiful Navigation</h1>
    <p class="text-xl text-gray-600 max-w-2xl mx-auto">
      A responsive navigation bar with smooth transitions and modern styling. 
      Perfect for any website project.
    </p>
  </div>
</div>`,
}

// Initialize
function init() {
  codeEditor.value = codeStorage[currentTab]
  updateLineNumbers()
  updatePreview()
  setupEventListeners()
}

// Event Listeners
function setupEventListeners() {
  // Editor events
  codeEditor.addEventListener("input", handleEditorInput)
  codeEditor.addEventListener("scroll", syncLineNumbers)
  codeEditor.addEventListener("keydown", handleKeyDown)
  codeEditor.addEventListener("click", updateCursorPosition)
  codeEditor.addEventListener("keyup", updateCursorPosition)

  // Tab switching
  document.querySelectorAll(".panel-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab))
  })

  // Toolbar buttons
  document.getElementById("newBtn").addEventListener("click", handleNew)
  document.getElementById("openBtn").addEventListener("click", handleOpen)
  document.getElementById("saveBtn").addEventListener("click", () => handleSave(false))
  document.getElementById("saveAsBtn").addEventListener("click", () => handleSave(true))
  document.getElementById("templatesBtn").addEventListener("click", () => showModal("templatesModal"))
  document.getElementById("exportBtn").addEventListener("click", handleExport)
  document.getElementById("formatBtn").addEventListener("click", formatCode)
  document.getElementById("consoleBtn").addEventListener("click", toggleConsole)
  document.getElementById("runBtn").addEventListener("click", runCode)
  document.getElementById("refreshBtn").addEventListener("click", () => updatePreview())
  document.getElementById("popoutBtn").addEventListener("click", openInNewWindow)
  document.getElementById("clearConsoleBtn").addEventListener("click", clearConsole)
  document.getElementById("closeTemplatesBtn").addEventListener("click", () => hideModal("templatesModal"))

  // Template selection
  document.querySelectorAll(".template-card").forEach((card) => {
    card.addEventListener("click", () => {
      loadTemplate(card.dataset.template)
      hideModal("templatesModal")
    })
  })

  // Device frame buttons
  document.querySelectorAll(".device-btn").forEach((btn) => {
    btn.addEventListener("click", () => setDeviceFrame(btn.dataset.device))
  })

  // Modal overlay click
  templatesModal.addEventListener("click", (e) => {
    if (e.target === templatesModal) hideModal("templatesModal")
  })

  // Resizer
  setupResizer()

  // Keyboard shortcuts
  document.addEventListener("keydown", handleGlobalKeyDown)
}

// Editor Input Handler
function handleEditorInput() {
  codeStorage[currentTab] = codeEditor.value
  setModified(true)
  updateLineNumbers()
  updateCharCount()

  // Auto-run with debounce
  if (autoRunEnabled) {
    clearTimeout(runTimeout)
    runTimeout = setTimeout(updatePreview, 500)
  }
}

// Tab Switching
function switchTab(tab) {
  document.querySelectorAll(".panel-tab").forEach((t) => t.classList.remove("active"))
  document.querySelector(`[data-tab="${tab}"]`).classList.add("active")

  codeStorage[currentTab] = codeEditor.value
  currentTab = tab
  codeEditor.value = codeStorage[tab]
  updateLineNumbers()
  updateCharCount()
}

// Line Numbers
function updateLineNumbers() {
  const lines = codeEditor.value.split("\n").length
  let html = ""
  for (let i = 1; i <= lines; i++) {
    html += i + "\n"
  }
  lineNumbers.textContent = html
}

function syncLineNumbers() {
  lineNumbers.scrollTop = codeEditor.scrollTop
}

// Cursor Position
function updateCursorPosition() {
  const text = codeEditor.value.substring(0, codeEditor.selectionStart)
  const lines = text.split("\n")
  const line = lines.length
  const col = lines[lines.length - 1].length + 1
  cursorPosition.textContent = `Ln ${line}, Col ${col}`
}

function updateCharCount() {
  charCount.textContent = `${codeEditor.value.length} characters`
}

// Preview Update
function updatePreview() {
  const html = codeStorage.html
  const css = codeStorage.css
  const js = codeStorage.js

  const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>${css}</style>
</head>
<body>
${html}
<script>
  // Console override
  (function() {
    const originalConsole = {
      log: console.log,
      warn: console.warn,
      error: console.error,
      info: console.info
    };
    
    function sendToParent(type, args) {
      window.parent.postMessage({
        type: 'console',
        method: type,
        args: Array.from(args).map(arg => {
          try {
            return typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg);
          } catch (e) {
            return String(arg);
          }
        })
      }, '*');
    }
    
    console.log = function() { sendToParent('log', arguments); originalConsole.log.apply(console, arguments); };
    console.warn = function() { sendToParent('warn', arguments); originalConsole.warn.apply(console, arguments); };
    console.error = function() { sendToParent('error', arguments); originalConsole.error.apply(console, arguments); };
    console.info = function() { sendToParent('log', arguments); originalConsole.info.apply(console, arguments); };
    
    window.onerror = function(msg, url, line, col, error) {
      sendToParent('error', ['Error: ' + msg + ' (line ' + line + ')']);
    };
  })();
</script>
<script>${js}</script>
</body>
</html>`

  const blob = new Blob([fullHtml], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  previewFrame.src = url
}

// Console Message Handler
window.addEventListener("message", (e) => {
  if (e.data && e.data.type === "console") {
    addConsoleLine(e.data.method, e.data.args.join(" "))
  }
})

function addConsoleLine(type, message) {
  const line = document.createElement("div")
  line.className = `console-line ${type}`
  const time = new Date().toLocaleTimeString("en-US", { hour12: false })
  line.innerHTML = `<span class="timestamp">[${time}]</span><span>${escapeHtml(message)}</span>`
  consoleOutput.appendChild(line)
  consoleOutput.scrollTop = consoleOutput.scrollHeight
}

function clearConsole() {
  consoleOutput.innerHTML = ""
}

function escapeHtml(text) {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

// File Operations
async function handleNew() {
  if (isModified) {
    if (!confirm("You have unsaved changes. Create new file anyway?")) return
  }

  await window.electronAPI.newFile()
  codeStorage.html = templates.blank
  codeStorage.css = ""
  codeStorage.js = ""
  codeEditor.value = codeStorage[currentTab]
  updateLineNumbers()
  updatePreview()
  setModified(false)
  fileName.textContent = "Untitled"
  showToast("success", "New file created")
}

async function handleOpen() {
  const result = await window.electronAPI.openFile()
  if (result) {
    codeStorage.html = result.content
    codeStorage.css = ""
    codeStorage.js = ""
    switchTab("html")
    updatePreview()
    setModified(false)
    fileName.textContent = result.fileName
    showToast("success", `Opened: ${result.fileName}`)
  }
}

async function handleSave(saveAs) {
  const fullContent = generateFullHtml()
  const result = await window.electronAPI.saveFile({ content: fullContent, saveAs })
  if (result) {
    setModified(false)
    fileName.textContent = result.fileName
    showToast("success", `Saved: ${result.fileName}`)
  }
}

async function handleExport() {
  const result = await window.electronAPI.exportHtml(codeStorage.html)
  if (result) {
    showToast("success", "HTML exported successfully")
  }
}

function generateFullHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported HTML</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
${codeStorage.css}
  </style>
</head>
<body>
${codeStorage.html}
<script>
${codeStorage.js}
</script>
</body>
</html>`
}

// Template Loading
function loadTemplate(templateName) {
  if (templates[templateName]) {
    codeStorage.html = templates[templateName]
    switchTab("html")
    updatePreview()
    setModified(true)
    showToast("success", `Template loaded: ${templateName}`)
  }
}

// Code Formatting (basic)
function formatCode() {
  const code = codeEditor.value
  let formatted = code

  if (currentTab === "html") {
    // Basic HTML formatting
    formatted = code.replace(/>\s*</g, ">\n<").replace(/(<[^>]+>)/g, (match) => match.trim())
  }

  codeEditor.value = formatted
  codeStorage[currentTab] = formatted
  updateLineNumbers()
  showToast("success", "Code formatted")
}

// Console Toggle
function toggleConsole() {
  consolePanel.classList.toggle("active")
  document.getElementById("consoleBtn").classList.toggle("active")
}

// Run Code
function runCode() {
  updatePreview()
  clearConsole()
  addConsoleLine("log", "▶ Running code...")
  showToast("success", "Code executed")
}

// Device Frame
function setDeviceFrame(device) {
  document.querySelectorAll(".device-btn").forEach((btn) => btn.classList.remove("active"))
  document.querySelector(`[data-device="${device}"]`).classList.add("active")

  switch (device) {
    case "mobile":
      previewContainer.style.maxWidth = "375px"
      previewContainer.style.margin = "0 auto"
      break
    case "tablet":
      previewContainer.style.maxWidth = "768px"
      previewContainer.style.margin = "0 auto"
      break
    default:
      previewContainer.style.maxWidth = "none"
      previewContainer.style.margin = "0"
  }
}

// Open in New Window
function openInNewWindow() {
  const fullHtml = generateFullHtml()
  const blob = new Blob([fullHtml], { type: "text/html" })
  const url = URL.createObjectURL(blob)
  window.open(url, "_blank")
}

// Modified State
function setModified(modified) {
  isModified = modified
  fileName.classList.toggle("unsaved", modified)
}

// Modal Functions
function showModal(modalId) {
  document.getElementById(modalId).classList.add("active")
}

function hideModal(modalId) {
  document.getElementById(modalId).classList.remove("active")
}

// Toast Notifications
function showToast(type, message) {
  const toast = document.createElement("div")
  toast.className = `toast ${type}`
  const icon = type === "success" ? "check-circle" : type === "error" ? "exclamation-circle" : "exclamation-triangle"
  toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`
  toastContainer.appendChild(toast)

  setTimeout(() => {
    toast.style.animation = "slideIn 0.3s ease reverse"
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

// Resizer
function setupResizer() {
  const resizer = document.getElementById("resizer")
  const editorPanel = document.querySelector(".editor-panel")
  let isResizing = false

  resizer.addEventListener("mousedown", (e) => {
    isResizing = true
    document.body.style.cursor = "col-resize"
  })

  document.addEventListener("mousemove", (e) => {
    if (!isResizing) return
    const newWidth = e.clientX - 48 // sidebar width
    if (newWidth > 300 && newWidth < window.innerWidth - 400) {
      editorPanel.style.flex = "none"
      editorPanel.style.width = newWidth + "px"
    }
  })

  document.addEventListener("mouseup", () => {
    isResizing = false
    document.body.style.cursor = "default"
  })
}

// Keyboard Shortcuts
function handleKeyDown(e) {
  // Tab key for indentation
  if (e.key === "Tab") {
    e.preventDefault()
    const start = codeEditor.selectionStart
    const end = codeEditor.selectionEnd
    const value = codeEditor.value

    codeEditor.value = value.substring(0, start) + "  " + value.substring(end)
    codeEditor.selectionStart = codeEditor.selectionEnd = start + 2
    handleEditorInput()
  }
}

function handleGlobalKeyDown(e) {
  // Ctrl/Cmd + S: Save
  if ((e.ctrlKey || e.metaKey) && e.key === "s") {
    e.preventDefault()
    handleSave(false)
  }

  // Ctrl/Cmd + Shift + S: Save As
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "S") {
    e.preventDefault()
    handleSave(true)
  }

  // Ctrl/Cmd + O: Open
  if ((e.ctrlKey || e.metaKey) && e.key === "o") {
    e.preventDefault()
    handleOpen()
  }

  // Ctrl/Cmd + N: New
  if ((e.ctrlKey || e.metaKey) && e.key === "n") {
    e.preventDefault()
    handleNew()
  }

  // Ctrl/Cmd + Enter: Run
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault()
    runCode()
  }

  // Ctrl/Cmd + Shift + F: Format
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "F") {
    e.preventDefault()
    formatCode()
  }

  // Ctrl/Cmd + `: Toggle Console
  if ((e.ctrlKey || e.metaKey) && e.key === "`") {
    e.preventDefault()
    toggleConsole()
  }

  // Escape: Close modals
  if (e.key === "Escape") {
    hideModal("templatesModal")
  }
}

// Initialize on load
init()
