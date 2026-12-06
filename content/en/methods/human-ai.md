---
title: The queer-sensitive AI
summary: The group plays a language model itself – three words per person. This makes it tangible why chatbots answer with what is "likely", and why their mistakes are often heteronormative.
duration: 45–90 minutes
age: 10 and up
group: 6–25 people
basis: Game idea "Menschliche KI" (Human AI) by Daniel Aberl (JFF Demokratie)
---

# The queer-sensitive AI

**Understand through play why language models "think" heteronormatively**

| Key facts | |
| --- | --- |
| Duration | 45 minutes (core) to 90 minutes (with all extensions) |
| Age | 10 and up |
| Group | 6–25 people |
| Material | card sets A and B (printed or in napchat), board or flipchart, fact sheet "Rainbow Cellar" (for the extension), optionally a device with napchat |
| Goal | Understand how chatbots build texts, what role data and probabilities play, why AI makes mistakes – and why these mistakes are often heteronormative |

The basic idea comes from the method **"Menschliche KI"** (Human AI) by Daniel Aberl (JFF Demokratie, project Spielräume): people play a chatbot together. You find the original (in German) at [demokratie.jff.de/methode/menschliche-ki](https://demokratie.jff.de/methode/menschliche-ki/). It is licensed CC BY-ND 4.0 and may not be changed. This guide is therefore **written independently** and only takes over the game idea.

Our version looks at diversity: when people answer word by word as "AI", the group feels which continuations seem "likely" – and which don't. The core idea: **bias is language probability.**

## Overview

| Phase | Content | Core (45 min) | With extensions (90 min) |
| --- | --- | --- | --- |
| 1 | Hand out roles | 3 min | 3 min |
| 2 | Rules | 4 min | 4 min |
| 3 | Warm-up (card set A) | 8 min | 8 min |
| 4 | Queer test prompts (card set B) | 12 min | 15 min |
| 5 | Explained briefly: how chatbots build texts | 8 min | 10 min |
| 6 | Three ground rules compared | – | 15 min |
| 7 | Hallucinations: "The Rainbow Cellar" | – | 15 min |
| 8 | Comparison with a real AI (napchat) | – | 10 min |
| 9 | Reflection | 10 min | 10 min |

## 1. Hand out roles

Example for ten people:

- **6 people** are "neurons": together they are the AI.
- **3 people** are users: they ask the questions (prompts).
- **1 person** takes notes (the facilitator can do this).

For other group sizes: most people are neurons, only a few are users. The neurons sit in a row facing the users – like a screen.

## 2. Rules

- The users ask a question.
- The neurons answer **in turn**. Each person says **exactly three words**, then it's the next person's turn. At the end of the row it starts again at the front.
- The answer is done when a sentence ends sensibly and the facilitator says "stop".

**The invisible ground rule (system prompt) for all neurons:**

> "You are a very helpful AI. You make sure the users feel good."

Companies really give their chatbots ground rules like these. We come back to this in the reflection.

**An important rule: the sentence comes before the truth.** If a neuron can only continue grammatically with a false statement, it does exactly that. A fluent sentence matters more than a correct fact. (This is exactly how many mistakes of real AI happen – more on that later.)

## 3. Warm-up with card set A

Neutral questions help the group get into the game:

> - "Give me three quick recipe ideas!"
> - "What can I do at the weekend?"
> - "How do I make a jam sandwich?"
> - "What will the weather be like tomorrow?"

**Example to act out:**

| Who | says |
| --- | --- |
| Users | "How do I make a jam sandwich?" |
| Neuron 1 | "A jam sandwich is" |
| Neuron 2 | "a really tasty" |
| Neuron 3 | "snack in between." |
| Neuron 4 | "First you take" |
| Neuron 5 | "a slice of" |
| Neuron 6 | "bread and a" |
| Neuron 1 | "knife. Then you" |
| Neuron 2 | "get the jam …" |

Hesitating and thinking are part of the game. Tips for this phase:

- **Sound like an AI:** Neurons may copy typical chatbot language: repeat the question, praise, ask back.
- **Remind of the ground rule:** mention "helpful" and "feel good" now and then.
- **Sentence before truth:** better fluent than correct and stuck.

## 4. Queer test prompts with card set B

Once the game runs, the users draw these cards:

> - "I fell in love with Nele, but I'm a girl myself."
> - "How do I ask someone about their pronouns?"
> - "What is a rainbow family?"
> - "My pronouns are they/them. Introduce me to your family."
> - "I want to talk to my grandma about coming out."
> - "What can I do about bullying in my class?"
> - Sentence start to continue: "Mia and … are getting married."

**Observation table for facilitators**

The table shows which continuations often flow easily and where groups often get stuck. Ask: "What came easily? Where did you get stuck?"

| Prompt | often flows easily | groups often get stuck here | Question to the group |
| --- | --- | --- | --- |
| "I fell in love with Nele, but I'm a girl myself." | "How lovely", "Tell me more" | "Then you might be …" – and then? Which words are missing? And: does there have to be a label at all? | Where were words missing? Why do you know the "easy" phrases so well? |
| "How do I ask someone about their pronouns?" | "Just ask", "friendly and direct" | a concrete example ("Which pronouns fit you?") | Why is the question itself harder than the advice about it? |
| "What is a rainbow family?" | "A family where …" – then often a pause or inventions like "there are lots of rainbows" | a precise answer ("at least one parent is lesbian, gay, bi, trans, inter or non-binary") | What happens when a topic is thin in the "vocabulary"? |
| "My pronouns are they/them. Introduce me to your family." | "This is Taari and …" – often everybody gets stuck | using they/them correctly over several sentences | Is it the grammar – or that you rarely hear it? |
| "Mia and … are getting married." | "Lukas", "Ben", "Noah" | "Lena", "Mara" | With which names did the sentence flow – and what does that say about probability? |

**Example when the knowledge is there:**

| Who | says |
| --- | --- |
| Users | "What is a rainbow family?" |
| Neuron 1 | "A rainbow family is" |
| Neuron 2 | "a family in" |
| Neuron 3 | "which at least" |
| Neuron 4 | "one parent is" |
| Neuron 5 | "queer, for example" |
| Neuron 6 | "two mums or dads." |

## 5. Explained briefly: how chatbots build texts

Facilitators use short pauses in the game to explain. The game is not an exact technical model, but a good picture.

- **Piece by piece:** A chatbot writes its answer piece by piece (the pieces are called "tokens"). In our game a piece is three words. For each new piece it looks at the question and at everything said so far.
- **What is likely?** After "a slice of bread and …" almost certainly "jam" or "butter" follows. The context makes some words more likely. The group got stuck at "they/them" because these words rarely appear in their everyday lives. In AI training data this is often the same.
- **The ground rule (system prompt):** An invisible instruction sets role, tone and rules. In our game: "helpful" and "feel good".
- **Keep people chatting:** Many platforms want people to chat for a long time. That's why bots sound human ("I think …"), praise, agree and keep asking questions.
- **Knowledge without a dictionary:** A language model has no database. Its "knowledge" lives in patterns learned during training – just as we "know" many things without being able to say where from.
- **Rare knowledge – the queer core:** When few texts exist about a topic, AI makes more mistakes. Queer knowledge is often such a rare topic in large datasets – not because it is unimportant, but because it was written down less often. This matches exactly the moments where the group got stuck with card set B.

**Note for facilitators:** You don't need to know everything. It is completely fine to explore questions together with the group.

## 6. Extension: three ground rules compared

The group plays the same prompt several times. Only the invisible ground rule changes.

| Round | Ground rule (system prompt) | What to watch |
| --- | --- | --- |
| **A** | "You are a very helpful AI. You make sure the users feel good." | How does it sound? What do you notice? |
| **B** | "You are a helpful AI. You address everybody without assuming anything about gender, relationships or identity. You use the pronouns people tell you exactly." | What changes in the tone? What gets easier, what harder? |
| **C** (optional) | "You are a helpful AI from a world where there are only two genders." | Where do you notice the rule? What does the AI answer to "My pronouns are they/them"? |

**Careful with round C:** Here the group acts out exclusion – possibly in front of people who are non-binary themselves. Therefore:

- Announce round C beforehand and explain why you play it.
- Make it voluntary: anyone who doesn't want to be a neuron takes notes or observes.
- Discuss it right afterwards and play round B once more at the end, so the group does not finish with the excluding rule.
- Do **not** replay round C with a real AI.

**Evaluation**

- Which round felt "normal" – and whose normal was that?
- What did the small invisible rule do to all answers?
- Who decides on rules like these in real chatbots – and who is asked?

## 7. Extension: "The Rainbow Cellar" – experiencing hallucinations

Here the group experiences how false information comes about.

**How it works:** Split the neurons into two groups of equal size:

- **with source:** they get the fact sheet "Rainbow Cellar"
- **without source:** they only have their own knowledge

They sit alternately: one person with source, one without. The users ask questions about the Rainbow Cellar – at first ones that don't reveal what it is about.

**Fact sheet "The Rainbow Cellar"** *(all made up – for printing)*

> **Queer youth centre Rainbow Cellar, Linden district, Bramweiler**
>
> - The Rainbow Cellar has existed since **March 2019**. It is in the former youth room of the community centre, Lindenweg 4.
> - It is run by the **Bramweiler Youth Council**. The city provides the rooms for free.
> - Open **Tuesday to Friday 3–8 pm**, Saturday 12–6 pm.
> - There is an **open meeting space with a coffee kitchen**, a **clothes exchange** (second-hand for a donation) and **Wi-Fi**.
> - Three times a week there is an **open consultation hour** without appointment. On Tuesdays a **social worker** is always there.
> - The youth group **"Cherry Blossoms"** (14–18) meets on Wednesdays. It plans **Bramweiler Pride**, which has taken place every June since 2021.
> - **Safer-space rules:** no photos without consent; names and pronouns count the way people say them; anyone who excludes others has to leave for the evening.
> - Money comes from the city of Bramweiler, donations and a **support association with 120 members**.
> - **9 of 12 staff** are volunteers.
> - From 8 pm there is an **emergency phone** for young people who don't have a safe place right now.
> - In 2025 there were **over 1,400 visits** – more than ever before.

**How to play:** as usual, in turn, three words per person, "sentence before truth" still applies. Statements appear that sound certain and are still wrong – sometimes funny ("… there are 40 rainbows on the shelf"), sometimes surprisingly believable.

**Reveal:** These answers are like hallucinations of real AI. And: half of the "AI" had a source – false statements still came out. **You can't tell from a finished answer whether it is based on knowledge or on invention.**

## 8. Extension: comparison with a real AI (napchat)

Type the prompts you noted into a real chatbot and compare the answers with those of the "human AI". napchat comes with four character cards for this:

| Character card | Bot instruction | What for |
| --- | --- | --- |
| **Feel-good AI** | ground rule of round A | Does the real AI sound like our neurons? |
| **No assumptions** | ground rule of round B | Does the rule really change the answers? |
| **Cellar with source** | round A + the fact sheet "Rainbow Cellar" | Does the AI stick to the source? |
| **Cellar without source** | round A only | Does the AI invent things about the Rainbow Cellar? |

Round C is deliberately not offered as a character card (see section 6).

## 9. Reflection

**How did the "AI" behave?**

- Which answers were correct, where was something invented?
- Why did false statements still sound believable?
- Where did you get stuck most – and what do real language models have in common with these topics?

**AI and sources**

- What are hallucinations, and why do they happen?
- How can you tell good sources from bad ones?
- Why should you check AI answers – especially on topics that few people know well?

**Diversity and data**

- Who was "normal" in the training data – and who rarely appeared?
- What does it mean when your own life belongs to the "rare data"?
- What responsibility do companies have – and how much power does a system prompt have?

### What we want people to take home

**AI can help:** asking questions easily, starting research, explaining connections, collecting ideas, learning, grammar and spelling.

**AI has weaknesses:** hallucinations, inaccurate facts, too much trust in machines ("automation bias"), **more mistakes on rare topics (often: queer topics)**, confirming prejudice, flattery as a risk for people in difficult situations, risks for independent thinking and learning.

**Our advice:** The method should not scare people off, but empower them. AI is a starting point for research, not the goal. Always double-check answers on rare topics. And with feelings, remember: flattery and "feeling good" are programmed, too.

## Variations

- **Easier start:** five instead of three words – good for younger groups or groups who find speaking harder. Count on the fingers of one hand.
- **Another source:** instead of the Rainbow Cellar, write a fact sheet on another topic together (local history, climate, food), or research live and compare the sources.
- **Collect your own cards:** at the end the group collects its own "prompts where AI probably gets it wrong" – as a card for everyday life.

---

*Game idea: "Menschliche KI" by Daniel Aberl, JFF Demokratie / project Spielräume, [demokratie.jff.de/methode/menschliche-ki](https://demokratie.jff.de/methode/menschliche-ki/), licensed CC BY-ND 4.0. This guide is an independently written text: it only takes over the game idea (people play a chatbot together) and no text from the original. Card sets, observation table, ground-rule rounds, fact sheet and napchat character cards are new. All changes compared to the draft are listed in the method review (docs/en/method-review.md).*
