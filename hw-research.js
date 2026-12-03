/* Hardware teardown research: two documents supplied on 2026-12-03 (a 14-layer PDF teardown and a pasted "mine to Claude" research note),
   checked where possible. Every item carries an evidence status:
     S  sourced: a page that was opened and supports it (accessed 2026-12-03)
     D  document claim, not verified
     G  general engineering knowledge, not verified (this site's own wording)
     X  disputed or looks wrong (the reason is given)
   Company names in the documents are NOT evidence of a relationship with Anthropic, and none of them is added to the network graph. */
(function(root){
  const ACCESSED='2026-12-03';
  const STATUS={S:'sourced',D:'document claim, not verified',G:'general engineering knowledge, not verified',X:'disputed or looks wrong'};
  const SOURCES={
    a50:['Anthropic: $50 billion investment in American AI infrastructure','https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure'],
    aAws:['Anthropic: Amazon compute expansion (20 April 2026)','https://www.anthropic.com/news/anthropic-amazon-compute'],
    aTpu:['Anthropic: expanding use of Google Cloud TPUs (23 October 2025)','https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services'],
    aBc:['Anthropic: Google and Broadcom compute partnership','https://www.anthropic.com/news/google-broadcom-partnership-compute'],
    aMs:['Anthropic: Microsoft and NVIDIA partnerships (18 November 2025)','https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships'],
    aSx:['Anthropic: higher limits and SpaceX compute (6 May 2026)','https://www.anthropic.com/news/higher-limits-spacex'],
    rain:['Amazon: Project Rainier','https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster'],
    mlq:['MLQ: Anthropic compute commitments in the amended S-1 (press)','https://mlq.ai/news/anthropics-compute-bill-901-billion-of-cloud-chip-and-data-center-commitments-against-an-81-billion-run-rate/'],
    lev:['Leverage Shares: IPO note citing a gigawatt split (secondary)','https://leverageshares.com/us/insights/anthropic-ipo-is-six-times-oversubscribed-despite-nvidia-crisis/'],
    asml:['ASML: light and lasers','https://www.asml.com/en/technology/lithography-principles/light-and-lasers'],
    zeiss:['ZEISS SMT: EUV lithography','https://www.zeiss.com/semiconductor-manufacturing-technology/inspiring-technology/euv-lithography.html'],
    nv:['NVIDIA: GB200 NVL72','https://www.nvidia.com/en-us/data-center/gb200-nvl72/'],
    abf:['TrendForce: Ajinomoto ABF expansion (press, 1 April 2025)','https://www.trendforce.com/news/2025/04/01/news-japanese-firm-ajinomoto-to-invest-jpy-25-billion-by-2030-to-expand-abf-production/'],
    cowos:['Tom\'s Hardware: TSMC CoWoS roadmap (press)','https://www.tomshardware.com/tech-industry/semiconductors/tsmcs-details-next-gen-cowos-roadmap-over-14-reticle-packages-and-48x-leap-in-compute-power-expected-by-2029-massive-size-enables-24-hbm5e-stacks-and-additional-memory-bandwidth-jump'],
    ree:['Wikipedia: rare-earth element (first part of the article)','https://en.wikipedia.org/wiki/Rare-earth_element'],
    hamr:['Wikipedia: heat-assisted magnetic recording','https://en.wikipedia.org/wiki/Heat-assisted_magnetic_recording'],
    gb300:['NVIDIA blog: Claude on GB300 in Azure (29 June 2026)','https://blogs.nvidia.com/blog/anthropic-nvidia-gb300-blackwell-ultra-microsoft-azure/'],
    n7:['Wikipedia: 7 nm process','https://en.wikipedia.org/wiki/7_nm_process']
  };
  const c=(s,text,src,note)=>({s,text,src:src||null,note:note||''});

  /* claims about Anthropic's demand side */
  const DEMAND=[
    c('S','AWS: more than $100 billion committed over ten years, for up to 5 GW; Trainium2 to Trainium4 plus Graviton; over one million Trainium2 chips in use; AWS is named the primary training and cloud provider.','aAws'),
    c('S','Google Cloud: up to one million TPUs and well over a gigawatt expected online in 2026. The post names Ironwood.','aTpu'),
    c('S','Google and Broadcom: multiple gigawatts of next-generation TPU capacity expected from 2027, mostly sited in the United States.','aBc'),
    c('D','Google TPUs are co-designed with Broadcom.',null,'The announcement opened here does not say "co-designed".'),
    c('S','Microsoft: Anthropic committed to buy $30 billion of Azure compute and to contract up to 1 GW more, starting on NVIDIA Grace Blackwell and Vera Rubin. NVIDIA is to invest up to $10 billion and Microsoft up to $5 billion.','aMs'),
    c('S','Fluidstack: a $50 billion investment in data centres in Texas and New York, with more sites planned, coming online during 2026.','a50'),
    c('S','SpaceX: Colossus 1 capacity of more than 300 MW and over 220,000 NVIDIA GPUs.','aSx'),
    c('S','Project Rainier: nearly half a million Trainium2 chips, across several US data centres including St. Joseph County, Indiana.','rain'),
    c('S','Amended S-1 of 10 November 2026 (as reported): $900.9 billion of commitments. Named deals: Google at least $121.3bn; SpaceXAI up to $120.5bn (cancellable on 90 days\' notice from early 2027); Amazon at least $110bn; Microsoft at least $47.2bn. The named deals do not reconcile to the total.','mlq','Press report of the filing; the filing itself was too large to open.'),
    c('X','"Cloud and data-centre commitments total $895.4bn, including $44.9bn to Microsoft" (PDF).','mlq','Superseded. $895.4bn was the 2 November amendment; the 10 November amendment says $900.9bn and raises Microsoft\'s minimum to $47.2bn.'),
    c('X','"Anthropic\'s S-1 reports about 11 GW: Nvidia 4.7 GW, Google TPU 4.5 GW, Trainium 1.2 GW, AMD 0.8 GW" (PDF).','lev','No source opened shows the filing stating this split. The note found cites a third-party article and gives only the total, Nvidia and Google figures. Treat it as an estimate, not a disclosure.'),
    c('X','"Microsoft Azure and Fluidstack: dedicated NVIDIA clusters, including custom $50bn US build-outs in Texas and New York" (pasted note).','a50','The $50 billion is Fluidstack only. Microsoft is not mentioned in that announcement; its deal is a separate $30 billion Azure commitment.'),
    c('X','"A proprietary workload scheduler routes training and Claude inference across whichever hardware has the lowest cost per token" (pasted note).','aBc','No source found for such a scheduler. Anthropic says only that it uses Trainium, TPUs and NVIDIA GPUs and matches workloads to suitable chips.'),
    c('X','"Google TPU v5p" as a Claude platform (pasted note).','aTpu','The Google announcement opened names Ironwood and does not mention v5p. No source for v5p was found.'),
    c('S','NVIDIA states that Claude in Microsoft Foundry on Azure runs on NVIDIA GB300 NVL72 systems.','gb300','A supplier\'s own statement.'),
    c('D','Anthropic trains and serves Claude on NVIDIA B200 and GB200 (pasted note).','aMs','No source found that names B200 or GB200 for Anthropic. Documented: "Grace Blackwell and Vera Rubin" on Azure (generation not specified) and GB300 NVL72 on Azure.')
  ];

  /* the pasted table: [n, name, output, materials, suppliers named by the document, chain14 layers it maps to] */
  const L=(n,name,out,mat,sup,map)=>({n,name,out,mat,sup,map,s:'D'});
  const LAYERS=[
    L(1,'Raw earth extraction','Unrefined ores, brine, atmospheric gases','Quartzite (SiO2), cassiterite (tin ore), bauxite (gallium by-product), sphalerite (germanium by-product), bastnäsite and monazite (rare earths), scheelite (tungsten), copper porphyry, iron ore, air (neon, argon, nitrogen)','China (refining), Australia, Chile, DR Congo, US, Ukraine and Texas (neon)',[1]),
    L(2,'Chemical and metallurgical refining','Electronic-grade feedstocks','11N polysilicon, 99.999% tin, WF6, GeH4, GaN precursors, rare-earth oxides, photoresists, CMP slurries (CeO2, SiO2)','Wacker Chemie, Hemlock, Tokuyama, JSR, Tokyo Ohka Kogyo, Linde',[2]),
    L(3,'Ingot and blank substrate production','300 mm silicon wafers and mask blanks','Czochralski silicon, ultra-low-expansion glass blanks, fibreglass and epoxy prepreg','Shin-Etsu, SUMCO, Siltronic, Corning, AGC',[3]),
    L(4,'EDA software and silicon IP','Design files (RTL and GDSII layouts)','Engineers, physics solvers, AI verification tools, licensed interface IP (SerDes, HBM PHY)','Synopsys, Cadence, Siemens EDA, Arm',[5]),
    L(5,'Fabless accelerator architecture','Custom AI chip designs','Tensor cores, systolic arrays, NeuronCores, chip-to-chip interconnects','NVIDIA, Google (TPU), Amazon (Trainium)',[6]),
    L(6,'Wafer handling and fab robotics','Clean wafer transport','Anodised aluminium, silicon carbide and alumina end-effectors, polycarbonate FOUPs, NdFeB servo magnets','Brooks Automation, Rorze, Daifuku, Miraial',[4]),
    L(7,'Lithography and wafer fab equipment','Scanners, etchers, deposition chambers','Molten tin, Mo/Si mirrors, CO2 laser optics, glass-ceramics, NdFeB linear motors','ASML, Carl Zeiss SMT, Applied Materials, Lam Research, Tokyo Electron',[4]),
    L(8,'Front-end wafer fabrication','Processed logic and DRAM wafers','Hafnium oxide dielectrics, cobalt and tungsten contacts, copper wiring, tantalum nitride barriers','TSMC, Samsung Foundry',[7]),
    L(9,'HBM memory stack fabrication','8 to 16 high memory stacks','Thinned DRAM dies, copper through-silicon vias, tin-silver microbumps, underfill','SK hynix, Micron, Samsung',[8]),
    L(10,'Advanced packaging and substrates','2.5D and 3D CoWoS packages','Silicon interposers, Ajinomoto build-up film (ABF), copper redistribution layers, BT cores','TSMC, ASE, Unimicron, Ibiden, Shinko',[9]),
    L(11,'Accelerator modules and compute trays','Modules and server blades','High-layer-count circuit boards, copper cold plates, gold-plated connectors, GaN and silicon power stages','Foxconn, Quanta, Wiwynn, Celestica',[9,10]),
    L(12,'Server racks and scale-up fabrics','Liquid-cooled AI racks','Steel frames, silver-plated copper busbars, copper backplane cables, liquid manifolds, indium phosphide optics','Supermicro, Dell, HPE, Amphenol, Coherent',[10]),
    L(13,'Data centre power and thermal','Substation-to-rack power and cooling','Silicon-steel transformers, copper windings, batteries, glycol and water coolant, diesel generators','Vertiv, Schneider Electric, Eaton, Caterpillar',[11]),
    L(14,'Cloud orchestration and foundation models','Compute pools, training clusters, Claude API','AWS Neuron SDK, XLA and JAX, CUDA, PyTorch, schedulers, model weights','AWS, Google Cloud, Microsoft Azure, Fluidstack, Anthropic',[12,13])
  ];
  /* the PDF's own 14 layers: [n, name, what it is made of, role, chain14 layers] */
  const P=(n,name,mat,role,map)=>({n,name,mat,role,map,s:'D'});
  const PDF=[
    P(1,'Raw materials','Quartz sand, gallium, tin, copper, gold, cobalt, tungsten, tantalum, neodymium and dysprosium, helium, neon','Feeds everything below',[1]),
    P(2,'Wafers','Polysilicon, Czochralski ingot, sliced and polished 300 mm wafer (Shin-Etsu, SUMCO)','Base for transistors',[3]),
    P(3,'Fab chemicals and gases','Photoresist, CMP slurry, NF3, WF6, hydrogen, ultra-pure water','Pattern, etch, flatten',[2]),
    P(4,'EDA software','Synopsys, Cadence, Siemens EDA','Turns a design into masks',[5]),
    P(5,'Design talent and IP','Architects, verification engineers, licensed IP','Defines the chip',[6]),
    P(6,'EUV scanner','See the scanner teardown','Prints the finest features',[4]),
    P(7,'Other fab tools','Deposition, etch, implant, polishing, metrology, wafer robots','Builds the transistor stack',[4]),
    P(8,'Wafer fabrication','Silicon transistors, copper or ruthenium and cobalt wiring, tungsten contacts, hafnium oxide gates','Makes dies',[7]),
    P(9,'HBM stacks','DRAM dies, copper vias, tin-silver bumps, underfill, base logic die','Memory bandwidth',[8]),
    P(10,'Substrate and interposer','Silicon interposer (CoWoS), ABF film on glass-fibre cores, copper (Ibiden, Unimicron, Shinko, AT&S)','Links chip and memory to the board',[9]),
    P(11,'AI accelerator','Compute dies, HBM, interposer, substrate, lid with indium or graphite interface, copper spreader','The TPU, Trainium or GPU part',[9]),
    P(12,'Server and rack','Circuit boards, heat sinks and cold plates, busbars, steel chassis, optical transceivers, fan magnets','Integrates chips',[10]),
    P(13,'Data centre power and cooling','Grid, gas turbines, transformers, switchgear, batteries, chillers, cooling towers','Gigawatts of power',[11]),
    P(14,'Cloud platforms','AWS, Google Cloud, Azure, Fluidstack, Nscale, Lambda; orchestration software','Delivers compute',[12])
  ];

  /* iron, rare earths and other critical elements: [element, what, where used, why, status, source, note] */
  const E=(el,what,where,why,s,src,note)=>({el,what,where,why,s,src:src||null,note:note||''});
  const ELEMENTS=[
    E('Iron: electrical steel','Iron with a few percent silicon, grain-oriented','Data centre transformers','Carries magnetic flux with low energy loss','G'),
    E('Iron: structural','Carbon steel and cast iron','Rack frames, chassis, backup generator engine blocks','Strength at low cost','G'),
    E('Iron: HAMR disk media (FePt)','Iron-platinum recording layer','Heat-assisted hard drives','Stays stable at very small bit sizes; a laser heats the spot to write it','S','hamr','Applies to HAMR drives only.'),
    E('Hard-disk platters in general','The pasted note says storage drives use FePt; the PDF says cobalt-platinum','Nearline hard drives','Magnetic storage of bulk data','X','hamr','Only HAMR drives use FePt. Which media Anthropic\'s storage uses is not known; no Anthropic hard-drive dependency is sourced.'),
    E('Neodymium, praseodymium, dysprosium, terbium','Rare earths alloyed into NdFeB permanent magnets; dysprosium and terbium are additives','Magnets in motors, fans, disk actuators; the documents also name scanner stages and wafer robots','Very strong magnets; the additives help them hold at temperature','S','ree','The magnet chemistry is sourced. The specific uses in scanners and robots are document claims.'),
    E('Cerium','Rare earth, used as ceria abrasive','Polishing slurry that flattens wafers (CMP)','Polishes oxide layers very flat','S','ree','The source lists cerium as a polishing powder; wafer CMP use is a document claim.'),
    E('Hafnium','A transition metal, chemically close to zirconium. Not a rare earth','Hafnium oxide gate insulator in transistors','Lets the insulator be physically thicker, cutting leakage','X','ree','The pasted note files it with the rare earths ("closely paired with REEs"). It is not one. The transistor use is general knowledge.'),
    E('Lanthanum and yttrium','Rare earths','Yttrium oxide coatings inside plasma etch chambers','Resists fluorine plasma','D'),
    E('Gallium','By-product metal','GaN power devices in server power supplies','Efficient power conversion','D'),
    E('Germanium','By-product metal','SiGe transistor channels; infrared optics','Carries charge faster; transmits infrared','D'),
    E('Indium','By-product metal','Indium phosphide lasers in optical transceivers; thermal interface solder','Makes the light that links racks','D'),
    E('Tin','Base metal','EUV light source droplets; solder bumps','Its plasma emits 13.5 nm light; low-melting solder','S','asml','The EUV droplet use is sourced; the solder use is general knowledge.'),
    E('Tungsten','Refractory metal','Contact plugs between transistors and first wiring','Resists electromigration','D'),
    E('Neon','Noble gas','Buffer gas in ArF excimer lasers (193 nm lithography)','Carries the discharge; most of the gas mix','D',null,'A search summary gave 95 to 98 percent of the mix; no page was opened.'),
    E('Copper, gold, cobalt, tantalum','Conductors and barriers','Wiring, busbars, cold plates, contacts, diffusion barriers','Conducts current and heat; stops metals migrating','G'),
    E('High-purity quartz','Very pure silica','Crucibles for growing silicon ingots','Does not contaminate molten silicon','G')
  ];

  /* wafer handling robotics: [subsystem, parts and materials, why] */
  const R=(sub,mat,why)=>({sub,mat,why,s:'D'});
  const ROBOTICS=[
    R('FOUP (sealed wafer pod)','Polycarbonate or PEEK body doped with carbon nanotubes; PFA/PTFE slots for 25 wafers; perfluoroelastomer door seal','Keeps 300 mm wafers in a clean, dry nitrogen environment'),
    R('OHT (overhead hoist transport)','6061-T6 aluminium rails, linear motors, Kevlar-reinforced belts','Moves pods between tools along the ceiling'),
    R('EFEM and atmospheric robot','Aluminium or carbon-fibre arm; alumina or silicon-carbide end-effector touching only the wafer edge; fan filter unit with ULPA filters','Moves wafers from pod to tool without particles'),
    R('Vacuum transfer robot','Ferrofluid rotary feedthroughs held by NdFeB magnets; silicon-nitride ball bearings with tungsten disulfide dry lubricant','Works in high vacuum without grease that would contaminate optics')
  ];

  /* EUV scanner: five modules plus the drive laser, then the component table */
  const EUV_MODULES=[
    ['Drive laser (below the floor)','CO2 laser amplifier chain that fires at the tin droplets','D'],
    ['1. Source vessel','Droplet generator, plasma point, collector mirror and tin catcher','D'],
    ['2. Illuminator','Facet mirrors that shape the light onto the mask','D'],
    ['3. Reticle (mask) stage','Electrostatic chuck, reflective mask and pellicle, magnetically levitated motors','D'],
    ['4. Projection optics box','Mirror column that images the mask, reduced, onto the wafer; metrology frame','D'],
    ['5. Dual wafer stage','Two chucks: one measures while the other exposes; planar magnet motor','D']
  ];
  const EUV=[
    ['Drive laser','Optical benches joined by beam pipes','CO2 gas, zinc selenide windows, diamond-turned copper mirrors','10.6 µm pulses, over 30 kW average','D','The window material is unconfirmed: a search suggested diamond windows are used at high power.'],
    ['Light source','Vacuum chamber about 2.5 m across','Stainless steel, molybdenum liners, molten tin','Droplets about 25 µm across, 70 m/s, 50,000 times a second; a pre-pulse flattens each, a main pulse makes plasma emitting 13.5 nm light','S','Droplet size, speed, rate and the two pulses are sourced (ASML). Chamber size, materials and the 220,000 K plasma figure are document claims.','asml'],
    ['Collector mirror','Concave shell about 650 mm','Mo/Si bilayers with ruthenium cap','Reflects about 70% by interference','D','Size and layer thicknesses not verified.'],
    ['Mirror coatings','All EUV mirrors','Alternating molybdenum and silicon, up to 100 layers','Reflects as much as 70% of the light','S','ZEISS.','zeiss'],
    ['Projection optics','6 mirrors (0.33 NA) or 8 (0.55 NA)','ULE or Zerodur glass-ceramic, Mo/Si coatings, Invar frame','Reduces the mask pattern 4 times','D','Mirror counts and roughness not verified.'],
    ['Reticle and stage','152 mm square plate, mounted face down','ULE glass, Mo/Si reflector, tantalum-based absorber, pellicle','Held electrostatically because vacuum suction cannot work in vacuum','D',''],
    ['Wafer stage','Two chucks over a magnet grid','Silicon carbide or Zerodur tables, NdFeB magnet arrays, copper coils','Positions the wafer to nanometres','D',''],
    ['Overlay accuracy','NXE:3800E / EXE:5000','','"Below 1.1 nm"','X','1.1 nm is quoted for the older NXE:3600D; search summaries of ASML material give 0.9 nm for the 3800E. No specification page showing a number could be opened.'],
    ['Whole machine','About 13 m x 6 m x 5 m','Steel and granite frame','Weight: "150+ tonnes" (PDF) or "about 180 tonnes" (pasted note)','X','The two documents disagree and neither figure was verified.']
  ];

  /* package stack-up, bottom to top */
  const STACK=[
    ['1. Organic package substrate','BT resin core with glass fibre; 8 to 12 ABF build-up layers each side (epoxy resin with silica particles); copper traces and microvias; tin-silver-copper solder balls','Carries power and signals to the board; silica keeps thermal expansion close to silicon','D','Ibiden, Unimicron'],
    ['2. Silicon interposer (CoWoS-S or -L)','Thinned silicon with copper redistribution layers and through-silicon vias; CoWoS-L embeds small silicon bridges','Wires far finer than an organic board can carry join the compute die to memory','D','TSMC'],
    ['3. Compute dies','300 mm silicon; FinFET or nanosheet transistors with hafnium oxide gates; cobalt and tungsten contacts; many copper wiring layers','Does the arithmetic','D','TSMC'],
    ['4. HBM stacks','Logic base die; 8 to 16 DRAM dies thinned to tens of micrometres; copper vias; microbumps or hybrid bonding; underfill','Feeds the compute die with data','D','SK hynix, Samsung, Micron'],
    ['5. Thermal interface, lid and stiffener','Indium-silver solder or liquid metal; nickel-plated copper lid or ring','Moves heat out and stops the package warping','D','not named']
  ];
  const KEYCLAIMS=[
    c('S','Ajinomoto holds more than 95% of ABF supply for GPU and CPU substrates (the PDF says more than 90%).','abf','Press figure; measurement date not given.'),
    c('S','TSMC CoWoS roadmap: up to 12 HBM stacks now, 20 in 2028 and up to 24 in 2029.','cowos','Press coverage of the roadmap.'),
    c('X','"Features below 13 nm require 13.5 nm light."','n7','Wrong as worded. TSMC\'s first 7 nm node was made without EUV, using deep-ultraviolet immersion with multiple patterning. EUV makes fine features with far fewer exposures; the wavelength is not a hard lower limit on feature size, and node names are not feature sizes.')
  ];

  /* rack and data centre hardware: [level, component, materials, role, status, note] */
  const RACK=[
    ['Rack system','NVIDIA GB200 NVL72','','72 Blackwell GPUs and 36 Grace CPUs, liquid cooled, 130 TB/s NVLink','S','NVIDIA. A product page, not evidence of what Anthropic has installed.','nv'],
    ['Rack system','Rack power','','"120 to 135 kW"','D','No source opened gives the figure.'],
    ['Compute tray','Motherboard / baseboard','18 to 24 layer low-loss circuit board, copper planes, gold-finish pads','Routes data and 48 to 54 V power','D',''],
    ['Compute tray','Cold plates','Copper micro-fins, stainless covers, EPDM seals','Takes most of the heat off the chips','D',''],
    ['Rack scale-up','Copper backplane','Silver-plated copper twin-axial pairs, fluoropolymer insulation','Links all GPUs without converting to light','D',''],
    ['Rack power','Power shelves and busbars','GaN and SiC rectifiers, plated copper bars','Converts mains AC to low-voltage DC','D',''],
    ['Rack cooling','Manifolds and quick disconnects','Stainless steel, brass; propylene glycol and deionised water','Spreads coolant to each tray','D',''],
    ['Facility hall','Coolant distribution unit','Stainless plate heat exchangers, pumps','Separates rack coolant from facility water','D',''],
    ['Facility grid','Substation, UPS, generators','Silicon-steel transformers, aluminium or copper feeders, lithium iron phosphate batteries, diesel engines','Steps utility voltage down and rides through outages','D','']
  ];

  /* The three "engines": one per schematic 3D model. Parts are in the same order as the model's key.
     These are three pieces of the industry's hardware. No source says that all of them are what runs Claude. */
  const VIDEO={url:'https://www.youtube.com/watch?v=m9KxvGsanYM',title:'The Insane Engineering Behind ASML\'s EUV Light Source (In 3d)',by:'42 Index'};
  const q=(text,s,note,src)=>({text,s,note:note||'',src:src||null});
  const ENGINES=[
    {id:'euv',model:'euv',name:'Engine 1: ASML EUV scanner',link:'Makes the finest layers of leading-edge chips. No source ties a particular scanner to Anthropic.',parts:[
      q('CO2 drive laser in the sub-fab, firing into the source vessel','D'),
      q('Source vessel: tin droplet generator, two laser pulses, collector mirror','S','Droplets about 25 µm, 70 m/s, 50,000 a second and the two pulses are sourced; the collector details are not.','asml'),
      q('Illuminator: facet mirrors shaping the light onto the mask','D'),
      q('Reticle stage: mask held face down on an electrostatic chuck, with a pellicle','D'),
      q('Projection optics box (ZEISS): mirrors imaging the mask onto the wafer','S','ZEISS describes its multilayer mirrors and projection optics; mirror counts are not verified.','zeiss'),
      q('Dual magnetically levitated wafer stage: one measures while one exposes','D'),
      q('Light path from source to wafer','G'),
      q('Wafer being printed','G')]},
    {id:'package',model:'package',name:'Engine 2: CoWoS accelerator package with HBM3E',link:'The kind of package inside AI accelerators. The documents do not show which exact package runs Claude.',parts:[
      q('Logic dies, TSMC N3P or N4P','D','Which process node any Anthropic accelerator uses is not sourced here.'),
      q('HBM3E memory stacks beside the logic','D','The 3D model draws eight; real counts vary.'),
      q('Silicon interposer, CoWoS-S or CoWoS-L, with redistribution layers and through-silicon vias','D'),
      q('ABF organic substrate with a BT core','D'),
      q('SAC305 (tin-silver-copper) solder balls to the board','D'),
      q('Stiffener ring','D'),
      q('Copper lid over an indium-silver thermal interface (TIM1)','D')]},
    {id:'nvl72',model:'nvl72',name:'Engine 3: NVIDIA GB200 NVL72 rack',link:'Anthropic is documented using NVIDIA Grace Blackwell (generation unspecified) and GB300 NVL72 on Azure. No source was found that it uses GB200 NVL72.',parts:[
      q('18 compute trays (72 Blackwell GPUs, 36 Grace CPUs)','S','GPU and CPU counts are on NVIDIA\'s page; the 18-tray count is a document claim.','nv'),
      q('9 NVLink switch trays','D'),
      q('Cold plates on the chips','D','NVIDIA states the rack is liquid cooled; the plate design is not sourced.'),
      q('Copper twinax NVLink cable cartridge (130 TB/s across the rack)','S','The bandwidth is on NVIDIA\'s page; the cartridge construction is a document claim.','nv'),
      q('Coolant manifolds and quick disconnects','D'),
      q('Propylene glycol and water coolant loop','D'),
      q('Coolant distribution unit (CDU)','D'),
      q('GaN and SiC power shelves','D'),
      q('Copper busbars','D')]}
  ];

  /* materials for the part detail panel: [product id, part-name pattern, text, status] */
  const PART=[
    ['package',/Logic die/i,'Silicon with hafnium oxide gate insulator, cobalt and tungsten contacts, copper wiring','D'],
    ['package',/HBM/i,'Thinned DRAM dies, copper through-silicon vias, tin-silver or copper-tin microbumps, epoxy-silica underfill','D'],
    ['package',/interposer/i,'Thinned silicon, copper redistribution layers and through-silicon vias','D'],
    ['package',/Organic substrate/i,'BT resin core with glass fibre, ABF build-up film, copper traces','D'],
    ['package',/Solder balls/i,'Tin-silver-copper alloy (SAC305)','D'],
    ['package',/Heat spreader/i,'Nickel-plated copper lid; indium-silver or liquid-metal interface underneath','D'],
    ['package',/Stiffener/i,'Nickel-plated copper ring attached with silicone adhesive','D'],
    ['hbm',/DRAM/i,'DRAM dies thinned to 30 to 50 µm; zirconium and aluminium oxide capacitor stacks','D'],
    ['hbm',/vias/i,'Electroplated copper','D'],
    ['hbm',/Base/i,'Logic die made on a foundry process, holding memory interface and test circuits','D'],
    ['substrate',/ABF/i,'Epoxy and cyanate-ester resin with about 60 to 75% silica by weight','D'],
    ['substrate',/core/i,'Bismaleimide-triazine resin with woven low-expansion glass fibre','D'],
    ['substrate',/Copper/i,'Electroplated copper traces and microvias','D'],
    ['euv',/Drive laser/i,'CO2 gas, zinc selenide windows (disputed), copper mirrors','D'],
    ['euv',/Source vessel/i,'Stainless steel, molybdenum liners, molten tin','D'],
    ['euv',/Illuminator/i,'Molybdenum/silicon multilayer mirrors','S'],
    ['euv',/Reticle/i,'Low-expansion glass, Mo/Si reflector, tantalum-based absorber','D'],
    ['euv',/Projection/i,'Glass-ceramic substrates, Mo/Si multilayers, Invar frame','D'],
    ['euv',/wafer stage/i,'Silicon carbide or Zerodur tables, NdFeB magnets, copper coils','D']
  ];
  const partMaterials=(pid,label)=>PART.filter(r=>r[0]===pid&&r[1].test(label)).map(r=>({text:r[2],status:STATUS[r[3]],s:r[3]}));

  /* ---- page section ---- */
  const e=s=>String(s==null?'':s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
  const tag=s=>`<span class="hwr-st hwr-${s}">${e(STATUS[s])}</span>`;
  const link=k=>k&&SOURCES[k]?` <a href="${e(SOURCES[k][1])}" target="_blank" rel="noopener">${e(SOURCES[k][0])}</a> <small>(accessed ${ACCESSED})</small>`:'';
  const table=(head,rows)=>`<div class="hwr-wrap"><table class="hwr-t"><thead><tr>${head.map(h=>`<th>${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const claimList=list=>`<ul class="hwr-claims">${list.map(x=>`<li>${tag(x.s)} ${e(x.text)}${x.note?`<br><small>${x.s==='X'?'Why: ':''}${e(x.note)}</small>`:''}${link(x.src)}</li>`).join('')}</ul>`;
  const VIEWS=[['hw','Hardware teardown layers (mine to Claude)'],['site','The site\'s 14 layers'],['pdf','PDF teardown layers']];
  function viewHtml(view,chain){
    const nm=ns=>ns.map(n=>{ const l=chain.find(x=>x.n===n); return l?`${n}. ${e(l.name)}`:String(n); }).join('; ');
    if(view==='site') return table(['Site layer','Description','Hardware teardown layers that map here','PDF layers that map here'],chain.map(l=>[`<b>${l.n}. ${e(l.name)}</b>`,e(l.desc),e(LAYERS.filter(x=>x.map.includes(l.n)).map(x=>x.n+'. '+x.name).join('; ')||'none'),e(PDF.filter(x=>x.map.includes(l.n)).map(x=>x.n+'. '+x.name).join('; ')||'none')]));
    if(view==='pdf') return table(['PDF layer','What it is made of','Role','Maps to site layer','Evidence'],PDF.map(l=>[`<b>${l.n}. ${e(l.name)}</b>`,e(l.mat),e(l.role),nm(l.map),tag(l.s)]));
    return table(['Layer','Output','Materials and elements','Industry suppliers the document names (not shown to supply Anthropic)','Maps to site layer','Evidence'],LAYERS.map(l=>[`<b>${l.n}. ${e(l.name)}</b>`,e(l.out),e(l.mat),e(l.sup),nm(l.map),tag(l.s)]));
  }
  function html(D){
    const chain=D.chain14.layers;
    return `<div class="hwr">
    ${enginesHtml()}
    <p class="note">Added from two research documents supplied on ${ACCESSED}. Each item shows its evidence status: ${['S','D','G','X'].map(tag).join(' ')}. "Sourced" means a page was opened that supports it; the PDF itself says its materials figures were not web-verified. <b>Company names here are industry suppliers as listed by the documents. A name is not evidence that the company supplies Anthropic</b>, and none was added to the network graph. Only the announcements under "Demand side" record Anthropic relationships.</p>
    <h3>Three 14-layer models</h3>
    <p class="note">The academic framework is the Cambridge AI supply chain study (Liu et al., 2026). The site's 14 layers are its own grid, taken from a course deck with the Cambridge element count; they are unchanged. The "mine to Claude" table and the PDF table are new classifications made for those documents. None of the three is claimed here to reproduce the Cambridge layers exactly. The mapping between them is this site's judgement.</p>
    <div class="pbtns" role="group" aria-label="Layer model">${VIEWS.map(([k,n],i)=>`<button class="pbtn" type="button" data-hwrview="${k}" aria-pressed="${i===0}">${e(n)}</button>`).join('')}</div>
    <div id="hwr-view">${viewHtml('hw',chain)}</div>
    <h3>Demand side: Anthropic's compute commitments</h3>${claimList(DEMAND)}
    <h3>Iron, rare earths and other critical elements</h3>
    <p class="note">Yes, both iron and rare earths appear in the hardware chain. This is about the industry's hardware, not a confirmed bill of materials for Anthropic.</p>
    ${table(['Element','What it is','Where used','Why','Evidence'],ELEMENTS.map(x=>[`<b>${e(x.el)}</b>`,e(x.what),e(x.where),e(x.why),tag(x.s)+(x.note?`<br><small>${e(x.note)}</small>`:'')+link(x.src)]))}
    <h3>Wafer-handling robotics</h3>${table(['Subsystem','Parts and materials','Why','Evidence'],ROBOTICS.map(x=>[`<b>${e(x.sub)}</b>`,e(x.mat),e(x.why),tag(x.s)]))}
    <h3>EUV scanner teardown</h3><p class="note">The 3D "EUV lithography" model in the Hardware view and the teardown film shows these five modules and the drive laser. Schematic, not to scale.</p>
    ${table(['Module','What is in it','Evidence'],EUV_MODULES.map(x=>[`<b>${e(x[0])}</b>`,e(x[1]),tag(x[2])]))}
    ${table(['Subsystem','Shape and size','Materials','What it does','Evidence'],EUV.map(x=>[`<b>${e(x[0])}</b>`,e(x[1]),e(x[2]),e(x[3]),tag(x[4])+(x[5]?`<br><small>${e(x[5])}</small>`:'')+link(x[6])]))}
    <h3>Accelerator package stack-up, bottom to top</h3><p class="note">The 3D "package" model follows this order. Schematic, not to scale.</p>
    ${table(['Layer','Materials','Why','Named maker (industry)','Evidence'],STACK.map(x=>[`<b>${e(x[0])}</b>`,e(x[1]),e(x[2]),e(x[4]),tag(x[3])]))}
    ${claimList(KEYCLAIMS)}
    <h3>Rack and data centre hardware</h3>${table(['Level','Component','Materials','Role or figure','Evidence'],RACK.map(x=>[e(x[0]),`<b>${e(x[1])}</b>`,e(x[2]),e(x[3]),tag(x[4])+(x[5]?`<br><small>${e(x[5])}</small>`:'')+link(x[6])]))}
    </div>`;
  }
  function enginesHtml(){
    return `<div id="hwr-engines" class="hwr-eng"><h3>Three engines, taken apart</h3>
    <p class="note">Three pieces of AI hardware, stepped through one at a time with schematic 3D models (not to scale). They are not claimed to be what "powers Anthropic"; each says what is documented.</p>
    <div class="pbtns" role="group" aria-label="Engine">${ENGINES.map((g,i)=>`<button class="pbtn" type="button" data-eng="${i}" aria-pressed="${i===0}">${e(g.name)}</button>`).join('')}</div>
    <p class="note" id="eng-link" aria-live="polite"></p>
    <div class="hwr-eg"><div><div class="viewer" id="eng-view" style="height:380px;position:relative"></div><div class="pkeys" id="eng-key"></div>
      <label class="lbl" style="display:block;margin:8px 0">Teardown: pull apart <input id="eng-exp" type="range" min="0" max="100" value="0" style="width:100%"></label>
      <div class="pbtns">${['AUTO','FRONT','SIDE','TOP','REAR'].map(v=>`<button class="pbtn" type="button" data-engview="${v}">${v}</button>`).join('')}<button class="pbtn" type="button" data-engstep="-1">Previous part</button><button class="pbtn" type="button" data-engstep="1">Next part</button><button class="pbtn" type="button" data-engclear="1">Show all</button></div></div>
      <ol id="eng-parts" class="hwr-parts"></ol></div>
    <p class="note">Video (outbound link, not embedded): <a href="${VIDEO.url}" target="_blank" rel="noopener noreferrer">${e(VIDEO.title)}</a> by ${e(VIDEO.by)}. The title and author were confirmed on ${ACCESSED}; the video's contents were not checked.</p></div>`;
  }
  /* mount: the site's mountViewer. Returns the controller so a test can drive it. */
  function engines(doc,mount){
    if(!doc.getElementById('hwr-engines')) return null;
    const $=id=>doc.getElementById(id); let eng=0, part=-1, view=null;
    function paint(){
      const g=ENGINES[eng];
      $('eng-parts').innerHTML=g.parts.map((p,i)=>`<li><button class="pbtn" type="button" data-engpart="${i}" aria-pressed="${i===part}">${e(p.text)}</button> ${tag(p.s)}${p.note?`<br><small>${e(p.note)}</small>`:''}${link(p.src)}</li>`).join('');
      if(!view||!view.stage3d) return;
      const want=part>=0&&view.key[part]?view.key[part][0]:null;
      view.stage3d.g.traverse(o=>{ if(!o.material) return; if(o.userData.hex==null) o.userData.hex=o.material.color.getHex();
        if(!o.userData.own){ o.material=o.material.clone(); o.userData.own=true; o.userData.op=o.material.opacity; }
        const hex=o.userData.die?0x9fb4c9:o.userData.hex, on=want==null||(o.userData.k!==undefined?o.userData.k===part:hex===want);
        o.material.transparent=!on||o.userData.op<1; o.material.opacity=on?o.userData.op:0.08; });
    }
    function show(i){
      eng=(i+ENGINES.length)%ENGINES.length; part=-1;
      if(view&&view.dispose) view.dispose();
      const el=$('eng-view'); el.innerHTML=''; view=mount(el,$('eng-key'),ENGINES[eng].model)||null;
      $('eng-link').textContent=ENGINES[eng].link; $('eng-exp').value=0;
      doc.querySelectorAll('[data-eng]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.eng===eng)));
      paint();
    }
    const pick=i=>{ const n=ENGINES[eng].parts.length; part=i<0?-1:(i%n); paint(); };
    $('hwr-engines').addEventListener('click',ev=>{ const b=ev.target.closest('button'); if(!b) return; const d=b.dataset;
      if(d.eng!=null) show(+d.eng);
      else if(d.engpart!=null) pick(+d.engpart===part?-1:+d.engpart);
      else if(d.engstep!=null){ const n=ENGINES[eng].parts.length; pick(part<0?(+d.engstep>0?0:n-1):(part+ +d.engstep+n)%n); }
      else if(d.engclear!=null) pick(-1);
      else if(d.engview&&view&&view.view) view.view(d.engview); });
    $('eng-exp').addEventListener('input',ev=>{ if(view&&view.explode) view.explode(ev.target.value/100); });
    show(0);
    return {show,pick,state:()=>({eng,part,view})};
  }
  function init(doc,D){
    if(!doc.getElementById('hwr-css')){ const s=doc.createElement('style'); s.id='hwr-css';
      s.textContent='.hwr h3{margin:22px 0 8px}.hwr-wrap{overflow-x:auto;margin:8px 0}.hwr-t{border-collapse:collapse;width:100%;font-size:13px}.hwr-t th,.hwr-t td{border:1px solid var(--line,#444);padding:6px 8px;text-align:left;vertical-align:top;min-width:110px}.hwr-st{display:inline-block;border:1px solid currentColor;border-radius:10px;padding:0 7px;font-size:11px;white-space:nowrap}.hwr-S{color:#3fae82}.hwr-D{color:#c9922e}.hwr-G{color:#7f93ad}.hwr-X{color:#e4574d;font-weight:700}.hwr-claims{padding-left:18px}.hwr-claims li{margin:7px 0}.hwr-eg{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px;margin-top:8px}@media(max-width:760px){.hwr-eg{grid-template-columns:1fr}}.hwr-parts{padding-left:20px;margin:0}.hwr-parts li{margin:0 0 8px}';
      doc.head.appendChild(s); }
    doc.addEventListener('click',ev=>{ const b=ev.target.closest&&ev.target.closest('[data-hwrview]'); if(!b) return;
      b.parentNode.querySelectorAll('[data-hwrview]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      const el=doc.getElementById('hwr-view'); if(el) el.innerHTML=viewHtml(b.getAttribute('data-hwrview'),D.chain14.layers); });
  }
  const all=()=>[...ENGINES.flatMap(x=>x.parts),...DEMAND,...KEYCLAIMS,...LAYERS,...PDF,...ELEMENTS,...ROBOTICS,...EUV_MODULES.map(x=>({s:x[2]})),...EUV.map(x=>({s:x[4]})),...STACK.map(x=>({s:x[3]})),...RACK.map(x=>({s:x[4]}))];
  const counts=()=>all().reduce((o,x)=>(o[x.s]=(o[x.s]||0)+1,o),{});
  const api={ACCESSED,STATUS,SOURCES,DEMAND,KEYCLAIMS,LAYERS,PDF,ELEMENTS,ROBOTICS,EUV_MODULES,EUV,STACK,RACK,ENGINES,VIDEO,partMaterials,enginesHtml,engines,viewHtml,html,init,counts};
  root.HwResearch=api; if(typeof module!=='undefined') module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
