# How this proposal was developed

**Eric Buess | September 14, 2026 | Review record for approval draft 1.4 (1.3 record retained below; 1.4 changes at the end)**

I developed this proposal with Titus, the coordination workflow I am building. Grok supplied the initial research draft. Other models critiqued a frozen source packet independently, followed by an editor's synthesis and a bounded round of cross-review. Source checking and editorial judgment determined which suggestions were retained.

| Model or route | Harness and requested setting | Observed contribution |
|---|---|---|
| OpenAI / GPT-6 Astra requested | Codex, Ultra requested | Coordinating editor: context recovery, primary-source checks, synthesis and critique dispositions. Not a blind additional reviewer. |
| Grok 4.6 reported | Grok web app, Heavy selected | Initial research draft, context revision, cross-review and a later bounded search of other public responses in the same conversation. |
| Gemini 3.1 Pro High reported | Google Antigravity CLI, High requested | Independent initial critique and cross-review. |
| Gemini 3.8 Flash High reported | Google Antigravity CLI, High requested | Independent initial critique and cross-review. This is another Google model, not another provider. |
| Muse Spark 1.3 reported | Meta Muse CLI, Ultra requested | Independent initial critique and cross-review, with source-receipt limitations below. |
| SWE-2 Max reported | Devin CLI, Max model variant | Independent initial critique and cross-review. |
| Claude Opus 5 reported | Claude Code, Max requested | Final-candidate review completed. An earlier attempt ended after 15 minutes without a final answer and is not counted. |
| Claude Fable 5.1 Max reported | Devin CLI, Max model variant | Separate final-candidate review completed. This is another Anthropic model, not another provider. |

These labels come from native interfaces or local request/response records. They are not provider-signed attestations of backend reasoning effort or effective context size. No open-weight frontier model has participated. The contributors did not all see identical conversational context: Grok retained its earlier conversation, and the editor saw the full process.

## What changed

The early draft overstated several things. The revision removes an invalid Glasswing patch-rate comparison, an unsupported causal inference about Chrome, a production recommendation for a testing sanitizer, and unmeasured global-coverage claims. It replaces assumed merge authority and indefinite disclosure delays with operator/maintainer control and bounded disclosure. Staffing and cost figures are now explicit planning assumptions.

Cross-review also found a wording contradiction about quotations and budgets. A further primary-source check showed that Glasswing does describe a planned shift toward repair and deployment support; the final wording acknowledges that plan without implying an already operating autonomous service. The proposal now explicitly treats the one-hour goal as a target and reports different attacker configurations separately. Opus and Fable identified missing context and defender controls in the brief. Opus also required a fixed fast-path clock and failure denominator. Those changes are incorporated, with admission delays and full-rollout time reported separately.

Some reviewers introduced new unsupported numbers or stronger claims. Those were not adopted. Agreement among models was not treated as source verification.

## What this process does not establish

Source packets and returned answers were retained with hashes. That helps detect delivery and version errors; it does not prove comprehension. Meta's answers missed the requested terminal source marker, despite a matching recorded input, and Flash's initial answer exceeded its word limit. Those shortcomings remain in the review record. Grok's final cross-review initially rendered blank; reloading the page recovered the answer without another model call.

Opus and Fable reviewed a later frozen brief, memo and source summaries, not peer finals, the outreach draft or this methods note. Neither fetched linked pages. Both returned “send after corrections”; the coordinating editor applied and checked the changes. Fable nevertheless referred to earlier reviewers' positions it had not received; that attribution was not credited. Opus exceeded its requested 1,000-word limit by 20 words. Its harness reported two turns despite a one-turn request, and ancillary Haiku usage; this is a recorded control failure, not an additional substantive review. No private reasoning transcripts are published.

This was a document-development exercise, not a controlled evaluation of model collaboration. There were no blinded outcome judges, matched single-model comparison, deployed pilot or security-effectiveness results. Testing whether this workflow adds value at comparable resources remains future work. The accompanying proposal should stand or fall on its evidence and practical merits, not the number of models listed here.

## Update after reviewing other responses

For version 1.1, Eric asked for a check of other responses to Logan. One additional Grok web pass, with Heavy selected, compared all three published version 1.0 files with a limited sample of replies and quotations. The interface displayed 1 minute 28 seconds of thinking; the final response contained 1,038 words. The exact backend model and thinking effort were not attested for this pass.

Subsequent primary-source checks supported crediting Justin Elze’s exposure/default-reachability recommendation and Dino Dai Zovi’s residual-vulnerability design assumption, and citing ARIA’s existing formal-assurance programme. We added explicit data-handling admission requirements as our own design recommendation. Longer posts and attached images were not completely recovered; specific unverified attributions about data retention, authenticity and swarm observatories were omitted. No exhaustive search or novelty claim is made, and these additions have not received another full cross-model round or empirical validation.

## Goal-fit review for approval draft 1.2

Eric requested another check against the full post chain. The editor fetched the live version 1.1 Gist and rechecked the official X quotation/reply edges: Dario’s announcement, Elon’s quotation, Derek Thompson’s quotation, Liv Boeree’s reply, OmegaTir’s reply and Logan’s challenge. Logan’s later owner-experience and short-document replies were also checked. X truncated Dario’s and Derek’s longer announcement text; the full Dario essay was recovered from its primary site. No claim is made that the complete Derek post or every descendant reply was recovered.

A separate internal OpenAI reviewer audited the same live files for goal fit, arithmetic and overclaims. This is not another independent provider or a new complete cross-model round. The editor adopted four substantive changes: an explicit lab-scale distribution and resource-allocation strategy; separate canary and end-to-end timing; protection tied to specified exposures and a validity period; and controls for correlated defender or update-channel failures. The staffing arithmetic was checked. These are proposed design improvements, not evidence that the program will meet its targets.

Version 1.1 remains public while this revision awaits Eric’s approval. The original native review contributions are preserved; those reviewers are not represented as having reviewed the new wording.

## September 13: bounded Bot review and editor’s 1.3 revision

A Grok Bot native contribution reviewed the frozen 1.2 brief, memo, methods and two context files. It returned 997 words. Backend model and reasoning setting were not exposed; it is not credited as Grok Heavy or a new independent provider. The final reports all five source sections and end markers; a follow-up verified the saved packet's bytes/hash and markers. That does not independently establish comprehension. No new X search, experiment or deployed test occurred in this review.

The editor accepted its corrections to the opening, personal pronoun and owner-experience wording, and adapted its suggestion to clarify the nested ask without turning the short brief into a list of thread participants. The added practical questions combine that review with Eric's earlier questions about environment, AI roles, open models, incentives, interpretability and future capabilities. They are design proposals with explicit limits. At this stage the exact1.3 additions had not yet received the subsequent delta review recorded below. Earlier reviewers are not represented as having approved wording they did not see.


## September 13: scheduled review of the 1.3 additions

A further Grok Bot contribution reviewed the frozen 1.3 brief, memo, review record and editorial disposition, plus the 1.2 memo and two context records. Its778-word final reported all seven source blocks and the packet end marker. The source packet and final bytes were independently checked. Backend model and effort were not exposed, so this is not credited as Grok Heavy or an additional independent model family. It made no live X search or experimental tests.

The review arrived through the normal scheduled Board route while the Bot desktop client remained closed. That tests this scoped contribution's delivery, not correctness of its recommendations, whole-host outage recovery or a native-only architecture: the route still used a custom helper. The claim and final appeared 78 seconds apart. This timing is not a general service guarantee.

The editor retained the short brief as the primary handoff, labelled the practical questions an optional technical annex, and made the coverage ambition explicit without supplying an unsupported percentage. A separate internal check clarified that a second model does not by itself establish evaluator independence. These small post-review edits were checked editorially; the native reviewer did not see their exact final wording. The illustrative workflow and nuanced interpretability limitations remain in the optional annex. The review's suggestion that a diagram itself implied a shipped product was not accepted. Its statement that the entire brief was new was unsupported: a brief existed in 1.2.

The delivery record and qualified disposition are available in [the project review record](https://github.com/ericbuess/project-coordination/tree/main/research/post-crash-recovery-20260913/cloud-intake/review-003). No additional complete multi-provider round, live reply-tree search, pilot, funding or endorsement is implied. Public version 1.1 and the private approval site's older 1.2 copy remain unchanged until separately updated.

## Revision 1.4, 14 September 2026: what the rest of the thread taught

On 14 September a Grok Build run (xAI Grok 4.6, native X search, on Eric's subscription) mapped every reply and quote-post in Logan's thread that linked or described a proposal, paged with the conversation id, and opened the linked documents; the map is retained as `THREAD-MAP-grok-build.md` with the retrieval limits it states (ten posts per query, nested replies and posts after about 16:00 UTC possibly missing, two X articles login-walled). Claude Fable 5.1 compared that map against draft 1.3 and made three changes, each attributed inline in the proposal:

1. Added a fourth lane, "design for software that cannot be fully fixed", crediting Dino Dai Zovi's assume-unfixable invariants (small trusted computing bases, signed payloads, data bound to sessions), which Logan publicly said he liked, and Matthew Green's tamper-evident logging; the pilot now reserves part of its task sample for invariant-style changes and scores them with the same denominators. Nathan Helm-Burger's data-vault reframing is acknowledged as a longer, vendor-dependent path.
2. Added the coordinated-disclosure dashboard funnel (26,153 candidates, 5,008 reviewed, 2,300 disclosed, 421 patched as of 26 August 2026) as the public evidence that validation and installation, not discovery, are the bottleneck this proposal targets, and noted dudcom's open-scanner proposal as compatible only after validation capacity grows.
3. Version and date lines updated in all three documents. The 90-day plan, budget envelope, measurement denominators and accountability rules are unchanged.

Not adopted, with reasons: a numeric "large share" estimate of the kind quoted from a model in-thread (about a fifth of exploitable programs made unexploitable by binary control-flow retrofits) is not used, because it is an unverified model estimate that a practitioner disputed in the same thread and this proposal's measurement rules forbid pooling such numbers; the costed whole-of-GitHub scanning plans are not adopted because they exclude closed-source systems and patch adoption and so cannot reach the installed-protection goal; the agent-identity and liability protocol answers a different question than the challenge. Justin Elze's targeting correction (exposed, default-configuration attack paths first) was already in 1.3 and stands. No submission in the thread was found to contradict the 1.3 program; the additions extend it. Logan had named no winner or shortlist through 14 September.
