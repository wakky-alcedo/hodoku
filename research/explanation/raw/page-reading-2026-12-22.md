# 4つのページを読んだ記録 2026-12-22

ページを読む作業を任せた AI の報告を、そのまま残したもの。

Results for the four URLs. Item 4 failed; the others are below.

**1. Distill, "Communicating with Interactive Articles" (Hohman, Conlen, Heer, Chau; Sept. 11, 2020; doi 10.23915/distill.00028)**
Read: https://distill.pub/2020/communicating-with-interactive-articles/
Note on sources: the verbatim page text I got covers the first ~40k of 83k characters, which includes the Connecting People, Making Systems Playful, Prompting Self-Reflection, Personalizing Reading, Reducing Cognitive Load, and Challenges sections. A model-generated summary of the rest is also in the fetch. That summary says the excerpt does not include scrollytelling, prediction, details-on-demand, or cognitive load, which contradicts the verbatim text, so I disregarded that summary's claims about what is missing. Its claims about reader usage ("Looking Forward") come only from that summary, not from verbatim text, and I could not verify them.

- Evidence for learning: the article gives almost no experimental numbers. It says interactive articles "have been shown to be more engaging, can help improve recall and learning" but the citations are stripped from the fetched text, so no study is named for that claim. It also says: "there is debate amongst researchers if animations in general are able to more effectively convey the same information compared to a well designed static graphic." It mentions "multimedia studies show large effect sizes for improvement of transfer learning in many cases" (a footnote, no figure given).
- Share of readers who use interactives: the verbatim text gives no figure. The only such claim is in the unverified summary (an NYT remark that "only a fraction of readers interact").
- Scrollytelling (Section: Connecting People and Data): McKenna et al. "found that their study participants largely preferred" step or scroll navigation over static articles, "but did not find a significant difference in engagement between the two layouts." Zhi et al. "found that performance on comprehension tasks was better in slideshow layouts than in vertical scroll-based layouts." Both studies were on desktop only.
- Prediction and self-reflection (Section: Prompting Self-Reflection): self-explanation is "known to have a positive impact on learning outcomes." The NYT "You Draw It" feature asks readers to draw the trend before the data appears. "Kim et al. showed that using visualizations as a prompt is an effective way to encourage readers to engage in self explanation and improve their recall." Showing other readers' predictions "was not shown to necessarily be effective for improving recall." Quizzes: the testing effect "can be an effective way to improve their ability to recall it in the future." No numbers are given.
- Details on demand (Section: Reducing Cognitive Load): the article cites the Visual Information-Seeking Mantra, "Overview first, zoom and filter, then details-on-demand." For text, it names the 1960s StretchText idea and notes "the burden it places on authors to write multiple versions of their content" as a barrier. No study results are given.
- Cognitive load / segmenting: it says "Multiple studies have been conducted showing that learners perform better when information is segmented," with no numbers. Its pacing point is that letting readers "play, pause, and scrub content" lets them "move at their own speed."
- Challenges and limits: "creating interactive articles today is difficult"; the work "often taking significantly more time and effort than a static article." It says "In the worst case, interactivity may be distracting to readers or the functionality may go unused." It also notes that interactives can break as web technologies change, that accessibility is "an open challenge," and that researchers face a misaligned incentive to publish interactive extras. Its closing line is "It is also important to remember that not everything needs to be interactive."

**2. Berney & Bétrancourt (2016), "Does animation enhance learning? A meta-analysis," Computers & Education vol. 101, pp. 150-167, doi 10.1016/j.compedu.2016.06.005**
Read: https://archive-ouverte.unige.ch/unige:92234
- Design: 61 primary studies (N = 7036), 140 pairwise comparisons of animated vs. static graphics, random-effects model.
- Overall effect: "An overall positive effect of animation over static graphics was found, with a Hedges's g effect size of 0.226 (95% confidence interval = 0.12 to 0.33)." The record shows the CI with an encoding glitch; I read it as 0.12 to 0.33.
- Moderators from the abstract: system-paced animation g = 0.309; animation with auditory commentary g = 0.336; no accompanying text g = 0.883.
- Learner-controlled pacing: NOT in the abstract. The abstract reports only system-paced. The record has no other text for this result, so I cannot report it.

**3. PMC7940870**
Read: https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870/
This is Castro-Alonso, de Koning, Fiorella & Paas (2021), "Five Strategies for Optimizing Instructional Materials: Instructor- and Learner-Managed Cognitive Load," Educational Psychology Review 33(4):1379-1407, doi 10.1007/s10648-021-09606-9. It is a review, not a meta-analysis. It covers five cognitive-load and multimedia strategies (multimedia, split-attention/contiguity, redundancy/coherence, signaling, segmenting/pacing). For each, it contrasts instructor-managed and learner-managed versions.
Main finding (from the abstract, as read): the authors say that "When assessing which agent, either the instructor or the learner, was most effective, we observed mixed results," and that the expertise reversal effect may predict the direction. Novices may learn better under instructor-managed conditions, and more expert students under learner-managed ones.
Caveat: I read only the first ~40k of 180k characters. The rest was summarized by a model, and that summary reported pacing and segmenting effect sizes (d = 0.35 and 0.42 for segmenting; d = 0.45 transfer and 0.19 retention for pacing control). I could not verify those numbers against verbatim text, so treat them as unconfirmed.

**4. Wittwer & Renkl (2010), doi 10.1007/s10648-010-9124-9**
Not read. The Springer URL https://link.springer.com/doi/10.1007/s10648-010-9124-9 returned HTTP 303 to an authentication page (https://idp.springer.com/authorize?...). I did not follow it because it is a login redirect and not the article. Sending this URL again would fail the same way. I have no effect size or conditions for this paper, and I have not filled them in from memory.
