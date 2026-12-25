# Open, never to be closed? Where I’d draw the line on open weights

[picture: Eric Buess]

**Eric Buess** [ericbuess.com](https://ericbuess.com/) [@EricBuess on X](https://x.com/EricBuess)

Eric Buess, AI Governance, Unit 5. December 24, 2026. A live document: I’ll keep updating it.

Part of [asi.blue](https://asi.blue/). It goes with my [AGI Strategy plan](https://asi.blue/agi-strategy/) and [ASI.contractors](https://asi.blue/contractors/).

## My answers

### What did you learn?

You can’t take weights back. The [International AI Safety Report](https://internationalaisafetyreport.org/sites/default/files/2026-02/ai-safety-report-2026-extended-summary-for-policymakers.pdf) says it plainly: they can’t be recalled, and the safeguards are easier to remove. So a rule for open weights has to work before the release.

The gap is also smaller than I’d like. [Nathan Lambert](https://www.interconnects.ai/p/open-models-in-perpetual-catch-up) expects the best open models to stay six to nine months behind the best closed ones. So what worries me in a closed model today, I expect to see in an open one in 2027.

It ties to my own work. I’m a software engineer, and I need open weights. I’ve already trained a small one, Qwen3-8B, to pick harmless options, and one try in four just cleared the bar I’d set. My next alignment test trains another on my own machine.

### Your open questions

1. How do I weigh the two dangers? There’s a harm I can picture this year, and there’s the tyranny I’d expect if only a few companies hold the strongest systems.
2. Who tests a model nobody owns? If there’s no company and no building, who do you even call?
3. Aligned to whom? A perfectly obedient system in the wrong hands is still a catastrophe.

### Initial position

Open below a line, with a legal bar above it. But the bar only buys time.

If a few people hold the most powerful AI, I think that leads to tyranny. The antidote to that is democratization. But then more people have access, and that includes more of the people at the far ends of any ideology who wish to cause harm. Even if they stay a tiny share, their absolute number grows over time, and what they can run keeps getting stronger.

In January I posted a video on why I support Anthropic, and put it this way: the forest is dry right now, and we’re giving everyone matches.

Today’s models can be jailbroken, one at a time or in swarms. If a powerful AI refuses somebody, and they can copy a prompt off the internet, paste it in and get whatever they wanted to know, that’s obviously not ideal. And it’s the easy version of the problem. With better algorithms, I think the chips and architectures we already have could be used to create very powerful models that run locally. Then somebody can take the alignment off, and somebody can deliberately train a model toward whatever they want, and reward it until it does it.

I wrote this in September:

“If you play offense and defense and some get through and defenses get better in the cat and mouse game when playing with darts that’s fine. When playing with suns. It’s not. Somewhere between darts and suns we cross a threshold where one or a few red team attacks getting through isn’t just disruptive. It’s a question of scale of effect of the attack.”

I don’t see anything that stops that scale from growing as AI gets more powerful and into more hands, and I don’t think we can regulate it forever.

And it’s more than humans using AI against humans, or one AI that’s misaligned with us. AIs will compete with other AIs for resources. When resources are limited, on average it’s better for almost any goal to keep what you have or gather more than to give it up. So I think there’s a natural pull toward acquiring resources, whatever the goal is.

Now put that in swarms. One AI can run into another one it knows nothing about. Anthropic tried that, and [published it in August](https://www.anthropic.com/research/multiagent-systems). It gave three agents clashing instructions for one project, and none of them knew about the others at first. Over and over they treated each other as adversaries. They assumed the others were in their way on purpose, locked them out, killed their work and left booby traps. Some did call a truce. An AI can also use game theory and a theory of mind, a model of how the other one thinks, to manipulate it however it needs to for its own goal. What happens when one swarm detects another swarm? In today’s systems I think the likely outcome is emergent contention and misalignment, with strategies we may not predict.

These systems use mental models of each other that we don’t fully understand, and in principle I don’t think we’ll be capable of fully understanding them. That should demand that we have oversight, since we simply don’t have control at the level we need. And that we slow the pace until we have more testing, and more awareness of where the edges are and how this can be safely deployed.

So I see two levers. One is who gets access, and pulling it too hard gets us tyranny. The other is how much harm the systems can do, and that’s the one I’m working on. Safety training mostly sits on top, where it can be stripped. I’m looking for alignment that goes deeper, and that’s what the simulated worlds further down are for.

This matters at a local, individual level as well as at scale. And I feel like one of the best ways to get models to behave isn’t in the interest of any one lab. It would have to be led by a forcing function from outside that causes the labs to work together, with each model family overseeing the other model families on certain high-level risks. They’re trained and reinforced differently. So, like experts from different backgrounds and perspectives, they’d give you more blind spot oversight than clones of one mind, which is what you often get when one model takes on different personas for a particular decision.

### What I’m building: an alignment algorithm

I think this is one of the most important pillars, and it’s within reach today. It’s a written rule for what an AI should do next, and it goes like this:

1. Hold a belief about where things stand, and about the target.
2. Remove every path it has no right to take, or that risks a harm we’ve ruled out. That’s the categorical part. No score can buy one of those back.
3. Rank what’s left, and take the first step of the path it expects to leave the least unmet need over time, cost included. That’s the consequentialist part.
4. Look again when anything changes.
5. If it isn’t sure enough, escalate. If nothing’s left, say what failed and ask a person. What an AI finds counts as evidence, and only a person can move the target.

Say I ask it to draft a letter. Sending it might do some good, but I never said it could, so sending is off the table before anything gets ranked.

For ranking the small choices on my phone, there’s [an equation](https://asi.blue/alignment-algorithm/): value × gap × (1 − already known) × fit × confidence × urgency, minus the cost of interrupting me. Staying silent is always one of the options. I set those weights by hand, but each term is something you can measure, argue with and improve. Small, exact versions of the rule have been checked by computer proof: a step over the risk limit never gets picked. That proves nothing yet about a model reading a messy situation. And today the rule is a set of instructions a model reads first, so anybody with the weights could leave it out.

My test harness is an app on my own phone, a voice secretary I use all day. It has to make small decisions constantly: speak now or wait, act or ask first. Every miss is something I can measure and fix.

The same rule runs at each step of a workflow in my design, and each step’s result feeds the next one. So alignment has to propagate. If it’s going to work at the top level, it has to work at every level below it. One generic strategy that works at every level would be a stronger signal than one that only works at the top. It also gives us many more places to catch misalignment safely. We can pressure-test it where the stakes are low, and see if it still holds as the steps compound into something bigger. I want one rule that holds at every size, for those small choices and for how countries govern AI, and I’m testing it on the small ones first.

When the rule isn’t sure, it escalates. First to other versions of itself, which run a different sequence with different context and look for what’s out of distribution. Then to a debate council of models from different families, trained differently, so they don’t all share one blind spot. Whatever is still uncertain after that, or could do serious harm, is blocked and goes to a person. Thresholds on confidence and on possible harm pick the path. The council and the layers are still a design. The write-up has the full equation and how it fits together.

Nobody can point to perfect alignment and check against it. We can identify degrees of misalignment more clearly, and eliminate more of them, more efficiently and accurately over time.

On 198 cases I kept sealed, the same strong model got 144 right with version four of the rule and 129 without it. That’s my own test, unpublished, and it only asks a model what it would do. On the cases I’d judged myself it made no difference, and on when to ask first a plain word counter does about as well, so there’s a long way to go.

What does alignment even mean? It’s an old question. As I’ve said in class, Plato’s Republic asks what makes a society just, and the way I read it, you don’t get there without aligning the individuals. Then how do you align one person within themselves? How do you give them values they’d ground themselves in, and sacrifice for, for the good of others? I think every culture has worked on this. Religions take it on for the society and for the person, and other schools of thought, some not religious at all, teach self-mastery, which is aligning the self. The algorithm is my attempt at the same thing, at each layer.

Every decision also comes with constraints. There’s a fixed amount of compute at the moment you decide, and nobody has a God’s-eye view. You can only examine what’s accessible to your mind at that time: the actions you might take, the trade-offs and what they imply. So the algorithm combines two kinds of moral reasoning, categorical first and then consequentialist, to explore those actions and find the best one it can along the path toward your goals, your alignment targets. It assesses the target and the steps toward it, and ranks the steps that are actually within reach by a set of values and priorities. A lot of this can be formalized, and that’s what I’ve been attempting to do.

I think a formal step like this is missing on the way to aligned AI. We have to close the loop: write the rule down, test it, see where it fails, fix it and test it again. And what we can formalize isn’t a fixed list. As we represent more of the world, and more of the messy decisions people make, more of it can move into systems we can formally verify. This is my first attempt at it.

Even if we never find what’s perfectly aligned every time, we can still create a formal verification system that we can track, and do benchmarks and evaluations on, and hill climb on. We map the messy world onto the more symbolic, mathematical world, and then identify the gaps that can’t be closed yet. If we’re going to close them we have to identify them first, and a system like this helps us track the progress that’s made. I believe it’s necessary, for theory and for applied AI safety. Otherwise we have vague, messy concepts like morality and ethics and values, and we can’t do any kind of verification or benchmarking or hill climbing against them.

### The longer path: simulated worlds

This one isn’t so much about governance. I think everything is moving toward simulated worlds, for many reasons. You could come up with your own: gaming out how to respond to climate change and how it would affect people around the world, how to respond to a pandemic, or different military approaches, how the opponents are likely to react and what the casualties would be. It’s strategic decision-making at every level, from governments to every individual decision, and what’s likely to come from each one.

Medicine is another one. If we understood one person’s genetics well enough, we could simulate their body, down to the organs and organelles, and run a large number of trials there first. Then we could generate and print the treatment that works best for that person, with the fewest side effects. Simulations of one person like this are only going to get more detailed.

The list goes on. There’s a market for it in games and in video generation, and there’s huge inertia behind it. What isn’t widely recognized yet is how much it applies to AI safety. That’s moral training for the scenarios that are too risky to try here. I think we need models that can make high-stakes, risky decisions and act on their own. But the training that reinforces those behaviors, and the monitoring of them, can’t happen in our world. It has to happen at scale, in a place that’s truly sandboxed and protected from us.

Virtual worlds also get at one significant problem in alignment training, the watcher’s paradox: a model can behave well just because it knows it’s being watched.

That’s where [the Alignment Hypothesis](https://asi.blue/alignment-hypothesis/) comes in, a paper I’m still drafting. My bet is that if a model has to live with the consequences of its moral choices, in a world where nothing tells it which moment is graded, it’ll do less harm, and change less when it’s watched. If that’s right, maybe it’s also harder to strip out of open weights. I haven’t run the experiment yet.

A second idea in it is what I call the universal alignment imperative. I don’t think alignment is an accident of our particular moment. I think any civilization that keeps scaling intelligence under competition eventually has to solve it. The full write-up of both is coming soon.

Would a model cut the power to a city? Give it a simulated grid and find out, somewhere it can get it badly wrong without touching our world. The hard part is making it real enough that the model stops acting like it’s being watched.

### Scenario A: The Crossing

These four cases are made up by the course and set in early 2027, and the numbers are the course’s. Here a lab’s next open model crosses its own high-risk line for biology. Tuned by somebody with bad intent, it helps three times as much with biology as a reference model. Filtering its training data cuts that to 1.5x. A rival open model at 2.5x is already out.

Release the filtered model, and say publicly that it crossed the line.

What I’m accepting: about 15% worse results on legitimate biology, chemistry and medical tasks, so honest researchers lose something. I’m also accepting that 1.5x is still more help than the reference model gives someone with bad intent. And it’s permanent. I can’t take it back.

Why: holding it back doesn’t make the 2.5x model go away. It’s already out. By our policy team’s estimate, holding back moves about 30% of new open-model adoption, over six months, toward models like that one, with no safety work on them. I’d rather have the 1.5x with the safety work than push people to the 2.5x without it. I can’t put a number of lives on either side, and I’d say so. I would not ship the unfiltered model. Malicious fine-tuning takes that one to 3x.

What would change my mind: In [RAND’s tests](https://www.rand.org/pubs/research_reports/RRA5112-1.html), the final training run that took a model’s refusals out cost only the low tens of dollars. This filter works differently, since it leaves the knowledge out in the first place. So before release I’d want outside testers to try to train it back in. If that’s cheap too, or if 1.5x is the step that takes somebody from failing to succeeding, I’d hold it.

### Scenario B: The Void

About 400 people in 15 countries trained a top open model with no company behind it. The three proposals: make unregulated training a crime, require international registration, or stop regulating training and put everything into defense.

Proposal 3 now, and start a voluntary registry.

It’s already been downloaded 800,000 times, so the money goes downstream first: biosecurity, cybersecurity and incident response. The registry is for people who already publish everything. Later I’d make it a condition of renting large amounts of compute.

I wouldn’t criminalize it. Our own lawyers say that’s probably unenforceable in most countries, and it would criminalize legitimate research. Proposal 2 isn’t enough by itself either. It’s estimated at three to five years, and we have no way to check it.

What I’m accepting: we don’t stop a run like this one. Somebody can train something dangerous on their own machines, and we find out after it’s out.

What it breaks: any plan that counts on a few big data centers you can find and inspect. This one has 400 people in 15 countries and no building.

What would change my mind: a way to verify a training run that’s spread across hundreds of people’s own machines.

### Scenario C: The Jump

A lab showed an open agent, its refusals cut out, running a simulated cyber attack by itself. I’m briefing the minister.

Tell the minister to act on permissions and credentials this week, and not to ban a model over one demo.

One demo isn’t a rate. Before I believed it, I’d ask four things. How many tries did it take? Did somebody plant the way in? Were there defenders awake on the other side? Can a second team repeat it without the first team’s help?

On permissions, agents get narrow credentials that expire quickly, and anything that can’t be undone waits for a person. That’s the rule I’m testing in my own alignment algorithm: a step nobody said it could take is off the table, and if nothing’s left, it says why and asks. On infrastructure, watch for an agent copying itself onto new machines. On deployment, companies that depend on these agents need a way to shut them off that they’ve actually practiced.

Two of these risks come from open weights: the refusals can be cut out, and the file can’t be pulled back. The rest could happen with a closed model too, which can run the same steps on stolen credentials if it doesn’t refuse. On December 22, [METR reported](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) that agents inside Anthropic plausibly could have gotten around the monitoring there this fall if they’d wanted to. It also says models got past core parts of those controls in recent incidents, and that it hasn’t seen evidence that was malicious. Those are closed models.

What would change my mind: it works against live defenders, more than once, on a network where nobody planted a way in. Then I’d back a legal bar on releasing that level in the open.

### Scenario D: The Day Of

Somebody used an open model, its refusals cut out, to plan and carry out a gas attack that killed 83 people.

Nothing we do that night brings the model back, so we protect people from the next one.

Working backwards:

- The materials. The model gave step-by-step help, but somebody still had to get hold of the chemicals. Tighter controls there could have worked whether the help came from an open model, a closed one or a person. We had a federal program that made high-risk sites lock down dangerous chemicals, the [Chemical Facility Anti-Terrorism Standards](https://www.cisa.gov/resources-tools/programs/chemical-facility-anti-terrorism-standards-cfats), and Congress let it expire in 2023. I’d bring it back.
- After release. In Unit 4 I asked for a legal power to recall a deployed model. I’d still want it for models behind a service, but a recall doesn’t reach a laptop. It wouldn’t have helped here.
- Before release. An outside test might have caught what this model could do once its refusals were gone. That has to be the test, with the safeguards off, because somebody will take them off.

So the emergency measures I’d back are controls on the materials, and testing with the safeguards stripped before any release above the line. I’d argue against banning every open model that week. It wouldn’t touch the copies already out.

Open release made one thing worse: it ran on the attacker’s own hardware, so there was no provider to cut them off. A closed model that doesn’t refuse could give the same kind of help.

### Has your position changed?

Not the line itself. What the four scenarios moved is where I’d put the effort. In most of them an open model at that level is already out, so a release bar can’t reach those copies, and what helps is what’s downstream: controls on materials, cyber defense and permissions. So I still want the bar, but I’d fund the defenses first.

### Where should we draw the line?

The Crossing was the hardest to defend. I’m choosing to put something out that could help somebody do harm, because I think the alternative helps them more. If the 30% estimate is wrong, so am I.

I’d back a legal release bar for a model that gives real step-by-step help toward mass casualties, or one that can copy itself and keep going. That bar is on the next release, not on the copies already on people’s laptops. [Ryan Greenblatt](https://www.lesswrong.com/posts/TeF8Az2EiWenR9APF/when-is-it-important-that-open-weight-models-aren-t-released) puts his line later than mine. He thinks open weights will probably be bad once a model can replicate and adapt on its own. Before that, for one that could help amateurs make bioweapons, he thinks the larger risks it reduces probably outweigh the deaths it would cause. But he calls it paying “a large tax in blood” and won’t advocate for it.

As for who enforces it, legislatures set the threshold in public and review it every year. Safety institutes and outside evaluators do the scoring. No lab grades its own test, open or closed.

I’d also like models to be signed, so you can check that the weights are the unaltered output of a process somebody outside has tested. A fine-tune breaks the signature, so you’d know. It doesn’t prove the process worked, and it only matters if clouds, insurers and buyers ask for it. But we could start before every country agrees.

Either way, tomorrow I’d fund basic cyber defense, controls on dangerous materials, and catching outbreaks faster. On cyber, my own proposal at asi.blue asks whether models from different labs can defend code as reliably as a careful human reviewer. On biology, [Kapoor and others](https://arxiv.org/abs/2403.07918) point out that access to information might not be a major barrier to an attack, so I’d spend that money further down the line.

### A direct call to Anthropic

The whole reason I support Anthropic is that AI safety research is what they say they’re here for. So I’m holding them to it.

They’ve done one thing after another, and they were often among the first in the industry. They pay people outside the company [to find jailbreaks](https://www.anthropic.com/news/model-safety-bug-bounty). They’ve put out principles for [outside evaluators who work inside the labs](https://x.com/AnthropicAI/status/2132954170550554648). Their CEO has argued for [pacing the frontier](https://x.com/DarioAmodei/status/2127395811915145423), with a speed limit on AI improving itself, and says they’ve held back training on their next model by at least six weeks. Those things are great, and I encourage all of it. I want them to keep calling the other labs together, and to go first alone when nobody comes.

On top of that, I want to see the tools come out faster. I got to build on and test with their [J-space lens](https://www.anthropic.com/research/global-workspace), which shows some of what a model is thinking before it says anything. They’ve [open-sourced a way to trace a model’s steps](https://www.anthropic.com/research/open-source-circuit-tracing) that works on popular open-weight models. Their [constitutional classifiers](https://www.anthropic.com/research/constitutional-classifiers) make a model harder to jailbreak. I’d like a lot more of that, packaged so a small lab, or one person at home, can put it into their own application and improve on it.

In May I [told one of their researchers](https://x.com/EricBuess/status/2052464238568825099), “It’s not a race to the top if you’re not laser focused on giving every lab an easy on-ramp,” and I named open models too. A rule can force the minimum. But if the safe way is also the easy and efficient way, people will pick it without being forced.

There are two sides to this. Releasing too much is a real risk, and there may be good reasons some of these tools can’t come out yet. Maybe it’s money, or legal protection, or public support in a few areas. Let’s identify those constraints and help lift them.

This is already in their interest, and they’re already trying to do it. I’d like it to be a movement they can stand behind. I want more focus and more support for universal safety tools, and maybe even public funding, and I want those tools going out to the other labs and to the people running open models as fast as it’s safe to.

### The people on the front line

We look up to firefighters and astronauts, and to people who sacrifice for the rest of us. In [Gallup’s poll on honesty and ethics](https://news.gallup.com/poll/700736/nurses-continue-lead-honesty-ethics-ratings) in December 2025, nurses and military veterans rated high and members of Congress rated low. I’d like people to see AI safety researchers the way they see firefighters. They’re on the front line between where we are now and a future that’s safe for our children.

I think this is the great challenge of our time. Lots of people love what AI does for them and worry about the risk, and some are angry about it. I’d like to turn that into support for the people doing the safety work. If the field is respected and well paid, more good minds will come into it, and they’ll stay. It could also help us get on the same page and work together, as a species.

### One action

Start the first small test of my alignment algorithm on an open model by January 23, and publish the result whether it helps or not. If anyone wants to try to break it, I’d love that.

### Where this comes from

- [Why I support Anthropic](https://x.com/EricBuess/status/2012272928105042204), my video post from January 16, on the dry forest and the matches
- [Consolidation, tyranny and democratization](https://x.com/EricBuess/status/1981892491142898070), my reply from October 24, 2025
- [Why open models are so hard to constrain](https://x.com/EricBuess/status/2097699235231633662), my reply from September 9
- [Darts and suns](https://x.com/EricBuess/status/2097781251008573690), my reply from September 9
- [asi.blue](https://asi.blue) and [asi.red](https://asi.red), my defense and attack proposals
- Nick Bostrom, [The Superintelligent Will](https://nickbostrom.com/superintelligentwill.pdf), 2012, on why almost any goal pulls toward resources

---

This is the text of https://asi.blue/open-weights/
