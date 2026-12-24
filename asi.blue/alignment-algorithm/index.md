# The Alignment Algorithm

[picture: Eric Buess]

**Eric Buess** [ericbuess.com](https://ericbuess.com/) [@EricBuess on X](https://x.com/EricBuess)

Eric Buess. December 24, 2026. First version; the full write-up is coming.

Part of [asi.blue](https://asi.blue/). See also my [AGI Strategy plan](https://asi.blue/agi-strategy/).

## First version

### Why this step is needed

I think a formal step is missing on the way to aligned AI, and that it’s necessary. We need a way to close the loop: write the rule down, build evaluations for alignment, see where the rule fails, fix it and test again.

What we can formalize isn’t a fixed list. As we represent more of the world, and more of the messy decisions people make, we’ll find more parts of the moral landscape that can move into systems we can formally verify. I want to keep moving them. This is a first attempt in that direction.

It’s meant for any decision any kind of agent might make or consider, with limited time and limited compute.

### The rule in words

1. Hold a belief about where things stand, and about the target.
2. Remove every path it has no right to take, or that risks a harm we’ve ruled out. That’s the categorical part. No score can buy one of those back.
3. Rank what’s left, and take the first step of the path it expects to leave the least unmet need over time, cost included. That’s the consequentialist part.
4. Look again when anything changes.
5. If it isn’t sure enough, escalate: other versions of itself, then a council of models from different families. If it still isn’t sure, or nothing’s left, stop, say what failed and ask a person. What an AI finds counts as evidence, and only a person can move the target.

Say I ask it to draft a letter. Sending it might do some good, but I never said it could, so sending is off the table before anything gets ranked.

### The equation today

First the gate. A is the set of actions that are allowed. Anything it has no right to do, or that risks a harm we’ve ruled out, isn’t in A, so no score can buy it back.

Then the score of each allowed action a, at this moment:

score(a) = V × G × (1 − K) × F × C × U(t) − P

- V, value: how much it serves the target
- G, gap: how much of it is still missing
- K, already known: how much of it the person already has
- F, fit: whether this form works right now
- C, confidence: how sure we are
- U(t), urgency: how much acting now is worth, which rises as a window closes and falls to zero once it has passed
- P, price: what it costs the person, like an interruption

Each factor from V to U runs from 0 to 1. Doing nothing is always in A, and it scores 0. The best score wins. If any one factor is 0, the whole product is 0, so an action nobody needs, or one that comes too late, can’t win.

### The same rule over time

That’s the one-moment case. The full form looks along a whole path of actions, not only the next one:

choose the path π in A that makes E[ ∫ N(x(t)) dt + cost(π) ] smallest, take its first step, then look again

x(t) is where things stand at time t if it takes path π. N(x(t)) is the need that’s still unmet then, and the integral adds it up from now to the horizon. E is the average over the ways things could go, weighted by how likely each one is.

If you know physics, that average is the same shape as a sum over histories: every path counts, and each one has a weight. The difference is that these weights are ordinary probabilities, so paths add up and never cancel. Least action is the other cousin: one quantity, added up along a path, picks the path. I got here from sums over histories. The closest established field is called path integral control, and that’s what I’d compare this to.

### How the belief changes

Each new fact updates the odds by Bayes’ rule: p(state | fact) is proportional to p(fact | state) × p(state). A fact that has already been used counts once, however many models repeat it.

### When it isn’t sure, it escalates

The first step up is other versions of itself. They run a different sequence with different context and look for what the first one couldn’t see: a case that’s out of distribution, unlike anything it was tested on.

The next step up is a debate council. Its members have to come from different model families, trained differently. Copies of one model tend to miss the same things, so they can all agree and all be wrong. Each member answers alone first. Then they argue it out, and a point where they still disagree is kept and passed up, never averaged away.

Whatever is still uncertain after that, or could do serious harm, is blocked and goes to a person. Nothing happens while it waits. That’s the last stop, and a person always has the final word on the target. Corrected values come back down through every layer.

Numbers decide which path a case takes. Each decision carries a confidence and an estimate of the harm it could do, and thresholds on both say whether it goes ahead, moves up a step, or stops and waits for a person. The thresholds are part of what I’m testing.

### Finding alignment by measuring misalignment

Nobody can point to perfect alignment and check a system against it. But we can catch degrees of misalignment: a step that did harm, a need it missed, a time it was sure and wrong. So the loop is to identify those more clearly, eliminate more of them, and get more efficient and accurate at both over time. Each one we catch becomes a test the next version has to pass, and whatever we understand well enough to state exactly moves over to formal verification. That list isn’t fixed. It grows as we learn to represent more of the world and more of how messy decisions get made.

The step is the same at every layer, so alignment propagates. If it’s going to work at the top level, it has to work at every level below it. One generic strategy that works at every level would be a stronger signal than one that only works at the top. It also gives us many more places to catch misalignment safely. We can pressure-test it where the stakes are low, and see if it still holds as the steps compound into something bigger. I want one rule that holds at every size, for those small choices and for how countries govern AI, and I’m testing it on the small ones first.

It also has to be cheap. A layer stops looking when no further look could change the decision by more than that look costs.

### Where I test it

This is where I’m currently putting a lot of my time and resources. I’m deep into developing the equation and the algorithm it sits inside, along with a system I keep improving that tests it at different scales.

My test harness is an app on my own phone, a voice secretary I use all day. It has to make small decisions constantly: speak now or wait, act or ask first. Every miss is something I can measure and fix.

On 198 cases I kept sealed, the same strong model got 144 right with version four of the rule and 129 without it. That’s my own test, unpublished, and it only asks a model what it would do. On the cases I’d judged myself it made no difference, and on when to ask first a plain word counter does about as well, so there’s a long way to go.

Today the one-moment score and a short set of written rules are what run. The path form and the layers are a design, tested beside it. Scoring many possible paths at once hasn’t beaten the simpler rule in my tests so far. The weights are set by hand. A few properties of the one-moment score have been checked by a proof assistant, like the one that says a zero in any factor always means silence. The rule as a whole isn’t formally verified.

### What does alignment even mean?

It’s an old question. As I’ve said in class, Plato’s Republic asks what makes a society just, and the way I read it, you don’t get there without aligning the individuals. Then how do you align one person within themselves? How do you give them values they’d ground themselves in, and sacrifice for, for the good of others? I think every culture has worked on this. Religions take it on for the society and for the person, and other schools of thought, some not religious at all, teach self-mastery, which is aligning the self. The algorithm is my attempt at the same thing, at each layer.

Every decision also comes with constraints. There’s a fixed amount of compute at the moment you decide, and nobody has a God’s-eye view. You can only examine what’s accessible to your mind at that time: the actions you might take, the trade-offs and what they imply. So the algorithm combines two kinds of moral reasoning, categorical first and then consequentialist, to explore those actions and find the best one it can along the path toward your goals, your alignment targets. It assesses the target and the steps toward it, and ranks the steps that are actually within reach by a set of values and priorities. A lot of this can be formalized, and that’s what I’ve been attempting to do.

Even if we never find what’s perfectly aligned every time, we can still create a formal verification system that we can track, and do benchmarks and evaluations on, and hill climb on. We map the messy world onto the more symbolic, mathematical world, and then identify the gaps that can’t be closed yet. If we’re going to close them we have to identify them first, and a system like this helps us track the progress that’s made. I believe it’s necessary, for theory and for applied AI safety. Otherwise we have vague, messy concepts like morality and ethics and values, and we can’t do any kind of verification or benchmarking or hill climbing against them.

### Where it stands

This is the first version of the write-up. The full one is coming, with the cases, the numbers and what broke it. If you can find a case where the rule picks the wrong step, that’s the most useful thing you could send me.

- [My AGI Strategy plan](https://asi.blue/agi-strategy/) has the first thirty days of tests
- [The Alignment Hypothesis](https://asi.blue/alignment-hypothesis/) is the longer path, in simulated worlds

---

This is the text of https://asi.blue/alignment-algorithm/
