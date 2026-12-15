import type { Project } from './types'


export const projects: Project[] = [
  { id: 'L1-sized-rocket-build',
    slug: 'rocket-build',
    title: 'L1 Sized G-Class Motor Rocket',
    shortDescription:
      'Swamp Launch new member project to design, build, and launch an L1 sized rocket using a G-class motor.',
    category: 'aerospace-rocketry',
    status: 'in-progress',
    teamType: 'team',
    duration: 'Fall 2026 Semester',
    tools: ['OpenRocket', 'SolidWorks', 'Raspberry Pi', 'Python'],
    featured: true,
    isExample: true,
    thumbnail: 'images/nmli/paintedL1.jpeg',
    thumbnailAlt: 'painted L1 rocket',
    updates: [
  { date: 'Oct 12, 2026',
    title: 'OpenRocket design 1',
    description: 'First iteration of design in ORK, where we aimed for 2 cal stability and minimal mass. Our design follows L1 size constraints and features a G-class motor and custom fins.',
    image: {
      src: 'images/nmli/l1-rocket-update-10-12.png',
      alt: 'Design screenshot from OpenRocket including stability and mass data.',
      caption: 'Design screenshot from OpenRocket including stability and mass data.',
    },
  },
  { date: 'Oct 22, 2026',
    title: 'Part order',
    description: 'We finalized part order for the rocket, staying under a $200 budget. In addition to parts planned in ORK design, our PO includes an ESP-32 with a camera module for telemetry and video capture, a motor mount, and balsa wood to cut custome fins.',
  },
  { date: 'Nov 7, 2026',
    title: 'Avionics soldered and programmed',
    description: 'The avionics team completed the flight computer, and the camera module is fully functional. We plan to cut a hole for the camera mount to stick out of the body tube once the airframe parts are shipped and assembled.',
    image: {
      src: 'images/nmli/nmli-avionics-01.png',
      alt: 'Avionics components assembled for the rocket.',
      caption: 'Avionics components assembled for the rocket.',
    },
  },
  { date: 'Nov 20, 2026',
    title: 'Fins cut and assembled',
    description: 'We cut the fins from balso wood and used a stencil to map the fin location on the body tube, then cut slots with an X-Acto knife. We sanded the fins and then epoxied them along with the motor mount to the body tube.',
    image: {
      src: 'images/nmli/finsepoxied.jpeg',
      alt: 'Fins cut and assembled for the rocket.',
      caption: 'Fins cut and assembled for the rocket.',
    },
  },
  { date: 'Dec 4, 2026',
    title: 'Swapped out the nose cone',
    description: 'After considering where we\' put the avbay to have the camera module stick out and also protect it from the ejection charges of the motor, we decided to put it in the nose cone. Our current one couldnt house it so we printed a new one that is longer and is made of two parts: the actual nose cone shape that screws onto an eyebolt plate with the avionics mount and hole for the camera module. The new nose cone is made of PLA and significant longer and heavier, covering the additional weight we needed to add to match our ORK design.',
    image: {
      src: 'images/nmli/3dprintednosecone.jpeg',
      alt: 'New 3D-printed nose cone for the rocket.',
      caption: 'New 3D-printed nose cone for the rocket.',
    }, 
  },
  { date: 'Dec 11, 2026',
    title: 'Sanded, primed, and spray painted rocket',
    description: 'We sanded the rocket outside, particularly the epoxy on the fins, and sprayed it with two coats of primer. Then we sprayed red, white, and blue paint to resemble a rocket pop. Left it to dry outside overnight.',
    image: {
      src: 'images/nmli/paintedL1.jpeg',
      alt: 'Painted rocket.',
      caption: 'Sanded, primed, and spray painted rocket.',
    }, 
  },
],
  },
  { id: 'proj-autonomous-drone',
    slug: 'autonomous-drone',
    title: 'Autonomous Drone Platform',
    shortDescription:
      'Building a quadcopter and planning to implement autonomous GPS waypoint navigation.',
    category: 'autonomous',
    status: 'in-progress',
    teamType: 'individual',
    tools: ['ArduPilot', 'SolidWorks'],
    featured: true,
    isExample: true,
    thumbnail: 'images/drone/esc-installation.jpg',
    thumbnailAlt: 'Drone frame with motors and ESCs installed.',
updates: [
  {
    date: 'Aug 21, 2026',
    title: 'Drone frame assembled and motors installed',
    description: 'Assembled the F450 drone frame kit and screwed in 1400kv brushless motors.',
    image: {
      src: 'images/drone/drone-frame-and-motors.jpg',
      alt: 'Drone frame and motors assembled.',
      caption: 'Drone frame and motors assembled.',
    },
  },
  {
    date: 'Sep 3, 2026',
    title: 'ESCs installed',
    description: '40A speed controllers and SpeedyBee F405 Wing Mini flight controller shipped from AliExpress. One of the ESCs was missing so waiting for a replacement before tying them down and adding the power distribution board.',
    image: {
      src: 'images/drone/esc-installation.jpg',
      alt: 'ESCs installed.',
      caption: 'ESCs installed.',
    },
  },
],    
  },
  { id: 'proj-airfoil-cfd',
    slug: 'airfoil-cfd-investigation',
    title: 'Front Wing Airfoil CFD Simulation',
    shortDescription:
      'Gator Motorsports Aerodynamics Team new member project to design a front wing and run a CFD simulation to assess its performance. ',
    category: 'aero-cfd',
    status: 'in-progress',
    tools: ['SolidWorks', 'STAR-CCM+'],
    teamType: 'individual',
    featured: true,
    thumbnail: 'images/aero_newmember/pressure_frontwing.png',
    thumbnailAlt: 'Pressure distribution on front wing airfoil',
    isExample: true,

    objectives: [
      'Determine how changing airfoil geometry affects pressure distribution',
      'Examine how angle of attack influences lift and drag',
    ],
    constraints: ['[Add constraints: geometry, computational resources, operating conditions]'],

    // Standard, textbook relationships. Keep the ones this project really uses.
    theory: {
      intro: '[Add a short note on which relationships apply to your analysis]',
      equations: [
        {
          label: 'Continuity (incompressible flow)',
          latex: '\\nabla \\cdot \\mathbf{u} = 0',
          note: 'Mass conservation for a fluid of constant density.',
        },
        {
          label: 'Momentum (incompressible Navier-Stokes)',
          latex:
            '\\rho\\left(\\frac{\\partial \\mathbf{u}}{\\partial t} + \\mathbf{u}\\cdot\\nabla\\mathbf{u}\\right) = -\\nabla p + \\mu\\nabla^{2}\\mathbf{u} + \\mathbf{f}',
        },
        {
          label: 'Reynolds number',
          latex: 'Re = \\frac{\\rho V c}{\\mu}',
          note: 'Ratio of inertial to viscous forces; c is a characteristic length such as the chord.',
        },
        {
          label: 'Pressure coefficient',
          latex: 'C_p = \\frac{p - p_\\infty}{\\tfrac{1}{2}\\rho V_\\infty^{2}}',
        },
        {
          label: 'Section lift coefficient',
          latex: 'c_l = \\frac{l}{\\tfrac{1}{2}\\rho V_\\infty^{2} c}',
          note: 'l is the lift per unit span.',
        },
        {
          label: 'Section drag coefficient',
          latex: 'c_d = \\frac{d}{\\tfrac{1}{2}\\rho V_\\infty^{2} c}',
          note: 'd is the drag per unit span.',
        },
      ],
      assumptions: ['[Add the assumptions for your chosen flow conditions]'],
    },

    // These describe the INTENDED approach, so the page labels them "Planned workflow".
    methodology: [
      { title: 'Research', description: 'Review published airfoil data and choose a reference case to compare against.' },
      { title: 'Geometry', description: 'Define the airfoil geometry in CAD.' },
      { title: 'Analytical estimate', description: 'Estimate lift and drag behavior from theory before running any simulation.' },
      { title: 'Simulation setup', description: 'Set up the computational domain, mesh, and boundary conditions.' },
      { title: 'Verification', description: 'Check mesh sensitivity and compare against the reference data.' },
      { title: 'Documentation', description: 'Record assumptions, results, and limitations.' },
    ],

    // Only 'planned' until the check has actually been done.
    validation: [
      { method: 'Hand calculation or analytical estimate', status: 'planned' },
      { method: 'Mesh-independence study', status: 'planned' },
      { method: 'Comparison with published benchmark data', status: 'planned' },
    ],

    // Example entries that only show in development. Replace with real ones.
    images: [
      {
        src: 'images/placeholder-figure.svg',
        alt: 'Placeholder figure',
        caption: '[Replace with a real geometry, mesh, or contour image. Explain what it shows and why it matters.]',
        placeholder: true,
      },
      {
        src: 'images/placeholder-figure.svg',
        alt: 'Placeholder figure',
        caption: '[Add a second image, for example a pressure plot or a free-body diagram.]',
        placeholder: true,
      },
    ],
    results: [
      {
        title: '[Add result title]',
        kind: 'simulation',
        description: '[Insert verified simulation result]',
        table: {
          headers: ['Case', 'Metric', 'Value'],
          rows: [['[Case]', '[Metric]', '[Value]']],
        },
        significance: '[Explain why this result matters]',
        placeholder: true,
      },
    ],

    links: [{ label: 'GitHub repository', url: '[Link GitHub repository]' }],
  },
  { id: 'proj-analysis-tool',
    slug: 'engineering-analysis-tool',
    title: 'Engineering Analysis Tool',
    shortDescription:
      'Planned small software tool that automates part of an engineering workflow, such as a Reynolds number and flow-regime calculator.',
    category: 'software-tools',
    status: 'planned',
    tools: [],
    featured: true,
    isExample: true,
  },
  
]
