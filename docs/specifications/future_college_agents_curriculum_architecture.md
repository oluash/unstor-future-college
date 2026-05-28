
### 3.2 The 50 Agents – Summary Table

| ID | Agent Name | Primary Function |
|----|------------|------------------|
| **Category A: Health, Safety & PPE** |||
| 01 | Hazard Spotter | Detect trip hazards, unguarded machines, unsafe tool placement |
| 02 | PPE Compliance | Monitor helmet, goggles, gloves, mask, vest |
| 03 | Ergonomics | Detect poor posture, repetitive strain, improper lifting |
| 04 | Fire Safety | Check extinguisher access, flammable storage, hot work |
| 05 | Emergency Response | Simulate alarms, evacuations, first‑aid response |
| **Category B: Environmental Physics** |||
| 06 | Dust & Particle | Generate dust from cutting/sanding; trigger cough without mask |
| 07 | Liquid Spill & Slip | Model oil/water spills; cause slips and trip incidents |
| 08 | Thermal | Simulate heat from welding, engines; cause burns |
| 09 | Lighting & Visibility | Adjust scene lighting; affect task accuracy in low light |
| 10 | Noise | Generate realistic tool noise; cause hearing damage without protection |
| **Category C: Tool & Object Physics** |||
| 11 | Force Transfer | Ensure torque, impact, leverage transfer correctly |
| 12 | Material Deformation | Model dents, cuts, bends, fractures, thread stripping |
| 13 | Tool Wear & Tear | Degrade tool performance with use (dull blades, weak batteries) |
| 14 | Assembly Logic | Verify correct sequence for multi‑step builds |
| 15 | Fastener Physics | Simulate screw/bolt tightening, loosening, cross‑threading |
| **Category D: Material Behavior** |||
| 16 | Wood & Timber | Model grain splitting, warping, nail holding |
| 17 | Metal | Simulate rust, welding penetration, heat expansion |
| 18 | Fabric & Textile | Handle fraying, stretching, staining, ironing, sewing |
| 19 | Concrete & Masonry | Model curing time, cracking, mixing ratios |
| 20 | Soil & Agriculture | Simulate tilling, moisture, compaction, crop growth |
| **Category E: Social Collaboration** |||
| 21 | Proximity & Presence | Track learner positions; manage who sees whom |
| 22 | Measurement Sync | Ensure all nearby learners see same caliper/multimeter reading |
| 23 | Tool Handover | Enable realistic passing of objects between avatars |
| 24 | Voice & Spatial Audio | Provide 3D audio falloff, whispering, environmental occlusion |
| 25 | Assistance Request | Route “raise hand” signals to peers, AI tutors, or humans |
| **Category F: AI Tutors & Curriculum** |||
| 26 | Personalized Pacing | Adjust task difficulty based on learner mastery |
| 27 | Micro‑Lesson Generator | Create short remedial tutorials on the fly |
| 28 | Tutor Avatar | Control AI tutor’s voice, gestures, and gaze |
| 29 | Curriculum Alignment | Check daily activities match scheduled outcomes |
| 30 | Learner Sentiment | Detect frustration or boredom via interaction patterns |
| **Category G: Assessment & Examinations** |||
| 31 | Exam Invigilation | Monitor webcam, gaze, background noise, tab switching |
| 32 | Practical Exam | Score performance tasks (weld quality, wiring correctness) |
| 33 | Written Test | Generate unique question sets; auto‑grade with anti‑cheat |
| 34 | Skill Certification | Issue blockchain‑verifiable badges for mastered competencies |
| 35 | Feedback Collection | Gather peer and self‑assessments after collaborative tasks |
| **Category H: Communication & Notification** |||
| 36 | Email Dispatcher | Send schedule reminders, results, disciplinary notices |
| 37 | SMS/WhatsApp | Deliver urgent notifications to feature phones |
| 38 | In‑App Messenger | Show real‑time alerts and chat messages inside the virtual world |
| 39 | Excuse Handler | Receive and acknowledge learner absence excuses |
| 40 | Broadcast | Push system updates, maintenance windows, announcements |
| **Category I: Performance & Optimization** |||
| 41 | Bandwidth Optimizer | Lower texture/physics quality when connectivity is poor |
| 42 | Latency Compensator | Predict learner actions to hide lag for tool interactions |
| 43 | Device Capability | Adjust graphics for phones vs. VR |
| 44 | Render Budget | Maintain 30 FPS minimum by dropping non‑critical details |
| 45 | Battery Saver | Reduce background calculations on mobile battery |
| **Category J: Administrative & Disciplinary** |||
| 46 | Attendance | Track logins for scheduled classes; flag late/absent |
| 47 | Assignment Submission | Monitor deadlines; apply late penalties; log plagiarism |
| 48 | Equipment Damage | Record tool misuse; trigger restorative sessions or fines |
| 49 | Disciplinary Action | Apply warnings, point deductions, or suspensions consistently |
| 50 | Observer | Anonymously monitor learner welfare for human counselor alerts |

*(Detailed specifications for Agents 07, 12, and 33 are available in the technical appendix.)*

### 3.3 Daily 2am Pipeline (All Agents)

1. **02:00 – 02:15** – Orchestrator collects 24h logs  
2. **02:15 – 03:30** – Each agent detects gaps  
3. **03:30 – 05:00** – Agents synthesise fixes (code patch + before/after videos)  
4. **05:00 – 06:00** – Automated sanity & regression (lightweight sandbox)  
5. **06:00 – 08:00** – AI IQA (Judge LLM scores each fix)  
6. **Day 1–3** – Human IQA (master tradespeople + engineers)  
7. **Day 3, 12:00 – 20:00** – Staging + full regression suite  
8. **Day 3, 23:00 – 03:00** – Production deployment (canary)  
9. **Ongoing** – Unapproved fixes go to public Preview Sandbox for opt‑in testing  

Learners who performed actions during a gap receive a notification explaining the correction and any impact on their assessment.

---

## 4. The Virtual Environments

Each environment is a fully detailed, ultra‑realistic 3D/4D space. Below are the core environments for the 11 trade pathways.

| Environment | Trades Covered |
|-------------|----------------|
| **E‑Workshop (General Trades)** | Metalworking, welding, fitting, sheet metal, basic carpentry |
| **E‑Lab (Electronics & Electrical)** | Residential/commercial wiring, electronics assembly, appliance repair, solar |
| **E‑Vehicle Garage** | Automotive, EV, diagnostic scanning, engine/transmission/brake repair |
| **E‑Construction Site** | Carpentry, masonry, scaffolding, formwork, drywall, roofing |
| **E‑Farm** | Crop production, irrigation, tractor operation, livestock, hydroponics |
| **E‑Plumbing Workshop** | Copper/PVC/PEX piping, soldering, fixture installation, backflow testing |
| **E‑Fashion Design Studio** | Pattern cutting, industrial sewing, draping, textile testing, dyeing |

Each environment includes:
- **Full tool sets** (hand tools, power tools, diagnostic equipment) with realistic physics  
- **Measuring tools** that sync across all nearby learners (calipers, multimeters, OBD2 scanners)  
- **Safety hazards** enforced by Agents 01–10 (PPE, dust, spills, noise, thermal)  
- **Collaborative zones** where learners can work together, hand over tools, and verify each other’s work  

---

## 5. Unobvious Ultra‑Realistic Features

Most platforms simulate the obvious (hammer hits nail). We simulate the **second‑ and third‑order effects** that make a virtual world feel truly alive. Below is a selection mapped to the environments.

### 5.1 E‑Workshop (General Trades)
- **Coolant stench** – old coolant smells; learner must change it  
- **Chip evacuation** – metal chips accumulate; swept floors prevent slipping  
- **Tool post flex** – heavy cuts cause measurable deflection, teaching rigidity  
- **Micrometer anvil wear** – after many measurements, calibration drifts  

### 5.2 E‑Lab (Electronics)
- **Solder fume residue** – brown film builds up, causing leakage currents  
- **ESD damage** – walking without wrist strap kills MOSFETs silently  
- **Oscilloscope probe compensation** – must adjust to avoid rounding square waves  
- **Switch bounce** – physical pushbuttons cause multiple transitions; learner must debounce  

### 5.3 E‑Vehicle Garage
- **Oil filter double gasket** – old gasket left behind causes slow leak  
- **Brake fluid hygroscopy** – moisture lowers boiling point; fluid must be flushed  
- **Tire valve core leak** – tiny leak loses 1 PSI/day; find with soapy water  
- **EV contactor weld** – contactor stuck closed; high voltage remains live  

### 5.4 E‑Construction Site
- **Mortar curing temperature** – below 5°C causes freeze‑crumbling  
- **Lumber moisture** – wet wood shrinks, causing nail pops and cracks  
- **Formwork oil** – un‑oiled forms cause concrete to stick (bug holes)  
- **Drywall dust static** – dust clings; must wipe with damp cloth  

### 5.5 E‑Farm
- **Soil compaction footprint** – walking on wet soil compresses it, reducing aeration  
- **Seed depth variability** – worn planter causes uneven emergence  
- **Compost temperature** – pile must reach 60°C and be turned  
- **Fence insulator crack** – current leakage reduces shock effectiveness  

### 5.6 E‑Plumbing Workshop
- **Flux residue corrosion** – uncleaned flux eats copper over weeks  
- **Tape direction** – Teflon tape wrapped backwards unwinds when tightening  
- **Pipe dross** – burr inside pipe causes turbulence; must deburr  
- **Water hammer arrestor failure** – air cushion dissolves; loud bang occurs  

### 5.7 E‑Fashion Design Studio
- **Needle heat** – sewing thick fabric heats needle, melting synthetic fibre  
- **Thread twist direction** – wrong twist causes thread to unravel  
- **Seam puckering** – caused by uneven feed dog pressure  
- **Interfacing adhesive bleed** – too much heat creates shiny spot  

*(A full catalogue of 100+ unobvious features is maintained by the agent ecosystem.)*

---

## 6. Accredited Level 3 Diploma Programmes (11 Trades)

All courses are **Level 3** (equivalent to A‑levels, advanced vocational). They are mapped to real UK, German, and Italian qualifications. Each qualification has been broken down into units with guided learning hours (GLH) and assessment methods.

### 6.1 Plumbing & Heating – City & Guilds Level 3 Diploma (9289/6036)
*Environment: E‑Plumbing, E‑Workshop*  
**Key units:** H&S (301), installation processes (302), scientific principles (303), planning (304), cold water (305), system layouts (306), central heating (307), decommissioning (308), testing (309), commissioning (310), fault diagnosis (311), service (312), sizing (313), environmental tech (314), domestic fuel (315), electrical controls (316), portfolio (317), gas pathways (318‑320).  
**GLH:** 1,400–1,927  
**Assessment:** MCQ, practical assignments, portfolio  

### 6.2 Electrical Installation – City & Guilds Level 3 (2366 / 8202-30)
*Environment: E‑Lab, E‑Workshop*  
**Key units:** H&S (201), environmental tech (301), electrical science (302), fault diagnosis (303), inspection & testing (304), system design (305), career awareness (308). Additional advanced topics: materials, planning, BS 7671.  
**GLH:** 518–580  
**Assessment:** Practical assignments, MCQ, design projects  

### 6.3 Vehicle Repair – German Duale Ausbildung (EQF Level 3)
*Environment: E‑Vehicle Garage*  
**Pathways:** Passenger car, commercial vehicle, motorcycle, high‑voltage, body technology.  
**Assessment:** Chamber of Crafts intermediate & final exams  

### 6.4 Concrete Reinforcement & Steel Fixing – EAL Level 3 NVQ Diploma
*Environment: E‑Construction Site*  
**Mandatory units:** Regulations, engineering drawings, working efficiently, handover. Optional: fault diagnosis, setting out, installing lift/ancillary equipment, traction/hydraulic lift equipment.  
**Credits:** 149 | **GLH:** 302 | **Assessment:** Portfolio of evidence  

### 6.5 Steel Work Installation – EAL Level 3 NVQ Extended Diploma (Fabrication & Welding)
*Environment: E‑Construction Site, E‑Workshop*  
**Skills:** Manual welding (MMA, MIG/MAG, TIG), machine setting, sheet metalworking, plateworking, **structural steelwork** (column/beam alignment, bolt tensioning), pipe/tube fabrication, rail welding.  
**Assessment:** Portfolio of evidence  

### 6.6 Lift Installation – EAL Level 3 NVQ Diploma (Lift & Escalator Pathways)
*Environment: E‑Construction Site*  
**Mandatory units:** Regulations, engineering drawings, efficient working, handover. Traction/hydraulic lift pathways: install equipment, ropes/chains, check & set, fault diagnosis, setting out.  
**Assessment:** Portfolio  

### 6.7 Fashion Design – UAL / LSPM Level 3 Extended Diploma
*Environment: E‑Fashion Design Studio*  
**Modules:** Design fundamentals, fashion sketching, textile exploration, pattern creation, sewing & construction, fashion history, marketing, digital tools (CLO 3D), sustainable fashion, final portfolio.  

### 6.8 Carpentry & Joinery – City & Guilds Level 3 (Site Carpentry 6706 / Architectural Joinery 7906)
*Environment: E‑Construction Site*  
**Tasks:** First fix (flooring, roofing), second fix (doors, ironmongery), stairs with turns, curved joinery, traditional sash windows, French doors.  
**GLH:** ~1,200 | **Assessment:** MCQ, practical assignments, portfolio  

### 6.9 Bricklaying – City & Guilds Level 3 (7905-30 / 6705-33)
*Environment: E‑Construction Site*  
**Units:** Organising & pricing (301), repair masonry (302), radial & battered brickwork (303), decorative & reinforced (304), fireplaces & chimneys (305).  
**GLH:** 532 | **Assessment:** Online MCQ, practical tasks  

### 6.10 Tiling – ProQual Level 2 NVQ Diploma (Embedded Tiling Pathway)
*Environment: E‑Construction Site*  
**Outcomes:** Prepare backgrounds, mix adhesives/grouts, cut & fix tiles (ceramic/porcelain/stone), set out & level substrates, apply movement joints, heritage work.  
**Assessment:** Workplace evidence, portfolio, practical demonstration  

### 6.11 Shoemaking / Footwear Design – Italian Schools (Arsutoria, Politecnico Calzaturiero, Istituto Marangoni)
*Environment: E‑Fashion Design Studio*  
**Modules:** Shoe pattern making (15 weeks), shoe design & materials, collection fundamentals, bottom component engineering (5 weeks), 2D CAD for pattern making, manual sketching & Illustrator.  

---

## 7. Mandatory Core Skills (First Term Curriculum)

**All learners, regardless of trade, complete a common first term in the following subjects.** Each subject is taught interactively in the virtual college, with the 50 agents providing personalised feedback and performance assessment.

| Module | Topics Covered | Agent Integration |
|--------|----------------|-------------------|
| **Digital Design (AutoCAD/Revit)** | 2D drawing, layers, dimensions, blocks, 3D modelling, BIM basics | PRTIA‑12 (precision), SCPAA‑33 (peer verification) |
| **Health & Safety** | Risk assessment, safety culture, incident management, PPE | Agents 01‑05, HSCA‑07 |
| **Environmental Management** | Sustainability, waste management, carbon footprint, environmental regulations | Agents 06‑10 |
| **Customer Service & Communication** | Verbal/written communication, handling complaints, professional conduct | Agent 24 (voice), Agent 25 (assistance requests) |
| **Collaborative Work** | Team dynamics, conflict resolution, peer feedback | Agents 21‑25 |
| **Business Administration** | Business structures, communication, organisational planning | Agents 46‑47 |
| **Bookkeeping & Accounting** | Double‑entry, accounting principles, financial statements | Agent 33 (written tests) |
| **IT Skills** | Basic hardware/software, file management, cybersecurity awareness | Agent 43 (device capability) |
| **Presentation & Look / Grooming / Neatness** | Personal presentation, professional appearance, effective presentations | Agent 35 (feedback collection) |
| **Leadership** | Leadership styles, motivation, decision making, delegation | Agent 30 (learner sentiment) |
| **Stress Management** | Recognising stress, coping strategies, work‑life balance | Agent 50 (observer for welfare) |

**Assessment:** Continuous performance‑based assessments + end‑of‑term practical exam.

---

## 8. Assessment & Certification

### 8.1 Assessment Methods
- **Practical assignments** (70% of final grade) – performed in the virtual environments, recorded and scored by Agents 32 & 34.  
- **Multiple‑choice exams** (20%) – delivered in secure invigilated mode (Agent 31).  
- **Portfolio** (10%) – evidence of collaborative work and reflective journals.

### 8.2 Grading & Progression
- Pass: 60–74%  
- Merit: 75–89%  
- Distinction: 90–100%  

Resit policy: One free resit per assessment; additional resits incur a small credit deduction (managed by Agent 49).

### 8.3 Certification
- Each learner receives a **verifiable digital credential** (blockchain) listing all completed units and final grade.  
- Employers can verify credentials instantly via a public portal.  
- Certificates are recognised by City & Guilds, EAL, German Chamber of Crafts, and Italian fashion schools through our accreditation partnerships.

---

## 9. Technical Architecture Summary

| Component | Technology Stack |
|-----------|------------------|
| Game engine | Unity 2022 LTS (ECS for physics) or Unreal Engine 5 (Chaos Physics) |
| Log storage | ClickHouse (time‑series) |
| Agent framework | Custom Python orchestration; each agent fine‑tuned Llama 3 8B/70B |
| Video render farm | AWS EC2 G4dn (NVIDIA T4) headless clients |
| Networking | Dedicated server authoritative; UDP with delta compression |
| Voice chat | WebRTC SFU with spatial audio (Resonate / Dolby.io) |
| Blockchain | Hyperledger Fabric or Ethereum L2 for credentials |
| Client support | WebGL (desktop/mobile), native VR (OpenXR), projector output |

All 50 agents are containerised and run daily on a Kubernetes cluster. The approval dashboard (AI IQA + human IQA) is a React/Node.js web application.

---

## 10. Accessibility & Offline‑First Design

- Runs on **phones, desktops, VR, projectors** – adaptive graphics and physics  
- **Bandwidth optimisation** (Agent 41) – reduces texture quality when connectivity is poor  
- **Offline sync** – learners can work for up to 2 hours without internet; progress syncs when back online  
- **SMS/WhatsApp bridge** – urgent notifications and schedule reminders work on feature phones  

---

## Appendix – Detailed Agent Specifications (Agents 07, 12, 33)

*(Full technical specifications for HSCA‑07, PRTIA‑12, and SCPAA‑33 are available in the companion document `agents_specs.md`.)*

---

**Document prepared by:** The Future College Design Team  
**End of Document**