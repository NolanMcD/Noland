---
layout: landing
title: "Blanket: Research Brief"
permalink: /projects/nfl-big-data-bowl/brief/
description: "What sustained coverage proximity measures, where it fails, and why combine-to-coverage prediction remains unproven."
---

# Blanket: Can combine drills tell us who stays close?

**Nolan McDermott · NFL Big Data Bowl 2027 · Submitted December 31, 2026**

[Explore the interactive analysis](/projects/nfl-big-data-bowl/) · [Reproduction notebook](https://github.com/NolanMcD/Noland/blob/main/notebooks/blanket-reproduction.ipynb)

At the throw, 279 cornerback–receiver pairs were less than a yard apart. Only **nine** had averaged less than a yard apart since the snap. If a scout wants a corner who can stay close through a break, a freeze-frame at release leaves out most of the story.

I tested whether a corner’s ability to regain speed after a turn at the combine helps predict sustained proximity in NFL man coverage. **The strongest lead was reacceleration in the 45° backpedal transition.** It reduced prediction error by 0.037 yards using pre-draft inputs. Once I included how far the corner lined up from the receiver in NFL games, the gain was just 0.002 yards. Both estimates are compatible with worse predictions.

My recommendation: use the tracking to pick contrasting clips for a coverage meeting. Don’t move a prospect up the board on these results.

## Two ways to finish tight

I call a rep a **Blanket** if the time-weighted mean distance between the corner and the same proposed receiver is strictly below one yard from snap through throw. I measure straight-line distance at synchronized timestamps, integrate with the trapezoidal rule and divide by duration. A defender can briefly lose ground and still qualify.

<img src="/assets/images/blanket/coverage-context.png" alt="Nine pairs were tight by both measures, 270 only at the throw, four only on average and 591 by neither." style="max-width:100%;height:auto">

*Figure 1. Starting distance changes what a low average means. Ten of 13 Blankets began under two yards apart; none began three to five yards apart.*

The four average-only cases are the ones I’d watch first. Did the receiver separate on the final break? None finished two full yards away, so calling these blown coverages would overstate the evidence. Next, pull throw-only cases that started at least three yards apart. Did the corner close deliberately from depth, or did the route come back toward him? Compare both groups with reps tight by both measures.

The notebook builds a repeatable 12-clip queue, four per group. Verify the assignment on film before interpreting the gap, then compare leverage, route and timing. A corner protecting against a vertical release may be doing his job by conceding space. Removing just the first half-second raises the qualifying count from 13 to 63. That sensitivity is why I keep the full window visible.

## Who was actually measured?

I linked combine records to players by NFL ID and draft year, then followed those IDs into 2023–25 regular-season games. I required corner or slot-corner alignment, team and individual man labels, and a completion, incompletion or interception on a non-nullified play.

Of 4,777 candidate reps, 1,859 had no tracked route runner at the snap and 1,966 had none within five yards. I froze the nearest observed runner at the snap, required a one-yard lead over the next candidate when present, and rejected duplicate claims across measured corners. I required both endpoints, at least one second, at least 90% of expected 10 Hz samples and no gap over 0.2 seconds.

That left **874 inferred pairs across 43 corners**, with 13 provisional Blankets (1.49%). Missing reps are excluded, not failures. On 516 retained reps only one runner was visible at the snap. An untracked receiver could be the actual assignment. The distance screen also underrepresents off-man coverage. This is a selected sample, not a league rate.

## What a scout could know on draft day

With just 13 positives, I modeled each corner’s continuous mean separation rather than a rare binary event. I held out one entire corner at a time among the 26 with at least ten reps. Each corner counted equally. Ridge regression used a fixed penalty of one, with median imputation and scaling fitted only on training players.

I used combine sensor tracking to find the largest moving direction change over approximately 0.4 seconds after three-frame smoothing. Around that turn I measured minimum speed, speed lost per second into the turn and speed regained per second out of it, using flanks extending 0.6 seconds either side of center. I took each player’s median across attempts and added one trait at a time to height, weight and forty time.

**Table 1. Held-out mean absolute error in yards, without NFL inputs.** Lower is better. Predicting the training median scored 0.358; height, weight and forty alone scored 0.356.

| Drill | Turn speed | Braking | Reacceleration |
|---|---:|---:|---:|
| W drill | 0.380 | 0.394 | 0.351 |
| 90° backpedal break | 0.358 | 0.373 | 0.379 |
| 45° backpedal transition | 0.346 | 0.350 | 0.319 |

Four of nine additions reduced error. For the largest reduction, the middle 95% of 2,000 paired player-error resamples ran from −0.038 to +0.113 yards of improvement. These resamples keep predictions fixed. They do not capture refitting uncertainty, dependence between folds, assignment error or the advantage of looking at nine results. The workload screen itself requires NFL experience. This is a retrospective comparison, not a prospective draft test.

## What changes when we know the alignment?

Mean NFL starting cushion alone scored 0.245 yards. Adding the conventional combine inputs yielded 0.251. Cushion is part of the trajectory being predicted, so this is a diagnostic comparison, not information a scout has before the draft.

<img src="/assets/images/blanket/held-out-models.png" alt="Changes in held-out error for all nine traits after accounting for NFL cushion and conventional combine inputs." style="max-width:100%;height:auto">

*Figure 2. With cushion included, 45° reacceleration moves error from 0.251 to 0.249 yards. W-drill reacceleration now shows the largest gain, to 0.232, but its improvement range crosses zero (−0.026 to +0.065).*

Would I trust even the ordering of players on that W-drill trait? Recomputing direction from coordinates shifted 16 of 61 detected turns by more than 0.2 seconds. Player reacceleration ranks correlated only 0.633 with the original ranks.

<img src="/assets/images/blanket/phase-sensitivity.png" alt="Rank agreement across changes to smoothing, timing and direction measurement for each drill and trait." style="max-width:100%;height:auto">

*Figure 3. Agreement between two signals from the same tracking system measures stability, not whether the detector found the intended football movement.*

Before using this for scouting, I’d independently chart receiver responsibilities and drill turns, match entry speed and turn angle to comparable route breaks, and test on a new cohort. For now, Blanket gives a coach a specific question to take to film: **did the defender stay close, close late, or give up space late—and was that what the coverage called for?**

Data: NFL / Next Gen Stats, [NFL Big Data Bowl 2027](https://www.kaggle.com/competitions/nfl-big-data-bowl-2027/data). The accompanying notebook reproduces the comparisons and figures.
