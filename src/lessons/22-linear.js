const r=String.raw;
module.exports=[{id:'t5',part:2,min:40,title:'Linear regression',tag:'Weights, squared gaps, and why the squares are not random',need:['b3','b5','b6','b9'],
why:r`Predict a number: a price, a temperature, a waiting time. The simplest serious answer is "start somewhere, and add a fixed amount for each unit of each feature". That is linear regression. It is also the skeleton of logistic regression and of every neural network unit, so nothing you learn here is lost.`,
can:['predict by hand, also with standardized or transformed features','say what "linear" really means','explain where squared error comes from (maximum likelihood), and what a prior adds','match a formula to a heatmap or a curve'],
watch:[{v:'7ArmBVF2dCs',t:'Linear regression, clearly explained',by:'StatQuest',look:'turning the line until the sum of squares is as small as possible.'},{v:'XepXtl9YKwc',t:'Maximum likelihood, clearly explained',by:'StatQuest',opt:1,look:'moving a bell curve until the data looks most plausible.'}],
learn:r`### The model

$$f(x)=w_0+w_1x_1+w_2x_2+\dots=w^\top\tilde x,\qquad \tilde x=(1,x_1,x_2,\dots)$$

The extra 1 in front is a trick: then the **bias** $w_0$ is just another weight.

Meaning of $w_1$: "if $x_1$ goes up by 1 **and all others stay the same**, the prediction goes up by $w_1$". The words "all others stay the same" matter. Flats with more rooms cost more. But at a *fixed size*, more rooms means smaller rooms, so the weight of "rooms" can be negative although rooms and price are positively correlated.

### What makes the best line?

The gap $y_i-f(x_i)$ is called the **residual**. We make the sum of squares small:

$$E(w)=\sum_{i=1}^N\left(y_i-f(x_i)\right)^2$$

@w linreg
@try Choose x and pull one point far away. The line runs after it: squares make outliers powerful. Now choose x⁵: the squares vanish. Would you trust this curve between the points?

This $E$ is a bowl in $w$, so there is one best answer, and even a formula for it (a **closed form**):

$$w^*=(\tilde X^\top\tilde X)^{-1}\tilde X^\top y$$

You will not invert big matrices by hand. But remember: linear least squares has a formula. Logistic regression and neural networks do not.

### "Linear" means linear in the weights

$f(x)=w_0+w_1x+w_2x^2$ is **linear regression**. The curve bends, but the *weights* only multiply and add. Just invent new columns: $x^2$, $\sin x$, $x_1x_2$. The computer does not care where the columns came from.

Not linear: $\sin(w_1x)$ or $e^{w_1x}$, where a weight sits inside a function.

### Seeing a formula with two features

A heatmap shows $f(x_1,x_2)$ as colour. Do not guess. **Test**:

1. Go to $(0,0)$: only $w_0$ is left.
2. Walk along $x_1$ (with $x_2=0$): is it rising, falling, symmetric, wavy?
3. Walk along $x_2$ the same way.
4. Test one corner, to catch products such as $x_1x_2$.

$x_1^2$ looks the same to the left and right. $x_1x_2$ gives a saddle: two opposite corners high, two low. $\sin x_1$ gives stripes.

### Why squares? The probability story

Assume each target is the line plus bell-shaped noise: $y_i=f(x_i)+\varepsilon$, with $\varepsilon\sim\mathcal N(0,\sigma^2)$. Which $w$ makes our data most plausible (**maximum likelihood**)?

$$-\ln p(y\mid X,w)=\frac{1}{2\sigma^2}\sum_i(y_i-f(x_i))^2+\text{constant}$$

So "most plausible" and "smallest sum of squares" are the same thing. The square is the exponent of the bell curve.

Change the noise and you change the loss. **Laplace** noise, $p(\varepsilon)\propto e^{-|\varepsilon|/b}$, has longer tails and gives **absolute** errors $\sum|y_i-f(x_i)|$. It is calmer with outliers.

### Adding a belief: MAP

Maximum likelihood trusts only the data. **MAP** (maximum a posteriori) also uses a prior: it makes *likelihood × prior* largest, or

$$\text{minimize}\quad -\ln p(\text{data}\mid w)-\ln p(w)$$

If the prior says "weights are probably near 0" (a bell around 0), the extra term becomes $\lambda\lVert w\rVert^2$. That is **ridge regression**, and you will meet it again as regularization. The evidence $p(\text{data})$ does not depend on $w$, so it drops out.

For a coin with a prior worth $\alpha-1$ imagined heads and $\beta-1$ imagined tails (a Beta prior), MAP gives $\frac{m+\alpha-1}{N+\alpha+\beta-2}$. With a flat prior ($\alpha=\beta=1$) it is $m/N$ again: the same as maximum likelihood.`,
read:['Course book, chapter 8.1 (linear models), 6.4 and 6.5 (Bayesian learning)','<a href="https://mlu-explain.github.io/linear-regression/">MLU-Explain: Linear regression</a>, a page with moving pictures'],
worked:[{q:r`**Fit a line by hand.** Points $(0,1),(1,3),(2,2)$. Find the least squares line.`,s:[r`Means: $\bar x=1$, $\bar y=2$. The best line always goes through the point of means.`,r`Slope = (sum of products of distances) / (sum of squared x distances).`,r`Products: $(-1)(-1)+0\cdot1+1\cdot0=1$. Squares: $1+0+1=2$. Slope $w_1=0.5$.`,r`$w_0=\bar y-w_1\bar x=2-0.5=1.5$. So $f(x)=1.5+0.5x$.`,r`Residuals: $-0.5,\;1,\;-0.5$. They add to 0, which is a good check. $E=0.25+1+0.25=1.5$.`]},
{q:r`**Standardized features.** A model was trained on standardized inputs: $\hat y=30+4z_1-6z_2$. Training: $\mu=(10,100)$, $s=(2,20)$. Predict for $x=(13,90)$.`,s:[r`$z_1=(13-10)/2=1.5$ and $z_2=(90-100)/20=-0.5$.`,r`$\hat y=30+4\cdot1.5-6\cdot(-0.5)=30+6+3=39$.`,r`And $w_0=30$ is the prediction for an average input, because then all $z=0$.`]}],
py:`import numpy as np
from sklearn.linear_model import LinearRegression
x = np.array([0, 1, 2]); y = np.array([1, 3, 2])
X = np.c_[np.ones(3), x]
print(np.linalg.solve(X.T @ X, X.T @ y))          # the closed form
m = LinearRegression().fit(x[:, None], y); print(m.intercept_, m.coef_)`,
explain:[['Why is a model with x² still called linear?',r`Because it is a weighted sum. $x^2$ is just another column of numbers that we computed before the fit. The unknowns, the weights, only multiply and add, so the same closed form works.`],['Where does the squared error come from?',r`From assuming bell-shaped noise around the line. The log of a bell curve is minus a square. So the most plausible weights are the ones with the smallest sum of squares.`],['Rooms and price are positively correlated. How can the weight for rooms be negative?',r`The weight answers another question: what happens when rooms go up while size and the other features stay fixed? Then the rooms get smaller. The correlation mixes in the effect of size.`]],
quiz:[
{q:r`Features are $(1,x,x^2)$ with $w=(2,-3,1)$. What is $f(4)$?`,o:[['6',r`2 − 12 + 16.`],['−6',r`The x² term is missing one x: 1·4 instead of 1·16.`],['30',r`Sign of −3 lost.`],['0',r`That is f(1) or f(2): the line w₀ + w₁ + w₂ = 0.`]]},
{k:'x',q:r`Which formula gives this heatmap (orange = high, blue = low)?

@fig {"x":[-2,2],"y":[-2,2],"h":260,"heat":"1/(1+Math.exp(-(x*x-1.5*y-1)))"}`,o:[[r`$f=x_1^2-1.5x_2-1$`,r`Left and right look the same, so x₁ is squared. Going up gets bluer, so x₂ has a negative weight.`],[r`$f=x_1-1.5x_2-1$`,r`Then left and right would differ.`],[r`$f=x_1^2+1.5x_2-1$`,r`Then the top would be orange.`],[r`$f=x_1x_2-1$`,r`That is a saddle: two opposite corners are high.`]]},
{k:'t',q:r`Which model can **not** be fitted with the least squares formula, as it stands?`,o:[[r`$f(x)=w_0+\sin(w_1x)$`,r`w₁ sits inside the sine, so the model is not linear in the weights.`],[r`$f(x)=w_0+w_1\sin(x)$`,r`sin(x) is just a new column.`],[r`$f(x)=w_0+w_1x_1x_2$`,r`The product x₁x₂ is a new column.`],[r`$f(x)=w_1e^{x}+w_2x^3$`,r`Two new columns, two weights.`]]},
{k:'t',q:r`You assume Laplace noise instead of normal noise, and use maximum likelihood. What do you minimize?`,o:[['The sum of absolute errors',r`The Laplace density has −|ε| in the exponent, and the log brings it down.`],['The sum of squared errors',r`That is what the normal density gives.`],['The sum of squared errors plus λ‖w‖²',r`The extra term comes from a prior on w, not from the noise.`],['The largest error',r`No likelihood of independent points looks only at one point.`]]},
{k:'x',q:r`You multiply one feature by 10 (cm becomes mm) and fit plain least squares again. What happens?`,o:[['Its weight becomes 10 times smaller, and the predictions stay the same',r`The product weight × feature is what counts, and least squares can always undo the scaling.`],['The predictions change, because the feature now dominates',r`That is KNN and PCA. Plain least squares does not mind.`],['All weights become 10 times smaller',r`Only the weight that belongs to that feature.`],['Nothing changes at all',r`Then the predictions would be wrong: 10 times too much from this feature.`]]},
{k:'t',q:r`Which statement about MAP and maximum likelihood is correct?`,o:[['With a normal prior around 0 on the weights, MAP prefers smaller weights than maximum likelihood',r`The prior adds λ‖w‖² to the cost.`],['MAP ignores the likelihood and uses only the prior',r`It uses the product of both.`],['Maximum likelihood is MAP with a prior that is very narrow around 0',r`A very narrow prior would force the weights to 0. A flat prior gives maximum likelihood.`],['MAP must compute p(data) first',r`It does not depend on w, so it can be dropped.`]]}],
cards:[['"Linear" regression: linear in what?','In the weights. x², sin x and x₁x₂ are fine as columns'],['Which noise gives squared error? Absolute error?','Normal; Laplace'],['MAP cost','−ln likelihood − ln prior'],['Normal prior on w around 0 gives','the penalty λ‖w‖² (ridge)'],['Does least squares have a formula?',r`Yes: $(X^\top X)^{-1}X^\top y$. Logistic regression and networks do not`],['Meaning of one weight','Change in the prediction per unit, with all other features fixed']],
sum:['Prediction = weighted sum plus bias.','Smallest sum of squares = most plausible weights under normal noise.','Bend the line by inventing columns.','Heatmap: test (0,0), walk along each axis, test a corner.','A weight can have another sign than the correlation.']}];
