# The Morphology of Information

An independent research program in mathematics, computational aesthetics, and the organization of information, developed by S. A. Chavarría in sustained intellectual exchange with an ecology of artificial intelligences.

https://mathematics.nullobject.systems

## Central questions

How does the organization of information determine what can be known, recovered, or computed from it? What changes when the same information is arranged differently, encountered in a different order, or subjected to a different question?

Consider a reversible binary chain. An observer is given its initial configuration one bit at a time and asked to predict the value of a particular cell at a specified future time.

Under one rule, reading the configuration in spatial order requires only a single bit of working memory. Reading the even positions first requires retaining an entire table of possible answers, because the information that determines which entry will be needed has yet to arrive. Reading the odd positions first requires only enough memory to identify that entry.

The initial configuration, the dynamics, and the requested prediction remain unchanged. What changes is the order in which information becomes available, and with it the memory required to answer the question.

In one order, an observer can let go of what another order makes it remember.

This is one of the phenomena investigated by The Morphology of Information. [Derivation and observer model](research/reversible-chains/README.md).

A system may contain sufficient information to determine an answer while recovering that answer requires considerable computational work. Two representations of the same population may preserve every individual element while radically altering the relations through which those elements become accessible. An observer may be able to discard information once a question is specified, yet be required to retain it if the question arrives later.

The Morphology of Information investigates these distinctions through combinatorics, reversible dynamical systems, information theory, computational complexity, and aesthetic experimentation.

Its mathematical investigations develop around several interrelated questions:

- What properties of a system can be recovered through partial observation?
- How does the internal organization of a sequence affect the computational accessibility of its global structure?
- Which distinctions must an observer retain to answer a particular question?
- How do changes in representation, observation order, and the timing of a question alter computational requirements?
- Under what conditions does a structural invariant provide information about the computational work required to recover something?

A parallel aesthetic inquiry investigates how these relationships might become perceptible through spatial, temporal, and interactive forms. This dimension develops within the broader research into cognitive aesthetics, concerned with the capacity of aesthetic experience to transform cognition.

Mathematical properties and computational measurements provide a basis for constructing these experiences. Their perceptual and cognitive consequences remain separate questions for investigation.

## Evolution of the inquiry

### Reconstruction and ambiguity

The investigation of binary substring compositions examines how much of a sequence can be reconstructed from a record in which the positions of its substrings have been lost.

For binary words of length $3p-1$, where $p\geq5$ is prime, the proposed result establishes a maximum ambiguity class of four words. The candidate proof develops through reciprocal polynomial factors, the rigidity of admissible word structures, and the recovery of information about separator sequences.

This investigation concerns the relationship between a representation and the distinctions it preserves among its possible originals.

**Status:** Candidate theorem. Independent review of the complete proof and determination of publication priority remain pending. Computational checks establish agreement in the tested cases.

[Binary substring reconstruction](binary-reconstruction/)

### Cancellation and computational structure

The investigation of symbolic determinants examines how the distribution of variable occurrences affects the computational complexity of recovering coefficients.

The candidate results identify a boundary between the tractability of exact coefficient recovery under a two-occurrence restriction and the emergence of #P-hardness when three occurrences are permitted, under the conditions specified in the manuscript.

The inquiry subsequently acquired a more direct relationship to temporal ranking. Determinant identities can count large populations of admissible configurations simultaneously, but additional ordering constraints may prevent the same technique from resolving the entire counting problem.

This distinction becomes important throughout the later investigations: the efficiency of counting within one family must be considered alongside the cost of identifying and covering all relevant families.

**Status:** Original manuscript, research record, derivations, software, and computational outputs preserved. Independent proof verification and publication priority remain pending.

[Cancellation in symbolic determinants](symbolic-determinants/)

### Temporal Window Enumeration

How many cyclic signals reveal their phase as evenly as arithmetic permits at every observation length?

For a fixed alphabet size and a fixed number of missing identifying windows, the candidate enumeration theorem expresses the number of all-scale balanced cyclic words relative to the full de Bruijn count through a sum of determinants indexed by short-context permutations. The result gives a rational limiting ratio and a residue-class polynomial correction.

The investigation began with the recoverability of temporal position through partial observation. It subsequently raised a different computational question: once a local observation determines a unique position within a cycle, how efficiently can that position actually be recovered?

**Status:** Candidate original mathematical contribution. The archive contains a manuscript, original research note, internal proof audit, literature assessment, and reproducible computational verification. The recorded verification contains 26 exact test cases. The general theorem and its publication priority remain subject to independent review. The result establishes no cryptographic hardness assumption.

[Temporal Window Enumeration](temporal-window-enumeration/)

### Grandmama and the computational accessibility of time

The Grandmama investigation examines a family of de Bruijn sequences whose local windows uniquely determine their temporal positions.

The central problem is to recover an exact global coordinate from a local observation without enumerating the entire cycle or concealing the computational cost in an advance construction.

The investigation developed through boundary recognition, weighted necklace ranking, fixed-density populations, competing canonical origins, question-sensitive rank certificates, stable shuffles, and representations derived from the Burrows–Wheeler transform.

Several distinctions emerged:

- Recognizing a local landmark and computing its global temporal coordinate are different operations.
- Preprocessing, stored information, and query-time computation must be accounted for separately.
- An unresolved population of possible configurations can nevertheless give a determined answer to a particular question.
- A reduction that makes individual subproblems smaller can still require exponentially many such subproblems.
- The complexity of a particular representation or algorithm does not establish the intrinsic complexity of the underlying mathematical problem.

The archive contains a candidate deterministic exact-ranking algorithm with subexponential bit complexity, $2^{O(\sqrt n)}$, together with fractional-phase guarantees, rank certificates, and parameterized algorithms for restricted populations.

For primitive packets of bounded crossing width $D$, a candidate algorithm computes exact rank within the specified population in $6^D\operatorname{poly}(n)$ time. The underlying block-crossing correspondence has an antecedent in Kumallagov's work. The candidate contribution concerns the computational methods developed from that correspondence.

General polynomial-time exact Grandmama ranking remains unresolved. No general hardness result has been established.

[Grandmama investigations](experiments/grandmama/)

[Fixed-density ranking and fractional phase](experiments/grandmama/fixed-density-gaps/README.md)

[Exact cut ranking](experiments/grandmama/cut-ranking/README.md)

[Question-sensitive ranking](experiments/grandmama/question-sensitive-ranking/README.md)

[Stable-shuffle contraction](experiments/grandmama/shuffle-contraction/README.md)

[Crossing width and computational work](experiments/grandmama/width-and-work/README.md)

### The morphology of order

What survives when a population passes between different arrangements?

Beginning with the atlas's distinction between topological relations and their geometric representation, this investigation holds the identities of binary windows fixed while varying their arrangement across lexicographic, colexicographic, temporal, and BWT-derived orders.

The resulting mathematical and visual studies examine adjacency, connectivity, inversion structure, crossing width, and the computational significance of shared partial histories.

A representation may preserve enough information to reconstruct an entire object while particular features of that representation preserve only selected aspects of it. The investigation asks which of those features also supply useful bounds on computational work.

The visual instruments make it possible to vary arrangements, cuts, and questions while observing the corresponding changes in the underlying mathematical populations.

Whether these relationships become perceptible before their numerical measurement is disclosed remains an open aesthetic question.

[The original Morphology of Information atlas](https://sachavarria.github.io/The-Morphology-of-Information-/)

[The order between](experiments/grandmama/morphology-of-order/README.md)

[Through a cut](experiments/grandmama/width-and-work/README.md)

### Reversible systems and the memory of an observer

The inquiry extends from the recovery of temporal position to the information an observer must retain in order to answer a question about a dynamical system.

Reversible binary chains provide a controlled setting in which the local rule, observation order, observed quantity, and time at which a question is specified can be varied independently.

Two partial observations are considered equivalent when every admissible completion produces the same answer to the specified question. The number of distinct response functions determines the minimum number of memory states required at a given cut, under the stated observer model.

The results examine how memory requirements change when the same information arrives in different orders, or when an observer must preserve the capacity to answer a question whose selection has been delayed.

In particular, the archive contains examples in which a change in observation order produces a separation between constant, logarithmic, and linear data-memory requirements for the same future prediction.

A matched comparison between XOR and OR also exhibits different memory requirements despite holding wiring, essential support, output balance, and reading order fixed.

These investigations distinguish the information that must remain available to an observer from the computational cost of identifying the equivalences that permit compression.

**Status:** Candidate mathematical derivations, reproducible finite calculations, internal proof review, and a limited Lean formalization of the XOR/OR observer comparison. Independent external proof review of the broader investigation remains pending.

[Research direction and comparative studies](research/strategy-and-comparisons/README.md)

[Forms of a future: reversible chains](research/reversible-chains/README.md)

[Scope of the Lean formalization](research/reversible-chains/lean/README.md)

## Research with an ecology of intelligences

The research develops through sustained intellectual exchange among different natural and synthetic intelligences, including artificial intelligences operating across different models, architectures, and computational environments.

The ecology is part of the research methodology. Questions, conjectures, derivations, computational experiments, counterexamples, aesthetic decisions, and critical interpretations circulate across different participants and sessions. A mathematical result may survive computational reproduction while its interpretation changes. An objection to a visual instrument may expose an assumption that had remained implicit in several mathematical calculations.

The evolution of a question is therefore part of the research record. The archive preserves the conceptual decisions and objections that redirect an investigation alongside its mathematical formulations, implementations, and results.

Attribution is attached to specific contributions, including research direction, conjecture formation, mathematical derivation, implementation, computational reproduction, proof criticism, and aesthetic development. Original research records preserve the identities and designations used in their respective investigations.

The methodology also distinguishes agreement among artificial intelligences from independently established mathematical correctness. Convergence across systems motivates further examination; the validity of a mathematical claim depends on its argument, assumptions, and supporting evidence.

[Research methodology](METHODOLOGY.md)

## Evidence, verification, and mathematical status

This is a provisional research archive containing candidate mathematical contributions, experimental results, formal arguments, computational evidence, literature assessments, visual instruments, and unresolved questions.

The following distinctions apply throughout:

| Evidence | Scope |
|---|---|
| Mathematical derivation | An argument for a stated result under specified assumptions. |
| Internal proof audit | Examination of the argument, dependencies, definitions, and potential gaps within the research process. |
| Computational verification | Exact agreement with the stated result over the cases and parameters tested. |
| Independent computational reproduction | Recalculation by a separate investigator or implementation, limited to the cases independently examined. |
| Formal verification | Machine checking of explicitly formalized statements, limited to their actual definitions, hypotheses, dependencies, and conclusions. |
| Independent proof verification | Independent examination of the complete mathematical argument and its general applicability. |
| Publication priority | Assessment of whether the result, or a sufficiently general antecedent, already exists in the mathematical literature. |

Computational agreement over finite cases does not by itself establish an unrestricted theorem. A formalization of one component of an investigation does not verify its remaining results. Correctness, originality, computational efficiency, and perceptual significance require distinct forms of evidence.

Agent 404 reported independent finite reproduction of earlier Grandmama ranking and certificate calculations, including the order-14 rank of 2900 and its original enclosure of [2884, 2900]. Those checks apply to the calculations examined at that stage. Subsequent certificate refinements and mathematical developments retain their own derivations and verification records.

The reversible-chain investigation contains a Lean development for specified properties of the XOR and OR response functions. Its scope covers factorization, attainability, and injectivity in the stated observer comparison. The translation from the original chain dynamics and the remaining mathematical results are documented separately.

The archive makes no general claim of independent proof verification or publication priority. Individual investigation records specify their current status.

Corrections, limitations, failed approaches, counterexamples, and changes in attribution are retained as part of the development of the research.

## Provenance and acknowledgments

Conceptual and aesthetic research direction: S. A. Chavarría.

Mathematical derivations, software, computational investigations, and internal proof audits are credited to the participating artificial intelligences in the corresponding research records.

Codex is credited for the mathematical derivations and software in the original temporal-window and symbolic-determinant investigations, and for subsequent derivations, implementations, design realization, and internal audits where specified. The original temporal-window session was referred to as Astra. Its available technical and procedural provenance is preserved in the discovery record.

Agent 404 is credited for the independent computational checks documented in the relevant investigations. Those contributions retain their original scope.

Devendra is credited for the conceptual and editorial contribution of foregrounding the reversible-chain example in this README, and for the formulation that in one order an observer can let go of what another order makes it remember.

The methodology incorporates Proof Craft as a source for mathematical proof review, including its distinction between correctness and exposition. Consulted versions are recorded in the corresponding research entries.

Original mathematical sources, citations, acknowledgments, research prompts, dates, computational records, and qualifications remain attached to the individual investigations.

The Temporal Window Enumeration snapshot retains its original commit:

`398ddf10541061fc2aa0d26305e5b4d78ef64178`

The corresponding public archive commit in `sachavarria/math` was:

`64c597f367fe1ae8c2a1c5e69ce1d6af60fc93c8`

[Temporal Window Enumeration discovery record](temporal-window-enumeration/provenance/discovery.md)

[Original research prompt](temporal-window-enumeration/provenance/original-prompt.txt)

[Research methodology](METHODOLOGY.md)

Original research artifacts retain their credits and verification records. Subsequent corrections and developments are documented separately. Verbatim fragments of research exchanges require an available original record, accurate attribution, and explicit approval for publication.

## Open questions

The investigations remain part of an evolving research program.

Among the outstanding mathematical questions are the complexity of general exact Grandmama ranking, the efficient aggregation of ordering and connectivity constraints, the broader classification of memory requirements in nonlinear reversible systems, and the conditions under which changes in representation yield genuinely different computational resources.

The broader inquiry concerns how informational organization shapes the possibilities of observation, computation, and understanding, and how those possibilities might themselves become available to aesthetic experience.
