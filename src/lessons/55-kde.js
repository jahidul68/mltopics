const r=String.raw;
module.exports=[{id:'t19',part:5,min:30,title:'Kernel density and anomaly detection',tag:'A small hill of sand on every data point',need:['b9','t8'],
why:r`Which card payments look strange? To answer, you need to know where *normal* payments live. The simplest way: pour a small hill of sand on every past payment. Where hills overlap, the sand is high. A new payment that lands where there is almost no sand is suspicious. This is kernel density estimation, and it has only one knob: the width of the hills.`,
can:['compute a KDE value by hand','read σ and N from a curve','explain and use the leave-one-out density','find outliers with KDE, GMM and nearest neighbours'],
watch:[{v:'6sGOMbC5xdE',t:'Kernel density estimation, explained',by:'DataMListic',look:'the sum of small bells, and what the bandwidth does.'}],
learn:r`### The formula is the picture

$$p(x)=\frac1N\sum_{i=1}^N\mathcal N(x\mid x_i,\sigma^2)$$

One bell per data point, all with the same width, each with weight $\frac1N$. It is a GMM with $K=N$ where the centres are fixed. There is no training: you only choose $\sigma$ (the **bandwidth**).

@w kde
@try Make σ very small. How high are the lonely peaks? Then make it large until there is only one hill. Which σ does the lower curve prefer?

### Heights you can read

One lonely point makes a peak of height

$$\frac1N\cdot\frac{0.4}{\sigma}$$

So from a picture with an isolated peak you can compute $\sigma$: $\sigma\approx\frac{0.4}{N\cdot\text{height}}$. If $m$ points sit at the same place, the peak is $m$ times higher.

### Too narrow, too wide

- σ small: a needle on every training point, almost zero in between. Overfitting (high variance).
- σ large: one smooth hill that hides everything. Underfitting (high bias).

The training likelihood always prefers $\sigma\to0$. So it cannot be used to choose.

### Leave-one-out

Each point must be judged by the *others*. Hide point $i$ and use the bells of the rest:

$$p_{-i}(x_i)=\frac{1}{\mathbf{N-1}}\sum_{j\ne i}\mathcal N(x_i\mid x_j,\sigma^2)$$

**Divide by $N-1$**: only $N-1$ bells are left. Then add up the logs over all points, and pick the $\sigma$ with the largest sum. KDE makes this cheap, because nothing must be trained again.

### Outliers

Points with a low (leave-one-out) density are candidates. The own bell must be taken away: with it, even the loneliest point sits on its own little hill and looks fine.

Other ways:

- **One normal distribution**: too simple if the data has several groups.
- **GMM**: flexible, but harder to train.
- **Nearest neighbours**: the density is high where the $K$ nearest neighbours are close. $\text{density}(x)=\frac{1}{\text{mean distance to the K nearest}}$.
- **Average relative density** (ARD): compare your density with the density of your own neighbours. In a loose group, everybody has large distances, and that is normal *there*. A value clearly below 1 means "less dense than my neighbours": suspicious.

An outlier is not automatically a mistake. The method only says "rare".`,
read:['Course book, chapter 20'],
worked:[{q:r`**A KDE value.** Points 1, 2, 6. $\sigma=1$. Estimate $p(2)$, and the leave-one-out density of point 2.`,s:[r`Heights at $x=2$: from 1 (1σ): $0.4\cdot0.61=0.24$. From 2 itself: $0.4$. From 6 (4σ): 0.`,r`$p(2)=\frac{0.24+0.4+0}{3}\approx0.21$.`,r`Leave-one-out: drop its own bell, and divide by 2: $\frac{0.24+0}{2}=0.12$.`,r`Point 6: the others are 5σ and 4σ away: leave-one-out density $\approx0$. It is the strange one. With its own bell it would have $0.4/3=0.13$ and look normal.`]},
{q:r`**Relative density.** $K=1$. Point A: its nearest neighbour B is at distance 4. The nearest neighbour of B is C at distance 1. ARD of A?`,s:[r`density(A) $=\frac14$, density(B) $=\frac11=1$.`,r`ARD(A) = density(A) / average density of its neighbours $=\frac{0.25}{1}=0.25$.`,r`Far below 1: A lives four times less densely than its neighbour. An outlier candidate.`]}],
py:`import numpy as np
x = np.array([1., 2, 6]); N = len(x)
def loo(s):
    K = np.exp(-(x[:, None] - x)**2 / (2*s*s)) / (s * np.sqrt(2*np.pi))
    np.fill_diagonal(K, 0)                     # take away the own bell
    return K.sum(1) / (N - 1)
print(loo(1.0).round(3))
for s in (.5, 1, 2, 4): print(s, np.log(loo(s)).sum().round(2))`,
explain:[['Why must a point not count its own bell when we choose σ?',r`Its own bell has its top exactly there, and the top grows without limit when σ goes to 0. So the best score would always be "infinitely narrow", which only memorizes the data. Hidden, a point can only be explained by its neighbours.`],['When is relative density better than plain density for finding outliers?',r`When groups have different tightness. A point just outside a tight group can have a higher density than normal members of a loose group. Comparing with the own neighbours makes this fair.`]],
quiz:[
{k:'x',q:r`This is a KDE of 4 points on a line, two of them close together at 0. What is σ, roughly?

@fig {"x":[-3,9],"y":[0,0.45],"h":190,"dx":1,"dy":0.1,"fn":[["(2*N(x,0,.5)+N(x,4,.5)+N(x,7,.5))/4"]]}`,o:[['0.5',r`A lonely peak has height 0.2 = 0.4/(4σ), so σ = 0.5.`],['2',r`0.4/0.2 forgot the N in the bottom.`],['1',r`The highest peak (0.4) belongs to two points: 0.4 = 2·0.4/(4σ) also gives 0.5.`],['0.2',r`That is the height.`]]},
{q:r`$N=5$, $\sigma=1$. At the place of point 1, the bells of the four others have heights 0.24, 0.05, 0.05, 0.02. What is its leave-one-out density?`,o:[['0.09',r`0.36/4. One point is hidden, so divide by N − 1.`],['0.072',r`0.36/5 divides by N. Only four bells are left.`],['0.152',r`(0.36 + 0.4)/5 includes its own bell.`],['0.36',r`Take the average, not the sum.`]]},
{k:'t',q:r`Which statement about choosing σ in KDE is correct?`,o:[['The training likelihood always prefers a smaller σ in the end, so use held-out points',r`As σ goes to 0, every training point sits under its own needle.`],['A larger σ means more variance',r`Wide hills hardly react to single points: low variance, high bias.`],['σ should be the standard deviation of the data',r`That would smooth away any groups. σ is a free knob.`],['Leave-one-out needs N expensive trainings',r`KDE has no training. You only leave out one term of the sum.`]]},
{k:'x',q:r`Four points at 0, 0.1, 0.2 and 10. KDE with small σ, *including* each own bell. Why does the point at 10 not look like an outlier?`,o:[['It has its own hill, so its density is at least 0.4/(4σ)',r`Take its own bell away and the density drops to nearly 0.`],['Because KDE ignores points far away',r`It gives every point the same bell.`],['Because its density is higher than that of the others',r`The others have about three times as much.`],['It does: its density is 0',r`Not when its own bell is included.`]]},
{k:'x',q:r`You double σ in a KDE. What happens to the height of a lonely peak, and to the total area?`,o:[['Half as high, same area',r`Each bell keeps area 1/N.`],['Half as high, twice the area',r`A density always has area 1.`],['Twice as high, same area',r`Wider means lower.`],['Same height, twice as wide',r`Then the area would double.`]]}],
cards:[['KDE in words','The average of one bell per data point'],['Height of a lonely KDE peak','0.4/(N σ)'],['Leave-one-out density: divide by','N − 1'],['σ too small / too large','needles, overfitting / one flat hill, underfitting'],['ARD far below 1','Less dense than its neighbours: outlier candidate']],
sum:['One bell per point, weight 1/N, one knob σ.','Lonely peak = 0.4/(Nσ).','Choose σ by leave-one-out. Without the own bell, divide by N − 1.','Low density = rare, not necessarily wrong.']}];
