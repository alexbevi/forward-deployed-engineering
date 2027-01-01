// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="intro.html">Start here</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="paths.html">Reading paths</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="evidence.html">Reading the evidence</a></span></li><li class="chapter-item "><li class="part-title">I · Forward deployed engineering</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="FDE.html">The role and its practice</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Role and product feedback.html">Role and product feedback</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Field discovery and execution.html">Field discovery and execution</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Ownership and sustainable delivery.html">Ownership and sustainable delivery</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Technical and professional development.html">Technical and professional development</a></span></li></ol><li class="chapter-item "><li class="part-title">II · Operating models</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models.html">Compare mandates</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Product-oriented FDE.html">Product-oriented FDE</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Customer-owned delivery.html">Customer-owned delivery</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Outcome-scoped missions.html">Outcome-scoped missions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Partner production delivery.html">Partner production delivery</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Atlassian co-engineering.html">Atlassian co-engineering</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Operating models/Ground-prove-expand-transfer delivery.html">Ground-prove-expand-transfer delivery</a></span></li></ol><li class="chapter-item "><li class="part-title">III · Practical playbooks</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks.html">Choose a playbook</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Scope an engagement.html">Scope an engagement</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Build and review safely.html">Build and review safely</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Stage agent autonomy.html">Stage agent autonomy</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Evaluate outcomes and reuse.html">Evaluate outcomes and reuse</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Rehearse a deployment from delivered artifacts.html">Rehearse a deployment from delivered artifacts</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Prove a handover.html">Prove a handover</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Playbooks/Choose and prove agent memory.html">Choose and prove agent memory</a></span></li></ol><li class="chapter-item "><li class="part-title">IV · Technical approaches</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Approaches.html">Methods for field work</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Approaches/Contract-based governed task transfer.html">Contract-based governed task transfer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Approaches/Deployment verification through fresh replay.html">Deployment verification through fresh replay</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory Systems.html">Choosing agent memory</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Agent memory products.html">Agent memory products</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Memory vendors.html">Memory product matrix</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Cognee.html">Cognee</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Databricks Agent Bricks Memory.html">Databricks Agent Bricks Memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/EverOS.html">EverOS</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Graphiti.html">Graphiti</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Hindsight.html">Hindsight</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Honcho.html">Honcho</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/LangMem.html">LangMem</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Letta.html">Letta</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Mem0.html">Mem0</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/MemMachine.html">MemMachine</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Memori.html">Memori</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/MongoDB Agent Engine memory.html">MongoDB Agent Engine memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/NeptuneMemory.html">NeptuneMemory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Oracle AI Agent Memory.html">Oracle AI Agent Memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Redis Iris Agent Memory.html">Redis Iris Agent Memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Semvec.html">Semvec</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Supermemory.html">Supermemory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/SurrealDB Agent Memory.html">SurrealDB Agent Memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Zep.html">Zep</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Database vendor memory comparison.html">Database vendors side by side</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts.html">Memory concepts to lean into</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Benchmark divergence and own-task evaluation.html">Benchmark divergence and own-task evaluation</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Database-native memory.html">Database-native memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Hybrid and lexical retrieval.html">Hybrid and lexical retrieval</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Offline consolidation and silent-loss checks.html">Offline consolidation and silent-loss checks</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Ontology and controlled vocabulary.html">Ontology and controlled vocabulary</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Provenance and as-of reads.html">Provenance and as-of reads</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Retention, expiry and scoped deletion.html">Retention, expiry and scoped deletion</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Security, tenancy and secrets in memory.html">Security, tenancy and secrets in memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Concepts/Versioned memory and supersession.html">Versioned memory and supersession</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Memory concepts.html">Memory concepts table</a></span></li><li class="chapter-item "><li class="part-title">V · Staff engineering</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Staff Engineer.html">Scope, influence and craft</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Staff engineering and influence.html">Staff engineering and influence</a></span></li><li class="chapter-item "><li class="part-title">VI · Agentic development</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Agentic Development.html">Principles and open questions</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Agent harnesses and verification.html">Agent harnesses and verification</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Themes/Agent-assisted performance engineering.html">Agent-assisted performance engineering</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Agentic approaches.html">Methods</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Approaches/Elephant-Goldfish design and review.html">Elephant-Goldfish design and review</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Approaches/Evaluate procedural agent memory.html">Evaluate procedural agent memory</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Agentic resources.html">Tools and resources</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/altk-evolve.html">altk-evolve</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Elephant-Goldfish Model.html">Elephant-Goldfish Model</a></span></li></ol><li class="chapter-item "><li class="part-title">VII · Research and reference</li></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="sources.html">Explore the sources</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Catalogue.html">How to use the catalogue</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Sources.html">FDE and Staff sources</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2020-09-04 - Will Larson - Work on what matters.html">Will Larson - Work on what matters</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2020-11-28 - Will Larson - What do Staff engineers actually do.html">Will Larson - What do Staff engineers actually do</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-03-18 - Carlos Becker - FDE evolution at HappyRobot.html">Carlos Becker - FDE evolution at HappyRobot</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-03-24 - Doug McClure - How FDE was born at PagerDuty.html">Doug McClure - How FDE was born at PagerDuty</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-08-18 - James Socol - Staff engineers must rebuild team culture.html">James Socol - Staff engineers must rebuild team culture</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-08-26 - Anna Selway - Staff engineers shift from solving problems to shaping systems.html">Anna Selway - Staff engineers shift from solving problems to shaping systems</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-12 - Vinoo Ganesh - The rise of the forward deployed engineer.html">Vinoo Ganesh - The rise of the forward deployed engineer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-14 - Arun Prasath E G - FDE and adjacent roles.html">Arun Prasath E G - FDE and adjacent roles</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-14 - Arun Prasath E G - FDE engagements for owners.html">Arun Prasath E G - FDE engagements for owners</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-14 - Arun Prasath E G - How an FDE engagement works.html">Arun Prasath E G - How an FDE engagement works</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-14 - Arun Prasath E G - What is an FDE.html">Arun Prasath E G - What is an FDE</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-21 - Pablo Bermejo - Turning intelligence into lasting value.html">Pablo Bermejo - Turning intelligence into lasting value</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-28 - Pavan Belagatti - How to become a forward deployed engineer.html">Pavan Belagatti - How to become a forward deployed engineer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-29 - Gartner - Vendor FDE abandonment forecast.html">Gartner - Vendor FDE abandonment forecast</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-01 - Karthik Sonti et al - FDE pathways for AWS partners.html">Karthik Sonti et al - FDE pathways for AWS partners</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-06 - CTERA - Forward deployed engineering for enterprise AI.html">CTERA - Forward deployed engineering for enterprise AI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-06 - Jove Zhong - Building a world-class FDE team.html">Jove Zhong - Building a world-class FDE team</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-13 - Dominik Metzger - Industry AI and measurable value.html">Dominik Metzger - Industry AI and measurable value</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-13 - OrNsoft team - How a forward-deployed engagement works.html">OrNsoft team - How a forward-deployed engagement works</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-16 - Forte Group - FDEs in AI-shaped organizations.html">Forte Group - FDEs in AI-shaped organizations</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-16 - McKinsey - What is a forward-deployed engineer.html">McKinsey - What is a forward-deployed engineer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-19 - Caroline Clark - What is a Forward Deployed Product Manager.html">Caroline Clark - What is a Forward Deployed Product Manager</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-20 - Arushi Jain - Implementation to adoption handoff.html">Arushi Jain - Implementation to adoption handoff</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-20 - Milos Mandic - The Move-Out Clause.html">Milos Mandic - The Move-Out Clause</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-22 - Colin Jarvis - What FDE means at OpenAI.html">Colin Jarvis - What FDE means at OpenAI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-28 - Kevin Shatzkamer - Evolution of forward-deployed engineering.html">Kevin Shatzkamer - Evolution of forward-deployed engineering</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-02 - Marianne Menglin Liu et al - FDE agent requirement discovery and delivery.html">Marianne Menglin Liu et al - FDE agent requirement discovery and delivery</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-05 - Mat Kupczyk - Three roles in one engineer.html">Mat Kupczyk - Three roles in one engineer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-09 - Joe O’Meara and Gabor Soter - Running FDE at Encord.html">Joe O&#39;Meara and Gabor Soter - Running FDE at Encord</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-11 - Gregor Ojstersek - How an experienced Staff engineer works.html">Gregor Ojstersek - How an experienced Staff engineer works</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-11 - Sabine Khan et al - AWS reusable AI delivery assets.html">Sabine Khan et al - AWS reusable AI delivery assets</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-16 - Manju George - Systems thinking outlasts frameworks.html">Manju George - Systems thinking outlasts frameworks</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-22 - Mike Lopez - Prioritising technical debt in a business-critical PHP app.html">Mike Lopez - Prioritising technical debt in a business-critical PHP app</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-30 - Jamie Dalsimer - Roboflow FDE pilot to production.html">Jamie Dalsimer - Roboflow FDE pilot to production</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-06 - Lenny Rachitsky - Jack Gaul on deployment at Serval.html">Lenny Rachitsky - Jack Gaul on deployment at Serval</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-07 - Abby Sticha - Anthropic agent delivery lifecycle.html">Abby Sticha - Anthropic agent delivery lifecycle</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-17 - Gautham B - The Forward-Deployed Engineering Model Explained.html">Gautham B - The Forward-Deployed Engineering Model Explained</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-21 - Sarthak Dudhara - Forward deployed engineer and designer pairing.html">Sarthak Dudhara - Forward deployed engineer and designer pairing</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Gaurav Tripathi - How a forward deployed engineering pod works.html">Gaurav Tripathi - How a forward deployed engineering pod works</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Sabine Khan et al - AWS Reuse Layer.html">Sabine Khan et al - AWS Reuse Layer</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Atlassian - Forward deployed engineering playbook.html">Atlassian - Forward deployed engineering playbook</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Kusum Motiani - What 133 companies reveal about FDE.html">Kusum Motiani - What 133 companies reveal about FDE</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Agentic sources.html">Agentic development sources</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-04-27 - Dave Rensin - Elephants Goldfish and software engineering.html">Dave Rensin - Elephants Goldfish and software engineering</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-23 - Weihang Ding et al - FDE-Bench.html">Weihang Ding et al - FDE-Bench</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-09-24 - Jeremy Canale - The Last Human Gate.html">Jeremy Canale - The Last Human Gate</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-12 - Robert Kimani - Your engineering strategy has a new failure mode.html">Robert Kimani - Your engineering strategy has a new failure mode</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-13 - Naresh Jain - Are Harnesses Worth the Cost.html">Naresh Jain - Are Harnesses Worth the Cost</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-15 - Ruiqi Gao - AgentEval.html">Ruiqi Gao - AgentEval</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-23 - Sean Goedecke - Performance design before language rewrites.html">Sean Goedecke - Performance design before language rewrites</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-18 - Alan Yao et al - Cost per task for coding agents.html">Alan Yao et al - Cost per task for coding agents</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-19 - K R Jayaram et al - How much should an agent remember.html">K R Jayaram et al - How much should an agent remember</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory.html">Arjun Kumar - The bitter lesson for agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-14 - Zifei Shan et al - AS1Bench.html">Zifei Shan et al - AS1Bench</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-16 - Uday Kiran Medisetty et al - Uber SWE Benchmark.html">Uday Kiran Medisetty et al - Uber SWE Benchmark</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-17 - Alex Burnos et al - Isolating observing and controlling AI agents.html">Alex Burnos et al - Isolating observing and controlling AI agents</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-17 - Joseph Smarr - My new job is figuring out my new job.html">Joseph Smarr - My new job is figuring out my new job</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-19 - Nikolay Sapunov - Agentic coding at team scale.html">Nikolay Sapunov - Agentic coding at team scale</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-21 - Saqib Jan - So your agent is testing its own assumptions.html">Saqib Jan - So your agent is testing its own assumptions</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - John McBride - The great de-skilling of tech workers.html">John McBride - The great de-skilling of tech workers</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Memory sources.html">Agentic memory sources</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2025-07-25 - Partenit - Ontological memory in AI.html">Partenit - Ontological memory in AI</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems.html">Iuliia Gorshkova - What is ontological memory in AI systems</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies.html">David Myriel - Grounding AI memory with ontologies</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory.html">Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-05-12 - Di Wu et al - LongMemEval-V2.html">Di Wu et al - LongMemEval-V2</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-05-18 - Rowan Trollope - Context is all you need.html">Rowan Trollope - Context is all you need</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology.html">Sriram Narasimhan - Your agent memory probably needs an ontology</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate.html">Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent.html">The Databricks AI Research Team - MemCurrent</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-10-29 - Jon Aiken - Remembering the correction.html">Jon Aiken - Remembering the correction</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris.html">Simba Khadder - The next chapter of Redis Iris</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history.html">Sara Tilly - Why AI memory should keep agent history</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-10 - AWS - NeptuneMemory announcement.html">AWS - NeptuneMemory announcement</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-17 - TJ Barton - Amnesic Orchestration.html">TJ Barton - Amnesic Orchestration</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-17 - Zep - Graphiti 1.0 stable API.html">Zep - Graphiti 1.0 stable API</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Anant Nawalgaria et al - Self evolving AI in practice.html">Anant Nawalgaria et al - Self evolving AI in practice</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Cognee - cognee v1.6.17 release.html">Cognee - cognee v1.6.17 release</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident.html">Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Jinhu Qi et al - Reranking and conflicting conversational memory.html">Jinhu Qi et al - Reranking and conflicting conversational memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Leikun Liang et al - MemRetain silent forgetting.html">Leikun Liang et al - MemRetain silent forgetting</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Ming Xu et al - Versioned memory for advertiser support.html">Ming Xu et al - Versioned memory for advertiser support</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Rui Zhang - AffectLedger longitudinal evidence ledger.html">Rui Zhang - AffectLedger longitudinal evidence ledger</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - sl4m3 - MemROI benchmark repository.html">sl4m3 - MemROI benchmark repository</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory.html">Zhang et al - IMPRINT retrieval for long-term agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents.html">Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents.html">Nathan Drezner - Patterns for building persistent agents</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-19 - Xavier Francuski - 8 cognee alternatives.html">Xavier Francuski - 8 cognee alternatives</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-20 - momonpya - Eggshell agent work cache.html">momonpya - Eggshell agent work cache</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench.html">Qingchuan Lyu et al - AgentForgetBench</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-21 - Deepesh Sonar - Rashomon Recall.html">Deepesh Sonar - Rashomon Recall</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval.html">Jinying Xiao et al - T-MEM version-aware retrieval</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Cognee - cognee v1.6.18 release.html">Cognee - cognee v1.6.18 release</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Ishaan Lal - How to build a company coding agent.html">Ishaan Lal - How to build a company coding agent</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph.html">Jianhong Xin et al - BeliefGraph</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory.html">Yi Lin et al - SMASH session hypergraph memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Yu Wang et al - Long-term memory as a database workload.html">Yu Wang et al - Long-term memory as a database workload</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-22 - Yu-Shu Chen et al - TagGraph v2.html">Yu-Shu Chen et al - TagGraph v2</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Arjun Kumar - The bitter lesson for agent memory part 2.html">Arjun Kumar - The bitter lesson for agent memory part 2</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Idan Habler et al - Project Quarry memory poisoning rules.html">Idan Habler et al - Project Quarry memory poisoning rules</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Igor Santos-Grueiro - The privacy cost of forgetting.html">Igor Santos-Grueiro - The privacy cost of forgetting</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard.html">Letta Research - FrontierMemory v1.2 leaderboard</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Takumi Yamaguchi et al - STAR memory for meeting archives.html">Takumi Yamaguchi et al - STAR memory for meeting archives</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory.html">Yunhao Liang et al - Applicability boundaries in agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Cheng Liu et al - Memory is not permission.html">Cheng Liu et al - Memory is not permission</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Cognee - cognee v1.6.19 release.html">Cognee - cognee v1.6.19 release</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Haotian Chen - Auth2State.html">Haotian Chen - Auth2State</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget.html">Keerthi Koneru et al - Conversational memory retrieval under a token budget</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs.html">Yiheng Sun et al - State in plain words agent handoffs</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-24 - Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory.html">Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-25 - Cheng Deng et al - MemoryCraft agent memory evaluation platform.html">Cheng Deng et al - MemoryCraft agent memory evaluation platform</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory.html">Jyoti Leeka - Engram verified shared memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product.html">Sankeerthan Kasilingam - Does your AI agent need a memory product</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations.html">Jason McInerney - ProvGauge audit of memory evaluations</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-27 - Zep - Graphiti MCP Server 2.0.0.html">Zep - Graphiti MCP Server 2.0.0</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents.html">Gene Zhang - Zeta databases for AI agents</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization.html">Ivaxi Sheth et al - MemOrch memory utilization</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-28 - Redis - Agent Memory node for n8n.html">Redis - Agent Memory node for n8n</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting.html">Wenjing Tan et al - MEMFORGET selective forgetting</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory.html">Yanli Jiang et al - TimingAttack on graph agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas.html">Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall.html">Aditya Jain et al - MnemBound multi-tenant memory recall</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL.html">Ashwin Hariharan - Redis Agent Memory MemoryETL</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Jingxian Shuai et al - MemResidue.html">Jingxian Shuai et al - MemResidue</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Letta - Studying swarm architectures.html">Letta - Studying swarm architectures</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory.html">lowbattery-dev - Markdown files vs MongoDB for agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks.html">Ocean Monjur et al - MemProp memory propagation attacks</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026.html">Rudraj Mehta - State of AI Memory 2026</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release.html">Plastic Labs - Honcho v3.10.0 release</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-30 - William Watson and Nicole Cho - SAVOR online memory retention.html">William Watson and Nicole Cho - SAVOR online memory retention</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-30 - Yan Zhan et al - EviMap measured evidence as agent memory.html">Yan Zhan et al - EviMap measured evidence as agent memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-30 - Zhizhuo Yin et al - SparseMem.html">Zhizhuo Yin et al - SparseMem</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Achira Lin and Chao Zhang - Retrieve Expand Decide memory access.html">Achira Lin and Chao Zhang - Retrieve Expand Decide memory access</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models.html">Beichen Huang et al - EasyMem conversational memory for small models</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Beichen Huang et al - When memory misleads task-conditioned applicability.html">Beichen Huang et al - When memory misleads task-conditioned applicability</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit.html">Congwen Liang et al - MM-MemAudit multimodal memory audit</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Malik Chohra - Giving agents memory that sticks.html">Malik Chohra - Giving agents memory that sticks</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory.html">Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Hindsight AI - Homepage benchmark claims.html">Hindsight AI - Homepage benchmark claims</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Memori Labs - LoCoMo benchmark.html">Memori Labs - LoCoMo benchmark</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Oracle - Oracle Agent Memory product page.html">Oracle - Oracle Agent Memory product page</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Articles/undated - Semvec - Comparisons and benchmark claims.html">Semvec - Comparisons and benchmark claims</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Memory scans.html">Agentic memory scan logs</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-21 scan.html">Memory scan 2026-12-21</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-22 scan.html">Memory scan 2026-12-22</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-23 scan.html">Memory scan 2026-12-23</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-24 scan.html">Memory scan 2026-12-24</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-25 scan.html">Memory scan 2026-12-25</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-28 scan.html">Memory scan 2026-12-28</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-29 scan.html">Memory scan 2026-12-29</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-30 scan.html">Memory scan 2026-12-30</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2026-12-31 scan.html">Memory scan 2026-12-31</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Daily/2027-01-01 scan.html">Memory scan 2027-01-01</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Sources and influencers.html">Memory sources and influencers</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Weekly/2026-12-25 roll-up.html">Memory roll-up, week of 2026-12-21</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Memory scans/Weekly/2027-01-01 roll-up.html">Memory roll-up, week of 2026-12-28</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People.html">People</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Anna Selway.html">Anna Selway</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Arun Prasath E G.html">Arun Prasath E G</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Carlos Becker.html">Carlos Becker</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Doug McClure.html">Doug McClure</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Erik Farr.html">Erik Farr</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Jack Gaul.html">Jack Gaul</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/James Socol.html">James Socol</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Jeremy Canale.html">Jeremy Canale</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Jove Zhong.html">Jove Zhong</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Karthik Sonti.html">Karthik Sonti</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Manju George.html">Manju George</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Mukul Saha.html">Mukul Saha</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Pablo Bermejo.html">Pablo Bermejo</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Priya Bains.html">Priya Bains</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Simone van Buuren.html">Simone van Buuren</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Vinoo Ganesh.html">Vinoo Ganesh</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="People/Will Larson.html">Will Larson</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources.html">Resources</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Atlassian FDE playbook.html">Atlassian FDE playbook</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/AWS Partner FDE pathways.html">AWS Partner FDE pathways</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/DGF-Bench repository.html">DGF-Bench repository</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/FDE Mission.html">FDE Mission</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/FDE-Bench development repository.html">FDE-Bench development repository</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/FDEOps.html">FDEOps</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/Obsidian Bases syntax.html">Obsidian Bases syntax</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Resources/PagerDuty AI Delivery Workbench.html">PagerDuty AI Delivery Workbench</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="inventories.html">Comparison tables</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Approaches.html">Approaches</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Operating models.html">Operating models</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/People.html">People</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Playbooks.html">Playbooks</a></span></li><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Bases/Resources.html">Resources</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="documents.html">Primary documents</a><a class="chapter-fold-toggle"><div>❱</div></a></span><ol class="section"><li class="chapter-item "><span class="chapter-link-wrapper"><a href="Attachments/atlassian-fde-playbook-c9cd5956a217.html">PDF text index: atlassian-fde-playbook</a></span></li></ol><li class="chapter-item "><span class="chapter-link-wrapper"><a href="PUBLICATION.html">About this edition</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

