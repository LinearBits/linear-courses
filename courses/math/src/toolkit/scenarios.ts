import type { CourseRealWorldScenario } from '@linearbits/plugin-sdk/course-toolkit';

export const realWorldScenarios: readonly CourseRealWorldScenario[] = [
    {
      id: 'scenario-autodiff-backprop',
      title: 'Reverse-Mode Automatic Differentiation (Backpropagation)',
      system: 'PyTorch / JAX Autograd Engine',
      domain: 'Deep Learning & Optimization',
      problem:
        'Training a transformer with 10⁹ weights requires exact partial derivatives ∂L/∂wᵢ of scalar loss L—finite differences would need 10⁹ forward passes per batch!',
      courseConcept: 'Multivariate Chain Rule & Local Derivative Rules',
      architectureMove:
        'Record forward elementary ops on a DAG tape, then sweep backward from scalar output L = 1 multiplying adjoints v̄ = Σ (∂u/∂v)·ū via local chain-rule pullbacks in one single backward pass.',
      metrics: ['1 forward + ~2× backward cost vs 10⁹ finite-diff passes', 'Exact float precision (no step-size h tuning)'],
      itemIds: ['ext-math-derivatives-rules', 'ext-math-derivatives-optimization'],
    },
    {
      id: 'scenario-pid-controller',
      title: 'PID Feedback Control Loops in Robotics & Cloud Autoscalers',
      system: 'Flight Attitude & Kubernetes HPA Control Loops',
      domain: 'Control Engineering & Distributed Systems',
      problem:
        'Proportional-only control u(t) = K_p·e(t) leaves steady-state droop under constant load and overshoots wildly when error drops fast.',
      courseConcept: 'Definite Integral Accumulation + Instantaneous Derivative Damping',
      architectureMove:
        'Combine Proportional error K_p·e(t), clamped Riemann Integral K_i·∫₀ᵗ e(τ)dτ to eliminate steady-state bias, and low-pass filtered Derivative K_d·de/dt to brake before overshooting target.',
      metrics: ['Zero steady-state offset via integral term', '>60% overshoot reduction via derivative braking'],
      itemIds: ['ext-math-derivatives-tangents', 'ext-math-integrals-fundamental-theorem'],
    },
    {
      id: 'scenario-symplectic-physics',
      title: 'Symplectic Semi-Implicit Euler & Verlet Integrators',
      system: 'MuJoCo / Box2D / Orbital Mechanics Simulators',
      domain: 'Physics Simulation & Game Engines',
      problem:
        'Naive forward Euler x_{n+1} = x_n + v_n·Δt, v_{n+1} = v_n + a(x_n)·Δt injects O(Δt) artificial energy every frame, making orbits spiral outward and springs explode.',
      courseConcept: 'Riemann / Taylor Time-Stepping & Truncation Order',
      architectureMove:
        'Update velocity first v_{n+1} = v_n + a(x_n)·Δt and advance position using the NEW velocity x_{n+1} = x_n + v_{n+1}·Δt (or Velocity Verlet O(Δt²)), preserving phase-space volume and bounding energy oscillation over millions of steps.',
      metrics: ['Bounded Hamiltonian energy over 10⁷ frames', 'O(Δt²) trajectory accuracy in Velocity Verlet'],
      itemIds: ['ext-math-integrals-riemann', 'ext-math-series-taylor'],
    },
    {
      id: 'scenario-quant-greeks-iv',
      title: 'Option Greeks Hedging & Implied Volatility Solvers',
      system: 'Low-Latency Options Risk & Pricing Engines',
      domain: 'Quantitative Finance',
      problem:
        'Market makers quote thousands of strikes per millisecond and must invert the Black-Scholes integral formula C(σ) = C_mkt for implied volatility σ while hedging curvature risk.',
      courseConcept: 'First/Second Derivatives (Delta, Gamma, Vega) + Newton-Raphson',
      architectureMove:
        'Compute analytical Delta ∂C/∂S, curvature Gamma ∂²C/∂S² (2nd-order Taylor portfolio P&L ≈ Δ·δS + ½Γ·δS²), and invert C(σ) − C_mkt = 0 in 3–4 safeguarded Newton steps using analytical Vega ∂C/∂σ.',
      metrics: ['3–4 Newton iterations to 10⁻¹² implied vol', '2nd-order Taylor Gamma hedge cuts jump P&L variance'],
      itemIds: ['ext-math-derivatives-optimization', 'ext-math-series-approximation'],
    },
    {
      id: 'scenario-libm-transcendentals',
      title: 'Hardware-Verified Transcendental Functions in libm',
      system: 'glibc / LLVM libc / fdlibm Math Kernels',
      domain: 'Systems Numerical Libraries',
      problem:
        'CPU instructions only add, subtract, multiply, and divide floats, yet math.exp(x) and math.cos(x) must return < 1 ULP error across the entire 64-bit float range in ~10 nanoseconds.',
      courseConcept: 'Range Reduction + Alternating Maclaurin / Minimax Remainder Bounds',
      architectureMove:
        'Split x = k·ln(2) + r with |r| ≤ ln(2)/2 (exponent bit shift 2ᵏ plus tiny core r), then evaluate a fixed-degree polynomial whose Lagrange/Leibniz remainder bound sits strictly below 0.5 ULP.',
      metrics: ['< 0.5–1.0 ULP guaranteed worst-case error', 'Zero loops: branchless Horner evaluation in ~12 cycles'],
      itemIds: ['ext-math-series-taylor', 'ext-math-series-alternating'],
    },
    {
      id: 'scenario-sdf-raymarching',
      title: 'GPU Signed-Distance Sphere Tracing & Surface Normals',
      system: 'Real-Time WebGPU / Fragment Shader Renderers',
      domain: 'Computer Graphics',
      problem:
        'Rendering procedural fractals and smooth CSG blends without triangle meshes requires intersecting 2 million camera rays with implicit surfaces f(p) = 0 at 60 FPS.',
      courseConcept: 'Implicit Level Surfaces, Lipschitz Bounds & Centered Finite-Difference Normals',
      architectureMove:
        'Advance each ray by the exact signed distance t ← t + sdf(ro + t·rd) (guaranteed non-penetrating because |∇sdf| = 1), then shade lighting with a 4-sample tetrahedral finite-difference gradient normal.',
      metrics: ['60+ FPS meshless implicit surface rendering', '4 SDF evaluations per pixel for O(h²) surface normal'],
      itemIds: ['ext-math-derivatives-implicit', 'ext-math-limits-squeeze'],
    },
  ];
