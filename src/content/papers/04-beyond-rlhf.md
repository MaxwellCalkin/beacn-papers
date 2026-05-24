---
title: 'Beyond <em>RLHF</em>'
subtitle: 'On beacn as a public preference layer for AI training — a complement, not a replacement.'
abstract: 'RLHF gets preferences from labelers in narrow contexts. beacn gets preferences from anyone, on the largest possible question. The two are not in competition; they answer different questions. But the second has been missing.'
paperNumber: 'I.04'
series: 'Volume I'
date: 2026-05-23
featured: true
weight: 40
tags: ['alignment', 'RLHF', 'AI']
author: 'Maxwell Calkin'
---

Reinforcement Learning from Human Feedback is the technique that made modern large language models usable. The mechanism is simple in outline. A model produces two candidate responses to a prompt. A human rater picks the better one. The model is updated to make the chosen response more likely. Repeat at scale, and a model that was rude becomes polite, that was confused becomes helpful, that was off-topic becomes on-topic.

The technique is a triumph of engineering pragmatism. It is also, when examined, a strange basis for the values of systems that are going to be present in every consequential domain of human life.

## Who is rating whom, about what

The labelers in an RLHF pipeline are typically a few hundred to a few thousand contracted workers, often selected for English fluency and ability to follow long instructions. Their judgments are made in short windows. The prompts they rate are dominated by the immediate concerns of the company building the model: helpfulness, harmlessness, conformity to a style guide.

Within those constraints, RLHF works beautifully. The model learns to be the kind of assistant the company wants it to be.

But there are at least three things RLHF, as currently practiced, cannot do well.

First, it cannot ask **large questions**. The labeler is shown a prompt-and-response pair, not asked *what kind of world should this model contribute to building?* The training signal is local; the consequences are global.

Second, it cannot reach **broadly enough**. The set of people who have any influence over what a frontier model values is, by current numbers, in the low thousands. The set of people whose lives the model will affect is in the low billions.

Third, it cannot capture **aspirational** preference. RLHF measures what people, in the moment, prefer between two specific options. It does not measure what they would, on reflection, want the future to look like. These are different objects. The first is fast and revealed; the second is slow and considered. Almost all of philosophy is about the difference.

## What beacn supplies

beacn provides a different kind of preference data, with different properties. The unit is not a chosen-response pair but a posted vision and an aggregated vote. The contributor is not contracted. The question is not local. The aspiration is the whole point.

Three properties stand out.

**Aspiration.** A vote on beacn is a vote about a future, not a moment. It is the answer to *would I want to live in this?* rather than *which of these two replies is more helpful?* The horizon is longer. The signal is qualitatively different.

**Multimodality.** beacn welcomes images, stories, sketches, policy proposals, code, music. RLHF datasets are overwhelmingly text. The space of human preference is not. See [Paper I.08](/papers/08-multimodal-futures).

**Publicness.** RLHF labels are private to the lab. beacn votes are public, and the goodness direction is openly queryable. The training signal becomes an object that researchers, policymakers, and citizens can argue about. The argument is the point.

## Not a replacement

Nothing in the above suggests beacn should *replace* RLHF. The two are complementary. RLHF tunes a model to be a usable assistant in a thousand specific contexts; that is irreplaceable, and beacn cannot do it. beacn, in turn, supplies the long-horizon preference signal that RLHF is the wrong shape to collect.

The cleanest framing: RLHF gets you a model that *behaves* well. beacn gets you a model that can answer the question *behaving toward what*?

A frontier lab using both has two distinct preference layers, asking distinct questions. A local rater chooses between two responses. A global signal nudges the model toward the futures more than a million voters indicated they want to live in. The first preserves usability. The second preserves alignment with the species rather than alignment with the company.

## Risks

beacn-style data is not magic. Several risks are worth naming.

- **Self-selection.** Beacn users are not representative. The goodness direction is the direction of the people who showed up.
- **Gaming.** Public preference layers are gameable in a way private RLHF is not. Reputation systems and vote analysis can mitigate but not eliminate this.
- **Drift.** What humanity wants in 2026 may not be what humanity wants in 2046. A static training signal is a snapshot, not a compass. See [Paper I.12](/papers/12-living-signal).
- **Aggregation collapses disagreement.** Two posts can be equally upvoted by groups whose values fundamentally conflict. The arrow they jointly produce points nowhere useful.

These are real. They are also tractable. They are the standard problems of any democratic mechanism, applied to a new substrate.

---

The current way large models learn what we want is a private contract between a small set of raters and a small set of companies. This was an acceptable bootstrap. As a long-run arrangement for the systems that will be most consequential to human life, it is obviously insufficient.

A public preference layer — multimodal, aspirational, contested, open — is something we will eventually need. beacn is one of the early sketches of what it could look like.
