const r=String.raw;
module.exports=[{id:'t6',part:2,min:40,title:'Logistic regression and softmax',tag:'From a weighted sum to a probability',need:['t5','b5'],
why:r`A line can predict 1.7 or −3. But "the chance that this mail is spam" must stay between 0 and 1. Logistic regression keeps the weighted sum and bends it through a sigmoid. The result is a class **and** how sure the model is.`,
can:['compute a class probability by hand','find the decision boundary and see which side is which','match weights to a curve or a heatmap','use softmax for more than two classes'],
watch:[{v:'yIYKR4sgzI8',t:'Logistic regression',by:'StatQuest',look:'the S-curve, and that it is fitted with maximum likelihood instead of squares.'},{v:'KpKog-L9veg',t:'ArgMax and SoftMax',by:'StatQuest',opt:1,look:'how softmax turns any scores into probabilities that add up to 1.'}],
learn:r`### Two steps

$$z=w_0+w_1x_1+w_2x_2\qquad p(y=1\mid x)=\sigma(z)=\frac{1}{1+e^{-z}}$$

First the weighted sum $z$, which can be any number. Then the sigmoid squeezes it between 0 and 1. And $p(y=0\mid x)=1-\sigma(z)$.

You need only a few values:

| z | −2 | −1 | 0 | 1 | 2 | 4 |
|---|---|---|---|---|---|---|
| σ(z) | 0.12 | 0.27 | 0.5 | 0.73 | 0.88 | 0.98 |

### The boundary

$\sigma(z)=\frac12$ exactly when $z=0$. So the border between the classes is

$$w_0+w_1x_1+w_2x_2=0$$

a **straight line**. The vector $(w_1,w_2)$ stands at a right angle to it and points to the side where class 1 is more likely. Long weights make a sharp jump, and short weights a soft one.

@w logit
@try With x₁, x₂: change only w₀. The line slides without turning. Then multiply both w₁ and w₂ by 2: does the line move? (With w₀ = 0 it stays, but the colours get sharper.) Now switch to x₁², x₂² and set w = (−2, 1, 1).

### Curved boundaries

Same trick as before: add columns. With $x_1^2$ and $x_2^2$ the boundary $-2+x_1^2+x_2^2=0$ is a circle. It is still logistic regression, because it is linear **in the weights**.

### Reading a weight: odds

$\frac{p}{1-p}$ is called the **odds**, and $\ln\frac{p}{1-p}=z$. So when $x_1$ goes up by 1, the odds are multiplied by $e^{w_1}$. Positive weight: more likely. Negative: less likely. Zero: no effect.

### Learning the weights

Each label is a coin flip with chance $p_i=\sigma(z_i)$. The likelihood of all labels is a product. Take minus the log:

$$E(w)=-\sum_i\left[y_i\ln p_i+(1-y_i)\ln(1-p_i)\right]$$

This is **cross-entropy**. For each point only one of the two terms is alive: $-\ln$(the probability you gave to the true class). Say 0.9 to the truth and you pay 0.1. Say 0.01 and you pay 4.6. Being confidently wrong is expensive.

There is **no formula** for the best $w$. We walk downhill. The good news: this $E$ is a bowl (convex), so there is no wrong valley.

If the classes can be separated perfectly by a line, the weights want to grow for ever, because sharper is always a little better. A penalty $\lambda\lVert w\rVert^2$ stops that.

### More than two classes: softmax

Give each class its own weights and its own score $z_k=w_k^\top\tilde x$. Then

$$p(y=k\mid x)=\frac{e^{z_k}}{\sum_j e^{z_j}}$$

All positive, sum 1. The largest score wins, so for the *class* alone you can skip the exponentials. The border between classes 1 and 2 is where $z_1=z_2$, again a straight line. If you add the same number to all scores, nothing changes.`,
read:['Course book, chapter 8.2 and 15.3','<a href="https://mlu-explain.github.io/logistic-regression/">MLU-Explain: Logistic regression</a>'],
worked:[{q:r`**Predict and find the border.** $w=(-3,1,2)$. (a) What is $p$ at $(1,1)$? (b) At $(3,1)$? (c) Where does the border cross the axes?`,s:[r`(a) $z=-3+1+2=0$, so $p=0.5$. The point is on the border.`,r`(b) $z=-3+3+2=2$, so $p\approx0.88$.`,r`(c) $x_2=0$: $-3+x_1=0$, so $x_1=3$. $x_1=0$: $x_2=1.5$.`,r`Which side is class 1? Test $(0,0)$: $z=-3$, so that side is class 0. Class 1 is up and to the right, where $(1,2)$ points.`]},
{q:r`**Softmax.** Scores for three classes: $z=(1,3,1)$. Probabilities? Which class is chosen? What if we use $(11,13,11)$?`,s:[r`Class 2 has the largest score, so it is chosen.`,r`Subtract 1 from all: $(0,2,0)$. That changes nothing. $e^0=1$, $e^2\approx7.4$.`,r`Sum $9.4$. Probabilities: $0.11,\;0.79,\;0.11$.`,r`$(11,13,11)$ minus 11 is $(0,2,0)$ again: the same answer. Only differences between scores count.`]}],
py:`import numpy as np
from sklearn.linear_model import LogisticRegression
rng = np.random.default_rng(0)
X = rng.normal(size=(300, 2)); p = 1 / (1 + np.exp(-(-1 + 2*X[:, 0] - X[:, 1])))
y = rng.random(300) < p
m = LogisticRegression(C=1e6).fit(X, y)
print(m.intercept_, m.coef_)     # close to -1, 2, -1`,
explain:[['Why not use squared error and a straight line for yes/no answers?',r`A line gives values below 0 and above 1, which cannot be probabilities. And a point that is far on the correct side would still be punished for being "too right". The sigmoid and cross-entropy avoid both.`],['How do you find the side of class 1 without a picture?',r`Look at the signs of $w_1,w_2$: walking in the direction $(w_1,w_2)$ increases $z$. Or test one easy point such as (0,0): the sign of $w_0$ tells its class.`],['Why does logistic regression have a straight border although the sigmoid is curved?',r`The sigmoid only turns $z$ into a probability. The border is where $z=0$, and $z$ is a plain weighted sum.`]],
quiz:[
{k:'x',q:r`This is $p(y=1\mid x)$ for one feature. Which weights $(w_0,w_1)$?

@fig {"x":[-4,6],"y":[0,1],"h":190,"dy":0.5,"dx":1,"fn":[["sig(4-2*x)"]]}`,o:[['(4, −2)',r`½ is at x = 2: 4 − 2·2 = 0. It falls, so w₁ is negative.`],['(−4, 2)',r`½ is at the same place, but this curve rises.`],['(2, −2)',r`½ would be at x = 1.`],['(2, −4)',r`½ would be at x = 0.5.`]]},
{q:r`$w=(1,-2,1)$. Which point has the highest $p(y=1\mid x)$?`,o:[['(0, 2)',r`z = 1 + 0 + 2 = 3.`],['(2, 2)',r`z = 1 − 4 + 2 = −1.`],['(1, 1)',r`z = 0, so ½.`],['(−0.5, 0)',r`z = 1 + 1 = 2. Close, but lower.`]]},
{k:'x',q:r`You multiply all weights $(w_0,w_1,w_2)$ by 10. What happens?`,o:[['The predicted classes stay the same, but the probabilities move towards 0 and 1',r`The sign of z stays. Its size grows.`],['The border moves away from the origin',r`10z = 0 has the same solutions as z = 0.`],['The probabilities stay the same',r`Only in softmax when you *add* a constant. Multiplying changes σ(z).`],['All probabilities move towards ½',r`That happens when you make the weights smaller.`]]},
{k:'t',q:r`Which statement about logistic regression is correct?`,o:[['It can have a circular border if you add squared features',r`The border is where the weighted sum is zero, and with x₁² + x₂² that is a circle.`],['Its weights are found with the same formula as least squares',r`There is no closed form. It needs a numerical method such as gradient descent.`],['Training can end in a bad local minimum',r`The cross-entropy cost is one bowl for this model.`],['The sigmoid turns probabilities into real numbers',r`The other way round: any real number becomes a probability.`]]},
{k:'x',q:r`A model gives the true class of four points the probabilities 0.9, 0.8, 0.9 and 0.01. Which point dominates the cross-entropy cost?`,o:[['The last one, with about 4.6 of roughly 5.0',r`−ln 0.01 ≈ 4.6. The others cost about 0.1, 0.2 and 0.1.`],['All four count the same',r`Only if you counted errors. Cross-entropy measures how wrong.`],['The first, because 0.9 is the largest',r`A large probability for the truth costs little.`],['None: 3 of 4 are right, so the cost is 0.25',r`That is the error rate, another measure.`]]},
{k:'x',q:r`Softmax with three classes, one feature: $z_1=0$, $z_2=x$, $z_3=2x-2$. Which classes win as $x$ goes from −5 to 5?`,o:[['1, then 2, then 3',r`Below 0 class 1 is best. Between 0 and 2, x is larger than 0 and than 2x − 2. Above x = 2, class 3 wins.`],['1, then 3',r`At x = 1 the scores are 0, 1, 0: class 2 wins.`],['2, then 1, then 3',r`For negative x, z₂ is negative, below z₁ = 0.`],['1, then 2',r`At x = 5 the scores are 0, 5, 8: class 3.`]]}],
cards:[[r`$\sigma(z)$ at −2, −1, 0, 1, 2`,'0.12, 0.27, 0.5, 0.73, 0.88'],['Border of logistic regression','where w₀ + w₁x₁ + w₂x₂ = 0, a straight line'],['The vector (w₁, w₂) points to','the class 1 side, at a right angle to the border'],['Cross-entropy for one point','−ln(probability given to the true class)'],['Closed form? Local minima?','No formula, but one bowl'],['Add 5 to all softmax scores','Nothing changes']],
sum:['Weighted sum, then sigmoid.','z = 0 is the border. Test (0,0) to find the sides.','To match a curve: where is ½, and does it rise or fall?','Softmax: largest score wins, only differences count.']}];
