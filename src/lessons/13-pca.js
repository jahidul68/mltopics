const r=String.raw;
module.exports=[{id:'t3',part:1,min:45,title:'PCA: the best shadow',tag:'Many columns squeezed into a few, losing as little as possible',need:['b3','b4','b10'],
why:r`You have 50 measurements per person and can only draw two. Which two? PCA has a better idea than choosing columns: **turn the cloud** until you look at it from the most informative side, then take the picture. A good photo of a chair is taken from the side, not from below. PCA finds that camera angle.`,
can:['explain what a principal component is without formulas','project a point by hand, and rebuild it','compute the variance explained from singular values','read signs in V, and match projections to plots'],
watch:[{v:'FgakZw6K1QQ',t:'Principal component analysis (PCA), step-by-step',by:'StatQuest',look:'why "largest spread of the shadows" and "smallest distance to the line" are the same goal.'},{v:'PFDu9oVAE-g',t:'Eigenvectors and eigenvalues',by:'3Blue1Brown',opt:1,look:'PCs are the eigenvectors of the covariance matrix.'}],
learn:r`### The idea

Put a line through the middle of the cloud. Drop every point onto it at a right angle: these are the shadows. If the shadows are widely spread, the line kept much of what makes the points different. If they are all on top of each other, the line lost it.

**PC1 is the line with the most spread-out shadows. PC2 is the best line among those at 90° to PC1**, and so on.

@w pca
@try Find PC1 by eye before you press the button. Then watch the percentage while you turn by 90°. The two percentages add up to 100. Why?

**Two goals, one answer.** For each point: (distance to the middle)² = (position of the shadow)² + (distance to the line)². That is Pythagoras. The left side does not depend on the line. So making the shadows wide and making the leftover small is the same thing.

### The recipe

1. Subtract the mean of each column: $\tilde X=X-\mu$. **Always.** Otherwise the line would have to go through the origin instead of the middle of the cloud.
2. Optional: divide by the standard deviation. Do it when the units differ. Without it, the column with the largest numbers becomes PC1 all alone.
3. Compute the SVD (singular value decomposition): $\tilde X=U\Sigma V^\top$. It is a standard calculation that every program can do for you. You only need to read the answer. (This $\Sigma$ is a table with numbers on the diagonal. It is **not** the covariance matrix, which has the same letter.)

What the three parts mean:

- The **columns of $V$** are the directions $v_1,v_2,\dots$. Each has length 1, and they are at right angles to each other. This is always so, whatever you did in step 2.
- The numbers on the diagonal of $\Sigma$, $\sigma_1\ge\sigma_2\ge\dots$ (singular values), tell how much spread each direction has.
- $U\Sigma=\tilde XV$ holds the new coordinates of all training points.

### Project a point

$$b=V^\top(x-\mu)$$

Per direction: subtract the mean, then take the dot product with that **column** of $V$. If you keep $K$ directions, you get $K$ numbers.

### Rebuild a point

$$x'=\mu+V_Kb=\mu+b_1v_1+b_2v_2+\dots$$

With all directions you get $x$ back exactly. With fewer you get the closest point on the line or plane.

### Variance explained

$$\text{share of PC}_i=\frac{\sigma_i^2}{\sigma_1^2+\sigma_2^2+\dots+\sigma_M^2}$$

Square first, then add. The bottom is also the sum of all squared entries of $\tilde X$, written $\lVert\tilde X\rVert_F^2$. If someone gives you that number, you do not need all the $\sigma$.

The variance along direction $i$ is $\sigma_i^2/(N-1)$. That is the eigenvalue of the covariance matrix.

### Reading the signs in V

$v_1=(0.7,\,0.7,\,-0.1)$ for (height, weight, age). A person with height and weight above average gets a large positive $b_1$. Age hardly matters. So you can say which kind of person sits on the right side of the plot **without computing**: check for each feature whether it is above or below the mean, and multiply the signs.

If a program returns $-v_1$ instead of $v_1$, nothing is wrong. The line is the same. The plot is only mirrored.

### Reading a picture

"Which plot shows the data projected on PC1 and PC2?" Three checks: is the widest spread along the PC1 axis? Is the cloud centred at (0,0)? Is it a **turned or mirrored** version of the original, without bending or stretching?

### What PCA cannot do

It only turns and drops. If the data lies on a curved sheet, one straight direction cannot unroll it. And PCA never looks at the class labels: the widest direction is not always the one that separates the classes.`,
worked:[{q:r`**Project and rebuild.** $\mu=(1,2)$, $v_1=(0.8,0.6)$, $v_2=(-0.6,0.8)$. Point $x=(6,2)$. Find $b$, and rebuild with PC1 only.`,s:[r`Subtract the mean: $(5,0)$.`,r`$b_1=5\cdot0.8+0\cdot0.6=4$. $b_2=5\cdot(-0.6)+0\cdot0.8=-3$.`,r`Check: $4^2+(-3)^2=25=5^2$. The length did not change, because we only turned.`,r`Rebuild with PC1: $\mu+4v_1=(1+3.2,\;2+2.4)=(4.2,4.4)$.`,r`The error is the distance to $x$: $(1.8,-2.4)$, length 3. Exactly $|b_2|$, the part that we threw away.`]},
{q:r`**Variance explained.** Singular values 6, 4, 2, 2. How many PCs for at least 85%?`,s:[r`Squares: 36, 16, 4, 4. Sum 60.`,r`PC1: $36/60=60\%$. PC1 and PC2: $52/60\approx87\%$.`,r`Two are enough.`,r`The trap: without squaring you would get $10/14\approx71\%$ and take three.`]},
{q:r`**Signs only.** $v_1$ for (price, speed, weight) is $(0.6,\,0.7,\,-0.4)$. A light, fast, expensive car. Is $b_1$ positive or negative?`,s:[r`Price above the mean (+) times 0.6: plus.`,r`Speed above the mean (+) times 0.7: plus.`,r`Weight below the mean (−) times −0.4: minus times minus is plus.`,r`All three push up: $b_1$ is clearly positive.`]}],
py:`import numpy as np
rng = np.random.default_rng(1)
X = rng.normal(size=(100, 3)) @ np.array([[3, 1, 0], [0, 1, 0], [0, 0, .3]])
mu = X.mean(0)
U, s, Vt = np.linalg.svd(X - mu, full_matrices=False)
print("variance explained", (s**2 / (s**2).sum()).round(3))
B = (X - mu) @ Vt.T            # new coordinates
print(np.allclose(B @ Vt + mu, X))   # rebuilt with all PCs`,
explain:[['Explain PCA to someone who has never seen a matrix.',r`Imagine a swarm of flies and a lamp. You may turn the swarm before you take a photo of its shadow. PCA turns it so that the shadow is as wide as possible, because then you can tell the flies apart best. The first direction is the widest one, and the second is the widest at a right angle to it.`],['Why do we subtract the mean first?',r`Spread is measured from the middle. Without centring, the first direction would mainly point from the origin to the cloud, which tells you where the cloud is, not how it varies.`],['Why do we square the singular values?',r`Variance is about squared distances. $\sigma_i$ is like a length (the total length of all positions along direction $i$), so its square is the amount of variance.`]],
quiz:[
{k:'x',q:r`$\mu=(2,0,1)$. The columns of $V$ are $v_1=(0,0.6,0.8)$ and $v_2=(1,0,0)$. A point has $b=(5,-1)$ on these two and 0 on the third. What is the point?`,o:[['(1, 3, 5)',r`μ + 5v₁ − v₂ = (2 + 0 − 1, 0 + 3, 1 + 4).`],['(−1, 3, 4)',r`The mean was not added back.`],['(3, 3, 5)',r`b₂ is −1, so subtract v₂.`],['(4.8, −1, 0)',r`This tried to project again. Rebuilding is adding steps along the directions.`]]},
{q:r`$\lVert\tilde X\rVert_F^2=200$ and $\sigma_1=12$, $\sigma_2=6$. How much variance do the first two PCs explain?`,o:[['90%',r`(144 + 36)/200.`],['9%',r`18/200 forgot to square.`],['72%',r`144/200 is PC1 alone.`],['It needs all the σ',r`The given 200 is already the sum of all σ².`]]},
{k:'x',q:r`The data has two features on the left. Which direction is PC1?

@fig {"x":[-5,5],"y":[-3.6,3.6],"h":230,"cloud":[[150,0,0,0.7,2,0,1]],"seed":4}`,o:[['(0, 1)',r`The cloud is widest in the x₂ direction, and it does not lean.`],['(1, 0)',r`This is the narrow direction, PC2.`],['(0.71, 0.71)',r`The cloud does not lean, so the diagonal is not the widest.`],['There is none, because the features are uncorrelated',r`Uncorrelated only means that the PCs are the axes themselves.`]]},
{k:'t',q:r`Which statement about PCA is correct?`,o:[['The principal directions are at right angles, also when you standardize first',r`The SVD always returns orthonormal columns in V, whatever matrix you give it.`],['PC1 is the original feature with the largest variance',r`PC1 is a mix of features in general.`],['PCA picks directions that separate the classes best',r`It never sees the classes.`],['With standardized data every PC explains the same variance',r`Only if the features are uncorrelated. Correlated features share a direction.`]]},
{k:'x',q:r`Three standardized features are **exact copies** of each other. How much variance does PC1 explain, and what is $v_1$?`,o:[['100%, and v₁ = (0.58, 0.58, 0.58) or its negative',r`All points lie on one line where the three are equal. Length 1 requires 1/√3 ≈ 0.58.`],['33%, and v₁ = (1, 0, 0)',r`That would be three unrelated features.`],['100%, and v₁ = (1, 1, 1)',r`Right line, but that vector has length √3, not 1.`],['100%, and v₁ = (1, 0, 0)',r`The points do not lie along the first axis. They lie on the diagonal.`]]},
{k:'x',q:r`$v_1=(0.5,-0.5,0.7)$. Customer P is above average in all three features by the same amount $a>0$. Customer Q is below average in all three by the same $a$. What do you know?`,o:[['P has b₁ = 0.7a, and Q has b₁ = −0.7a',r`0.5a − 0.5a + 0.7a. Mirrored points get opposite signs.`],['Both have b₁ = 0',r`The first two cancel, but the third does not.`],['Both have the same positive b₁',r`Q's differences are negative, so the sum flips.`],['P has b₁ = 1.7a',r`The minus sign on the second feature was ignored.`]]},
{k:'t',q:r`You keep $K$ of $M$ principal components and rebuild the data. Which statement is correct?`,o:[['The average squared error equals the variance of the dropped components',r`What is lost is exactly the part along the directions that you threw away.`],['The error is zero as soon as K ≥ 2',r`Only if the data lies in a plane.`],['Choosing the K original columns with most variance gives a smaller error',r`No K-dimensional linear description beats PCA in squared error.`],['The error grows when K grows',r`More directions keep more.`]]}],
cards:[['PC1, in words','The direction through the middle with the most spread-out shadows'],['Project a point',r`$b=V^\top(x-\mu)$`],['Rebuild a point',r`$x'=\mu+Vb$`],['Variance explained by PC i',r`$\sigma_i^2/\sum\sigma^2$ (square first!)`],['v₁ or −v₁?','Both are right. The plot is mirrored'],['What does PCA ignore?','The class labels, and curved structure']],
sum:['Centre, (standardize), SVD. Columns of V = directions, length 1, right angles.','b = Vᵀ(x − μ). Back: μ + Vb.','Share = σ²/Σσ².','Widest shadow = smallest leftover.','Sign questions: above or below the mean, times the sign in V, for each feature.']}];
