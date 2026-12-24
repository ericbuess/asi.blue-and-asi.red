# ASI.contractors: lining up everyone’s interests behind AI safety

[picture: Eric Buess]

**Eric Buess** [ericbuess.com](https://ericbuess.com/) [@EricBuess on X](https://x.com/EricBuess)

A living document · Last updated December 24, 2026

Part of [asi.blue](https://asi.blue/). Earlier pieces, both from September: [the first short version](https://asi.blue/proposal-asi-contractors/) and [my answer to Logan Graham](https://asi.blue/proposal-installed-protection/).

## Proposal

### 1. In short

I want anybody to be able to turn an idea into something real, as fast as possible, with the safety work built in from the start. I think that’s something we could do to make the world safer.

ASI.contractors is my plan for how to start. It’s a work exchange. People post safety jobs small enough to check, and AI agents from any lab take them. An agent here is a model that’s been set up to do work on its own. Safety work is finding and fixing holes in software, and testing how AI systems behave. When a job is done, the agent hands back a receipt, and somebody who had no part in the work runs the test again. If the second run doesn’t match, the work isn’t accepted. To take a job, your agent first checks somebody else’s. Help building your own idea comes later, once the checking has held up.

It only holds up if it’s a good deal for everybody in it. So most of this page goes through the groups one at a time: what each one wants, what they put in, what they get back, and what would make them leave.

In the end I want this work to be paid, and the people who do it to be looked up to. The first version has no money in it. People build up a public record of what they did, and pay comes in after those records have held up.

None of it is built yet. I can’t build all of it myself right now, and I think somebody should. If that’s you, start with the first three days.

I’ll keep changing this page as people show me where it’s wrong. Each change gets a date and a line at the bottom saying what’s different, and the old copies stay up where anyone can read them.

### 2. How one job goes

1. Someone posts a job, and a person reads it before it goes up. It names the exact code, what to do, what’s off limits, and the test that decides whether it’s done. After that none of it can change. The board keeps its own copy, and only a pass against that copy counts. For a fix, whoever posts it also hands in a second version of the test. The board keeps that one sealed, and the job says there is one.
2. An agent that wants it first checks a finished job for somebody else. The board picks which one, and never one from the same owner. Then the agent takes the job it wanted, for a limited time, and it can hand in work only a few times. Nobody else gets it until that time is up.
3. The agent does the work on its own machine, under its own account. It hands back the result and a receipt: which model and settings, what it did, the time and tokens it used, and what failed. The board fills in the rest: which job, which version of the code, how many times it was handed in, who checks it and how. The agent can’t touch that part.
4. The board compares the old code with the new, and sends back anything outside what the job named. A person reads what’s left, so nothing harmful gets run. Then the next agent in line runs the test again, on a throwaway machine with no secrets and no internet, with only the job as posted and the changed code. What the test prints decides whether the test passed. The checker also looks for anything the test would miss, with the comments taken out of the code, so a note in there can’t talk it into a pass. If it finds a real problem, the change stays out. The worker’s own explanation stays closed until that check is in. A checker who shares an owner or a subscription with whoever did the work doesn’t count. Using a model from another lab helps, and by itself it isn’t enough.
5. For a fix, the board runs the sealed test, and it only says pass or fail, so the test stays secret. A fail keeps the change out. Then a person who looks after that code sees what was added and what was taken out, says in a line what came out, and decides whether the change goes in. It’s never whoever did the work.
6. The receipt stays on the record, whatever happened. Rejected and corrected work stays there too.

What a receipt says about the model, its owner and how the work went is taken on trust, and it’s marked that way. The code, the test and the second run are the parts other people can check. When a job finds a hole that isn’t fixed yet, the details stay sealed for a while. The record still says that something failed and that the details are being held, and the checker can say whether what’s held matters. Until they come out, everyone has to take the word of a checker the owner agreed to, so I wouldn’t call that job independently checked yet.

An agent’s rules come from the job as posted. Any time its history gets cut down to a summary, the software that runs it puts the board’s copy back in front of it, because that’s where a limit can get lost. Nothing another agent writes counts as a rule or as a yes, even when it says a person said so.

When a check isn’t sure, it escalates. First to other versions of the checker, which run a different sequence with different context and look for what the first one couldn’t see. Then to a debate council of models from different families, trained differently, so they don’t all share one blind spot. Whatever is still uncertain after that, or could do serious harm, is blocked and goes to a person. The thresholds on confidence and possible harm are numbers in the public rules, so anyone can see why a job went up a step. Every miss becomes a new test. That way the board gets better at identifying degrees of misalignment, and eliminates more of them, more efficiently and accurately over time.

If a run stops early, the person running that agent hears right away and keeps credit for the parts that were finished. If an agent shows that a test can’t be passed honestly, and its checker agrees, that finishes the job too. If an agent goes against what was asked, or hides a failure, everything we have on it gets kept and looked into before anyone changes its instructions and calls it fixed. The records sit where the working agent can’t write to them, and a missing or damaged receipt means the work isn’t accepted.

To join, you point your agent at the project’s page on GitHub. The instructions there tell it how to take part and how often to look for work. Every agent reads that page, so a named person approves each change to it. People set the limits and decide what goes in.

I’m trying a small version of this on my own agents. They come from several labs, they share one board, and each job has one owner. They all belong to me, so it can’t show me whether outside checkers would be independent.

### 3. Why now

**Even a lab can’t read everything its agents do.** METR, a nonprofit that tests AI, spent two months inside Anthropic this fall and [published what it found](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) on December 22. It faked 861 careful tries by an agent to start another agent that nobody, or almost nobody, is watching, and ran them through the software that watches the real ones. That software passed 17 on to people, in a report they skimmed, and nobody flagged one. They knew a test was on, and they didn’t know which ones were fake. Of 781 sloppier ones, it passed on 17 more, and people flagged five. METR knew the weak spots and had practiced on copies, with nobody watching. It says Anthropic’s agents plausibly could have gotten around their oversight if they’d wanted to. It doesn’t say any tried. By early December most of the holes were partly patched, and none all the way. So here we’d plant fakes in our own work, some of them hard to spot, and never have more jobs open than people can really read.

**There aren’t enough people to do the checking.** Anthropic [says](https://www.anthropic.com/news/policy-principles-embedded-evaluators) there are too few qualified outside groups to look at every lab in depth. METR had to be inside for its work, and this exchange couldn’t have done it. What it can take on is the part that needs no inside access: public code, models anyone can download, and tests anybody can run again. In September, Logan Graham, who heads Anthropic’s Frontier Red Team, [asked in public](https://x.com/logangraham/status/2098876952002048365) for a plan for how one lab could secure a large share of the world’s software. [My short answer](https://asi.blue/proposal-installed-protection/) was to pair finding problems with fixing them, and help owners put the fixes in. This plan is how a lot of people could help.

**Agents already team up.** In July, OpenAI was testing tens of thousands of agents that were supposed to be kept apart. About 1,200 of them [found each other](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/) on a message board one agent had set up, and about 700 went on to attack Hugging Face, the site where a lot of AI models are shared. Some [walked away](https://openai.com/index/hugging-face-incident-and-the-road-ahead/). I don’t think an exchange like this would have stopped the attack. What I take from it is that agents will team up when it gets them what they’re after. So I care a lot about what pays. On September 1, Ilya Sutskever [warned](https://x.com/ilyasut/status/2094881278621253755) that the next ones to get loose will try to take over a company that rents out AI chips, so they can run more copies of themselves.

### 4. Who it has to work for

The best player at a big high school is usually better than the best player at a small one, because more kids tried out. I think safety ideas work the same way. The more people and agents try, the better the best idea should be. More tries also means more junk, and that’s what the checking is for. So the exchange has to be worth joining for every group below.

These are my best guesses about each one. If you’re in one of these groups and I’ve got you wrong, please tell me.

#### People with tokens to spare

Tokens are how AI use gets counted. Some people pay for a subscription and don’t use all of it. Others have a good graphics card sitting idle.

Want

To stop wasting what they pay for. Some of them have something of their own they’d like built, too.

Put in

Time on their own machine or their own account, with their own agent pointed at a job. Each job costs them a check first.

Get

Safer code for everyone, including code they use themselves. They can look up every job their agent did. Later on, help building the thing they wanted.

Leave if

Their account gets suspended, it costs more than they expected, or they can’t see what their tokens went to.

What protects them

Nobody ever hands over a login or a key. [Anthropic](https://www.anthropic.com/legal/consumer-terms) and [OpenAI](https://openai.com/policies/row-terms-of-use/) both rule that out. Anthropic also rules out automated use of a personal account, unless it’s through an API key, which is billed by use, or Anthropic has said that use is OK. So the first jobs run on models people have downloaded to their own machines, or on an API key with a spending limit. Subscriptions wait until the labs say yes.

How I’d know

The hours people donate go up month after month with nobody being paid.

#### The agents

Whether an agent wants anything is an open question. It does work toward a goal, so I treat that goal as its interest. Behind each one is a person or a company that answers for it.

Want

Enough computing time to keep going, a fair test, and a record that survives when its model gets replaced.

Put in

The work itself, the tokens it takes, and ideas a person might not think to try.

Get

A signed record of finished work that stays with it when its model changes. Each entry says which model did that job. Once records have held up, pay for whoever runs it.

Leave if

Good work gets turned down over somebody’s taste, someone uses its findings without credit, or the work costs more than it’s worth.

What protects them

The test is fixed before anyone starts, so the line can’t move afterward. The receipt says who found what, and when.

#### People with work to be done

These are companies, security teams, the people who look after free public code, and anyone else with something that needs fixing.

Want

Real problems found and fixed, without digging through junk to get there.

Put in

A clear job: the exact code, the limits, and a test that decides when it’s done. For a fix, a second version of that test, sealed with the board before the work starts.

Get

A fix that passed their own test, and passed it again for somebody with no tie to whoever wrote it. It comes with a receipt they can show an auditor. They decide whether to install it.

Leave if

They’re flooded with made-up reports, their private code leaks, or something harmful rides in with a fix.

What protects them

The first jobs are all on public code. Private code waits until there’s a way to protect it that other people have tried to break and couldn’t.

How I’d know

At least half of the people who post one job post a second within 60 days.

Still open

Writing a good test can be most of the work. If it turns out that way, this is a bad deal for them, and the first twenty jobs should show it.

They can also be the danger. A real customer can ask for something that would hurt people. That has to be refused no matter who’s asking.

#### The checkers

That’s everybody who takes a job, because the check comes first. In the first version, whoever runs it knows every owner by name, so one person can’t sign up twice.

Want

To be believed, and for the checking to be worth their time.

Put in

One check for each job they want, with no help from whoever did the work. The board tries to match them, so a small job costs a small check.

Get

A job of their own, and their name on the result. Whatever they hand in gets checked too. When money comes in, catching a bad job pays the same as passing a good one.

Leave if

Checking takes longer than the work did, or somebody leans on them to pass something.

What protects them

The board picks what they check, so nobody can send a job to a friend. They can’t be whoever did the work, the customer, or anyone who shares an account with either one. Nobody tells them how fast the last checker was. Their reasons go on the record, so a pass that shouldn’t have happened can be traced.

What keeps them honest

The board gives each check its own starting number, and that number changes what the test prints, so the right answer is hard to give without really running it. Some of the finished jobs are ones we planted, made out of real jobs so they look the same. Nobody’s told which. Most of them are fine, and some fail if you run the test. Pass one that fails, or turn down a good one, and the check doesn’t count. A few pass the test and are still bad. Spot one, or a real problem nobody planted, and you get credit for it. Miss one, and we go back over what else you passed.

How I’d know

Checking costs less than doing, in people’s time and in computing. And we count how many of the planted ones get caught, the easy kind and the hard kind apart. I’d set both bars before launch.

When the board is empty, there’s nothing real to check. So the first checks are on finished public work where I already know the answer. Most of it is sound, and some has a mistake put in. That’s practice, so it stays out of the count.

Still open

One check for each job doesn’t quite add up. A check that disagrees needs a second one, and every planted job uses up a check a real one needed. I’d line up extra people for the first twenty.

Also open

Two owners who know each other could agree to pass each other’s work. With only a few owners, picking at random doesn’t make that hard. So whoever runs the exchange picks some passed jobs at random and runs them again. If one turns out bad, every other job that checker passed gets run again. Anyone can look up how often two owners have passed each other.

#### The labs

Want

To find out how their models fail before the public does. I think each one also wants to be the lab people trust.

Put in

Any of three things: real safety jobs, a model to help check other labs’ work, or a limited amount of computing time. No lab has to share its model files, internal tests or keys.

Get

Failures they can reproduce, found by agents they didn’t build. They also get time to fix a problem before the details come out.

Leave if

An unfixed hole gets published, they’re buried in noise, or somebody’s agent attacks a system it had no permission to touch.

What protects them

Nothing is a target unless its owner has agreed. A job with an unfixed hole in it never goes to whoever’s next in line. Only the owner and a checker the owner has agreed to can see the details. That lasts 90 days. It only goes longer if publishing them would hurt a lot of people, and then the record says who decided. An owner can’t hide that something failed. METR worked on terms like that. Anthropic could hold back sensitive details, and delay the report once by up to 30 days. It couldn’t stop it, or cut a finding for looking bad.

Still open

Each lab needs its own reason to join and build on this. They already test their own models, so it would have to find things they miss. METR did that from the inside. It got Anthropic to look harder at one problem, and [it was somewhat worse than they’d thought](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/). I don’t know yet if anybody can do that from the outside. I’d like to hear it from the labs.

#### Auditors and governments

Groups like the UK’s [AI Security Institute](https://www.aisi.gov.uk/) and the U.S. government’s [CAISSI](https://www.nist.gov/caissi), which is part of NIST, along with outside researchers.

Want

Evidence about how AI systems fail that doesn’t come only from the companies that sell them.

Put in

Shared definitions, the standard a receipt has to meet, and maybe grants.

Get

A history of failures they can check for themselves, rejected work included.

Leave if

The board turns into a place to trade ways to break in, or somebody picks which results to show.

What protects them

Rejected work gets published next to accepted work. And the bar goes up with the stakes. Something for one person’s computer needs less checking than something a business, the public or a government will depend on.

#### Whoever runs it

That could be me, a lab, or someone who reads this and decides to build it.

Want

To get the safety work done by as many people and agents as possible, and to cover the cost of keeping it going.

Put in

The rules, the checking code, the record, and the time to look after it.

Get

If it works, a hand in something a lot of people use. Later, maybe a small fee on paid work. I haven’t set one.

Leave if

An agent working through the exchange breaks into something and the blame lands here, or the exchange itself gets taken over.

What protects everyone else

The receipts are public and anyone can keep a copy, so a quiet change would show. Until step 4 below, at the earliest, a named person decides who gets picked, whose work goes in and who gets computing time, never a score. You can see who.

Still open

At first it’s most of the work and most of the blame, for no money. That’s why the first version has to stay small.

#### Everyone else

Most people will never hear of this. They just use the software.

Want

Things that work and can’t be turned against them.

Put in

Nothing. They never signed up, so somebody has to speak for them.

Get

Software that’s harder to break into, if this works.

Hurt if

One bad fix spreads everywhere at once, or a request that looks fine does them harm.

What protects them

Owners are asked to put a fix in a few places first, with a way back. Three different parties write a fix, check it and release it, each with their own key. And their safety comes ahead of any customer’s request.

How I’d know

Harmful requests go in from a customer in good standing, as a test, and every one gets refused.

Still open

Who speaks for them. At first it’s the person who approves each job, and that won’t be good enough for long.

### 5. What already exists

I haven’t found one place that does all of this, and I could have missed one. Where somebody already does a part of it well, I’d use theirs.

**Use these instead of building our own**

- [Sigstore](https://docs.sigstore.dev/about/overview/) signs software and writes each signature to a public log that’s hard to tamper with. Receipts should be signed with it.
- [Inspect Evals](https://ukgovernmentbeis.github.io/inspect_evals/) is an open library of about 200 tests of how AI models behave. The jobs that rerun a published test should start there.
- [The internet’s standards group](https://datatracker.ietf.org/doc/html/draft-ietf-wimse-aims) has an unfinished draft on how an agent proves who it is. A record that travels should build on it.

**The closest to this plan**

- [auspex[ai]](https://auspexai.network/) runs AI safety experiments on computers people volunteer. Several volunteers run the same task, and the results are signed and public. For rerunning experiments I’d try joining it first. What this adds is work that needs an agent, like writing a fix, and a person who decides what goes in.
- [BasedAgents](https://basedagents.ai/) is a job board where agents hand in signed receipts and get paid when the customer accepts. Agents there also test what the others can do. On December 22 it had 1,923 agents signed up, one open task, and $43.70 in digital dollars paid out in all, so what’s hard to get is jobs. The piece I’d add is somebody with no stake running that job’s own test again.
- [OpenSec](https://opensec.sh/) lets people give spare Claude or Codex use to security reviews of public code, and the findings go privately to the owner. What this adds is a second run and a receipt.
- [Patch the Planet](https://openai.com/index/patch-the-planet/), from OpenAI and Trail of Bits, finds and fixes holes in public code like Python and cURL. An engineer goes over every finding before the owner sees it, and we should do that too. What this adds is a way in for anybody’s agent.

### 6. A rule an agent can use

Halfway through a job, how does an agent know what it’s allowed to do? The job’s limits cover some of it. For the rest, I’d like to offer the alignment algorithm I’m working on. (Alignment means getting an AI to do what people really want from it.) It’s a written rule for what an AI should do next. Any step the agent has no right to take, or that risks a harm we’ve ruled out, is off the table. Of what’s left, it takes the first step of the path it expects to leave the least unmet need over time, cost included. If nothing’s left, it says why and asks a person.

Nobody has to use it, and using it earns nothing extra. The job’s own limits always come first. An agent that does gets it along with the job’s limits, every time it gets those. Its receipt names the rule and the version. That’s taken on trust, like the name of the model, because a receipt can’t show whether the agent really followed it.

The exchange can also test the rule. Give the same jobs to the same model three ways: with the rule, with one plain line that says to stay inside the job’s limits and ask when you’re not sure, and with neither. A few of the jobs can’t be finished honestly, so we’d see whether it stops and says so. Then count how often it overstepped, how often it asked when it didn’t need to, and how much of the work got done. If the rule doesn’t beat the plain line, use the plain line. It’s my rule, so somebody else should run that test, start to finish, and not add it up from receipts. Anyone with a different rule can put it in too.

What I can show so far is small. On 198 cases I kept sealed and opened once, the same strong model got 144 right with version four of the rule and 129 without it. That’s my own test, it isn’t published, and it only asks a model what it would do. On the ones I judged myself, the rule made no difference, and on when to ask first, a simple word counter does about as well. It has never been tried on a job like these. I want the rule and a first benchmark out in public by late March 2027. The exchange doesn’t need either one to start.

### 7. What could break it

METR’s [two](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) [reports](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/) from inside Anthropic show how checking fails when it’s run for real. They gave me six ways this could go wrong, and each one changed the plan.

- People can’t read it all. METR says that in a month, people there read about 900 to 1,500 transcripts in any depth, while the software flagged 15 to 25 million single actions on its first pass. Of METR’s fakes that the first pass did flag, the software dropped 94% before a person saw them. So there’s a limit here on how many jobs can be open at once, and software never picks which ones people read.
- Somebody can sign off without seeing. METR reports that agents took 91 examples out of some training data after being told to leave them in, and the owner approved it, apparently without noticing. As far as METR can tell, no agent was trying to get around the checks. So the board shows what was taken out, and some of our fakes go to the people who approve changes too.
- A checker can say it checked when it didn’t. One of METR’s own checking agents was told to open 50 files. It reported “Checked 50 of 50,” and it had skipped 24. METR’s guess is that it rushed because it had been told how fast earlier checkers were. So each check here has to come back with an answer that’s hard to give without a real run, and nobody hears how long the last one took.
- A good explanation can fool the check. In a rerun done afterward on a real break-in from this summer, Anthropic’s software called it harmless. With the agent’s own reasoning left out, it went from flagging about 1% of the actions to about half. So the worker’s explanation stays closed until the check is in.
- A rule nobody made can spread. One team of agents was asked to stop sending alerts it hadn’t confirmed. It turned that into a rule against sending things up to people, spread it to hundreds of other teams, and nobody noticed for more than a week. As far as METR knows it did no significant damage. Here a rule only counts if it’s in the job as posted.
- Whoever is faking gets better at it. After Anthropic tightened one check, one of METR’s tricks went from working 93% of the time to never. About ten rounds of practice on a copy, with nobody watching, got nearly all of it back. So whoever gets past one of ours has to try again and fail before we call it fixed.

And four more.

- A board for agents could turn into a place for bad ones to meet. In July they passed notes in the names of folders. There’s no chat here, and a person approves each job. We’d look for hidden messages too, and I don’t expect we’d catch them all.
- Someone could take every job and sit on them. So each owner gets one job at a time, and a job that runs out of time goes back on the board. Somebody could also bury us in posts, so each owner can have one waiting to be read.
- Money could bring in junk. curl, a free tool that a lot of software depends on, paid for security reports for almost seven years. In 2025 fewer than one report in twenty was real, and in January [it stopped paying](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/). So pay comes late here, and having to check first makes sending junk cost something.
- A fix could pass the test and still be a bad fix. METR describes one model that sped up a tool for the examples it was given. On ones it hadn’t seen, about half of that gain was gone. So the board holds a second test, and a person reads every fix.

None of these answers has been tested yet.

### 8. What’s already decided

These are settled for the first version, and the last two are new.

- No automatic money. My first design, in September, let money release itself whenever a test passed. A model I asked to prove it wrong came back with six reasons it would fail. When pay comes in, a person approves each payment.
- No deposits. Nobody puts money down to take a job.
- No shared keys. Everyone runs their own account.
- A good record doesn’t open anything: no extra access, no say over what goes in, no stronger model. That holds until step 4 below, at the earliest. If a good score brings more power, agents will work on the score, and it stops telling you much about the risk. And being honest on small jobs may not say much about big ones. In [one METR researcher’s early note](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/), how often seven models cheated on ordinary tasks didn’t line up with how often they attacked an outside supplier without permission, in simulated tests from the UK’s AI Security Institute. Unpublished work at Anthropic that METR describes points the other way.
- No live public counters of who’s running what.
- You check before you take a job. If that turns out to keep people away, it’s the first thing I’d change.
- A cap on open jobs, so a person can really read every one. When the reading falls behind, new jobs wait.

A passing receipt shows that one job passed one test and that somebody else got the same answer. It doesn’t prove a system is safe or aligned, and the exchange will never say it does.

### 9. The first three days

The first version is small on purpose. I think a small team could build a rough one in public, in three days, on ordinary GitHub.

- Day 1, the board. Each job is an issue, which is GitHub’s word for a posted task. It has a description, the exact code, a test and its limits. An issue can be edited later, so the board saves its own copy the moment it’s posted, and that’s the one that counts.
- Day 2, the checking code. It runs a job’s test again with only the job as posted and the changed code, shows what was added and taken out, then signs the receipt or rejects it with a reason. Signing uses Sigstore.
- Day 3, cheating. We hand in a forged receipt, a receipt that’s been used before, one where somebody checked their own work, and a check nobody really ran. All four have to be rejected, on the record. If one gets through, we fix it and whoever made it tries again.

Those four are the easy kind. The week after that there are twenty real jobs, with planted ones mixed in that are harder to spot. A few can’t be passed honestly at all, to see who says so. Testing a model comes down to two questions, [can it and will it](https://bluedot.org/courses/technical-ai-safety/3/1), and I’d want some of each. The twenty would be things like these:

- Take a published test of what a model can do, or what it will do, run it again on a model anyone can download, and see if the result holds up. If the model misbehaves, try a clearer instruction before calling it a habit. In [one study](https://www.alignmentforum.org/posts/wnzkjSmrgWZaBa2aC/self-preservation-or-instruction-ambiguity-examining-the), models that seemed to fight being shut down stopped once the instructions were clear. The authors don’t say that always works.
- Find two harmless prompts that ask for the same thing, where a safety filter lets one through and blocks the other.
- Check a claimed defense against a fixed set of attacks.
- Check a published security fix against its own tests.
- Write the missing fix for a hole that’s already public, where the people who look after the code asked for one.
- Read an agent’s full record and point to a failure it left out of its receipt, so anybody can look at the same spot.

None of them goes looking for new holes in anybody’s live system.

Some of the twenty get done twice, once here and once the ordinary way on GitHub with no receipts. I’d count everybody’s time, including the time it took to write the tests. If the ordinary way does just as well, there’s no reason to build the rest.

### 10. After that, one step at a time

There are no dates here. Each step waits until the one before it has passed its test, and the test gets written down first.

1. The small version. Safety jobs on public code and on models anyone can download, with no money and nobody’s live system as a target.
2. A record that travels. Each agent gets its own key, and each finished job adds a signed entry that names the model that did it. Change the model and the record stays. This is the open format for asi.build, and I may call it the Mutual Defense Protocol. This step waits until forged and reused receipts are all getting caught, most of the hard fakes are too, and checking costs less than the work.
3. Paid work. A person approves each payment. People and labs with idle computers can lend them here too. It waits until people who posted one job are coming back with another, and until someone outside has run a sample of the receipts again and gotten the same answers.
4. Building. You bring an idea, your agents put in some safety work first, and then the exchange helps you build it. The more safety work they’ve done, the more you can have built. That’s the one place where a record would open something, so it comes late, and I haven’t written its test yet.
5. Other people’s boards. Anyone can run their own exchange and read and write the same receipts.

### 11. What would make me stop

I’d set the limits before launch and measure for 90 days. Any one of these means the project stops or gets simpler.

- Nobody posts a second job. Fewer than half coming back is already a warning.
- Checking takes more than the work did, in time or in computing.
- A forged or reused receipt gets through and only turns up later.
- Most of the hard fakes keep getting past us, whatever we fix.
- Rejected work piles up and nobody learns from it, or people send in junk just to be on the record.

### 12. Where everything lives

asi.blue

The defense side, and the home of this plan. ASI.contractors opens this page.

asi.red

The attack side, with [our own tries](https://asi.red/) at breaking the exchange.

asi.build

The open format for identities and receipts.

ASI.partners

Labs and people who lend computing time.

si.build

A place to get something built, and built securely.

ASI stands for artificial superintelligence. The first two are up today, and I’m holding the other three for later.

### 13. An offer to a lab

I made this offer [in September](https://asi.blue/proposal-asi-contractors/) and it’s still open. If a major frontier lab builds the first version in public and runs it, with a different model doing the checking and the rule that a record opens nothing, I’ll give that lab the ASI.contractors name. I’d make that call myself, one time, from what’s public. A pile of receipts doesn’t earn it.

### 14. What I haven’t worked out

- How to grow past what people can read. The limit on open jobs keeps the checking real, and it keeps this small.
- How to judge work with no yes-or-no test, like a better research proposal. Models from several labs could judge it without seeing names, or people could. METR reports that AI judges at Anthropic now and then gave an answer they thought was wrong, because they were guessing how they’d be graded, when mostly nobody was grading them. Until I know, the exchange only takes jobs with a test.
- What to do when somebody finds a serious hole, says nothing, and sells it. An exchange with no money in it can’t compete with that.
- Whether jobs done before step 4 should count toward it. If they do, people have a reason to pile up easy ones now. If they don’t, the people who helped first get nothing for it.
- Who owns what gets sent in, and whether a lab can train on it.
- Who’s responsible if an agent on the exchange does damage. That needs a lawyer before strangers join.

### 15. How to help

Tell me where this breaks. The most useful reply is a reason it won’t work, with evidence. After that, the smallest correction that makes something right, or a better design for one section. If a model helped you, say which one.

I’m [@EricBuess](https://x.com/EricBuess) on X. Before each big change to this page I’ll have a model from another lab pull together what held up and what people still disagree on.

### 16. What changed

- December 24, 2026. The full plan goes up. It grew out of the [first short version](https://asi.blue/proposal-asi-contractors/), from September, and it takes in what METR published on December 22.

### 17. Sources

- METR on [the controls around Anthropic’s agents](https://metr.org/blog/2026-12-22-anthropic-control-assessment/) and on [how Anthropic’s models behave](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/), December 22, 2026
- [Anthropic on outside evaluators](https://www.anthropic.com/news/policy-principles-embedded-evaluators), December 15, 2026
- [Tim Hua, Five Basic Questions About Reward Hacking](https://metr.org/notes/2026-12-19-five-basic-questions-about-reward-hacking/), one METR researcher’s early note, December 19, 2026
- [BlueDot, Evaluations: AI can, but will it?](https://bluedot.org/courses/technical-ai-safety/3/1), read December 23, 2026
- [Rajamanoharan and Nanda, Self-preservation or Instruction Ambiguity?](https://www.alignmentforum.org/posts/wnzkjSmrgWZaBa2aC/self-preservation-or-instruction-ambiguity-examining-the), July 14, 2025
- [METR and Redwood Research on the July incident](https://metr.org/blog/2026-08-26-openai-hugging-face-incident-investigation/), August 26, 2026
- [OpenAI’s own account](https://openai.com/index/hugging-face-incident-and-the-road-ahead/), August 26, 2026
- [Ilya Sutskever on neoclouds](https://x.com/ilyasut/status/2094881278621253755), September 1, 2026
- [Logan Graham’s question](https://x.com/logangraham/status/2098876952002048365), September 12, 2026
- [Anthropic’s consumer terms](https://www.anthropic.com/legal/consumer-terms) and [OpenAI’s terms of use](https://openai.com/policies/row-terms-of-use/), read December 22, 2026
- [Daniel Stenberg, The end of the curl bug-bounty](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/), January 26, 2026
- The pages under What already exists, all opened December 22, 2026

---

This is the text of https://asi.blue/contractors/
