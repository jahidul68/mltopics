const r=String.raw;
module.exports=[{id:'b8',part:0,min:20,title:"Bayes' rule",tag:'Turn "what does the cause produce" into "what caused this"',
why:r`You know how often sick people test positive. You want to know how likely *you* are to be sick, given that you tested positive. Bayes' rule turns the question around. It is the engine inside naive Bayes, Gaussian mixtures and MAP estimation, so one hour here pays off four times.`,
can:['use Bayes’ rule with a table and with the formula','name prior, likelihood, evidence and posterior','explain why a rare thing stays unlikely even after a good test'],
watch:[{v:'HZGCoVF3YvM',t:'Bayes theorem, the geometry of changing beliefs',by:'3Blue1Brown',look:'the picture of a square cut in pieces. The answer is always "this piece divided by both pieces".'}],
learn:r`### The idea in one picture

@w bayes
@try Keep the test as it is and move the prior from 1% to 50%. The test did not change, but what a ring means changes completely.

### The formula

Two ways to say "both": $p(A,B)=p(A\mid B)p(B)=p(B\mid A)p(A)$. Set them equal and divide:

$$\underbrace{p(C\mid x)}_{\text{posterior}}=\frac{\overbrace{p(x\mid C)}^{\text{likelihood}}\;\overbrace{p(C)}^{\text{prior}}}{\underbrace{p(x)}_{\text{evidence}}}$$

- **Prior** $p(C)$: how common is the class, before you look at $x$?
- **Likelihood** $p(x\mid C)$: if it is this class, how well does it produce what you see?
- **Evidence** $p(x)$: how often do you see this at all, over all classes? $p(x)=\sum_k p(x\mid C_k)p(C_k)$.
- **Posterior** $p(C\mid x)$: your new belief.

### The recipe that never fails

1. For **each** class, compute *prior × likelihood*. Call it the score.
2. Add the scores.
3. Divide each score by the sum.

The bottom is the same for every class. So if you only want to know **which class wins**, you can skip steps 2 and 3: the largest score wins.

### Why the prior is so strong

A disease hits 1 in 100. The test finds 90% of the sick, and gives a false alarm for 10% of the healthy. You test positive. Out of 1000 people: 10 are sick, 9 of them test positive. 990 are healthy, and 99 of them test positive too. So $9/(9+99)\approx8\%$. Most alarms come from the huge healthy group.

### Update again

A second, independent test? Yesterday's posterior becomes today's prior. Belief is something you keep updating.`,
read:['Course book, chapter 5.1 (Bayes’ theorem)'],
worked:[{q:r`**Two bowls.** Red bowl: 2 apples, 6 oranges. Blue bowl: 3 apples, 1 orange. You pick the red bowl with chance 0.4. You get an orange. What is $p(\text{red}\mid\text{orange})$?`,s:[r`Score for red: $0.4\cdot\frac68=0.3$.`,r`Score for blue: $0.6\cdot\frac14=0.15$.`,r`Sum: $0.45$. Divide: $0.3/0.45=\frac23$.`,r`Before: 0.4. After seeing an orange: 0.67. The orange speaks for the red bowl.`]},
{q:r`**Three classes.** Priors 0.5, 0.3, 0.2. Likelihoods of what we saw: 0.1, 0.4, 0.4. Which class, and how sure?`,s:[r`Scores: $0.05$, $0.12$, $0.08$. Sum $0.25$.`,r`Class 2 wins with $0.12/0.25=0.48$.`,r`Class 3 fits the data just as well (same likelihood), but it is rarer, so it gets less: 0.32.`]}],
explain:[['Why can we skip the bottom of Bayes’ rule when we only want the most likely class?',r`The bottom is $p(x)$, the same number for every class. Dividing all scores by the same positive number does not change which is largest.`],['A test is "90% accurate" and you test positive. Why can your chance of being sick still be 8%?',r`Because almost everybody is healthy. A small share of a huge healthy group is more people than a large share of a tiny sick group.`]],
quiz:[
{q:r`Factory A makes 80% of the lamps, 1% of them broken. Factory B makes 20%, 6% broken. A lamp is broken. Chance that it is from B?`,o:[['0.6',r`Scores: A 0.008, B 0.012. 0.012/0.020 = 0.6.`],['0.2',r`That is the prior. The broken lamp is news: B breaks more.`],['0.06',r`That is the likelihood p(broken | B), the other way round.`],['0.86',r`6/(1 + 6) forgets that A makes four times as many lamps.`]]},
{k:'x',q:r`Two classes with likelihoods 0.2 (class 1) and 0.6 (class 2). The posterior is exactly 50/50. What was the prior of class 1?`,o:[['0.75',r`Equal scores: 0.2π = 0.6(1 − π), so 0.8π = 0.6 and π = 0.75. Class 1 fits three times worse, so it must be three times more common.`],['0.5',r`Then class 2 would win 3 to 1.`],['0.25',r`This is the prior of class 2.`],['0.33',r`This is the ratio of the likelihoods, not a prior.`]]},
{k:'t',q:r`You see something that has the **same** likelihood under all classes. What does Bayes’ rule say?`,o:[['The posterior equals the prior',r`All scores are multiplied by the same number, which cancels in the division. You learned nothing.`],['All classes become equally likely',r`Only if they were equally likely before.`],['The posterior cannot be computed',r`It can, as long as the likelihood is not zero.`],['The most common class becomes less likely',r`Nothing moves in either direction.`]]}],
cards:[['Bayes in one line','posterior = prior × likelihood ÷ sum of that over all classes'],['Which part can you skip to find the winner?','The bottom (the evidence)'],['Prior, likelihood','p(C), p(x | C)'],['Same likelihood for all classes means','posterior = prior']],
sum:['Score = prior × likelihood, for every class. Divide by the sum.','For the winner only, compare scores.','A rare class needs very strong evidence.']}];
