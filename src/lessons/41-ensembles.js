const r=String.raw;
module.exports=[{id:'t12',part:4,min:40,title:'Ensembles: bagging, random forests, AdaBoost',tag:'Many weak voices, one strong decision',need:['t7','t11','b7'],
why:r`Ask one person to guess the weight of a cow, and the guess is poor. Take the average of 800 people, and it is almost perfect. The errors go in different directions and cancel. Ensembles do this with models. There are two ways: ask many **independently** and average (bagging), or let each new one **concentrate on the mistakes** of the ones before (boosting).`,
can:['compute the accuracy of a majority vote','explain bootstrap, bagging and random forests','run an AdaBoost round by hand: ε, α, new weights','combine weighted votes, and find a missing model from the weights'],
watch:[{v:'J4Wdy0Wc_xQ',t:'Random forests, part 1',by:'StatQuest',look:'the two places where randomness enters.'},{v:'LsK-xG1cLYA',t:'AdaBoost, clearly explained',by:'StatQuest',look:'the "amount of say", and how wrong points grow. Our course uses the same formulas.'}],
learn:r`### Why voting works

Three independent models, each right with chance 0.7. The majority is right if 2 or 3 are right:

$$3\cdot0.7^2\cdot0.3+0.7^3=0.441+0.343=0.784$$

With more voters it rises towards 1. Two conditions: each must be **better than a coin** (p > 0.5), and they must make **different** mistakes. Copies of the same model vote together and win nothing. With $p<0.5$, voting makes it worse.

### Bagging

We have only one dataset. So we make new ones from it. **Bootstrap**: draw $N$ points *with replacement*. Some come twice, some not at all (about 37% are missing each time). Train one model on each, then vote (classification) or average (regression).

Averaging keeps the bias about the same, and reduces the **variance**. So bagging helps nervous models: deep trees. It does little for a stiff model such as a straight line.

### Random forest

Trees from bootstrap samples are still alike: they all start with the same strongest question. So a random forest adds a second kind of randomness: at **each split**, only a random few of the features may be used. The trees become more different, their mistakes too, and the average gets better.

### Boosting: AdaBoost

Now the models are trained **one after the other**. Every training point has a weight, which says how important it is. At the start all are $w_i=\frac1N$. In each round:

1. Train a weak model on the weighted data (in the course: on a sample drawn with these weights).
2. Its weighted error is the sum of the weights of the points it gets **wrong**:
$$\varepsilon=\sum_{i\text{ wrong}}w_i$$
3. Its say in the final vote:
$$\alpha=\tfrac12\ln\frac{1-\varepsilon}{\varepsilon}$$
4. New weights: wrong points times $e^{\alpha}$, right points times $e^{-\alpha}$. Then divide by the sum, so that they add to 1.

The final answer: each class collects the $\alpha$ of the models that vote for it, and the larger sum wins.

@w boost
@try Tap so that exactly 4 of 8 are wrong. What is α? Then make 6 wrong. Then go back to 2 wrong, press "Update", and add up the weights of the old wrong points.

### A shortcut without e and ln

$e^{\alpha}=\sqrt{\frac{1-\varepsilon}{\varepsilon}}$. After normalizing, something beautiful happens: **the wrong points together get exactly ½, and the right points together get ½**. So the new weights are simply

$$\text{wrong: }\frac{w_i}{2\varepsilon}\qquad\text{right: }\frac{w_i}{2(1-\varepsilon)}$$

Why ½? The next model should not be able to win by repeating the last one. On the new weights the last model is exactly a coin.

### What α tells you

- ε small: large α, a strong voice.
- ε = ½: α = 0, no voice, and the weights do not change.
- ε > ½: α negative. The model is used the other way round.

### Compare

| | bagging | boosting |
|---|---|---|
| order | side by side, independent | one after another |
| base model | strong and nervous (deep tree) | weak and stiff (one question) |
| mainly lowers | variance | bias |
| voice | all equal | weighted by α |
| too many rounds | normally harmless | can overfit, especially with wrong labels |

Both usually beat a single model. Neither is protected from overfitting.`,
read:['Course book, chapter 17','<a href="https://mlu-explain.github.io/random-forest/">MLU-Explain: Random forest</a>'],
worked:[{q:r`**One AdaBoost round.** 10 points with equal weights. The model gets 2 wrong. Find ε, α and the new weights.`,s:[r`$\varepsilon=2\cdot0.1=0.2$.`,r`$\alpha=\frac12\ln\frac{0.8}{0.2}=\frac12\ln4=\ln2\approx0.69$.`,r`Shortcut. Wrong: $\frac{0.1}{2\cdot0.2}=0.25$ each. Right: $\frac{0.1}{2\cdot0.8}=0.0625$ each.`,r`Check: $2\cdot0.25+8\cdot0.0625=0.5+0.5=1$. A wrong point is now 4 times as important as a right one.`,r`The long way gives the same: times $e^{\alpha}=2$ and $e^{-\alpha}=\frac12$ gives 0.2 and 0.05, sum $0.4+0.4=0.8$. Divide: 0.25 and 0.0625.`]},
{q:r`**Two rounds, then vote.** Continue. Model 2 gets one of the heavy points wrong and nothing else. Model 3 (after another update) has $\alpha_3=0.4$. For a new point, models 1 and 3 say red, model 2 says blue. Who wins?`,s:[r`$\varepsilon_2=0.25$.`,r`$\alpha_2=\frac12\ln\frac{0.75}{0.25}=\frac12\ln3\approx0.55$.`,r`Red: $0.69+0.4=1.09$. Blue: $0.55$. Red wins.`,r`A plain majority also says red here. It would differ if one α were larger than the other two together.`]}],
py:`import numpy as np
w = np.full(10, .1); wrong = np.zeros(10, bool); wrong[:2] = True
eps = w[wrong].sum(); alpha = .5 * np.log((1 - eps) / eps)
w = w * np.exp(np.where(wrong, alpha, -alpha)); w /= w.sum()
print(eps, alpha.round(2), w.round(4))`,
explain:[['Why does averaging help a deep tree more than a straight line?',r`A deep tree changes a lot when the data changes (variance), and in different directions each time, so the errors cancel. A straight line hardly changes, and its error is the same each time (bias). An average of equal errors is the same error.`],['Why does AdaBoost give the wrong points more weight?',r`So that the next model has to care about them. After the update the wrong points hold half of all the weight, so a model that fails on them again looks no better than a coin.`],['Why does a random forest hide some features at each split?',r`If one feature is very strong, all trees would start with it and be nearly the same. Then their mistakes are the same too, and voting does not help. Hiding features makes the trees different.`]],
quiz:[
{q:r`Five points with equal weights. One is wrong. What is its weight after the update?`,o:[['1/2',r`Wrong points share ½, and it is the only one.`],['2/5',r`0.2·e^α = 0.2·2 = 0.4 before normalizing. Divide by the sum 0.8.`],['1/8',r`That is the weight of each right point: ½ shared by four.`],['4/5',r`That is 1 − ε.`]]},
{k:'x',q:r`After the first round (equal start weights, 6 points), the weights are $\frac14,\frac18,\frac18,\frac14,\frac18,\frac18$. What happened in round 1?`,o:[['Points 1 and 4 were wrong, ε = 1/3',r`They share ½. ε = 2/6.`],['Points 1 and 4 were right, ε = 1/3',r`Right points lose weight when ε < ½.`],['Points 1 and 4 were wrong, ε = 1/2',r`½ is their weight after the update. ε uses the weights before.`],['Four points were wrong, ε = 2/3',r`Then the four would share ½, each ⅛, and the two right ones ¼. The numbers fit, but such a model is worse than a coin: its α is negative. AdaBoost asks for ε < ½.`]]},
{k:'t',q:r`Which statement is correct?`,o:[['Adding more trees to a random forest normally does not cause overfitting, but more AdaBoost rounds can',r`An average settles down. Boosting keeps chasing the remaining mistakes, noise included.`],['Ensembles can never overfit',r`They can, for example boosting on wrong labels.`],['Bagging trains each model on the mistakes of the one before',r`That is boosting. Bagging models know nothing about each other.`],['Bagging works best with models that are always the same',r`Then all votes agree and nothing is gained.`]]},
{k:'x',q:r`Four models have $\alpha=(1.2,\;0.5,\;0.4,\;-0.6)$. For a point $x$ they say: blue, red, red, blue. Which class does the ensemble choose (two classes)?`,o:[['Red: 0.9 against 0.6',r`Blue collects 1.2 − 0.6 = 0.6. Red collects 0.5 + 0.4 = 0.9.`],['Blue: 1.8 against 0.9',r`The minus sign counts: a negative voice speaks for the other class.`],['A tie, 2 against 2',r`AdaBoost weights the votes.`],['Blue: the strongest model decides',r`All voices are added.`]]},
{k:'x',q:r`Five independent models, each right with chance 0.4. What about the majority vote?`,o:[['It is right less often than 0.4',r`Voting strengthens whatever is typical. Here being wrong is typical. The value is about 0.32.`],['It is right more often than 0.4',r`Only when each model is better than a coin.`],['Exactly 0.4',r`That would need identical models, or p = ½.`],['It is 0.4⁵',r`That is the chance that all five are right.`]]},
{k:'x',q:r`A weak model in round $t$ has ε = 0.5 exactly. What happens?`,o:[['α = 0 and all weights stay as they are',r`ln 1 = 0, and e⁰ = 1.`],['All wrong points double their weight',r`w/(2·0.5) = w. Nothing changes.`],['α is infinite',r`That is for ε = 0.`],['The model gets the largest say',r`A coin gets no say.`]]}],
cards:[['ε in AdaBoost','Sum of the weights of the wrong points'],['α',r`$\frac12\ln\frac{1-\varepsilon}{\varepsilon}$`],['After the update, how much weight do the wrong points hold together?','½'],['New weight, shortcut','wrong: w/(2ε), right: w/(2(1 − ε))'],['Bagging lowers ... boosting lowers ...','variance; bias'],['Two kinds of randomness in a random forest','Bootstrap rows, and random features at each split'],['When does majority voting help?','Each better than a coin, and different mistakes']],
sum:['Bagging: bootstrap, side by side, equal votes, less variance.','Random forest: also random features per split.','AdaBoost: ε = wrong weight, α = ½ ln((1−ε)/ε), wrong and right share ½ each.','Final vote: add the α per class.']}];
