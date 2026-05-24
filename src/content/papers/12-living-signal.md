---
title: 'The <em>Living</em> Signal'
subtitle: 'On why the goodness direction must evolve — and what that costs.'
abstract: 'A static signal of human values is a museum piece — useful for history, dangerous for guidance. The goodness direction is described as living. Taking that adjective seriously is harder than it sounds and matters more than it sounds.'
paperNumber: 'I.12'
series: 'Volume I'
date: 2026-05-23
featured: false
weight: 120
tags: ['evolution', 'temporality', 'design']
author: 'Maxwell Calkin'
---

A photograph of what humans wanted in 1955 is a beautiful document and an unsuitable basis for policy. Anyone using it as policy would be aligning the present to the preferences of a different population — a population whose deepest convictions on race, gender, war, and the family have, in many cases, been overturned by people who had to do considerable moral work to overturn them. To freeze the past as a guide is to refuse the moral work the present generation is doing.

A signal of human values that wants to be useful for guidance must therefore be *living*. It must change as we change. The phrase the platform uses — *living signal* — is, in this sense, exactly right. The technical and design implications, however, are significant, and they are easy to underweight.

## What "living" requires

A living signal is not just a signal that gets updated. It is a signal whose update mechanism preserves several properties that are not automatic.

**Memory without inertia.** The signal should remember enough of its past to be a coherent thing — not whipsawed by every news cycle — but not so much that it cannot register a real value shift when one occurs. Most simple aggregation rules fail at one or both of these. Pure averaging gives too much weight to the past. Pure recency gives too little.

**Visible drift.** When the signal shifts, the shift should be observable, not buried inside an opaque update. A goodness direction that visibly moves is more trustworthy than one that mysteriously moves. Trust requires the ability to inspect.

**Resistance to capture.** A living signal is, by definition, *manipulable* — any system that can update can be manipulated into updating in a particular direction. The design problem is not to prevent updating but to ensure updates require breadth of participation, not concentration of effort.

**Continuity with the past.** A new generation cannot start the goodness direction from zero. The trace of what previous voters cared about should remain accessible — both because the previous voters' work was real, and because the comparison is itself informative. *We used to want X. We now want Y. Why?* is one of the more useful questions a society can ask itself.

Each of these is a design challenge. None of them is solved trivially.

## The temporal architecture

The cleanest mental model for a living signal is layered. Three layers do most of the work.

The **slow layer** is the cumulative goodness direction over the platform's history. It updates with strong damping. It is the closest thing to an institutional memory. It is the direction one points to when asking *what does this platform stand for?*

The **fast layer** is the goodness direction over the last week or month. It updates quickly. It is the layer that registers cultural shifts, new aesthetic movements, sudden refocusings around events. It is the direction one points to when asking *what are people leaning toward right now?*

The **delta layer** is the *difference* between the two. It is, in some ways, the most informative of the three. It tells you not where humanity is, but where it is *moving*. A society's trajectory matters as much as its position. The delta is the trajectory.

A platform that exposes all three is doing something none of its predecessors have done. It is offering a public, real-time, multi-layered model of the *temporality* of collective preference. This is alignment-relevant. It is also culturally interesting in its own right.

## What it costs

The cost is complexity, both technical and interpretive.

A static signal can be summarized in a sentence: *these are the values*. A living signal cannot. Communicating to a non-technical audience that *the goodness direction is here, but is moving toward there at this rate, with this much disagreement, distributed in these ways across modalities* requires considerably more institutional patience than most discourses currently have.

It also requires that the platform resist the temptation to *flatten the signal for the press*. A simplified one-sentence summary of the goodness direction is easy to generate and dangerous to circulate, because the simplified version will be the version that influences decisions. Maintaining the complexity of the signal in public is an editorial discipline, not a technical one.

## A final note on humility

The deepest implication of treating the signal as living is that the platform cannot, at any moment, claim to have the right answer. It can only claim to have the current answer, derived from the current participants, in the current frame, with the current update rules. This is an honest stance. It is also an unstable one — humans, including the humans running the platform, tend to drift toward over-claiming what their instruments measure.

Resisting that drift is part of the platform's continuing job. A signal is living only as long as the institution around it remembers that it is.
