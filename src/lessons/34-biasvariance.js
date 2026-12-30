const r=String.raw;
module.exports=[{id:'t11',part:3,min:35,title:'Bias, variance and regularization',tag:'Too stiff, too nervous, and the knob between them',need:['t5','t8'],
why:r`Two archers. One always hits the same spot, but it is left of the target. The other is spread all over the wall, centred on the target. The first has **bias**, the second has **variance**. Every model is one of these archers, and regularization is how you move between them.`,
can:['define bias and variance without formulas, and with one','say how K, depth, λ and network size move them','explain what λ does to weights, training error and test error','match error curves and fits to values of λ'],
watch:[{v:'EuBBz3bI-aA',t:'Machine learning fundamentals: bias and variance',by:'StatQuest',look:'the squiggly line is perfect on training data and poor on new data.'},{v:'Q81RR3yKn30',t:'Regularization part 1: ridge regression',by:'StatQuest',look:'a slightly worse line on the training data, and a better one on new data.'}],
learn:r`### A thought experiment

Collect a new training set, fit your model, and predict at one point $x$. Do this again with another training set, and another. You get a cloud of predictions for the same $x$.

- **Bias**: how far is the *average* of this cloud from the truth?
- **Variance**: how much do the predictions jump around?
- **Noise**: even the truth does not predict $y$ perfectly.

$$\text{expected test error}=\text{bias}^2+\text{variance}+\text{noise}$$

The noise cannot be removed by any model. The other two you can trade.

- Stiff model (a flat line, KNN with a huge $K$, a tree with one question): high bias, low variance.
- Flexible model (a polynomial of degree 9, 1-NN, a fully grown tree): low bias, high variance.

> One word, two meanings. The **bias** here is an error: being wrong on average. The **bias weight** $w_0$ in a model is just the starting height. They have nothing to do with each other.

More training data lowers the variance. It does not repair bias: a straight line stays straight.

### Regularization

Instead of forbidding flexible models, make flexibility **cost** something:

$$E_\lambda(w)=\sum_i(y_i-f(x_i))^2+\lambda\lVert w\rVert^2$$

The first part says "fit the data". The second says "keep the weights small". Large weights are needed for wild wiggles, so small weights mean calm curves. $\lambda$ decides how much calm counts.

- $\lambda=0$: ordinary least squares.
- Larger $\lambda$: smaller weights, stiffer curve, more bias, less variance.
- $\lambda\to\infty$: all weights go to 0, and only the starting height $w_0$ is left. The prediction is a constant, the mean of $y$.

@w ridge
@try Start at the far left and move λ slowly to the right. Three things to watch: does the training error ever go down? Does ‖w‖ ever go up? Where is the test error lowest?

What is **always** true when λ grows: the training error never falls, and $\lVert w\rVert$ never grows. What is **not** always true: that the test error falls. It usually makes a U.

### The solution

$$w^*=(\tilde X^\top\tilde X+\lambda I)^{-1}\tilde X^\top y$$

Two practical rules. **Standardize** the features first, because the penalty compares the sizes of weights, and those depend on units. And **do not punish the bias** $w_0$: a house price model must be free to start at 3 million.

### Choosing λ

Not on the training data: it would always choose $\lambda=0$. Use cross-validation, and take the $\lambda$ with the lowest validation error. To report performance, use a second level.

### Other forms of the same idea

- $\lambda\sum|w_j|$ (lasso, L1): pushes some weights to **exactly** 0. Ridge (L2) makes them small, but hardly ever exactly 0.
- Stopping the training early, limiting tree depth, choosing larger $K$ in KNN.
- As a probability story: ridge is MAP with a bell-shaped prior around 0. A large $\lambda$ is a narrow prior, a strong belief in small weights.`,
worked:[{q:r`**Bias and variance with numbers.** The truth at $x$ is 10. Four training sets gave these predictions. Model P: 7, 8, 7, 8. Model Q: 6, 14, 9, 11. Which has the smaller expected error (ignore the noise)?`,s:[r`P: average 7.5. Bias $-2.5$, squared 6.25. Distances ±0.5, average square 0.25. Sum **6.5**.`,r`Q: average 10. Bias 0. Distances $-4,4,-1,1$: average square $34/4=8.5$. Sum **8.5**.`,r`P is better, although it is always wrong in the same direction. Being right on average does not help if each single prediction jumps.`]},
{q:r`**Ridge with one weight.** Centred data: $x=(-1,0,1)$, $y=(-2,0,2)$. Model $y=wx$. Find $w$ for $\lambda=0$, $2$ and $6$.`,s:[r`Cost: $\sum(y_i-wx_i)^2+\lambda w^2$. Setting the slope to 0 gives $w=\frac{\sum x_iy_i}{\sum x_i^2+\lambda}$.`,r`$\sum x_iy_i=2+0+2=4$, $\sum x_i^2=2$.`,r`$\lambda=0$: $4/2=2$, a perfect fit. $\lambda=2$: $4/4=1$. $\lambda=6$: $4/8=0.5$.`,r`The weight shrinks towards 0 but never reaches it. The training error grows: 0, then $1+1=2$, then $2\cdot1.5^2=4.5$.`]}],
py:`import numpy as np
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
rng = np.random.default_rng(0)
x = np.linspace(0, 4, 12)[:, None]; y = np.sin(1.5 * x[:, 0]) + .3 * rng.normal(size=12)
t = np.linspace(0, 4, 200)[:, None]
for lam in (1e-6, 1e-2, 1, 100):
    m = make_pipeline(PolynomialFeatures(9), StandardScaler(), Ridge(lam)).fit(x, y)
    print(lam, "train", ((m.predict(x) - y)**2).mean().round(3),
          "test", ((m.predict(t) - np.sin(1.5 * t[:, 0]))**2).mean().round(3))`,
explain:[['Why does a small weight mean a calmer curve?',r`A weight says how strongly the output reacts to a change of the input. Small weights mean weak reactions, so the curve cannot turn quickly. Wild polynomials need huge positive and negative weights that nearly cancel.`],['Why does the training error go up when λ grows, and why do we accept that?',r`Without the penalty, the weights were already the best for the training data, so any change makes it worse there. We accept it because the curve reacts less to the noise, and that can make it better on new data.`],['More data or a more flexible model: which one helps against bias?',r`The more flexible model. Bias comes from a model that cannot take the right shape, and more data does not change its shape. More data helps against variance.`]],
quiz:[
{k:'x',q:r`Three ridge fits of the same polynomial on the same points. Order them from the smallest to the largest λ.

@fig {"x":[0,4],"y":[-2,2],"h":200,"fn":[["Math.sin(1.5*x)+0.55*Math.sin(6*x+0.4)","s1"],["0.85*Math.sin(1.5*x)","s2"],["0.12-0.06*x","s3"]],"txt":[[1.23,1.78,"P (blue)"],[2.35,0.45,"Q (orange)"],[3.4,0.28,"R (green)"]]}`,o:[['P, Q, R',r`The wildest curve has the smallest λ. The flattest has the largest.`],['R, Q, P',r`A flat line needs tiny weights, which comes from a large λ.`],['Q, P, R',r`P is wilder than Q, so P has the smaller λ.`],['It cannot be known without the errors',r`Same model, same points: the wiggliness shows it.`]]},
{k:'t',q:r`You increase λ in ridge regression. Which statement is always true?`,o:[['The training error does not go down',r`λ pulls the weights away from the best training fit.`],['The test error goes down',r`Only until the best point. Afterwards it rises.`],['The bias goes down',r`A stiffer model has more bias.`],['Some weights become exactly 0',r`That is what the L1 penalty does.`]]},
{q:r`At one point the truth is 5. Predictions from three training sets: 4, 4, 7. What are bias² and variance (divide by 3)?`,o:[['0 and 2',r`Average 5, so no bias. Squares 1 + 1 + 4 = 6, divided by 3.`],['1 and 2',r`The average is 15/3 = 5, exactly the truth.`],['0 and 6',r`6 is the sum. Take the average.`],['2 and 0',r`Swapped: they are right on average, but jump around.`]]},
{k:'x',q:r`Training error 0.30, validation error 0.31. The best known error for this task is 0.05. What should you do?`,o:[['Use a more flexible model, or a smaller λ',r`Both errors are high and close: bias. The model is too stiff.`],['Collect much more data',r`That helps when validation is far above training.`],['Increase λ',r`That makes it stiffer still.`],['Nothing: the errors are nearly equal, so it generalizes well',r`It generalizes a bad fit well.`]]},
{k:'t',q:r`Which statement about bias and variance is correct?`,o:[['Averaging many flexible models can lower the variance without raising the bias much',r`The average of the cloud stays in the same place, but it jumps less. This is bagging, at the next stop.`],['A model with zero bias has the lowest test error',r`Its variance may be huge.`],['The noise term can be removed with a larger λ',r`Noise is in y itself.`],['Variance is the error on the training data',r`It is how much predictions change from one training set to another.`]]},
{k:'x',q:r`One feature is changed from km to metres, so its numbers are 1000 times larger. You use ridge **without** standardizing. What happens to its influence?`,o:[['It is punished less: the needed weight is 1000 times smaller, so the penalty hardly sees it',r`The penalty looks only at the size of w. That is why we standardize.`],['Nothing, as in ordinary least squares',r`Without a penalty yes. With a penalty, units matter.`],['It is punished more, because its numbers are larger',r`Large feature numbers need small weights.`],['The bias w₀ becomes 1000 times larger',r`The bias is not tied to this feature’s unit.`]]}],
cards:[['Expected test error splits into','bias² + variance + noise'],['λ up: weights, training error, bias, variance','smaller, up, up, down'],['More data helps against','variance, not bias'],['L1 against L2 penalty','L1 makes some weights exactly 0, L2 only small'],['Both errors high and close','Too stiff: bias'],['Training low, validation high','Too nervous: variance']],
sum:['Bias: wrong on average. Variance: jumps with the data.','λ up: small weights, calm curve, higher training error, U-shaped test error.','Choose λ with cross-validation. Standardize first. Leave w₀ alone.','High and close = bias. Large gap = variance.']}];
