const r=String.raw;
module.exports=[{id:'t10',part:3,min:35,title:'Is the difference real? CI, p-value, McNemar, t-test',tag:'Two models, one test set, and a lot of luck',need:['t8','b9'],
why:r`Model A has 86% and B has 84%. Is A better, or was it lucky with these test points? If you flip a fair coin 100 times you do not get exactly 50 either. Statistical tests tell you when a difference is too large to be blamed on luck.`,
can:['say what a confidence interval and a p-value mean, and do not mean','make the McNemar table and compute θ̂','choose the right test: one classifier, two classifiers, two regression models','spot false claims about p-values'],
watch:[{v:'vemZtEM63GY',t:'p-values: what they are and how to interpret them',by:'StatQuest',look:'a small p-value does not mean a large difference.'},{v:'TqOeMYtOc1w',t:'Confidence intervals',by:'StatQuest',look:'the interval moves when the data changes. The truth does not.'},{v:'nzznkiW8ulk',t:'McNemar’s test for comparing classifiers',by:'Sebastian Raschka',opt:1,look:'why the cells where both are right play no part.'}],
learn:r`### Two questions

- **Estimation**: how large is it, and how unsure are we? Answer: a number and a **confidence interval**.
- **Testing**: could it be nothing but luck? Answer: a **p-value**.

### Confidence interval

A 95% interval $[\theta_L,\theta_U]$ comes from a procedure that catches the true value in 95% of repeated experiments. More data makes it narrower. Asking for more confidence (99%) makes it wider.

If an interval for a *difference* contains 0, "no difference" is still plausible.

### p-value

Assume that nothing is going on. This is the **null hypothesis** $H_0$: "both models are equally good". The p-value is the chance to see a difference **at least as large as ours**, if $H_0$ is true.

- Small p (often below 0.05): our data would be strange under $H_0$. We **reject** it.
- Large p: our data fits $H_0$. We **cannot reject** it. That is not proof that $H_0$ is true. Maybe we just had too few points.

What a p-value is **not**: it is not the chance that $H_0$ is true, and it is not the size of the effect. With a million test points, a tiny useless difference gets a tiny p. So always look at the estimate too.

And if you test 20 useless ideas at the 5% level, you should expect about one to look "significant" by luck.

### One classifier

$n$ test points, $m$ right. Each is a coin flip with unknown chance $\theta$. A good and simple choice is the **Jeffreys interval**: after seeing the data, $\theta$ follows a Beta distribution with $a=m+\frac12$, $b=n-m+\frac12$. The estimate is $\hat\theta=\frac{a}{a+b}=\frac{m+\frac12}{n+1}$, and the interval cuts off $\alpha/2$ on each side.

### Two classifiers: McNemar

Test both on the **same** points. Each point is one of four kinds:

| | B right | B wrong |
|---|---|---|
| **A right** | $n_{11}$ | $n_{12}$ |
| **A wrong** | $n_{21}$ | $n_{22}$ |

Points where both are right, or both wrong, say nothing about who is better. Only the **disagreements** $n_{12}$ and $n_{21}$ count.

$$\hat\theta=\text{accuracy}_A-\text{accuracy}_B=\frac{n_{12}-n_{21}}{n}$$

Why? $A$ is right $n_{11}+n_{12}$ times, and $B$ $n_{11}+n_{21}$ times. Subtract.

The p-value: if both were equally good, each disagreement would be a fair coin flip. So how strange is it to get only $\min(n_{12},n_{21})$ heads in $n_{12}+n_{21}$ flips? For both directions:

$$p=2\cdot P\left(\text{at most }\min(n_{12},n_{21})\text{ heads in }n_{12}+n_{21}\text{ fair flips}\right)$$

(If the two counts are equal, $p=1$.)

@w mcn
@try Compare 12 against 4 with 3 against 1. The same proportion, but very different p-values. Why?

### Two regression models: paired t-test

There is no "right or wrong", but a loss for each point. Take the difference per point, $z_i=\text{loss}_A(i)-\text{loss}_B(i)$. The mean $\bar z$ estimates the difference in error. Its uncertainty is $\tilde\sigma=\frac{s_z}{\sqrt n}$, and we use Student's t-distribution with $n-1$ degrees of freedom. (That is a bell curve with slightly heavier tails. The fewer points you have, the heavier they are. A program gives you the numbers.) Negative $\bar z$ means that A has the smaller loss. "Paired" matters: hard points are hard for both models, and the difference removes that.

### What exactly did you prove?

**Setup I**: the training set is fixed. The conclusion is about *these two trained models*. **Setup II**: the training set is random too. The conclusion is about the *methods*, trained on any dataset of this size. That is stronger, and needs many rounds of cross-validation. A result from setup I does not automatically hold for a new training set.`,
worked:[{q:r`**Make the table.** Ten test points. ✓ = right.
A: ✓ ✓ ✓ ✗ ✓ ✓ ✗ ✓ ✓ ✗
B: ✓ ✗ ✓ ✓ ✗ ✓ ✗ ✗ ✓ ✗
Find $n_{12},n_{21},\hat\theta$ and the p-value.`,s:[r`Go point by point. A right and B wrong: points 2, 5, 8. $n_{12}=3$.`,r`A wrong and B right: point 4. $n_{21}=1$.`,r`$\hat\theta=(3-1)/10=0.2$. Check: A has 7 right, B has 5: $0.7-0.5=0.2$.`,r`p: at most 1 head in 4 fair flips: $\frac{1+4}{16}=\frac{5}{16}$. Times 2: $0.625$.`,r`Large. 70% against 50% looks impressive, but with four disagreements it could easily be luck.`]},
{q:r`**Read a result.** Difference in loss (A minus B): $\bar z=-0.8$, 95% interval $[-1.5,-0.1]$. What can you say?`,s:[r`Negative: A has the smaller average loss.`,r`0 is outside the interval, so "no difference" is not plausible at the 5% level: p < 0.05.`,r`But the difference could be as small as 0.1. Whether that matters in practice is a question for people, not for the test.`]}],
py:`from scipy.stats import binom
n12, n21, n = 12, 4, 60
print("theta", (n12 - n21) / n)
print("p", 2 * binom.cdf(min(n12, n21), n12 + n21, 0.5))`,
explain:[['Explain a p-value of 0.03 without the word "significant".',r`If the two models were equally good, a difference as large as ours (or larger) would happen by luck in only 3 of 100 such experiments. So luck alone is a poor explanation.`],['Why does McNemar ignore the points where both models are right?',r`Those points add the same amount to both accuracies, so they cannot tell the models apart. The whole difference comes from the points where exactly one is right.`]],
quiz:[
{q:r`$n=50$, $n_{11}=30$, $n_{12}=9$, $n_{21}=4$. What are $n_{22}$ and $\hat\theta$?`,o:[['7 and 0.10',r`50 − 43 = 7, and (9 − 4)/50.`],['7 and 0.38',r`5/13 divides by the disagreements only. The accuracy difference divides by n.`],['7 and −0.10',r`n₁₂ is "A right, B wrong", so A is ahead: plus.`],['13 and 0.10',r`The four cells must add up to 50.`]]},
{k:'x',q:r`Both classifiers have accuracy 0.7 on the same 100 points. What can $n_{12}$ and $n_{21}$ be?`,o:[['Any equal numbers from 0 to 30',r`Equal accuracy means n₁₂ = n₂₁. Each has only 30 errors, so at most 30.`],['Both must be 0',r`They can fail on different points.`],['Both must be 30',r`That happens only if they never fail together.`],['n₁₂ = 70 and n₂₁ = 30',r`Then the accuracies would differ by 0.4.`]]},
{k:'t',q:r`You compare two models and get $p=0.4$. Which conclusion is correct?`,o:[['We have not found evidence for a difference',r`That is all. More data might still show one.`],['The models are equally good',r`Not finding is not the same as proving absence.`],['There is a 40% chance that the models are equally good',r`p is computed by assuming that. It cannot be its probability.`],['Model A is better with 60% certainty',r`1 − p is not the chance of the alternative.`]]},
{k:'t',q:r`Study 1: 100 test points, difference 10%, p = 0.06. Study 2: 1 000 000 points, difference 0.2%, p = 0.0001. Which statement is right?`,o:[['Study 2 shows a difference that is very likely real, but tiny',r`A small p speaks about luck, not about size.`],['Study 2 shows the more important difference',r`0.2% is 50 times smaller than 10%.`],['Study 1 proves that there is no difference',r`0.06 is only weak evidence against H₀, not evidence for it.`],['The p-values cannot both be right',r`p depends on the size of the difference and on n.`]]},
{k:'x',q:r`You want to compare the squared errors of two regression models on the same 40 houses. Which method?`,o:[['Take the difference of the losses for each house, then a t-interval with 39 degrees of freedom',r`Same houses, so pair them. n − 1 = 39.`],['McNemar’s test',r`It needs right or wrong. A price is never exactly right.`],['The Jeffreys interval',r`That is for the accuracy of one classifier.`],['Compare the two averages only',r`Then you cannot see if the gap is luck.`]]},
{k:'x',q:r`A 95% interval for the accuracy difference A − B is $[-0.02,0.10]$. What happens to the 99% interval from the same data?`,o:[['It is wider, so it also contains 0',r`More confidence needs a wider net.`],['It is narrower, so it may exclude 0',r`Only more data makes it narrower.`],['It is the same, because the data is the same',r`The confidence level changes how much is cut off on each side.`],['It becomes [−0.01, 0.09]',r`That is narrower, the wrong direction.`]]}],
cards:[['p-value, in words','Chance of a result at least this extreme if H₀ is true'],['Large p means','no evidence against H₀, not proof of H₀'],[r`McNemar $\hat\theta$`,r`$(n_{12}-n_{21})/n$ = accuracy A − accuracy B`],['Which cells count in McNemar’s p-value?','Only the disagreements'],['Jeffreys estimate','(m + ½)/(n + 1)'],['Two regression models','Paired differences of the losses, t with n − 1']],
sum:['Interval contains 0: no difference is still plausible.','p is about luck, not about size.','McNemar: count points where exactly one model is right.','Classification: McNemar. Regression: paired t.','Many tests: some look good by luck.']}];
