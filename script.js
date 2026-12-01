/* ==============================================================================
   CYBERNEXUS AI - JAVASCRIPT LOGIC
   ============================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (navLinks.classList.contains('open')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    });
  }

  // 2. Interactive Code Snippet Tabs
  const codeSnippets = {
    python: `from cybernexus import AgentCluster, SwarmProtocol

# Initialize Quantum Swarm with 4 Autonomous Agents
cluster = AgentCluster.connect(api_key="cy_live_9942a")
swarm = cluster.create_swarm(
    protocol=SwarmProtocol.AUTONOMOUS_V4,
    consensus="byzantine_fault_tolerant",
    max_subagents=16
)

# Dispatch goal-driven execution loop
execution = swarm.execute(
    goal="Ingest quarterly telemetry, run anomaly detection, push patch",
    timeout_seconds=30
)
print(f"Swarm completed in {execution.latency_ms}ms with status: {execution.status}")`,

    typescript: `import { CyberNexus, SwarmRuntime } from '@cybernexus/sdk';

// Initialize distributed edge agent
const nexus = new CyberNexus({ apiKey: process.env.CYBERNEXUS_KEY });

const agent = await nexus.deployAgent({
  name: 'TelemetrySentinel-01',
  role: 'SecurityAuditor',
  sandbox: 'microvm-isolated',
  allowedTools: ['github', 'k8s_operator', 'sql_readonly']
});

const result = await agent.runTask({
  prompt: 'Monitor production cluster ingress for zero-day heuristics.'
});
console.log('Telemetry score:', result.confidence);`,

    rust: `use cybernexus_rs::prelude::*;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let client = NexusClient::new("cy_live_9942a").await?;
    let mut swarm = client.spawn_swarm(SwarmConfig::high_throughput()).await?;

    let event_stream = swarm.subscribe_telemetry().await?;
    println!("Swarm initialized at ultra-low latency: {:?}ms", event_stream.latency());
    
    Ok(())
}`
  };

  const codeDisplay = document.getElementById('codeDisplay');
  const langTabs = document.querySelectorAll('.lang-tab');
  const copyBtn = document.getElementById('copyBtn');

  function renderCode(lang) {
    if (codeDisplay && codeSnippets[lang]) {
      codeDisplay.textContent = codeSnippets[lang];
    }
  }
  renderCode('python');

  langTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      langTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const lang = tab.getAttribute('data-lang');
      renderCode(lang);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (codeDisplay) {
        navigator.clipboard.writeText(codeDisplay.textContent).then(() => {
          copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
          setTimeout(() => {
            copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
          }, 2000);
        });
      }
    });
  }

  // 3. Billing Toggle (Monthly vs Annual)
  const billingToggle = document.getElementById('billingToggle');
  const priceAmounts = document.querySelectorAll('.price-val .amount');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isAnnual = billingToggle.checked;
      priceAmounts.forEach(elem => {
        const targetVal = isAnnual ? elem.getAttribute('data-annual') : elem.getAttribute('data-monthly');
        elem.textContent = targetVal;
      });
    });
  }

  // 4. Accordion FAQ
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content');
      const isOpen = item.classList.contains('active');

      // Close all others
      document.querySelectorAll('.accordion-item').forEach(other => {
        other.classList.remove('active');
        other.querySelector('.accordion-content').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // 5. Canvas Particle Neural Mesh Animation
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = canvas.parentElement.offsetHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    });

    const particles = [];
    const count = 45;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${1 - dist / 130 * 0.8})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#06b6d4';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    }
    animate();
  }
});
