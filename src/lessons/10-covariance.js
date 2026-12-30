const r=String.raw;
module.exports=[{id:'b10',part:0,min:20,title:'Covariance, correlation and tilted clouds',tag:'Do two columns move together?',
why:r`Tall people are usually heavier. The two columns move together, and the scatter plot is a tilted cloud. **Covariance** puts a number on that. The covariance matrix is then the full description of a cloud's shape, and PCA and Gaussian mixtures are built directly on it.`,
can:['compute a covariance and a correlation by hand','read a covariance matrix as a picture, and a picture as a matrix','say what correlation cannot tell you'],
watch:[{v:'qtaqvPAeEJY',t:'Covariance, clearly explained',by:'StatQuest',look:'the four corners around the mean: which ones make the product positive?'},{v:'xZ_z8KWkhXE',t:'Pearson’s correlation, clearly explained',by:'StatQuest',opt:1,look:'why correlation does not care about units, and covariance does.'}],
learn:r`### Covariance

For each point, take its distance to the mean in $x$ and in $y$, and multiply them.

$$\mathrm{cov}(x,y)=\frac{1}{N-1}\sum_i(x_i-\mu_x)(y_i-\mu_y)$$

If a point is above average in both, or below in both, the product is **positive**. If it is above in one and below in the other, the product is **negative**. So covariance is a vote among the points: "up together" against "one up, one down".

The covariance of a column with itself is its variance.

### Correlation

Covariance has an ugly size: change metres to centimetres and it grows 100 times. Divide by both spreads and the units are gone:

$$\rho=\frac{\mathrm{cov}(x,y)}{s_x\,s_y}\qquad -1\le\rho\le1$$

$\rho=1$: exactly on a rising line. $\rho=-1$: exactly on a falling line. $\rho=0$: no *straight-line* connection. After standardizing, $s_x=s_y=1$, so covariance and correlation are the same number.

### The matrix

$$\Sigma=\begin{pmatrix}\mathrm{var}(x_1)&\mathrm{cov}(x_1,x_2)\\\mathrm{cov}(x_1,x_2)&\mathrm{var}(x_2)\end{pmatrix}$$

It is symmetric. Read it in two looks:

1. **Diagonal**: how wide in the $x_1$ direction, how tall in the $x_2$ direction (as variances, so take the root for a length).
2. **Off-diagonal**: positive leans up to the right, negative leans down to the right, zero does not lean.

@w cov
@try Make a flat, wide cloud without any lean. Then make a cloud where the off-diagonal is −1. Is there a largest possible covariance? (Yes: the correlation cannot pass 1, so it is σ₁·σ₂.)

### The 2D normal

The multivariate normal $\mathcal N(x\mid\mu,\Sigma)$ is a hill over the plane. Its height lines (contours) are ellipses with centre $\mu$ and the shape of $\Sigma$. A round hill has $\Sigma=\sigma^2I$. If $\Sigma$ is diagonal, $x_1$ and $x_2$ are independent, and the height is just the product of two 1D bells.

### What correlation does not say

- $\rho=0$ does **not** mean "no connection". Points on a U-shape can have $\rho=0$.
- $\rho$ does not say how steep the line is. A nearly flat line can have $\rho=1$.
- $\rho$ does not say what causes what.`,
read:['Course book, chapter 4.1 (covariance and correlation) and 6.3 (multivariate normal)'],
worked:[{q:r`**By hand.** Points $(1,2),(2,4),(3,3),(6,7)$.`,s:[r`Means: $\mu_x=12/4=3$ and $\mu_y=16/4=4$.`,r`Distances in x: $-2,-1,0,3$. In y: $-2,0,-1,3$.`,r`Products: $4,0,0,9$. Sum 13, divided by 3: cov $\approx4.33$.`,r`Squares in x: $4+1+0+9=14$, in y: $4+0+1+9=14$. Both variances are $14/3$.`,r`$\rho=\frac{13/3}{14/3}=\frac{13}{14}\approx0.93$. The $N-1$ cancels. Strongly up together.`]},
{q:r`**From picture to matrix.** A cloud is centred at (0,0). It reaches about ±4 in $x_1$, about ±2 in $x_2$ (about 95% of the points), and leans down to the right. Which $\Sigma$ is plausible?`,s:[r`±2σ covers about 95%. So $\sigma_1\approx2$, $\sigma_2\approx1$.`,r`Diagonal: $4$ and $1$.`,r`Leans down: off-diagonal negative. It must be between $-2$ and 0, because $|\mathrm{cov}|\le\sigma_1\sigma_2=2$.`,r`For example $\begin{pmatrix}4&-1.5\\-1.5&1\end{pmatrix}$, with correlation $-0.75$.`]}],
py:`import numpy as np
X = np.array([[1, 2], [2, 4], [3, 3], [6, 7]])
print(np.cov(X.T))        # divides by N-1
print(np.corrcoef(X.T))`,
explain:[['Why is the covariance positive for a cloud that leans up to the right?',r`Most points are either above both means (plus times plus) or below both means (minus times minus). Both give positive products, so the sum is positive.`],['Give an example where two columns are clearly connected but have correlation 0.',r`$x=-2,-1,0,1,2$ and $y=x^2$. Knowing $x$ gives you $y$ exactly. But the rising half and the falling half cancel, so the straight-line connection is zero.`]],
quiz:[
{q:r`$\mathrm{var}(x)=9$, $\mathrm{var}(y)=4$, $\mathrm{cov}(x,y)=-3$. What is the correlation?`,o:[['−0.5',r`−3/(3·2). The bottom uses standard deviations.`],['−0.083',r`This divided by 9·4. Take the roots first.`],['0.5',r`The sign of the covariance stays.`],['−3',r`A correlation can never leave −1 to 1.`]]},
{k:'x',q:r`Which $\Sigma$ belongs to this cloud?

@fig {"x":[-6,6],"y":[-4,4],"h":220,"cloud":[[220,0,0,1,2,-0.7,1]],"seed":9}`,o:[[r`$\begin{pmatrix}1&-1.4\\-1.4&4\end{pmatrix}$`,r`Narrow in x₁ (variance 1), tall in x₂ (variance 4), leaning down to the right.`],[r`$\begin{pmatrix}4&-1.4\\-1.4&1\end{pmatrix}$`,r`This one is wide in x₁ and flat in x₂.`],[r`$\begin{pmatrix}1&1.4\\1.4&4\end{pmatrix}$`,r`Right widths, but it would lean up to the right.`],[r`$\begin{pmatrix}1&0\\0&4\end{pmatrix}$`,r`Right widths, but it would stand straight.`]]},
{k:'x',q:r`Which matrix can **not** be a covariance matrix?`,o:[[r`$\begin{pmatrix}1&2\\2&1\end{pmatrix}$`,r`It would mean a correlation of 2/(1·1) = 2, which is impossible.`],[r`$\begin{pmatrix}1&-0.9\\-0.9&1\end{pmatrix}$`,r`Correlation −0.9, a thin falling cloud.`],[r`$\begin{pmatrix}5&2\\2&1\end{pmatrix}$`,r`Correlation 2/√5 ≈ 0.89. Allowed.`],[r`$\begin{pmatrix}0.1&0\\0&50\end{pmatrix}$`,r`A very thin, tall cloud. Fine.`]]},
{k:'t',q:r`$x$ and $y$ have correlation exactly 0. Which statement is correct?`,o:[['They can still depend on each other',r`For example y = x² on a symmetric range. Correlation only sees straight lines.`],['They are independent',r`Independence gives correlation 0, but not the other way round.`],['The scatter plot is a round cloud',r`It could be an ellipse along an axis, a U, or a ring.`],['One of them is constant',r`Then the correlation would not even be defined.`]]}],
cards:[['Correlation from covariance',r`$\rho=\mathrm{cov}/(s_xs_y)$`],['Off-diagonal of Σ is negative','The cloud leans down to the right'],['Largest possible |cov|','σ₁·σ₂'],['ρ = 0 means','no straight-line connection. There may be another kind'],['Σ diagonal, normal distribution','x₁ and x₂ are independent']],
sum:['Covariance: product of the two distances to the means, averaged with N − 1.','Correlation: covariance without units, from −1 to 1.','Σ: diagonal = widths, off-diagonal = lean.','Correlation only sees straight lines.']}];
