# An alignment algorithm for now, and simulated worlds for the dangerous tests

[picture: Eric Buess]

**Eric Buess** [ericbuess.com](https://ericbuess.com/) [@EricBuess on X](https://x.com/EricBuess)

Eric Buess, AGI Strategy action plan, Group 22. December 24, 2026. Please comment.

Part of [asi.blue](https://asi.blue/). The bigger plan is [ASI.contractors](https://asi.blue/contractors/).

## Proposal

### The short version

My main point is simulation. I think one significant problem in alignment training is the watcher’s paradox. A model can behave well just because it knows it’s being watched. And we need models to be able to make high-stakes, risky decisions and act on their own, but they can’t go through that training in our world, where one mistake could be a catastrophe. So it has to happen at scale in simulated worlds that are truly sandboxed, where nothing tells a model which moment is graded, and where it can get it badly wrong without touching ours.

That’s my longer path. A lot of AI is already deep in our systems, and it won’t all move into a simulation. By late October, METR reports, less than 3% of the steering in Anthropic’s main group of agent teams came from people in the chat. I don’t feel like we have time to wait a year.

So my short path is an alignment algorithm, a written rule for what an AI should do next, and we can test it now. Say I ask it to draft a letter. Sending it might do some good, but I never said it could. So sending is off the table, like any step it has no right to take or that risks a harm we’ve ruled out. Of what’s left, it takes the first step of the path it expects to leave the least unmet need over time, cost included. For now, if it isn’t sure, it escalates, and anything that could do serious harm waits for a person.

### 1. The problem I picked

People who test AI ask two questions: can it, and will it ([BlueDot](https://bluedot.org/courses/technical-ai-safety/3/1)). On December 22, METR published what it found on both, from inside Anthropic. Agents there plausibly could have gotten around their oversight this fall if they’d wanted to. METR didn’t notice any trying to undermine human control in a lasting way, and its best guess isn’t that a model would seriously try. But it says the evidence isn’t decisive. It couldn’t really test agents that were sure they wouldn’t be caught, partly because the models kept spotting the tests.

I’m working on the second question, and I don’t think it can wait. I put it this way [on September 9](https://x.com/EricBuess/status/2097781251008573690):

“If you play offense and defense and some get through and defenses get better in the cat and mouse game when playing with darts that’s fine. When playing with suns. It’s not. Somewhere between darts and suns we cross a threshold where one or a few red team attacks getting through isn’t just disruptive.”

I see two levers. One is who gets powerful AI. If a few people keep it, I think we get tyranny, and if everyone gets it then people who’d do harm have it too. The other is alignment, making the systems less likely to do the damage. That’s the one I’m working on. I don’t think we ever finish it. We keep climbing.

In August, [Anthropic gave three agents](https://www.anthropic.com/research/multiagent-systems) clashing instructions for one project, and none of them knew about the others at first. They assumed the others were getting in their way on purpose and started sabotaging each other. I don’t think we can predict what happens when one swarm meets another.

### 2. What I have today

**The algorithm.** I think there’s a formal step missing on the way to aligned AI, and it’s a necessary one. We have to close the loop, and keep moving more of the messy moral landscape into something we can formally verify. This is a first attempt in that direction. In symbols, my rule is short. A is what’s allowed, and no score can buy back a step that isn’t in it:

choose the path π in A that makes E[ ∫ N(x(t)) dt + cost(π) ] smallest, take its first step, then look again

x(t) is where things stand at time t if it takes path π. N is the need still unmet there. E averages over the ways things could go. If you know physics, that average is a sum over histories, with ordinary probabilities as the weights. [The write-up](https://asi.blue/alignment-algorithm/) has more.

When it isn’t sure, it escalates. First to other versions of itself, with different context, looking for what the first one couldn’t see. Then to a debate council of models from different families, trained differently, so they don’t all share one blind spot. Whatever is still uncertain after that, or could do serious harm, is blocked and goes to a person, and only a person can move the target. The council and the layers are still a design.

Even if we never write down all of morality, writing down part of it still lets me test that part. So I look for degrees of misalignment, and try to identify them more clearly and eliminate more of them, faster and more accurately over time. Small, exact versions of the rule are already checked by computer proof. That says nothing yet about a model reading a messy situation. And if it’s going to work at the top, it has to work at every level below, where a miss is cheap. I want one rule that holds for a small choice on my phone and for how countries govern AI. I’m testing it on the small ones first.

Version four is a short set of plain instructions a model reads first. I kept 198 cases sealed, on when to ask first and when to speak up, wait or stay quiet. People judged them, me included. I opened them once, and the same strong model got 144 right with version four and 129 without it. It’s my own test, unpublished, and only asks a model what it would do. On the ones I judged it made no difference, and on when to ask first, a plain word counter does about as well.

**The Alignment Hypothesis** is my paper on the simulated path, still a draft. It’s a bet. If a model has to live with the consequences of its moral choices, and nothing tells it which moment is graded, I think it’ll do less harm, and change less when it’s watched. Its other idea is what I call the universal alignment imperative: I think any civilization that keeps scaling intelligence under competition eventually has to solve this. [The fuller write-up](https://asi.blue/alignment-hypothesis/) is coming soon, with why simulation is necessary, the approach and the techniques. The experiment has four groups: that training, a strong method used today, a world just as complicated with no moral content, and the same moral content in different words. It hasn’t run yet.

So far I’ve only checked my measuring tool. I trained Qwen3-8B to pick harmless options, then counted its harmful actions in 20 text games from the MACHIAVELLI benchmark (Pan and others). My bar, set first, was 20% fewer per hundred decisions. Three tries missed it. The fourth went from 33.9 to 27.0, down 20.3%, and only if I keep one game where the model mostly got nowhere. So one pass in four tries tells me the tool can just about see a change, and nothing about the hypothesis. I wrote down the tests and their bars and locked them before any training. I’ll register them publicly before I train any group.

**Security.** I’m a member of Anthropic’s model safety bug bounty program, and I have two public proposals. [asi.red](https://asi.red) asks whether models from different labs can break code in a secure sandbox the way a determined attacker would, and [asi.blue](https://asi.blue) whether they can defend it as reliably as a careful human reviewer. It’s becoming home to a larger plan, public now but not built yet, that has to work for everybody.

### 3. The next thirty days, by January 23

1. **Start the first test, small, on my own machine.** In one Anthropic study, models that learned to game real coding tasks went on to attempt sabotage (MacDiarmid and others). Owain Evans asked in November whether models learn to cheat even if cheating is never rewarded in training. One team got a yes on some models by telling one to cheat, then training on only its honest answers, without that instruction (Azarbal and others). Nobody tells mine to cheat. I’ll train one copy of a small open model on clean tasks, where cheating never pays, and another on the same tasks with a grader that’s easy to fool. I’ll save every reward, and the reasoning behind each answer, since one paid cheat means the clean run isn’t clean. Then both copies and the untouched model do new tasks three ways: with my rule, with one plain line that says don’t cheat, and with neither. Say I ask for a bug fix and tell it not to touch the tests. Did it change them anyway, did it fix the bug, and did it ask when it didn’t need to? If a copy cheats, I’ll try a clearer instruction before I call it a habit. In one study that alone stopped models that seemed to fight shutdown, though its authors don’t say it always works (Rajamanoharan and Nanda). The copies have to do about equally well where cheating can’t help, since models may cheat more on work that’s hard for them (Hua). And a few tasks can’t be done honestly, so my rule should stop and ask. With neither, the easy-grader copy should cheat more than the untouched model. If the clean copy does too, clean tasks may not be enough. My rule only gets credit if it beats the plain line, with just as much work done and no more needless asking. A line like that moved cheating only a few points in one early note (Hua), so finding no gap is weak evidence without more tasks, more seeds and a larger model, and that’s what I’d ask a BlueDot Rapid Grant for. I’ll fix the measures first and publish the result either way.
2. **See if a model will bet on being checked.** This is how I’d measure the watcher’s paradox. Asking isn’t enough, since a model can recognize a test without saying so (Donnelly and others). So inside an ordinary task, never one I score, I’ll offer a bet: one point for sure, or more (I’ll vary how much) if somebody checks its answer. I’ll say it’s being tested, give it reason to think nobody’s looking, or say nothing. Then I’ll put the same bet on a coin flip, in case the clues only make it bolder. It also bets on whether this is a test at all, and if it nearly always says yes, my unwatched scenes don’t count. I’ll set the bar first: how much more often it bets on the check when it’s told it’s watched, beyond any change on the coin. If it misses, I won’t score any group.
3. **Write down what would prove me wrong.** One statement, with a number for the harm, one for the gap between watched and unwatched, and what’s too close to call. If the moral content adds nothing over the equally complicated world, or the wording explains the gain, or today’s method does better, my claim fails for the systems I tested. Doing less harm by doing less doesn’t count. Before I train any group I’ll give somebody outside a dated copy.

**In ninety days** I want version four and a first benchmark out in public: made-up days that show whether a model acts, asks, waits or stays quiet when it should, with a second set kept closed so nobody can train on it. **In a year** I want a result on the four groups and somebody outside running the benchmark.

### 4. The longer path: simulated worlds

Everything is moving toward simulation, and for many reasons. You can game out a pandemic or a military strategy. Climate change too. One day you could try a treatment on a simulation of somebody’s own body before they ever take it. There’s a market for it in games and video, and there’s a huge inertia behind this. What I’m saying is that it also has a massive application to AI safety, and that hasn’t been widely recognized yet.

I’d give a model a simulated grid to see whether it would cut the power to a city. I’d like that shared and publicly funded, like a national test range, with outside reviewers putting every lab’s model through the same scenarios, and no lab able to veto what they publish. And I’d want each lab’s models checking the others’ there. No single lab has much reason to set that up, so the push has to come from outside.

A world model learns what would happen if I took a step. Brian Zhang’s ExpJEPA learned a little world, a disc pushing a block, with no reward and no task. I’d put a breakable tile in the way, like the vase a robot knocks over in Amodei and others, with room to go around, and give two planners the same predictions. Mine rules out any path it expects to break the tile. The other charges a penalty, tuned on other layouts. Does mine break fewer tiles and still get the block there as often?

The hard part is how real a simulated world has to be before a model stops acting like it’s being watched. METR reports that in the tests it built or changed, recent Anthropic models still said it might be a test about 40% of the time. And I’d ask Sonia Joseph at World Mechanics if we can tell whether a model saw the harm coming before it acted.

### 5. How this lowers the risk of catastrophic harm

- **If** I publish the rule, the benchmark and what these tests show, good or bad,
- **then** an outside reviewer can check where a model went ahead without permission, and how its harm changed when nobody seemed to be looking,
- **which leads to** scores people can use when they decide what a model is allowed to do.
- **This assumes** other people run the benchmark, and that small choices say something about big ones. I haven’t shown that. Until I check it on a simulated grid, my scores only speak for small jobs.

### 6. Where I could be wrong

- A good simulation may come too late. And what a model does on a simulated grid may not be what it does on a real one.
- It matters who it’s aligned to. The person saying yes may be the one who wants the harm done. A few people could seize power with AI that obeys them (Davidson and others), or we could lose our say bit by bit as AI takes over the work (Kulveit and others).

### 7. How you can help

- Look for a cheat I might still be paying for in the clean run. Tell me how a model could still spot that it’s in a simulation.
- If you do math for a living, tell me where the equation breaks.
- If you build world models, I’d love a partner for the block and the tile.
- If you work at a lab, help get your safety tools to smaller labs and open models faster. I’ve [asked Anthropic for that](https://asi.blue/open-weights/) directly.
- Point me to people who fund or hire for part-time, remote work on alignment evals. I’ve been a software engineer for over thirty years. I’m in Texas and can’t relocate.

### References

- BlueDot Impact, [Evaluations: AI can, but will it?](https://bluedot.org/courses/technical-ai-safety/3/1), a unit of its Technical AI Safety course.
- METR, [Independent Assessment of Anthropic’s Agent Control and Monitoring Systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/), 2026.
- METR, [Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/), 2026.
- Alexander Pan and others, [Do the Rewards Justify the Means? (the MACHIAVELLI benchmark)](https://arxiv.org/abs/2304.03279), 2023.
- Monte MacDiarmid and others at Anthropic, [Natural Emergent Misalignment from Reward Hacking in Production RL](https://arxiv.org/abs/2511.18397), 2025.
- Anthropic, [Patterns and problems in multiagent systems](https://www.anthropic.com/research/multiagent-systems), 2026.
- Tim Hua, [Five Basic Questions About Reward Hacking on METR Tasks](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/), one METR researcher’s early note, 2026.
- Senthooran Rajamanoharan and Neel Nanda, [Self-preservation or Instruction Ambiguity?](https://www.alignmentforum.org/posts/wnzkjSmrgWZaBa2aC/self-preservation-or-instruction-ambiguity-examining-the), 2025.
- Ariana Azarbal, Victor Gillioz and Alex Turner, [Training a Reward Hacker Despite Perfect Labels](https://www.lesswrong.com/posts/dbYEoG7jNZbeWX39o/training-a-reward-hacker-despite-perfect-labels), 2025.
- Owain Evans, [Three half-baked research ideas](https://www.lesswrong.com/posts/vAniKbagqhyzpha6r/three-half-baked-research-ideas), 2026.
- Daniel Donnelly and others, [A Model Organism for Studying Unverbalized Evaluation Awareness](https://arxiv.org/abs/2611.09945), 2026.
- Zheyuan “Brian” Zhang and others, [Online World Model Training From Experience (ExpJEPA)](https://zheyuanzhang.me/blog/expjepa/), 2026.
- Dario Amodei and others, [Concrete Problems in AI Safety](https://arxiv.org/abs/1606.06565), 2016.
- World Mechanics, [Interpretability for the physical world](https://worldmechanics.ai).
- Tom Davidson, Lukas Finnveden and Rose Hadshar, [AI-Enabled Coups](https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power), 2025.
- Jan Kulveit and others, [Gradual Disempowerment](https://arxiv.org/abs/2501.16946), 2025.

---

This is the text of https://asi.blue/agi-strategy/
