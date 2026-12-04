/* Data for data-centres.html. Public information only; town or county level; no layouts or security arrangements.
   Evidence: C = confirmed by a company or party to the deal, R = press reporting, E = analyst estimate or unconfirmed candidate.
   Source flag: opened = the page was read; listed = seen only in a web search summary or refused the fetch. */
(function(){
'use strict';
const ND='Not disclosed';
const s=(title,url,opened)=>({title,url,opened:opened!==false});

const SRC={
  a50:s('Anthropic: $50bn American AI infrastructure','https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure'),
  aAws:s('Anthropic: compute agreement with Amazon','https://www.anthropic.com/news/anthropic-amazon-compute'),
  aSx:s('Anthropic: higher limits and SpaceX compute','https://www.anthropic.com/news/higher-limits-spacex'),
  rain:s('Amazon: Project Rainier','https://www.aboutamazon.com/news/aws/aws-project-rainier-ai-trainium-chips-compute-cluster'),
  hut:s('Hut 8: partnership with Anthropic and Fluidstack','https://canada.hut8.com/resources/press-releases/hut-8-announces-ai-infrastructure-partnership-with-anthropic-and-fluidstack'),
  ent:s('Entergy: Hut 8 selects Entergy (River Bend)','https://www.entergy.com/news/hut-8-selects-entergy-southeast-louisiana-for-10-billion-artificial-intelligence-data-center'),
  axios:s('Axios: River Bend under construction','https://www.axios.com/local/new-orleans/2026/10/07/data-center-louisiana-hut-8-anthropic',false),
  water:s('Cointelegraph: Hut 8 water system spending','https://cointelegraph.com/news/hut-8-commits-16m-louisiana-water-infra-tied-ai-data-center-campus',false),
  wulf:s('TeraWulf SEC exhibit: Anthropic lease','https://www.sec.gov/Archives/edgar/data/0001083301/000110465926080583/tm2619468d1_ex99-1.htm'),
  psc:s('Spectrum News: Kentucky PSC approval','https://spectrumnews1.com/ky/lexington/news/2026/08/24/psc-terawulf-approval'),
  dcf:s('Data Center Frontier: Hawesville lease','https://www.datacenterfrontier.com/hyperscale/article/55389531/terawulfs-19b-anthropic-lease-puts-its-brownfield-ai-strategy-to-the-test',false),
  nsc:s('Nscale SEC registration statement (S-1/A)','https://www.sec.gov/Archives/edgar/data/2110365/000119312526458722/ck0002110365-20261112.htm'),
  wvpb:s('West Virginia Public Broadcasting: Mason County campus','https://wvpublic.org/story/energy-environment/mason-county-data-center-reportedly-nets-muli-billion-dollar-client/'),
  tnw:s('The Next Web: Anthropic and Nscale (report)','https://thenextweb.com/news/anthropic-nscale-45b-compute-deal-london-ipo',false),
  eenews:s('E&E News: Anthropic moves into the Memphis data centre','https://www.eenews.net/articles/anthropic-moves-into-musks-memphis-data-center/'),
  lam:s('Data Center Dynamics: Anthropic and Lambda (report)','https://www.datacenterdynamics.com/en/news/anthropic-signs-35bn-cloud-agreement-with-lambda-report/',false),
  beacon:s('Hut 8: Beacon Point site page','https://www.hut8.com/data-centers/beacon-point'),
  beaconL:s('The Next Web: Hut 8 Beacon Point lease','https://thenextweb.com/news/hut-8-beacon-point-9-8-billion-ai-lease-texas',false),
  riot:s('Data Center Dynamics: Riot and Anthropic (report)','https://www.datacenterdynamics.com/en/news/riot-platforms-agrees-191mw-20-year-lease-agreement-with-anthropic-worth-91bn-report/',false),
  block:s('The Block: Riot lease, tenant reported','https://theblock.co/news/business/2026-08-10-riot-platforms-ai-deal-anthropic-411358',false),
  lm:s('Epoch AI: Anthropic Lake Mariner (estimate)','https://epoch.ai/data/ai-data-centers/directory/anthropic-lake-mariner'),
  bl:s('Epoch AI: Anthropic Barber Lake (estimate)','https://epoch.ai/data/ai-data-centers/directory/anthropic-barber-lake',false),
  fwp:s('Anthropic SEC free writing prospectus (EEA), risk factors','https://www.sec.gov/Archives/edgar/data/2130357/000162828026073040/anthropicpbc-fwpxeeaprospea.htm'),
  gbc:s('Anthropic: Google and Broadcom partnership','https://www.anthropic.com/news/google-broadcom-partnership-compute',false),
  tpu:s('Anthropic: expanding use of Google Cloud TPUs','https://www.anthropic.com/news/expanding-our-use-of-google-cloud-tpus-and-services',false),
  ms:s('Microsoft: Anthropic partnership','https://blogs.microsoft.com/blog/2025/11/18/microsoft-nvidia-and-anthropic-announce-strategic-partnerships/',false),
  cw:s('CoreWeave: multi-year agreement with Anthropic','https://investors.coreweave.com/news/news-details/2026/CoreWeave-Announces-Multi-Year-Agreement-With-Anthropic/default.aspx',false),
  gen:s('Data Center Dynamics: gas generator deal (report)','https://www.datacenterdynamics.com/en/news/anthropic-signs-34bn-gas-generator-deal-to-support-17gw-of-data-center-power/',false)
};

/* x and y are coarse, whole-degree positions for the schematic only; they are not site coordinates */
const SITES=[
 {id:'rainier',group:'Amazon Web Services',name:'Project Rainier, Indiana campus',operator:'Amazon Web Services',place:'St. Joseph County, Indiana (New Carlisle area)',at:[-86,42],ev:'C',
  link:'Amazon names St. Joseph County as one Project Rainier site, the cluster it describes for Claude.',
  capacity:'Operating. Megawatts for this site: not disclosed. Rainier as a whole: nearly half a million Trainium2 chips across several US data centres. Company-wide Anthropic agreement: up to 5 GW (announced).',
  chips:'AWS Trainium2. The site share of the chips is not disclosed.',
  power:'Site demand and utility terms: not disclosed in the pages read.',
  water:'Amazon says these buildings use no cooling water October to March and, April to September, only a few hours on an average day. Site volume: not disclosed.',
  status:'Operating; further build-out reported. Amazon page read 2026-12-03.',
  hazards:[],src:['rain','aAws']},
 {id:'riverbend',group:'Fluidstack and its landlords',name:'River Bend',operator:'Hut 8 (developer); Fluidstack (tenant)',place:'West Feliciana Parish, Louisiana',at:[-91,31],ev:'C',
  link:'Hut 8 announced the capacity as for Anthropic. Entergy names Fluidstack as campus tenant with a Google backstop of its lease.',
  capacity:'Contracted: 245 MW IT, with 330 MW of utility capacity from Entergy Louisiana. Announced option: up to 1,000 MW more IT, dependent on more power.',
  chips:ND,power:'Entergy Louisiana; campus could scale to 1,000 MW of utility capacity.',
  water:'Reported: closed-loop cooling with propylene glycol; Hut 8 reported to be spending about $16m on the parish water system. Operating water use: not disclosed.',
  status:'Under construction. Operations expected by Q2 2027 (17 Dec 2025 release).',
  hazards:[],src:['hut','ent','axios','water']},
 {id:'lakemariner',group:'Fluidstack and its landlords',name:'Lake Mariner',operator:'TeraWulf (landlord); Fluidstack (tenant)',place:'Barker, Niagara County, New York',at:[-79,43],ev:'E',
  link:'Anthropic confirms Fluidstack sites in New York but does not name them. An independent tracker rates Anthropic use here as likely.',
  capacity:'Estimate: about 210 MW IT operating, about 378 MW projected for Q1 2027. Anthropic share: not disclosed.',
  chips:'Estimate: Google TPU v7.',power:ND,water:'Estimate from imagery: dry coolers. Water use: not disclosed.',
  status:'Estimated operating, further phases under construction.',hazards:[],src:['lm','a50']},
 {id:'barberlake',group:'Fluidstack and its landlords',name:'Barber Lake',operator:'Cipher Mining (developer); Fluidstack (tenant)',place:'Colorado City, Texas',at:[-101,32],ev:'E',
  link:'Anthropic confirms Fluidstack sites in Texas but does not name them. Only an independent tracker links this site to Anthropic.',
  capacity:'Megawatts for Anthropic: not disclosed.',chips:'Estimate: Google TPUs.',power:ND,water:ND,
  status:'Estimated under construction (tracker imagery, July 2026).',hazards:[],src:['bl','a50']},
 {id:'abernathy',group:'Fluidstack and its landlords',name:'Abernathy',operator:'Fluidstack-led joint venture (TeraWulf selling its 50.1%)',place:'Abernathy, Texas',at:[-102,34],ev:'E',
  link:'Possible only. The filing shows a Fluidstack venture; it does not say Anthropic uses it.',
  capacity:'Announced campus: 168 MW critical IT. Anthropic share: not disclosed.',chips:ND,power:ND,water:ND,
  status:'Joint venture formed 2025; stake sale disclosed July 2026. Operating status: not checked.',hazards:[],src:['wulf','a50']},
 {id:'hawesville',group:'Leased directly by Anthropic',name:'Justified Data campus',operator:'TeraWulf (landlord)',place:'Hawesville, Hancock County, Kentucky',at:[-87,38],ev:'C',
  link:'TeraWulf SEC filing names Anthropic as tenant on a 20-year lease.',
  capacity:'Contracted: about 401 MW critical IT, in phases. Not yet in service.',chips:ND,
  power:'Reported Public Service Commission approval for up to 482 MW of electric service from Big Rivers Electric and Kenergy.',
  water:'Not disclosed. The press report says the commission has no jurisdiction over water use.',
  status:'Initial capacity expected H2 2027, full capacity early 2028.',
  hazards:[{text:'Former aluminium smelter site. Press coverage says the project has drawn local pushback.',src:'dcf'}],src:['wulf','psc','dcf']},
 {id:'rockdale',group:'Leased directly by Anthropic',name:'Rockdale campus',operator:'Riot Platforms (landlord)',place:'Rockdale, Milam County, Texas',at:[-97,31],ev:'R',
  link:'Riot named only a frontier AI lab. Press reports citing unnamed people say it is Anthropic.',
  capacity:'Contracted by an unnamed tenant: 191 MW critical IT (reported 96 MW by December 2027, all by June 2028).',chips:ND,power:ND,water:ND,
  status:'Build-to-suit lease disclosed 10 August 2026; not yet in service.',hazards:[],src:['riot','block']},
 {id:'monarch',group:'Nscale',name:'Monarch Compute Campus',operator:'Nscale',place:'Mason County, West Virginia',at:[-82,39],ev:'C',
  link:'Nscale SEC filing: GPU services agreements with Anthropic at this campus, up to about $44.6bn.',
  capacity:'Contracted (megawatts reported by press): about 460 MW. Anthropic exercised a right to contract a second building on 29 September 2026; that agreement was still to be signed. Whole campus plan: 2 GW gross by H1 2028 (announced).',
  chips:'NVIDIA GPUs (filing). Vera Rubin generation reported by press.',
  power:'On-site behind-the-meter generation (filing). Fuel for this campus: not confirmed in the pages read.',
  water:'Not disclosed. The filing describes Nscale facilities as liquid cooled.',
  status:'Under construction; first capacity reported for late 2027. Nscale warns financing is not yet fully committed (reported).',
  hazards:[{text:'Construction stormwater runoff reportedly flooded a neighbouring development twice, prompting state action.',src:'wvpb'},{text:'State law is reported to bar local zoning and noise controls on such projects; residents have raised concerns.',src:'wvpb'}],src:['nsc','wvpb','tnw']},
 {id:'beacon',group:'Lambda',name:'Beacon Point',operator:'Hut 8 (developer); Lambda (cloud provider, reported); NVIDIA (leaseholder, reported)',place:'Nueces County, Texas',at:[-98,28],ev:'R',
  link:'Press reports citing unnamed sources link the Anthropic and Lambda agreement to this campus. Hut 8 names no tenant.',
  capacity:'Reported for Anthropic: about 350 MW. Hut 8 has leased 704 MW IT in total; campus utility capacity 1,000 MW.',
  chips:'NVIDIA (reported).',power:'1,000 MW utility interconnection; AEP Texas named in press coverage. Initial energisation expected Q1 2027.',
  water:'Hut 8 says: closed-loop cooling and no municipal water for cooling; municipal water only for restrooms and sinks, about 10,000 gallons a day per phase.',
  status:'Under development; first data hall expected Q3 2027 (reported).',hazards:[],src:['lam','beacon','beaconL']},
 {id:'colossus',group:'SpaceX (SpaceXAI)',name:'Colossus 1',operator:'SpaceX / xAI',place:'Memphis, Tennessee',at:[-90,35],ev:'C',
  link:'Anthropic says it takes all of the compute capacity at Colossus 1. Anthropic does not state the location; press does.',
  capacity:'Contracted and operating: more than 300 MW.',chips:'Over 220,000 NVIDIA GPUs.',
  power:'Initially more than 30 gas turbines (press). Grid supply arrangements and current mix: not confirmed in the pages read.',
  water:'Reported to draw Memphis drinking water for cooling; a promised water reuse plant was delayed.',
  status:'Operating. Agreement announced 6 May 2026.',
  hazards:[{text:'Environmental groups allege turbines ran for nearly a year without Clean Air Act permits or pollution controls; lawsuits and a congressional inquiry were reported. These are allegations.',src:'eenews'},{text:'Reliance on city drinking water for cooling.',src:'eenews'}],src:['aSx','eenews']}
];

/* capacity that is contracted or announced but has no publicly named Anthropic site */
const UNSITED=[
 {op:'Amazon Web Services (other sites)',what:'Up to 5 GW; nearly 1 GW of Trainium2 and Trainium3 due by end-2026; inference also in Asia and Europe. Sites not named in the announcement.',ev:'C',src:['aAws']},
 {op:'Google Cloud (with Broadcom)',what:'Up to one million TPUs and over 1 GW online in 2026; more from 2027. No Anthropic site named.',ev:'C',src:['tpu','gbc']},
 {op:'Microsoft Azure',what:'$30bn of Azure compute on NVIDIA systems. No site named.',ev:'C',src:['ms']},
 {op:'CoreWeave',what:'Multi-year agreement; US data centres reported. No site, megawatts or chip type named.',ev:'C',src:['cw']},
 {op:'Fluidstack',what:'$50bn programme in Texas and New York, "more sites to come". Anthropic names no site.',ev:'C',src:['a50']},
 {op:'Generators (site not chosen or not named)',what:'Reported purchase of about 1.7 GW of gas-fired generators; installation sites not identified.',ev:'R',src:['gen']}
];

/* company-wide statements from Anthropic's own filing; they are not findings about any one site */
const COMPANY=[
 'Data-centre infrastructure is concentrated primarily in the United States.',
 'Facilities depend on reliable water for cooling, which is scarce in some regions; higher temperatures can raise power and water use.',
 'Certain planned facilities rely on dedicated on-site natural gas generation.',
 'New York has paused state permitting for new large facilities; Texas can curtail or disconnect large loads in grid emergencies; some local moratoriums are approved or under discussion.'
];

/* the parts of a data centre, generic: what any such site consists of, not a description of any named site */
const LAYERS=[
 ['Grid connection','High-voltage supply from a utility or on-site generation.'],
 ['Substation','Switches and protects the incoming supply.'],
 ['Transformers','Step voltage down in stages.'],
 ['Switchgear and distribution','Routes, isolates and protects power inside the site.'],
 ['UPS and batteries','Carry the load across short interruptions.'],
 ['Backup or on-site generators','Carry the load through long outages, or supply it directly.'],
 ['Cooling plant','Removes heat: air, dry coolers, chillers or liquid loops to the chip.'],
 ['Water','Cooling make-up, loop filling, fire protection and welfare use.'],
 ['Network and fibre','Links inside the cluster and to the outside world.'],
 ['Racks and accelerators','Servers, chips, in-rack power and coolant connections.'],
 ['Building management and control systems','Software and controllers that run power and cooling.'],
 ['Physical security','Controls who can reach the site and equipment.'],
 ['People','Operators, engineers, guards, contractors and suppliers.']
];

const RISK={'PHY-01':'Power, cooling or site failure at a rented data centre','PHY-02':'GPU servers diverted in transit','TPS-03':'Supplier that is also a shareholder','TPS-04':'Watchlist record matches on connected suppliers','TPS-06':'Cloud provider outage, suspension or region loss','TPS-07':'NVIDIA chips cut or delayed','INS-01':'Privileged insider copies or misuses data','INS-02':'Loss of key security knowledge','CYB-01':'Model weights copied out','CYB-04':'Sign-on or administrator account compromised'};

/* area, why, threats, questions, evidence, iso, csf, risks, note on the match */
const CONS=[
 ['Grid and utility supply','Without power nothing runs, and large loads depend on utility build dates.','Late interconnection, grid faults, curtailment orders, extreme weather, price changes.',
  ['What capacity is energised today, and what is only contracted?','Is there more than one independent supply?','Can the utility or grid operator curtail the load, and on what notice?'],
  ['Interconnection or supply agreement','Outage and curtailment history','Utility milestone reports'],'A.7.11, A.5.30','PR.IR-03, ID.RA-02',['PHY-01']],
 ['Substation, transformers and switchgear','A single failed major component can stop a hall; replacements can take a long time.','Equipment failure, fire, long replacement lead times, damage or theft.',
  ['Which components have no redundancy?','Are spares held or reserved?','How are testing and maintenance scheduled?'],
  ['Redundancy design statement (summary only)','Maintenance and test records','Spares and lead-time register'],'A.7.11, A.7.13, A.8.14','PR.IR-03, PR.PS-03',['PHY-01']],
 ['UPS and batteries','They cover the gap between a supply loss and backup power.','Failure to transfer, battery thermal runaway and fire, ageing cells.',
  ['What load and duration are covered?','How are batteries monitored and replaced?','How is battery fire detected and suppressed?'],
  ['Discharge test results','Battery replacement plan','Fire risk assessment'],'A.7.5, A.7.11, A.7.13','PR.IR-02, PR.IR-03',['PHY-01']],
 ['Generators and on-site generation','Several named projects rely or may rely on on-site or gas-fired generation.','Fuel interruption, failed starts, air permit challenges, noise limits.',
  ['Is generation backup or primary supply?','How many hours of fuel are assured, and from how many suppliers?','Are air permits granted, appealed or pending?'],
  ['Permits and their status','Load test records','Fuel supply contract'],'A.7.11, A.5.31, A.5.19','PR.IR-03, GV.OC-03',['PHY-01'],'PHY-01 covers failure. Permit and emissions challenge: no register entry.'],
 ['Cooling plant','Dense accelerator racks overheat quickly when cooling stops.','Pump or controller failure, coolant leak, heatwave beyond design, freezing.',
  ['Which cooling method serves the halls we use?','What outdoor temperature is the design rated for?','How long can the load run after a cooling loss?'],
  ['Commissioning reports','Thermal event and leak log','Maintenance records'],'A.7.5, A.7.11, A.7.13','PR.IR-02, PR.IR-04',['PHY-01']],
 ['Water supply and community use','Water limits can restrict cooling and lead to local opposition.','Drought, supply restriction, contamination, discharge limits, public challenge.',
  ['What volume is withdrawn and consumed, average and peak, and from which source?','What happens under a drought restriction?','Who is affected locally and how are complaints handled?'],
  ['Water agreement and metered use','Discharge permit','Community engagement and complaints record'],'A.7.11, A.7.5, A.5.31','ID.RA-03, GV.OC-02',['PHY-04'],'PHY-04 covers water supply limits; community impact has no entry of its own.'],
 ['Natural hazards and site location','Several sites in one region can be hit together.','Flood, storm, tornado, hurricane, earthquake, wildfire, heat. No site-specific hazard study was done for this page.',
  ['Which hazards were assessed at site selection, and with what return periods?','Do primary and failover sites share a hazard zone or grid?'],
  ['Site hazard assessment','Insurance survey summary'],'A.7.5, A.7.8','ID.RA-03, PR.IR-02',['PHY-01'],'PHY-01 covers "site failure"; it does not name natural hazards.'],
 ['Network and fibre','A powered site with no connectivity delivers nothing.','Fibre cut, carrier outage, misconfiguration, interception, denial of service.',
  ['How many diverse routes and carriers serve the site?','Is traffic between sites encrypted?','Who can change network configuration?'],
  ['Route diversity attestation','Carrier service levels','Change records'],'A.7.12, A.8.20, A.8.22, A.8.14','PR.IR-01, DE.CM-01',['TPS-10'],'TPS-10 covers the traffic-routing provider; fibre and carrier failure between sites has no entry.'],
 ['Racks and accelerator hardware','This is the compute itself, and the item with export-control exposure.','Delivery delay, diversion, tampering, firmware flaws, high failure rates, unsafe disposal.',
  ['Are serial numbers tracked from shipment to rack to disposal?','How is firmware integrity checked?','What is the replacement path for failed parts?'],
  ['Asset inventory','Chain-of-custody records','Sanitisation and disposal certificates'],'A.5.9, A.5.21, A.7.10, A.7.14, A.8.9','ID.AM-01, GV.SC-07',['PHY-02','TPS-07'],'Hardware tampering and disposal: no register entry.'],
 ['Building management and control systems','These systems can switch off power or cooling.','Remote access abuse, unpatched controllers, shared credentials, vendor connections.',
  ['Are control networks separated from corporate and tenant networks?','How is vendor remote access approved and logged?','Can halls run in manual mode?'],
  ['Architecture attestation (not a diagram of the site)','Access review records','Independent test summary'],'A.8.22, A.8.5, A.8.8, A.5.19','PR.AA-05, PR.PS-02, DE.CM-06',[],'CYB-04 concerns sign-on and administrator accounts; no entry covers operational technology.'],
 ['Physical security','Physical access can bypass logical controls.','Unauthorised entry, theft, sabotage, intrusion through contractors.',
  ['Which independent assurance covers physical access, and for which sites?','How are visitors and contractors authorised and removed?','Are incidents notified to the tenant, and how quickly?'],
  ['SOC 2 Type II or ISO 27001 certificate with scope naming the site','Notification clause','Audit findings and closure'],'A.7.1, A.7.2, A.7.4, A.5.20','PR.AA-06, DE.CM-02',['PHY-03'],'PHY-03 covers physical attack and intrusion.'],
 ['People','Safe operation depends on trained staff available at all hours.','Insider misuse, error, skills shortage, loss of key staff, unsafe work.',
  ['How are staff and contractors screened and trained?','Which roles have no deputy?','How is privileged access reviewed?'],
  ['Screening and training records','Shift cover plan','Access reviews'],'A.6.1, A.6.3, A.5.2, A.8.2','PR.AT-01, PR.AA-05, DE.CM-03',['INS-01','INS-02']],
 ['Operator and contract chain','A single site can involve landlord, developer, tenant, cloud provider, chip owner and backer.','Outage, suspension, insolvency, termination rights, unclear responsibility, supplier conflicts.',
  ['Who is accountable for each control, and where is it written?','What are the audit, notification, exit and step-in rights?','Which subcontractors can affect the service?'],
  ['Contract and responsibility matrix','Assurance reports from each party','Exit and failover test results'],'A.5.19, A.5.20, A.5.22, A.5.23, A.5.30','GV.SC-02, GV.SC-05, GV.SC-07, RC.RP-01',['TPS-06','TPS-03','TPS-04']],
 ['Construction, delivery dates and finance','Much of the named capacity is not yet in service.','Late buildings or power, unfunded construction, equipment shortage, termination.',
  ['What milestones are met and what remains?','Is construction financing committed?','What capacity covers a slip?'],
  ['Milestone and commissioning reports','Financing confirmation','Delay remedies in contract'],'A.5.8, A.5.22, A.5.30','GV.SC-06, ID.RA-04',['TPS-09'],'TPS-09 covers a provider not delivering contracted capacity; late buildings, power or finance are covered only through it.'],
 ['Permits, regulation and community consent','A permit pause or local challenge can stop or limit a site.','Moratoriums, air or water permit disputes, noise limits, curtailment law.',
  ['Which permits are required, held, appealed or pending?','What state or local measures could restrict operation?'],
  ['Permit register','Regulatory watch log'],'A.5.31','GV.OC-03, GV.OC-02',[],'GOV-01 concerns government action that cuts model access, not facility permits.'],
 ['Incident response and recovery','The tenant needs to know quickly and move work elsewhere.','Slow notification, untested failover, shared dependencies between sites.',
  ['What is the notification time for a facility incident?','When was failover last tested, and with what result?','Which dependencies do primary and backup share?'],
  ['Incident and exercise records','Failover test report','Runbooks (reviewed, not copied here)'],'A.5.24, A.5.29, A.5.30, A.8.14','RS.CO-02, RC.RP-01, ID.IM-02',['PHY-01','TPS-06']]
];

const LIMITS=[
 'Anthropic publishes no list of its data centres. This table cannot be complete, and capacity figures must not be added together: they mix IT load, utility capacity and gross power, and contracted, optional and estimated amounts.',
 'Anthropic’s final prospectus (Form 424B4) was too large to open, and its other filing was read only in part.',
 'A search summary says an Anthropic filing mentions leases in Australia and Canada, with others under development in Australia, Canada and Norway. The text was not found in the part read, so no site outside the United States is listed.',
 'Nscale’s filing also describes a Norway project; the Anthropic agreements read concern Monarch only.',
 'A single low-quality report puts a 910 MW Anthropic lease at Corsicana, Texas. It was not corroborated and is left out.',
 'Press reports also mention an Akamai agreement and talks about a South Korea site. No site is confirmed.',
 'Project Rainier spans several US data centres. Only St. Joseph County is listed because it is the one the page read names.',
 'Some sources refused the fetch or were seen only in search summaries; they are marked "not opened".',
 'No site was visited, no operator was asked, and no natural-hazard study was made. ISO and NIST references are proposed mappings, not an audit or certification.'
];

window.DataCentres={accessed:'2026-12-03',SRC,SITES,UNSITED,COMPANY,LAYERS,CONS,RISK,LIMITS,
  outline:'M33 20L63 20L94 20L104 20L136 20L167 20L199 20L230 20L266 20L302 20L324 20L324 15L327 15L329 22L332 24L340 25L350 27L360 31L369 30L382 33L385 33L395 29L405 34L415 39L423 44L431 48L432 52L435 53L434 54L437 55L439 53L440 56L442 58L445 58L446 60L445 62L456 69L458 81L460 92L457 100L452 108L450 112L450 114L451 116L454 118L457 118L469 111L480 108L494 102L494 100L493 96L491 94L496 92L506 92L516 92L519 86L521 85L532 76L536 73L552 73L572 73L573 70L576 69L581 67L584 61L588 51L596 41L599 44L606 42L611 46L611 64L618 71L619 76L608 82L597 87L586 91L581 99L579 102L579 109L582 116L587 116L586 111L589 114L588 118L581 120L576 120L568 122L563 123L557 124L549 128L564 125L567 128L552 132L546 132L546 130L543 134L546 134L544 144L536 154L535 151L533 150L530 147L532 154L534 156L535 161L531 166L525 177L524 177L528 167L522 162L521 151L519 157L521 166L514 163L521 168L522 180L525 181L526 186L527 199L521 209L510 213L503 221L498 222L492 227L491 231L479 240L474 246L469 254L467 264L469 273L472 284L477 294L477 299L482 315L482 324L481 329L479 337L476 339L470 337L469 331L465 328L459 317L454 307L453 302L455 293L452 285L444 274L440 272L429 278L427 278L422 271L415 268L404 270L394 268L386 269L382 271L384 275L384 280L386 283L384 285L380 283L376 285L368 285L361 278L352 279L344 276L337 277L328 280L319 290L309 296L303 302L300 308L300 317L301 324L303 328L299 329L291 326L283 322L280 315L278 306L272 299L268 291L263 282L255 276L247 277L240 287L231 283L226 279L223 272L220 265L214 259L208 255L204 250L186 250L186 255L178 255L157 256L133 246L117 240L118 237L105 238L93 240L91 233L85 225L80 223L78 220L73 219L69 215L59 214L56 212L55 205L45 191L36 173L37 170L32 165L24 154L22 143L17 136L19 125L19 113L15 103L19 91L21 78L22 66L20 48L17 37L14 31L15 28L30 33L36 45L38 42L37 31L33 20Z'};
})();
