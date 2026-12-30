const r=String.raw;
module.exports=[{id:'t18',part:5,min:40,title:'Gaussian mixture models and EM',tag:'Groups with a shape, a size, and room for doubt',need:['b8','b9','b10','t15'],
why:r`K-means says "you belong to group 2, full stop". But a point exactly between two groups should get an honest "50/50". And real groups are not all round and equally big. A Gaussian mixture gives each group its own centre, shape and size, and gives each point a **probability** for each group. It is also a full description of where data lives, so it can judge new points.`,
can:['name the three parameter sets, and see each of them in a picture','compute a responsibility by hand, with heights and weights','explain the E-step and the M-step','choose K honestly'],
watch:[{v:'q71Niz856KE',t:'Gaussian mixture models',by:'Serrano Academy',look:'colour each point by how much it belongs, then move the bells.'}],
learn:r`### The model: a story in two steps

To make one data point: first throw a loaded die to choose a group $k$ (with chance $w_k$). Then draw the point from the bell of that group.

$$p(x)=\sum_{k=1}^Kw_k\,\mathcal N(x\mid\mu_k,\Sigma_k),\qquad w_k\ge0,\quad\sum_kw_k=1$$

The weights must add to 1, so that the total area is 1.

### Match a picture to a formula

Three looks for each group:

1. **Where** is it? → $\mu_k$
2. **How many points**? → $w_k$ (0.1 means one point in ten)
3. **What shape**? → $\Sigma_k$: width in $x_1$, width in $x_2$, lean. Remember that the diagonal holds *variances*.

Do not mix up 2 and 3: a group can be large in *space* and still have few points.

### Whose point is it? The responsibility

Bayes' rule, nothing else. Prior = $w_k$, likelihood = height of the bell at $x$:

$$p(z=k\mid x)=\frac{w_k\,\mathcal N(x\mid\mu_k,\Sigma_k)}{\sum_jw_j\,\mathcal N(x\mid\mu_j,\Sigma_j)}$$

By hand: read the heights from the picture, multiply by the weights, divide by the sum. Check first **whether the drawn curves already include the weight**.

### Learning: the EM algorithm

A hen and egg problem. If we knew who belongs where, we could compute the centres. If we knew the centres, we could say who belongs where. So take turns:

- **E-step**: with the current bells, compute the responsibilities of every point.
- **M-step**: with these responsibilities, update everything, as *weighted* averages:

$$N_k=\sum_ip(z_i{=}k\mid x_i)\qquad w_k=\frac{N_k}{N}\qquad\mu_k=\frac1{N_k}\sum_ip(z_i{=}k\mid x_i)\,x_i$$

and $\Sigma_k$ is the weighted covariance around the new centre. $N_k$ is "how many points belong to $k$", counted in fractions.

@w em
@try Go step by step and watch the log-likelihood. It never falls. How much does the purple zone in the middle change?

The likelihood never goes down. But EM can stop in a **local** maximum, so use several starts.

One danger: a bell can sit down on **one single point** and become infinitely narrow and high. The training likelihood explodes, and the model is worthless.

### Choosing K

More bells always fit the *training* data better. But unlike k-means, a GMM gives a density, so we can ask: **how likely is held-out data?** Choose the $K$ with the highest test log-likelihood. With too many bells the test points fall between the peaks, and their density collapses.

### K-means against GMM

| | k-means | GMM |
|---|---|---|
| membership | all or nothing | probabilities |
| shape | round, equal size | any ellipse, any size |
| K by cross-validation | no | yes |
| global optimum | not guaranteed | not guaranteed, even more local optima |

K-means is what a GMM becomes when all bells are round, equally wide, equally heavy and extremely narrow.

### Strange points

A point with a very low $p(x)$ fits no group: an anomaly. Attention: its responsibilities still add to 1! A point can belong "99% to group 2" and still be very strange.`,
read:['Course book, chapter 19'],
worked:[{q:r`**Responsibility in 1D.** Two groups: $w=(0.8,0.2)$, $\mu=(0,4)$, both $\sigma=1$. Point $x=2$. And $x=3$?`,s:[r`$x=2$ is 2σ from both. Equal heights: $0.4\cdot0.14=0.054$ each.`,r`Scores: $0.8h$ and $0.2h$. So group 1 gets $0.8$. In the exact middle, the weights decide.`,r`$x=3$: group 1 is 3σ away: $0.4\cdot0.011=0.0044$, times 0.8 is $0.0035$.`,r`Group 2 is 1σ away: $0.4\cdot0.61=0.24$, times 0.2 is $0.049$.`,r`$p(z=2\mid x=3)=\frac{0.049}{0.0525}\approx0.93$.`]},
{q:r`**One M-step.** Points $x=1,2,6$. Responsibilities for group 1: $1,\;0.5,\;0$. New weight and mean of group 1?`,s:[r`$N_1=1.5$.`,r`$w_1=1.5/3=0.5$.`,r`$\mu_1=\frac{1\cdot1+0.5\cdot2+0\cdot6}{1.5}=\frac{2}{1.5}\approx1.33$.`,r`Group 2 gets the rest: $0,0.5,1$: $\mu_2=\frac{1+6}{1.5}\approx4.67$. The point 2 pulls on both.`]}],
py:`import numpy as np
from sklearn.mixture import GaussianMixture
rng = np.random.default_rng(0)
x = np.r_[rng.normal(0, 1, 200), rng.normal(5, .7, 100)][:, None]; rng.shuffle(x)
train, test = x[:200], x[200:]
for k in (1, 2, 3, 10, 40):
    m = GaussianMixture(k, random_state=0, n_init=3).fit(train)
    print(k, "train", round(m.score(train), 2), "test", round(m.score(test), 2))`,
explain:[['Explain the E-step and the M-step with people and teams.',r`E: each person says how much they feel they belong to each team, for example 70% and 30%. M: each team moves its meeting point to the average place of its members, where a 30% member counts 30%. Then the people are asked again, and so on.`],['Why can you choose K with test data for a GMM, but not for k-means?',r`A GMM gives a probability density for any new point, so it can be punished for being too narrow: new points between the peaks get a low density. The k-means cost only measures the distance to the nearest centre, which also shrinks for new points when K grows.`]],
quiz:[
{k:'x',q:r`Two weighted curves $w_k\mathcal N(\dots)$ are drawn, with the weights **already included**. What is the responsibility of the orange group at $x=2$?

@fig {"x":[-3,6],"y":[0,0.4],"h":190,"dx":1,"dy":0.1,"fn":[["0.1*Math.exp(-(x-2)*(x-2)/4)","s1"],["0.3*Math.exp(-(x-2)*(x-2)/0.8)","s2"]],"seg":[[[2,0],[2,0.4],"s0 th"]]}`,o:[['0.75',r`Heights 0.3 and 0.1: 0.3/0.4. The weights are inside already, so do not multiply again.`],['0.3',r`That is the height. Divide by the sum.`],['0.5',r`Both have the same centre, but not the same height.`],['3',r`A probability cannot be above 1. Divide by the sum, not by the other one.`]]},
{k:'x',q:r`Which mixture made these points?

@fig {"x":[-6,6],"y":[-5,5],"h":250,"cloud":[[200,-3,0,0.6,1.7,0,1],[40,3,2,1.2,0.5,0,2]],"seed":8}`,o:[[r`$0.83\,\mathcal N\left(\binom{-3}{0},\begin{pmatrix}0.4&0\\0&3\end{pmatrix}\right)+0.17\,\mathcal N\left(\binom32,\begin{pmatrix}1.4&0\\0&0.25\end{pmatrix}\right)$`,r`Most points are left, tall and narrow. A few are right, wide and flat.`],[r`$0.17\,\mathcal N\left(\binom{-3}{0},\begin{pmatrix}0.4&0\\0&3\end{pmatrix}\right)+0.83\,\mathcal N\left(\binom32,\begin{pmatrix}1.4&0\\0&0.25\end{pmatrix}\right)$`,r`Right shapes, but most points would be on the right.`],[r`$0.83\,\mathcal N\left(\binom{-3}{0},\begin{pmatrix}3&0\\0&0.4\end{pmatrix}\right)+0.17\,\mathcal N\left(\binom32,\begin{pmatrix}0.25&0\\0&1.4\end{pmatrix}\right)$`,r`The shapes are turned by 90°.`],[r`$0.5\,\mathcal N\left(\binom{-3}{0},\begin{pmatrix}0.4&0\\0&3\end{pmatrix}\right)+0.5\,\mathcal N\left(\binom32,\begin{pmatrix}1.4&0\\0&0.25\end{pmatrix}\right)$`,r`The groups are clearly not equally big.`]]},
{q:r`Three groups with equal weights. At $x$ the bells have heights 0.02, 0.06, 0.12. What is the responsibility of group 2?`,o:[['0.3',r`0.06/0.20. Equal weights cancel.`],['0.06',r`That is the likelihood, not yet divided.`],['0.02',r`That is 0.06 · ⅓, the score before dividing.`],['0.33',r`That is the prior.`]]},
{k:'t',q:r`Which statement about Gaussian mixtures is correct?`,o:[['A point can have responsibility 0.99 for a group and still be an outlier',r`Responsibilities only compare the groups. p(x) can be tiny for all of them.`],['EM always finds the parameters with the highest likelihood',r`It climbs to a nearby top, depending on the start.`],['The best K is the one with the highest training likelihood',r`That would choose as many bells as points.`],['The weights w_k are the heights of the bells',r`They are shares of the points. The height also depends on Σ.`]]},
{k:'x',q:r`Two bells with equal weights and the same centre 0, $\sigma_1=1$ and $\sigma_2=3$. Which group is a point at $x=0$ more likely from, and one at $x=5$?`,o:[['Group 1 at 0, group 2 at 5',r`At the centre the narrow one is 3 times higher. At 5 it is 5σ away and nearly 0.`],['Group 2 for both, it is wider',r`Wider means lower in the middle.`],['50/50 for both, since the centres are the same',r`The heights differ.`],['Group 2 at 0, group 1 at 5',r`The other way round.`]]},
{k:'x',q:r`$K=N$ in a GMM, each bell sitting on one training point and getting narrower. What happens to the training and the test log-likelihood?`,o:[['Training goes up without limit, test falls',r`Each training point has its own very high peak. New points lie between the peaks, where the density is nearly 0.`],['Both go up',r`Test points do not sit on the peaks.`],['Both fall',r`The training points are exactly on the peaks.`],['Training stays the same, test falls',r`Narrower means higher peaks on the training points.`]]}],
cards:[['Three things a GMM has per group','weight w (how many), mean μ (where), Σ (shape)'],['Responsibility','w · height, divided by the sum over the groups'],['E-step / M-step','who belongs where / new weights, means, covariances'],['How to choose K in a GMM?','Highest log-likelihood on held-out data'],['Does EM find the best solution?','Not always. The likelihood never falls, but it can be a local top'],['Do responsibilities show outliers?','No, they always add to 1. Look at p(x)']],
sum:['p(x) = weighted sum of bells, weights add to 1.','Responsibility = Bayes with heights. Check if the weights are already in the picture.','E: who. M: weighted averages.','Choose K with held-out likelihood.']}];
