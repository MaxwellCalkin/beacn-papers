---
title: '<em>Multimodal</em> Futures'
subtitle: 'On why a preference signal made only of words is insufficient.'
abstract: 'A picture of a child planting a tree carries information that no sentence about a child planting a tree can. If we want to teach AI — or each other — what a good future feels like, the signal must be multimodal. beacn treats this as a constraint, not a convenience.'
paperNumber: 'I.08'
series: 'Volume I'
date: 2026-05-23
featured: false
weight: 80
tags: ['multimodality', 'AI', 'preference data']
author: 'Maxwell Calkin'
---

A great deal of how humans actually represent the good is non-verbal. We carry images of meals, of light through a kitchen window, of a particular kind of laughter. We carry songs that mean something we could not say. We carry the smell of rain on dry ground. These are not decorative. They are the load-bearing structure of our sense of what is worth wanting.

A preference dataset made only of text is therefore making, structurally, a sacrifice. Text can describe a kitchen window, but the description is not the thing. The cognitive content of the original image — the specific quality of light, the proportions, the affective resonance — is mostly lost in the translation, and what remains is the part that happens to survive verbalization. That is a *biased sample* of what people actually prefer.

This matters more than it might seem. The bias is not random. It systematically favors the modes of human experience that articulate well — the analytical, the discursive, the rule-bound — over the modes that don't — the affective, the aesthetic, the embodied. A model trained on a text-only preference signal learns to be aligned with what people *say* they want, which is a noisy and culturally specific projection of what they *actually* want.

## What beacn does differently

beacn welcomes images, text, sketches, video, sound, code, schematic diagrams. The set of allowed modalities is open. The vote is the same across modalities; the embedding model resolves them into a shared semantic space.

The consequence is a preference signal whose dimensionality matches, much more closely, the dimensionality of human valuation. A user voting on an image of a redesigned hospital ward is contributing to the goodness direction in ways a text-only system cannot replicate, no matter how detailed the description. The image carries spatial relationships, lighting, materiality, the implicit emotional architecture of the room. These are real preferences. They belong in the signal.

The same is true for a song that captures what a particular kind of evening should sound like, or a one-frame storyboard that captures a kind of relationship between strangers, or a sketch of a public square whose proportions imply a certain kind of civic life. These are all preference data. A platform that omits them is leaving most of the signal on the floor.

## The technical situation

The technical machinery to make this work has matured very recently. Robust multimodal embedding models — capable of placing images, text, and sound in a single coherent latent space — are now commodity infrastructure. Five years ago, building a multimodal preference platform would have required a research effort. Today it is a standard architectural choice.

What has not matured is the social practice of multimodal preference elicitation. Almost no large preference dataset in active use for AI training is meaningfully multimodal in the way beacn is. RLHF datasets are text. Click logs are sparse and tied to specific products. Public datasets like those used for benchmarking are usually narrow.

beacn is, in this sense, ahead of the institutional curve. The data it accumulates is the kind of data that, in a few years, frontier labs will wish they had been collecting all along.

## What multimodality enables

Three things in particular become possible.

**Embodied preference**. People can vote on what a city *looks like*, what a hospital *feels like*, what a family dinner *sounds like*. The preference object can be embodied, not abstract.

**Cross-cultural legibility**. A text-only preference system is, in practice, an English-language preference system, with all the cultural skew that implies. An image of a market in Lagos and an image of a market in Tokyo can both function as preference objects without first being translated into a single shared linguistic frame. This widens the population whose preferences are even *capturable*.

**Compositional thinking**. The most interesting posts on beacn tend to combine modalities — an image with a short fable, a sketch with a policy proposal, a song with an annotation. These compositions are where most of the real imaginative work in the platform happens. A monomodal platform would not even allow them.

---

The future will be lived through all of human perception, not just the part of it that fits into a paragraph. A preference signal honest to that fact has to be multimodal from the beginning. beacn is the first preference platform at any scale that treats this as obvious. It will not be the last.
