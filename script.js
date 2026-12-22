// ============================================
// EDIT YOUR PROJECTS HERE
// ============================================
const projects = [
  {
    id: 'bq25750-bms',
    title: 'BQ25750-Based Battery Management System',
    category: 'Hardware Development',
    tags: ['BQ25750',
      'Hardware Development',
      'Circuit Design',
      'RDSO Standards',
      'PCB Testing',
      'Soldering',
      'BOM Preparation'],
    summary: 'Hardware development and circuit design of a battery management and charging system using the BQ25750 IC, following applicable RDSO standards.',
    specs: {
      'Controller IC': 'BQ25750',
      'Domain': 'Battery Management / Charging',
      'Design': 'Hardware & Circuit Design',
      'Standards': 'RDSO Standards',
      'Testing': 'Hardware Testing & Validation',
      'Assembly': 'PCB Soldering',
      'Documentation': 'BOM Preparation'
    },
    details: 'Involved in hardware development and circuit design, PCB soldering, hardware testing and validation, and Bill of Materials (BOM) preparation. Project development and testing were carried out following applicable RDSO standards.'
  },
  {
    id: 'lora-node',
    title: 'Ultra-Low-Power LoRaWAN Sensor',
    category: 'firmware',
    tags: ['FreeRTOS', 'STM32WL', 'C', 'Sub-GHz'],
    summary: 'Industrial vibration and temperature node with ~4.5 years battery life on a single Li-SOCl2 cell.',
    specs: {
      'Sleep Current': '1.8 µA (STOP2 mode)',
      'Radio': '868 MHz LoRaWAN Class A',
      'Sensors': 'ADXL355 + TMP117',
      'Stack': 'STM32Cube HAL + FreeRTOS'
    },
    details: 'Built DMA-driven SPI acquisition and edge FFT anomaly detection so the node only transmits threshold-crossing events, cutting radio airtime by ~80%.'
  },
  {
    id: 'fpga-dsp',
    title: 'Real-Time SDR Signal Analyzer',
    category: 'fpga',
    tags: ['Verilog', 'Artix-7', 'AXI4-Stream', 'DSP'],
    summary: '1024-point pipelined FFT engine processing 100 MSPS ADC streams with live waterfall output.',
    specs: {
      'FPGA': 'Xilinx Artix-7 XC7A100T',
      'ADC': '14-bit, 125 MSPS LVDS',
      'Throughput': '100 MSPS sustained',
      'Bus': 'AXI4-Lite / AXI4-Stream'
    },
    details: 'Implemented a Radix-2 burst FFT in Verilog with fixed-point scaling, verified via cocotb testbenches, and achieved timing closure at 125 MHz.'
  },
  {
    id: 'esp32-pos',
    title: 'Touchscreen POS & Billing Terminal',
    category: 'firmware',
    tags: ['ESP32-S3', 'LVGL', 'MQTT', 'Thermal Printer'],
    summary: 'Capacitive touchscreen ordering unit with RS-232/USB thermal receipt printing and dynamic payment sync.',
    specs: {
      'MCU': 'ESP32-S3 (16MB Flash, 8MB PSRAM)',
      'Display': '5-inch 800×480 RGB Capacitive',
      'Connectivity': 'Wi-Fi / MQTT / BLE',
      'Peripherals': '58mm Thermal Printer, RFID'
    },
    details: 'Developed a responsive LVGL touchscreen UI, resilient offline queue, and real-time order-to-kitchen synchronization over MQTT.'
  },

  {
    id: 'rdso-hooter',
    title: 'RDSO-Compliant Hooter System',
    category: 'Hardware Development',
    tags: [
      'RDSO Standards',
      'NA555 Timer',
      '12V / 24V',
      'Speaker',
      'LED Indication',
      'Hardware Testing'
    ],
    summary: 'Developed a universal 12V/24V hooter system with audio output and four blinking LED indicators using an NA555 timer IC.',
    specs: {
      'Input Voltage': '12V / 24V',
      'Timer IC': 'NA555',
      'Audio Output': 'Speaker',
      'Visual Indication': '4 LEDs',
      'LED Operation': 'Blinking',
      'Standards': 'RDSO Standards',
      'Work': 'Hardware Development & Testing'
    },
    details: 'Worked on hardware development, circuit design, component soldering and testing of a 12V/24V compatible hooter system. Implemented speaker-based audio output and four blinking LED indicators using an NA555 timer IC. Verified consistent operating behaviour at both input voltage levels following applicable RDSO standards.'
  },
  {
    id: 'hil-test-jig',
    title: 'Automated Pogo-Pin Test Fixture',
    category: 'fpga',
    tags: ['Verilog', 'Python', 'USB-C', 'ICT'],
    summary: 'Production end-of-line test jig validating voltage rails, SPI/I2C loops, and RF power in under 15 seconds.',
    specs: {
      'Cycle Time': '< 15 seconds per PCB',
      'Channels': '32 Digital / 8 Analog',
      'Interface': 'USB Full-Speed + UART',
      'Pass Yield': 'Automated CSV log & LED pass/fail'
    },
    details: 'Combined an FPGA timing sequencer with a Python host script to flash firmware, measure rail currents, and generate serialized QA reports.'
  }
];

const projectGrid = document.getElementById('project-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modalBackdrop = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close');
const copyEmailBtn = document.getElementById('copy-email-btn');
const contactForm = document.getElementById('contact-form');
const toastEl = document.getElementById('toast');

function renderProjects(filter = 'all') {
  if (!projectGrid) return;
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  projectGrid.innerHTML = filtered.map(project => `
    <article class="hw-card p-6 cursor-pointer flex flex-col justify-between" data-id="${project.id}">
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="tech-tag uppercase">${project.category}</span>
          <span class="text-xs font-mono text-slate-400">Inspect →</span>
        </div>
        <h3 class="text-lg font-bold text-white mb-2">${project.title}</h3>
        <p class="text-sm text-slate-400 leading-relaxed mb-5">${project.summary}</p>
      </div>
      <div class="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
        ${project.tags.map(tag => `<span class="text-xs font-mono text-emerald-400">#${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');

  projectGrid.querySelectorAll('.hw-card').forEach(card => {
    card.addEventListener('click', () => openProjectModal(card.dataset.id));
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

function openProjectModal(projectId) {
  const project = projects.find(p => p.id === projectId);
  if (!project || !modalBackdrop || !modalBody) return;

  const specsHtml = Object.entries(project.specs).map(([key, val]) => `
    <div class="flex justify-between gap-4 py-2.5 border-b border-slate-800 text-sm">
      <span class="font-mono text-slate-400">${key}</span>
      <span class="font-mono text-emerald-400 text-right">${val}</span>
    </div>
  `).join('');

  modalBody.innerHTML = `
    <span class="tech-tag uppercase mb-3 inline-block">${project.category}</span>
    <h2 class="text-2xl font-bold text-white mb-3">${project.title}</h2>
    <p class="text-slate-300 leading-relaxed mb-6">${project.details}</p>
    <div class="mb-6">
      <h4 class="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">Key Specifications</h4>
      ${specsHtml}
    </div>
    <div class="flex flex-wrap gap-2">
      ${project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('')}
    </div>
  `;

  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

modalCloseBtn?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', e => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email || 'arjun.nair@example.com';
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied: ${email}`);
  } catch {
    showToast('Copy failed — please copy manually.');
  }
});

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name = contactForm.querySelector('#name')?.value.trim();
  const email = contactForm.querySelector('#email')?.value.trim();
  const message = contactForm.querySelector('#message')?.value.trim();
  if (!name || !email || !message) {
    showToast('Please fill out all fields.');
    return;
  }
  showToast('Message transmitted successfully!');
  contactForm.reset();
});

document.addEventListener('DOMContentLoaded', () => renderProjects('all'));
