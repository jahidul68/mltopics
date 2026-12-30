const r=String.raw;
module.exports=[{id:'t4',part:2,min:35,title:'Bayes and naive Bayes classifiers',tag:'Which class would most naturally produce this?',need:['b7','b8','b9'],
why:r`You see a mushroom: brown, with a ring, 9 cm tall. Poisonous? A Bayes classifier asks for each class: "how common are you, and how often do your members look like this?" The class with the best combined answer wins. The hard part is "how often do your members look *exactly* like this", and **naive** Bayes is a clever shortcut for it.`,
can:['classify with full Bayes and with naive Bayes from a table','use naive Bayes with bell curves','explain the naive assumption, and why zeros are dangerous'],
watch:[{v:'O2L2Uv9pdDA',t:'Naive Bayes, clearly explained',by:'StatQuest',look:'the small extra count he adds to avoid a zero.'},{v:'H3EjCKtlVog',t:'Gaussian naive Bayes, clearly explained',by:'StatQuest',look:'the heights of the bell curves are multiplied, together with the prior.'}],
learn:r`### Full Bayes

$$p(C\mid x_1,x_2)=\frac{p(x_1,x_2\mid C)\,p(C)}{\sum_k p(x_1,x_2\mid C_k)\,p(C_k)}$$

$p(x_1,x_2\mid C)$ means: among class $C$, how many have **exactly this combination**? You count rows that match in *all* features at once.

The problem: with 20 yes/no features there are over a million combinations. Most of them never appear in your data, so you count zeros everywhere.

### Naive Bayes

Pretend that **inside each class** the features have nothing to do with each other. Then the chance of the combination is the product of the single chances:

$$p(x_1,x_2,\dots\mid C)\approx p(x_1\mid C)\,p(x_2\mid C)\cdots$$

Now you count one feature at a time, which needs far less data. "Naive", because it is rarely quite true. It works surprisingly well, because the winner is often right even when the probabilities are not.

Careful with the wording: independent **given the class**, not independent in general.

### The recipe from a table

1. Prior: rows in class C / all rows.
2. For each feature: rows in class C with this value / rows in class C.
3. Score = prior × all these fractions.
4. Same for each class. Divide by the sum if you need the probability.

The difference between the two methods is only step 2. Full: *one* fraction for the whole combination. Naive: *one fraction per feature*.

### A zero kills everything

If one value never appeared together with a class, its fraction is 0 and the whole product is 0, however well the rest fits. The repair is to pretend you saw a few extra cases: $\frac{n+\alpha}{N_C+2\alpha}$ for yes/no features. With $\alpha=1$, 0 out of 8 becomes $1/10$.

### Numbers instead of categories

For a continuous feature, give each class a bell curve with the mean and spread of that class. The fraction in step 2 becomes the **height of the curve** at $x$.

@w post
@try Prior ½: where is the border? Now move the prior of orange to 0.9. The border walks into the blue area. A common class gets the benefit of the doubt.

With two continuous features, naive Bayes multiplies two heights. This equals a 2D normal with a **diagonal** covariance matrix, so the contours never lean. If a class clearly leans, a full covariance matrix fits better.

### Two ways to build a classifier

Bayes models how each class *produces* data (generative). Logistic regression draws only the border (discriminative). With a generative model you can also ask "is this point strange for all classes?"`,
read:['Course book, chapter 13.1 and 13.2'],
worked:[{q:r`**Same table, both methods.** 10 plants. Healthy (6): (leaf spots, dry soil) = (0,0),(0,0),(0,1),(1,0),(0,0),(0,1). Sick (4): (1,1),(1,1),(1,0),(0,1). New plant: spots = 1, dry = 1.`,s:[r`Priors: healthy 0.6, sick 0.4.`,r`**Full Bayes**: exactly (1,1). Healthy 0 of 6, sick 2 of 4. Scores 0 and 0.2, so sick with probability 1.`,r`**Naive Bayes**, healthy: spots $1/6$, dry $2/6$. Score $0.6\cdot\frac16\cdot\frac13=\frac{1}{30}$.`,r`Sick: spots $3/4$, dry $3/4$. Score $0.4\cdot\frac{9}{16}=\frac{9}{40}$.`,r`$p(\text{sick})=\frac{9/40}{9/40+1/30}=\frac{27}{27+4}\approx0.87$. The same winner, but less extreme: naive Bayes believes that a healthy plant *could* look like this.`]},
{q:r`**Bell curves.** Class A: prior 0.5, $x_1\sim\mathcal N(0,1)$, $x_2\sim\mathcal N(0,1)$. Class B: prior 0.5, $x_1\sim\mathcal N(2,1)$, $x_2\sim\mathcal N(0,4)$. Point $(1,2)$. Which class?`,s:[r`A: $x_1$ is 1σ away: $0.4\cdot0.61$. $x_2$ is 2σ away: $0.4\cdot0.14$.`,r`B: $x_1$ is 1σ away: $0.4\cdot0.61$. For $x_2$, σ is 2, so the peak is 0.2 and we are 1σ away: $0.2\cdot0.61$.`,r`Prior and $x_1$ are equal, so compare $x_2$: A $0.056$, B $0.122$.`,r`B wins, about 2 to 1: $0.122/0.178\approx0.69$.`]}],
py:`import numpy as np
X = np.array([[0,0],[0,0],[0,1],[1,0],[0,0],[0,1],[1,1],[1,1],[1,0],[0,1]])
y = np.array([0,0,0,0,0,0,1,1,1,1]); x = np.array([1, 1])
score = []
for c in (0, 1):
    A = X[y == c]
    score.append((y == c).mean() * np.prod((A == x).mean(0)))
print(np.array(score) / sum(score))      # naive Bayes`,
explain:[['What exactly is naive in naive Bayes?',r`It assumes that once you know the class, the features tell you nothing about each other. For mails: inside spam, seeing "free" would not make "money" more likely. That is false, but it lets us count one feature at a time.`],['Why can the full Bayes classifier be worse, although it assumes less?',r`It must count exact combinations. With many features, nearly every combination has zero or one example, so the counts are noise.`]],
quiz:[
{q:r`Class 1 has 4 rows: $(1,0),(1,1),(0,1),(1,1)$. What do full and naive Bayes say for $p(x=(1,1)\mid\text{class }1)$?`,o:[['Full 1/2, naive 9/16',r`Two of four rows are exactly (1,1). Naive: 3/4 · 3/4.`],['Full 9/16, naive 1/2',r`Swapped. Naive is the product.`],['Both 1/2',r`Equal only if the features were independent inside the class here.`],['Full 1/2, naive 3/4',r`Naive multiplies one fraction per feature. There are two features.`]]},
{k:'x',q:r`Naive Bayes, equal priors. For class A the fractions of the three observed features are 0.5, 0.5, $q$. For class B: 0.2, 0.5, 0.5. From which $q$ on does A win?`,o:[['q > 0.2',r`0.25q > 0.05.`],['q > 0.5',r`A is already ahead on the first feature, so it can afford less.`],['q > 0.05',r`0.05 is B's score. A's score is 0.25q.`],['A always wins',r`With q = 0.1, A has 0.025, which is less than 0.05.`]]},
{k:'t',q:r`Which statement describes the naive assumption?`,o:[['Among objects of the same class, the features are independent',r`p(x₁, x₂ | C) = p(x₁ | C) p(x₂ | C).`],['The features are independent in the whole dataset',r`Usually they are not: both depend on the class.`],['All classes are equally common',r`Priors are free. That is a separate choice.`],['The features are independent of the class',r`Then they would be useless for classification.`]]},
{k:'x',q:r`You add a feature that is an exact copy of an existing feature. What happens to naive Bayes?`,o:[['It counts that evidence twice and becomes too sure',r`The same fraction is multiplied in again, which pushes the scores apart.`],['Nothing, because a copy carries no new information',r`True for full Bayes. Naive Bayes does not notice that it is a copy.`],['The prior changes',r`Priors only count classes.`],['The probabilities move towards ½',r`They move away from ½.`]]},
{k:'x',q:r`Two classes are modelled with Gaussian naive Bayes. Which contour picture is **impossible** for a class?

@fig {"x":[-5,5],"y":[-3.5,3.5],"h":210,"cloud":[[60,-3,0,0.5,1.2,0,1],[60,0,0,1,0.9,0.9,2],[60,3.4,0,0.7,0.4,0,3]],"txt":[[-3,-3.1,"P"],[0,-3.1,"Q"],[3.4,-3.1,"R"]]}`,o:[['Q',r`It leans, which needs a covariance between x₁ and x₂ inside the class. Naive Bayes sets that to zero.`],['P',r`Tall and straight: two different variances, no covariance. Fine.`],['R',r`Wide and straight. Also fine.`],['All three are possible',r`A product of two 1D bells is never tilted.`]]},
{q:r`A yes/no feature was never "yes" in the 18 training rows of class C. With the correction $\frac{n+1}{N_C+2}$, what fraction do we use for "yes"?`,o:[['0.05',r`(0 + 1)/(18 + 2).`],['0',r`That is without the correction, and it would kill the class.`],['1/18',r`Two is added in the bottom, one for "yes" and one for "no".`],['0.5',r`That would be the answer with no data at all: 1/2.`]]}],
cards:[['Full Bayes against naive Bayes: what do you count?','Full: rows that match in all features. Naive: each feature alone, then multiply'],['The naive assumption','Features are independent given the class'],['One fraction is 0. What happens?','The whole class score is 0. Add small counts'],['Gaussian naive Bayes: shape of the contours','Never tilted (diagonal covariance)']],
sum:['Score = prior × likelihood. The largest wins.','Naive: one fraction per feature, multiplied.','For numbers, the fraction is the height of the class’s bell curve.','Independent given the class, not in general.']}];
