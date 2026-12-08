---
# Leave the homepage title empty to use the site title
title: ""
date: 2022-10-24
type: landing
layout: research-home

design:
  # Default section spacing
  spacing: "6rem"

sections:
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: admin
      text: ""
      headings:
        about: About Me
      # Show a call-to-action button under your biography? (optional)
      button:
        text: Download CV
        url: uploads/resume.pdf
    design:
      background:
        gradient_mesh:
          enable: true
      name:
        size: md
      avatar:
        size: medium
        shape: circle
  - block: markdown
    id: overview
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="rh not-prose">
        <div class="rh-head">
        <h2>Research Highlights</h2>
        <div class="rh-switch" role="radiogroup" aria-label="Group research by">
        <input type="radio" id="rh-method" name="rh-view" aria-controls="rh-methods" checked><label for="rh-method">By method</label>
        <input type="radio" id="rh-task" name="rh-view" aria-controls="rh-tasks"><label for="rh-task">By task</label>
        </div>
        </div><div id="rh-methods" class="rh-panel rh-methods"><div class="rh-rise" role="img" aria-label="AI for EDA evolves from EDA algorithms at the bottom to agentic AI at the top"><span>Evolving AI for EDA</span></div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10a11 11 0 0 1 19-2l2 3m0-6v6h-6M27 22a11 11 0 0 1-19 2l-2-3m0 6v-6h6"/><rect x="12" y="12" width="8" height="8" rx="2"/></svg>
        <div><h3>Agentic AI for EDA</h3><p>Design and verification agents</p></div>
        </div>
        <ul>
        <li><span>Self-improving RTL optimization</span><span class="rh-links"><a href="https://arxiv.org/abs/2604.14989" aria-label="Self-improving RTL optimization, ICCAD ’26">ICCAD ’26</a></span></li>
        <li><span>Hardware formal verification in Lean 4</span><span class="rh-links"><a href="https://arxiv.org/abs/2612.05355" aria-label="Hardware formal verification in Lean 4, arXiv · Dec ’26">arXiv · Dec ’26</a><a href="https://arxiv.org/abs/2607.27259" aria-label="Hardware formal verification in Lean 4, arXiv · Jul ’26">arXiv · Jul ’26</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 10 11-6 11 6-11 6zM5 16l11 6 11-6M5 22l11 6 11-6"/></svg>
        <div><h3>Circuit foundation models</h3><p>Learning across circuits and tasks</p></div>
        </div>
        <ul>
        <li><span>Survey and position paper</span><span class="rh-links"><a href="https://arxiv.org/abs/2504.03711" aria-label="Survey and position paper, Survey">Survey</a><a href="https://doi.org/10.1007/s11432-024-4155-7" aria-label="Survey and position paper, SCIS ’24">SCIS ’24</a></span></li>
        <li><span>Circuit encoders</span><span class="rh-links"><a href="https://arxiv.org/abs/2504.09260" aria-label="Circuit encoders, DAC ’25">DAC ’25</a><a href="https://openreview.net/forum?id=rbnf7oe6JQ" aria-label="Circuit encoders, ICLR ’25">ICLR ’25</a><a href="https://dl.acm.org/doi/abs/10.1145/3658617.3697597" aria-label="Circuit encoders, ASPDAC ’25">ASPDAC ’25</a></span></li>
        <li><span>LLM decoders</span><span class="rh-links"><a href="https://arxiv.org/abs/2605.27472" aria-label="LLM decoders, ICCAD ’26">ICCAD ’26</a><a href="https://arxiv.org/abs/2402.00386" aria-label="LLM decoders, ASPDAC ’25">ASPDAC ’25</a><a href="https://zhiyaoxie.com/files/ICCAD24_OpenLLM.pdf" aria-label="LLM decoders, ICCAD ’24">ICCAD ’24</a></span></li>
        <li><span>Encoder–decoder models</span><span class="rh-links"><a href="https://arxiv.org/abs/2610.26432" aria-label="Encoder–decoder models, ICCAD ’26">ICCAD ’26</a><a href="https://arxiv.org/abs/2504.09485" aria-label="Encoder–decoder models, ICCAD ’25">ICCAD ’25</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4v23h23M9 22 26 7"/><circle cx="10" cy="16" r="1" fill="currentColor"/><circle cx="15" cy="21" r="1" fill="currentColor"/><circle cx="18" cy="10" r="1" fill="currentColor"/><circle cx="24" cy="14" r="1" fill="currentColor"/></svg>
        <div><h3>Supervised learning</h3><p>Task-specific RTL prediction</p></div>
        </div>
        <ul>
        <li><span>Register timing slack</span><span class="rh-links"><a href="https://dl.acm.org/doi/abs/10.1145/3649329.3655671" aria-label="Register timing slack, DAC ’24">DAC ’24</a></span></li>
        <li><span>Power, performance, and area</span><span class="rh-links"><a href="https://ieeexplore.ieee.org/abstract/document/10577671/" aria-label="Power, performance, and area, TCAD ’24">TCAD ’24</a><a href="https://ieeexplore.ieee.org/abstract/document/10323951" aria-label="Power, performance, and area, ICCAD ’23">ICCAD ’23</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7h7a9 9 0 0 1 0 18H9zM3 11h6M3 21h6M25 16h5"/></svg>
        <div><h3>EDA algorithms</h3><p>Symbolic methods</p></div>
        </div>
        <ul>
        <li><span>CPU symbolic simulation</span><span class="rh-links"><a href="https://link.springer.com/chapter/10.1007/978-3-031-30820-8_2" aria-label="CPU symbolic simulation, TACAS ’23">TACAS ’23</a><a href="https://ieeexplore.ieee.org/abstract/document/10178019/" aria-label="CPU symbolic simulation, TCAD ’23">TCAD ’23</a></span></li>
        </ul>
        </div></div><div id="rh-tasks" class="rh-panel rh-tasks"><div class="rh-group"><h3>Design Quality</h3>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h7m6 0h11M4 16h14m6 0h4M4 24h3m6 0h15"/><circle cx="14" cy="8" r="3"/><circle cx="21" cy="16" r="3"/><circle cx="10" cy="24" r="3"/></svg>
        <div><h4>Optimization</h4></div>
        </div>
        <ul>
        <li><span>Dr. RTL</span><span class="rh-links"><a href="https://arxiv.org/abs/2604.14989" aria-label="Dr. RTL, ICCAD ’26">ICCAD ’26</a></span></li>
        <li><span>E-Layout</span><span class="rh-links"><a href="https://arxiv.org/abs/2610.26432" aria-label="E-Layout, ICCAD ’26">ICCAD ’26</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4v23h23M9 22 26 7"/><circle cx="10" cy="16" r="1" fill="currentColor"/><circle cx="15" cy="21" r="1" fill="currentColor"/><circle cx="18" cy="10" r="1" fill="currentColor"/><circle cx="24" cy="14" r="1" fill="currentColor"/></svg>
        <div><h4>Prediction</h4></div>
        </div>
        <ul>
        <li><span>CircuitFusion</span><span class="rh-links"><a href="https://openreview.net/forum?id=rbnf7oe6JQ" aria-label="CircuitFusion, ICLR ’25">ICLR ’25</a></span></li>
        <li><span>CircuitEncoder</span><span class="rh-links"><a href="https://dl.acm.org/doi/abs/10.1145/3658617.3697597" aria-label="CircuitEncoder, ASPDAC ’25">ASPDAC ’25</a></span></li>
        <li><span>NetTAG</span><span class="rh-links"><a href="https://arxiv.org/abs/2504.09260" aria-label="NetTAG, DAC ’25">DAC ’25</a></span></li>
        <li><span>MasterRTL</span><span class="rh-links"><a href="https://ieeexplore.ieee.org/abstract/document/10577671/" aria-label="MasterRTL, TCAD ’24">TCAD ’24</a><a href="https://ieeexplore.ieee.org/abstract/document/10323951" aria-label="MasterRTL, ICCAD ’23">ICCAD ’23</a></span></li>
        <li><span>RTL-Timer</span><span class="rh-links"><a href="https://dl.acm.org/doi/abs/10.1145/3649329.3655671" aria-label="RTL-Timer, DAC ’24">DAC ’24</a></span></li>
        </ul>
        </div></div><div class="rh-group"><h3>Functionality</h3>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6q6-2 12 2 6-4 12-2v20q-6-2-12 1-6-3-12-1zM16 8v19M19 16l2 2 4-5"/></svg>
        <div><h4>Theorem Proving</h4></div>
        </div>
        <ul>
        <li><span>LeanHardware</span><span class="rh-links"><a href="https://arxiv.org/abs/2612.05355" aria-label="LeanHardware, arXiv · Dec ’26">arXiv · Dec ’26</a></span></li>
        <li><span>CircuitProver</span><span class="rh-links"><a href="https://arxiv.org/abs/2607.27259" aria-label="CircuitProver, arXiv · Jul ’26">arXiv · Jul ’26</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 10 4v8q0 8-10 14Q6 23 6 15V7zM11 15l4 4 7-8"/></svg>
        <div><h4>Model Checking</h4></div>
        </div>
        <ul>
        <li><span>AssertLLM2</span><span class="rh-links"><a href="https://arxiv.org/abs/2605.27472" aria-label="AssertLLM2, ICCAD ’26">ICCAD ’26</a></span></li>
        <li><span>AssertLLM</span><span class="rh-links"><a href="https://arxiv.org/abs/2402.00386" aria-label="AssertLLM, ASPDAC ’25">ASPDAC ’25</a><a href="https://zhiyaoxie.com/files/ICCAD24_OpenLLM.pdf" aria-label="AssertLLM, ICCAD ’24">ICCAD ’24</a></span></li>
        <li><span>r-map</span><span class="rh-links"><a href="https://ieeexplore.ieee.org/abstract/document/10178019/" aria-label="r-map, TCAD ’23">TCAD ’23</a></span></li>
        <li><span>WASIM</span><span class="rh-links"><a href="https://link.springer.com/chapter/10.1007/978-3-031-30820-8_2" aria-label="WASIM, TACAS ’23">TACAS ’23</a></span></li>
        </ul>
        </div>
        <div class="rh-row">
        <div class="rh-topic">
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7h7a9 9 0 0 1 0 18H9zM3 11h6M3 21h6M25 16h5"/></svg>
        <div><h4>Functional Reasoning</h4></div>
        </div>
        <ul>
        <li><span>GenEDA</span><span class="rh-links"><a href="https://arxiv.org/abs/2504.09485" aria-label="GenEDA, ICCAD ’25">ICCAD ’25</a></span></li>
        <li><span>NetTAG</span><span class="rh-links"><a href="https://arxiv.org/abs/2504.09260" aria-label="NetTAG, DAC ’25">DAC ’25</a></span></li>
        <li><span>CircuitEncoder</span><span class="rh-links"><a href="https://dl.acm.org/doi/abs/10.1145/3658617.3697597" aria-label="CircuitEncoder, ASPDAC ’25">ASPDAC ’25</a></span></li>
        </ul>
        </div></div></div></div>
    design:
      columns: '1'
---
