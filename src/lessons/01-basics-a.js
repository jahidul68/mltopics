const r=String.raw;
module.exports=[
{id:'b1',part:0,min:20,title:'Mean, variance and standardizing',tag:'Where numbers sit, and how far they spread',
why:r`Every topic on this line starts with a column of numbers: heights, prices, exam scores. Before any model, you ask two things. **Where is the middle?** And **how far from the middle do the numbers usually sit?** If you can answer these by hand, half of the later formulas stop looking scary, because they are the same two questions in disguise.`,
can:['compute a mean, a variance and a standard deviation by hand','say why we square, and why we divide by N − 1','standardize a number and say what the result means'],
watch:[{v:'SzZ6GpcfoQY',t:'Calculating the mean, variance and standard deviation',by:'StatQuest',look:'the moment he explains why dividing by N gives an answer that is too small.'}],
learn:r`### The middle

Five friends own 2, 4, 6, 7 and 11 books. If they put all books on a table and share them equally, everybody gets $30/5=6$. That is the **mean**: the equal share.

$$\mu=\frac{1}{N}\sum_{i=1}^{N}x_i$$

Read it aloud: "add all the $x_i$, from the first to the last, then divide by how many there are". $\Sigma$ only means "add these up". $N$ is how many numbers you have.

The mean is also the balance point. The distances to the left of it and to the right of it cancel: $-4,-2,0,1,5$ add up to 0. This is always true.

### The spread

We want one number for "how far from the middle, typically". Averaging the distances $-4,-2,0,1,5$ does not work, because they always add to 0. So we square them first. Squares are never negative, and big gaps count extra.

$$s^2=\frac{1}{N-1}\sum_{i=1}^{N}(x_i-\mu)^2=\frac{16+4+0+1+25}{4}=\frac{46}{4}=11.5$$

This is the **variance**. Its unit is "books squared", which nobody can picture, so we take the root: $s=\sqrt{11.5}\approx 3.4$ books. That is the **standard deviation**. Read it as "a typical distance from the mean".

**Why N − 1?** We measured the distances from *our own* mean, and our own mean sits as close as possible to our own numbers. So the distances come out a little too small. Dividing by $N-1$ instead of $N$ repairs that. When $N$ is large the difference disappears.

@w spread
@try Pull one point far to the right. Which moves more, the mean or the standard deviation? Then put all points close together and look at the lower line: it hardly cares.

### Standardizing: how unusual is this number?

You scored 70. Is that good? If the class mean is 60 and the standard deviation is 5, you are 2 standard deviations above the middle, which is great. If the standard deviation is 20, you are only half a step above. Standardizing gives exactly this answer:

$$z=\frac{x-\mu}{s}$$

First **shift** (subtract the mean), then **shrink** (divide by the spread). After this, any column has mean 0 and standard deviation 1, and has lost its unit. So heights in cm and weights in kg can be compared fairly.

> What standardizing keeps: the order of the points, the shape, the gaps relative to each other. What it removes: the centre and the width. Nothing else changes.

### Two rules you will use all the time

- Add a constant to every number: the mean moves with it, and the spread does not change.
- Multiply every number by $c$: the mean is multiplied by $c$, the standard deviation by $|c|$, and the variance by $c^2$.

### The median

Put the numbers in order and take the one in the middle: here 6. If the richest friend buys 1000 books, the mean jumps, but the median stays. So **mean far above median** is a sign of a long tail to the right.`,
read:['Course book, chapter 4.1 (attribute statistics)'],
worked:[{q:r`**Data: 1, 3, 3, 5.** Find mean, variance, standard deviation, and the standardized value of 5.`,s:[r`Mean: $(1+3+3+5)/4=12/4=3$.`,r`Distances: $-2,0,0,2$. They add to 0, so the mean is right.`,r`Squares: $4,0,0,4$. Sum 8. Divide by $N-1=3$: $s^2=8/3\approx2.67$.`,r`Root: $s\approx1.63$. Without a calculator: $1.6^2=2.56$ and $1.7^2=2.89$, so it is between them.`,r`Standardize 5: $z=(5-3)/1.63\approx1.2$. So 5 is a bit more than one typical step above the middle.`]},
{q:r`**A new point must use the old numbers.** Training data has $\mu=50$ and $s=4$. A new customer has $x=44$. What does the model see?`,s:[r`We never recompute $\mu$ and $s$ with the new point. The model learned with the old ones.`,r`$z=(44-50)/4=-1.5$.`,r`Meaning: one and a half typical steps below the training average.`]}],
py:`import numpy as np
x = np.array([2, 4, 6, 7, 11])
print(x.mean(), x.var(ddof=1), x.std(ddof=1))   # ddof=1 means divide by N-1
print((x - x.mean()) / x.std(ddof=1))`,
explain:[['Why do we square the distances instead of just averaging them?',r`The plain distances always add up to 0, because the mean is the balance point. Squaring removes the signs, and it makes one big gap count more than several small ones. At the end we take the root to get back to the original unit.`],['A friend says: "after standardizing, the data is normally distributed". What do you answer?',r`No. Standardizing only shifts and shrinks. A long right tail stays a long right tail, and two peaks stay two peaks. Only the centre becomes 0 and the spread becomes 1.`]],
quiz:[
{q:r`All prices in a shop go up by 10 kr. What happens to the standard deviation of the prices?`,o:[['It stays the same',r`Every price and the mean move by 10 together, so every distance to the mean is unchanged.`],['It goes up by 10',r`That is what the mean does. The spread is about distances, and they did not change.`],['It goes up by √10',r`Nothing here is squared or rooted. A shift never touches the spread.`],['It depends on the number of prices',r`The distances are unchanged for any N.`]]},
{k:'x',q:r`A column was standardized with $\mu=20$ and $s=5$. One value now reads $z=-0.8$. What was the original value?`,o:[['16',r`Undo it backwards: multiply by 5 gives −4, then add 20 gives 16.`],['24',r`This lost the minus sign. A negative z is below the mean.`],['19.2',r`This subtracted 0.8 directly. z counts in units of s, so you multiply by 5 first.`],['3.2',r`This did (20 − 4)/5. Undo means multiply first, then add the mean.`]]},
{k:'x',q:r`Five numbers have mean 10. Four of them are 8, 9, 11 and 15. What is the variance $s^2$?`,o:[['10',r`The sum must be 50, so the fifth number is 7. Distances −2, −1, 1, 5, −3. Squares 4 + 1 + 1 + 25 + 9 = 40, divided by N − 1 = 4.`],['8',r`This divided 40 by 5. The rule is N − 1.`],['40',r`This is the sum of squares, before dividing.`],['7.75',r`This used only the four numbers you can see: 31/4. The missing number is part of the data.`]]},
{k:'t',q:r`Which statement about standardizing a column is correct?`,o:[['The point with the largest value still has the largest value afterwards',r`Subtracting the same number and dividing by the same positive number keeps the order.`],['It makes a skewed histogram symmetric',r`Shift and shrink cannot change a shape.`],['It moves the median to 0',r`It moves the mean to 0. The median only lands on 0 if it was equal to the mean.`],['It removes outliers',r`An outlier keeps its place: it is still many standard deviations away.`]]}],
cards:[[r`Variance, in words`,r`The average squared distance to the mean, divided by N − 1`],[r`What does $z=-2$ mean?`,r`Two standard deviations below the mean`],[r`Multiply all data by 3. What happens to the variance?`,r`It becomes 9 times larger`],['What does standardizing never change?','The order and the shape']],
sum:[r`Mean = equal share = balance point.`,r`Variance: square the distances, add, divide by $N-1$. Root of it = standard deviation.`,r`$z=(x-\mu)/s$: how many typical steps from the middle.`,r`New points use the training $\mu$ and $s$.`]},

{id:'b2',part:0,min:20,title:'Vectors and three ways to measure distance',tag:'A row of data is a point in space',
why:r`One person: height 180, weight 75, age 30. Write it as $(180, 75, 30)$ and you can treat that person as a **point in space**. Then "similar people" becomes "points that are close". That one trick makes nearest neighbours, clustering and PCA possible. But "close" can be measured in different ways, and the choice changes the answer.`,
can:['read a data table as points and vectors','compute the distances d₁, d₂ and d∞ by hand','say what shape "all points at distance 1" has for each of them'],
watch:[{v:'fNk_zzaMoSs',t:'Vectors, chapter 1 of Essence of linear algebra',by:'3Blue1Brown',look:'the switch between "arrow" and "list of numbers". You need both pictures.'},{v:'Xw49EnkM4ls',t:'Vector norms, explained',by:'DataMListic',opt:1,look:'how the unit circle becomes a diamond or a square.'}],
learn:r`### A row is a point, a column is an axis

| | rooms | size |
|---|---|---|
| flat A | 1 | 2 |
| flat B | 4 | 6 |

Flat A is the point $(1,2)$, and flat B is $(4,6)$. With 100 columns, it is a point in 100 dimensions. You cannot draw it, but every formula stays the same.

We store the whole table as a matrix $X$ with $N$ rows (the objects) and $M$ columns (the features).

### From A to B: three rulers

The gaps, column by column, are $|4-1|=3$ and $|6-2|=4$. Three common ways to turn the gaps into one number:

- **City block, $d_1$**: walk along the streets. Add the gaps: $3+4=7$.
- **Straight line, $d_2$**: fly. Pythagoras: $\sqrt{3^2+4^2}=5$.
- **Largest gap, $d_\infty$**: only the worst column counts: $\max(3,4)=4$.

$$d_1=\sum_j|x_j-y_j|\qquad d_2=\sqrt{\sum_j(x_j-y_j)^2}\qquad d_\infty=\max_j|x_j-y_j|$$

All three are members of one family, $d_p=\left(\sum_j|x_j-y_j|^p\right)^{1/p}$. The larger $p$ is, the more the biggest gap takes over. That is why $d_1\ge d_2\ge d_\infty$, always.

### The picture behind each ruler

Ask: "where are all the points at distance exactly 1 from me?" The answer is a **diamond** for $d_1$, a **circle** for $d_2$ and a **square** for $d_\infty$.

@w dist
@try Put B so that the three distances are equal. (Hint: what if only one gap is not zero?) Then find a place where d₁ is twice as large as d∞.

### Length is distance from zero

The length (norm) of a vector is its distance from the origin: $\lVert(3,4)\rVert_2=5$. So the distance between $x$ and $y$ is the length of $x-y$. A vector of length 1 is called a **unit vector**: it says only a direction.

### Units matter

Put size in cm² instead of m², and the size gap becomes 10 000 times larger. It then decides everything, and "rooms" stops mattering. This is why we usually **standardize the columns before we measure distance**.`,
read:['Course book, chapter 4.3 (measures of distance)','<a href="https://www.3blue1brown.com/lessons/vectors/">3Blue1Brown: Vectors, as text with pictures</a>'],
worked:[{q:r`**Distances between $x=(2,-1,4)$ and $y=(5,-1,0)$.**`,s:[r`Gaps: $|2-5|=3$, $|-1-(-1)|=0$, $|4-0|=4$.`,r`$d_1=3+0+4=7$.`,r`$d_2=\sqrt{9+0+16}=\sqrt{25}=5$.`,r`$d_\infty=\max(3,0,4)=4$. Check: $7\ge5\ge4$, as it must be.`]},
{q:r`**Who is closest?** Me: $(0,0)$. A: $(3,3)$. B: $(0,4)$. C: $(0,5)$. Rank A, B, C for each distance.`,s:[r`$d_1$: A = 6, B = 4, C = 5. Order: B, C, A.`,r`$d_2$: A = $\sqrt{18}\approx4.2$, B = 4, C = 5. Order: B, A, C.`,r`$d_\infty$: A = 3, B = 4, C = 5. Order: A, B, C.`,r`Same points, three different orders. The choice of distance is a modelling choice. Points on the diagonal look far for $d_1$ and near for $d_\infty$.`]}],
py:`import numpy as np
x, y = np.array([2, -1, 4]), np.array([5, -1, 0])
for p in (1, 2, np.inf):
    print(p, np.linalg.norm(x - y, ord=p))`,
explain:[['Why is d₁ never smaller than d₂?',r`Walking along the streets can never be shorter than flying straight. They are equal only when you move along one single axis, because then the street is the straight line.`],['Why should you think about units before you compute a distance?',r`A distance adds the gaps of all columns. A column with large numbers makes large gaps, so it decides alone. That is an accident of the unit, not something true about the data. Standardizing gives each column an equal voice.`]],
quiz:[
{q:r`$x=(1,5)$, $y=(4,1)$. What are $(d_1,d_2,d_\infty)$?`,o:[['(7, 5, 4)',r`Gaps 3 and 4: the sum is 7, the root of 25 is 5, the largest is 4.`],['(7, 25, 4)',r`The root is missing in d₂.`],['(1, 5, 4)',r`The gaps were subtracted from each other. Take absolute values, then add.`],['(4, 5, 7)',r`Right numbers in the wrong order: d₁ is the largest of the three.`]]},
{k:'x',q:r`For two points in the plane, $d_\infty=6$ and $d_1=6$. What must be true?`,o:[['The two points differ in only one coordinate',r`The largest gap is 6 and the sum of the gaps is also 6, so the other gap is 0.`],['The two points are on a diagonal line',r`On a diagonal the gaps are equal, and then d₁ would be 12.`],['The points are the same',r`Then every distance would be 0.`],['d₂ is larger than 6',r`d₂ is always between d∞ and d₁, so here it is exactly 6.`]]},
{k:'x',q:r`The picture shows all points with the same distance to the centre. Which distance is it?

@fig {"x":[-3,3],"y":[-2,2],"h":200,"path":[[[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5],[-1.5,-1.5]],"s3"]],"pts":[[0,0]]}`,o:[['d∞',r`On the right side of the square one gap is always 1.5, and the other is smaller. So the largest gap is 1.5 everywhere on the square.`],['d₁',r`That one gives a diamond, a square standing on its corner.`],['d₂',r`That one gives a circle.`],['d₂ after standardizing',r`Standardizing stretches a circle to an ellipse. It never makes corners.`]]},
{k:'t',q:r`You measure height in metres and salary in kroner, and use $d_2$ without standardizing. Which statement is correct?`,o:[['Salary will decide almost everything',r`Salary gaps are thousands, height gaps are around 0.1. After squaring, height is invisible.`],['Height will decide, because people differ a lot in height',r`What counts is the size of the numbers, and heights in metres are tiny numbers.`],['Both count equally, because d₂ squares the gaps',r`Squaring makes large gaps even more important.`],['Using d∞ solves the problem',r`d∞ takes the largest gap, which would always be salary.`]]}],
cards:[[r`$d_1$, $d_2$, $d_\infty$ for gaps 3 and 4`,'7, 5, 4'],['Shape of "distance 1" for d₁, d₂, d∞','Diamond, circle, square'],['Which is largest: d₁, d₂ or d∞?','d₁ (or all equal, when only one coordinate differs)'],['What does ‖x − y‖ mean?','The distance between x and y']],
sum:['A row = a point. N rows, M columns.','Compute the gaps first. Then: add them, Pythagoras, or take the largest.','d₁ ≥ d₂ ≥ d∞.','Large units shout. Standardize first.']},

{id:'b3',part:0,min:20,title:'Dot product and projection',tag:'One number that says "how much of this is in that direction"',
why:r`A neural network unit, a regression line and a PCA plot all do the same small calculation: multiply pairs of numbers, add them up. This is the **dot product**. If you can see it as a *shadow*, you will understand PCA in one afternoon.`,
can:['compute a dot product','explain what its sign means','project a point onto a direction and find the shadow point'],
watch:[{v:'LyGKycYT2v0',t:'Dot products and duality',by:'3Blue1Brown',look:'only the first 5 minutes are needed: the shadow of one arrow on another.'}],
learn:r`### The calculation

$$x\cdot v=x^\top v=x_1v_1+x_2v_2+\dots$$

Example: $(3,2)\cdot(4,-1)=12-2=10$. Pairs, multiply, add. The result is one number, not a vector.

Think of a shopping list. Amounts $(3,2)$, prices $(4,1)$: the total is $3\cdot4+2\cdot1=14$. The prices are **weights**. That is what $w^\top x$ in a model means: how much each feature counts.

### The meaning: a shadow

Let $v$ be a **unit vector** (length 1), so it only points somewhere. Shine a lamp at right angles to the line through $v$. The shadow of $x$ lands on the line at position

$$b=x\cdot v$$

- $b>0$: $x$ points partly the same way as $v$.
- $b=0$: $x$ is at a right angle to $v$. No shadow length at all.
- $b<0$: $x$ points partly the opposite way.

The shadow as a point in the plane is $b\,v$: go $b$ steps along $v$.

@w proj
@try Turn the direction until b = 0. What angle does the line make with the blue arrow? Then turn it until b is as large as possible.

### If v does not have length 1

Then divide by its length first. $v=(3,4)$ has length 5, so the unit direction is $(0.6,0.8)$. Forgetting this is the most common slip here.

### Two directions at once

Take two unit vectors at a right angle to each other, $v_1$ and $v_2$ ("orthonormal"). Then $b_1=x\cdot v_1$ and $b_2=x\cdot v_2$ are simply the **new coordinates** of the point on turned axes. Nothing is lost: $x=b_1v_1+b_2v_2$. Keep only $b_1$, and you have squeezed two numbers into one. That is PCA, almost.`,
read:['Course book, chapter 3.1 (projections and subspaces)'],
worked:[{q:r`**Project $x=(7,1)$ onto the direction of $(3,4)$.**`,s:[r`Length of $(3,4)$: $\sqrt{9+16}=5$. Unit vector: $v=(0.6,0.8)$.`,r`Shadow position: $b=7\cdot0.6+1\cdot0.8=4.2+0.8=5$.`,r`Shadow point: $b\,v=5\cdot(0.6,0.8)=(3,4)$.`,r`Check: the leftover $x-bv=(4,-3)$ must be at a right angle to $v$: $4\cdot0.6-3\cdot0.8=0$. Good.`]},
{q:r`**New axes.** $v_1=(0.6,0.8)$ and $v_2=(-0.8,0.6)$. A point has new coordinates $b=(2,-1)$. Where is it?`,s:[r`Go 2 steps along $v_1$ and $-1$ step along $v_2$.`,r`$2(0.6,0.8)-1(-0.8,0.6)=(1.2+0.8,\;1.6-0.6)=(2,1)$.`,r`Check by going back: $(2,1)\cdot v_1=1.2+0.8=2$, and $(2,1)\cdot v_2=-1.6+0.6=-1$.`]}],
py:`import numpy as np
x = np.array([7, 1]); v = np.array([3, 4]) / 5
b = x @ v            # position of the shadow
print(b, b * v)      # shadow as a point`,
explain:[['What does a dot product of zero tell you?',r`The two arrows are at a right angle. Seen from the direction $v$, the point $x$ sits exactly at 0: it has nothing in that direction.`],['Why must v have length 1 when we project?',r`Because $b$ should count real distance along the line. If $v$ is twice as long, the dot product is twice as large although the shadow is at the same place.`]],
quiz:[
{q:r`$x=(2,-3,1)$ and $w=(1,2,4)$. What is $w^\top x$?`,o:[['0',r`2 − 6 + 4 = 0. The two vectors are at a right angle.`],['12',r`The minus in −3 was lost: 2 + 6 + 4.`],['(2, −6, 4)',r`These are the products. Add them: a dot product is one number.`],['−24',r`Products were multiplied together instead of added.`]]},
{k:'x',q:r`A point $x$ has shadow position $b=-3$ on the unit direction $v=(0,1)$. What do you know about $x=(x_1,x_2)$?`,o:[[r`$x_2=-3$, and $x_1$ can be anything`,r`x·v = 0·x₁ + 1·x₂ = x₂. A shadow tells you nothing about the direction it was squeezed along.`],[r`$x=(0,-3)$`,r`That is the shadow point. Many points share the same shadow.`],[r`$x_1=-3$, and $x_2$ can be anything`,r`v = (0, 1) picks out the second coordinate, not the first.`],[r`$x$ has length 3`,r`The length is at least 3. It is exactly 3 only if x₁ = 0.`]]},
{k:'x',q:r`Which direction gives the four points $(1,1),(2,2),(-1,-1),(-2,-2)$ all the *same* shadow position?`,o:[[r`$(0.71,-0.71)$`,r`Each dot product is t·0.71 − t·0.71 = 0. All points fall on one spot, because we look along the line they lie on.`],[r`$(0.71,0.71)$`,r`This is the direction of the points. Here the shadows are as spread out as possible.`],[r`$(1,0)$`,r`This gives the x₁ values 1, 2, −1, −2.`],[r`$(0,1)$`,r`This gives the x₂ values 1, 2, −1, −2.`]]}],
cards:[['Dot product, in three words','Multiply, pair, add'],[r`$x\cdot v$ with $\lVert v\rVert=1$ is the ...`,'position of the shadow of x along v'],['How do you make (3, 4) a unit vector?','Divide by its length 5: (0.6, 0.8)'],['Dot product zero means','a right angle']],
sum:['Dot product: pairs, multiply, add. One number.','With a unit vector it is the position of the shadow.','Shadow point = b · v. Sign = same or opposite way.','With two right-angled unit vectors you only turn the axes; nothing is lost.']},

{id:'b4',part:0,min:20,title:'Matrices: many dot products at once',tag:'A table that moves points',
why:r`Machine learning books are full of $W x$, $X w$ and $V^\top x$. All of them say the same thing: "do many dot products in one go". Once you read a matrix product row by row, the formulas of neural networks and PCA become a to-do list.`,
can:['multiply a matrix with a vector by hand','check if the sizes fit','see a matrix as a movement of the plane, and know what an eigenvector is'],
watch:[{v:'kYB8IZa5AuE',t:'Linear transformations and matrices',by:'3Blue1Brown',look:'the two columns are the places where the two unit arrows land.'},{v:'PFDu9oVAE-g',t:'Eigenvectors and eigenvalues',by:'3Blue1Brown',opt:1,look:'the arrows that stay on their own line. PCA uses exactly these.'}],
learn:r`### Row times column

$$\begin{pmatrix}2&1\\0&-1\\3&4\end{pmatrix}\begin{pmatrix}5\\2\end{pmatrix}=\begin{pmatrix}2\cdot5+1\cdot2\\0\cdot5-1\cdot2\\3\cdot5+4\cdot2\end{pmatrix}=\begin{pmatrix}12\\-2\\23\end{pmatrix}$$

Each **row** of the matrix makes one dot product with the vector. Three rows, three answers.

### Sizes must fit

Write the sizes next to each other: $(3\times2)\,(2\times1)$. The inner numbers must be equal, and the outer numbers give the result: $3\times1$. If they do not fit, the product does not exist.

$A^\top$ (transpose) turns rows into columns, so a $3\times2$ matrix becomes $2\times3$.

### Three places where you will meet this

- $X w$: every row of data $x_i$ meets the weights $w$. The result is one prediction per person.
- $W x$: one input $x$ meets every neuron's weights. The result is one number per neuron.
- $V^\top x$: one point meets every new axis. The result is its new coordinates.

### Matrix times matrix

The same again: every row of the left one with every column of the right one. The order matters: $AB$ is usually not $BA$.

### A matrix is a movement

Feed $(1,0)$ and you get column 1. Feed $(0,1)$ and you get column 2. So the columns tell you where the axes land, and everything else follows.

@w matrix
@try Set the rows to (2, 0) and (0, 1). What happens to the plane? Then try (0, −1) and (1, 0): this one turns everything by 90°.

### The special arrows

Most arrows change direction when the matrix moves the plane. A few stay on their own line and only get longer or shorter. They are the **eigenvectors**, and the stretch factor is the **eigenvalue**: $Av=\lambda v$. You do not need to compute them by hand. Just remember this for PCA: for a covariance matrix, the eigenvectors point along the long and short axis of the cloud, and the eigenvalues are the variances along them.

### The identity and the inverse

$I$ has ones on the diagonal and does nothing: $Ix=x$. The inverse $A^{-1}$ undoes $A$. For columns that are unit vectors at right angles, $V^\top V=I$, so turning back is as easy as transposing.`,
read:['<a href="https://www.3blue1brown.com/lessons/linear-transformations/">3Blue1Brown: Linear transformations, as text</a>','<a href="https://www.3blue1brown.com/lessons/eigenvalues/">3Blue1Brown: Eigenvectors and eigenvalues, as text</a>'],
worked:[{q:r`**One layer of a network.** $W=\begin{pmatrix}1&-2\\3&0\end{pmatrix}$, $x=\begin{pmatrix}2\\3\end{pmatrix}$, bias $b=\begin{pmatrix}1\\-1\end{pmatrix}$. Find $Wx+b$.`,s:[r`Row 1: $1\cdot2+(-2)\cdot3=2-6=-4$.`,r`Row 2: $3\cdot2+0\cdot3=6$.`,r`Add the bias: $(-4+1,\;6-1)=(-3,5)$.`]},
{q:r`**Sizes.** $X$ has 200 people and 5 features. $V$ holds 2 directions as columns. Which product gives the new coordinates of all people, and what size is it?`,s:[r`$X$ is $200\times5$. Each direction has 5 numbers, so $V$ is $5\times2$.`,r`$XV$: $(200\times5)(5\times2)$. The inner numbers agree. The result is $200\times2$.`,r`Each row holds one person's two new coordinates. $VX$ would be $(5\times2)(200\times5)$, which does not exist.`]}],
py:`import numpy as np
W = np.array([[1, -2], [3, 0]]); x = np.array([2, 3]); b = np.array([1, -1])
print(W @ x + b)`,
explain:[['What does each row of W do in Wx?',r`Each row is one set of weights. It makes one dot product with $x$ and gives one output number. A matrix with 4 rows asks 4 different questions about the same $x$.`],['Why is Vᵀ the undo button for V when the columns of V are orthonormal?',r`$V^\top V$ makes dot products between the columns. Each column with itself gives 1 (length 1), and with another gives 0 (right angle). So $V^\top V=I$, which means "nothing happened".`]],
quiz:[
{q:r`$\begin{pmatrix}2&-1\\1&3\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}=\,?$`,o:[['(2, 15)',r`Row 1: 6 − 4 = 2. Row 2: 3 + 12 = 15.`],['(10, 9)',r`This used the columns: 2·3 + 1·4 and −1·3 + 3·4. Use the rows.`],['(10, 15)',r`Sign slip in row 1: −1·4 = −4.`],['(6, −4, 3, 12)',r`These are the single products. Add inside each row.`]]},
{k:'x',q:r`A $2\times2$ matrix sends $(1,0)$ to $(3,1)$ and $(0,1)$ to $(-1,2)$. Where does it send $(2,1)$?`,o:[['(5, 4)',r`Two times the first landing place plus one time the second: (6, 2) + (−1, 2) = (5, 4).`],['(2, 3)',r`This is (1, 1), not (2, 1): (3, 1) + (−1, 2).`],['(7, 0)',r`This used the landing places as rows. They are the columns.`],['It cannot be known',r`Where the two unit arrows land decides everything.`]]},
{k:'x',q:r`$A$ is $4\times3$, $B$ is $3\times7$, $x$ has 7 numbers. What size is $ABx$?`,o:[['4 numbers',r`Bx has 3 numbers, and A turns 3 numbers into 4.`],['7 numbers',r`7 is the size of the input, not of the output.`],['3 numbers',r`That is Bx, halfway.`],['The sizes do not fit',r`(4×3)(3×7)(7×1): every inner pair agrees.`]]}],
cards:[['Matrix × vector: what does each row do?','One dot product, one output number'],['(200×5)(5×2) gives size','200 × 2'],['Columns of a matrix show','where the unit arrows land'],['Eigenvector, in words','An arrow that keeps its line; the matrix only stretches it by λ']],
sum:['Row times column, add.','Inner sizes must agree, outer sizes give the result.','Columns = where the axes land.','Orthonormal columns: VᵀV = I.']},

{id:'b5',part:0,min:20,title:'Shapes of functions, powers and logs',tag:'Line, square, sine, sigmoid, ReLU, eˣ and ln',
why:r`A model is a function with knobs. If you know what each knob does to the picture, you can match a formula to a plot without computing much. And you need two tools in almost every topic: $e^x$ and its opposite, $\ln$.`,
can:['draw the seven common shapes from memory','say what the bias and the weight do to each','use eˣ and ln without a calculator'],
watch:[{v:'VSi0Z04fWj0',t:'Logs (logarithms), clearly explained',by:'StatQuest',look:'a log turns "times" into "plus". That is the whole reason we use it.'}],
learn:r`### Seven shapes

- **Line** $w_0+w_1x$: $w_0$ is the height at $x=0$, and $w_1$ is how much it rises per step to the right.
- **Square** $x^2$: a bowl. A minus in front makes it a hill. Left and right look the same.
- **Sine** $\sin x$: waves between −1 and 1. It is 0 at 0, 1 at $\approx1.6$, 0 again at $\approx3.1$.
- **Sigmoid** $\sigma(z)=\frac{1}{1+e^{-z}}$: an S from 0 to 1. Exactly ½ at $z=0$.
- **tanh**: the same S from −1 to 1, and 0 at 0.
- **ReLU** $\max(0,z)$: zero on one side, a straight line on the other. It has one kink.
- **Exponential** $e^x$: always positive, grows faster and faster. It is 1 at $x=0$.

@w shapes
@try Choose sigmoid. What does making w₁ larger do? What does a negative w₁ do? Then choose relu and move the kink to x = 2 (the kink sits where w₀ + w₁x = 0).

### Moving any shape

- $f(x)+c$ moves it up by $c$.
- $f(x-c)$ moves it to the right by $c$. (It feels backwards. Check with $x=c$: inside is 0.)
- $c\cdot f(x)$ stretches it upwards. Negative $c$ flips it upside down.
- $f(cx)$ squeezes it sideways.

### Reading a formula fast

Do not try to see the whole curve. **Plug in one easy $x$**, usually 0, and see which pictures survive. Then plug in a very large $x$ and a very negative $x$. Three points are almost always enough.

### e and ln

$e\approx2.7$ is just a number. You need only these:

| | value |
|---|---|
| $e^0$ | 1 |
| $e^1$ | about 2.7 |
| $e^{-1}$ | about 0.37 |
| $e^{-2}$ | about 0.14 |
| $e^{-1/2}$ | about 0.61 |

$\ln$ asks the opposite question: "$e$ to *what* gives this?" So $\ln1=0$, $\ln e=1$, and $\ln$ of a number between 0 and 1 is **negative**. $\ln0$ does not exist (it runs to −∞).

$$\ln(ab)=\ln a+\ln b\qquad \ln\frac ab=\ln a-\ln b\qquad \ln a^k=k\ln a\qquad e^{\ln a}=a$$

Two things matter for machine learning. First, $\ln$ keeps the order: if $a>b$, then $\ln a>\ln b$. So the $w$ that makes a probability largest also makes its log largest. Second, it turns a long product of small probabilities into a sum, which is much easier to handle.

Useful for later: $e^{\frac12\ln 3}=\sqrt3$. A half in front of a log is a square root.`,
read:['<a href="https://www.3blue1brown.com/">3Blue1Brown</a> has more on e if you are curious'],
worked:[{q:r`**Match without drawing.** $f(x)=2-\max(0,\,1-x)$. What does it look like?`,s:[r`Where is the kink? $1-x=0$ at $x=1$.`,r`To the right of 1: $1-x$ is negative, so the max is 0 and $f=2$. Flat.`,r`To the left: at $x=0$, $f=2-1=1$. At $x=-1$, $f=2-2=0$. It rises towards the kink.`,r`So: a line going up with slope 1, and flat at height 2 from $x=1$ on.`]},
{q:r`**Logs without a calculator.** Simplify $e^{-\frac12\ln 9}$ and $\ln\frac{1}{e^2}$.`,s:[r`$-\frac12\ln9=\ln 9^{-1/2}=\ln\frac13$.`,r`So $e^{\ln(1/3)}=\frac13$.`,r`$\ln\frac{1}{e^2}=\ln e^{-2}=-2$.`]}],
explain:[['How do you find the kink of max(0, w₀ + w₁x)?',r`Set the inside to zero: $x=-w_0/w_1$. On one side the inside is negative and the output is 0. On the other it is a straight line. The sign of $w_1$ says which side is alive: positive means the right side.`],['Why do machine learning people love logs?',r`Probabilities of many points are multiplied, and the product becomes extremely small. The log turns it into a sum of ordinary numbers. The best parameters stay the same, because the log keeps the order.`]],
quiz:[
{q:r`What is $\sigma(0)$, and what happens to $\sigma(z)$ when $z$ is very negative?`,o:[['½, and it goes to 0',r`1/(1 + 1) = ½. For very negative z, e⁻ᶻ is huge, so the fraction is almost 0.`],['0, and it goes to −1',r`That is tanh.`],['0, and it stays 0',r`That is ReLU.`],['1, and it goes to 0',r`1 is e⁰. The sigmoid has 1 + e⁰ = 2 in the bottom.`]]},
{k:'x',q:r`Which formula made this curve?

@fig {"x":[-4,4],"y":[-3,3],"h":200,"fn":[["1-Math.max(0,x+1)"]]}`,o:[[r`$1-\max(0,x+1)$`,r`Flat at 1 on the left, kink where x + 1 = 0, then down with slope −1. At x = 0: 1 − 1 = 0. Fits.`],[r`$1-\max(0,x-1)$`,r`Its kink is at x = +1.`],[r`$\max(0,1-x)$`,r`This is never below 0, but the curve goes negative.`],[r`$1-\max(0,-x-1)$`,r`This one is flat on the right side, not on the left.`]]},
{k:'x',q:r`You know that $\ln a=-3$. Which is true about $a$?`,o:[['a is a small positive number',r`a = e⁻³ ≈ 0.05. e to any power is positive.`],['a is negative',r`The log of a negative number does not exist.`],['a = −20',r`e³ ≈ 20, but the minus in the exponent means 1/20.`],['a is larger than 1',r`Logs of numbers above 1 are positive.`]]},
{q:r`$\tfrac12\ln\frac{0.8}{0.2}$ equals`,o:[[r`$\ln2$`,r`0.8/0.2 = 4, and half of ln 4 is ln √4 = ln 2 ≈ 0.69.`],[r`$2$`,r`The log is missing: √4 = 2, and then take ln.`],[r`$\ln 4$`,r`The half in front is missing.`],[r`$\ln 0.3$`,r`ln(a/b) is not the log of a difference.`]]}],
cards:[[r`$\sigma(0)$, $\tanh(0)$, $\max(0,0)$, $e^0$`,'½, 0, 0, 1'],['Where is the kink of max(0, w₀ + w₁x)?','x = −w₀/w₁'],[r`$\ln(ab)$`,r`$\ln a+\ln b$`],[r`$e^{\frac12\ln 9}$`,'3 (half a log = square root)'],[r`$\ln$ of a number between 0 and 1 is`,'negative']],
sum:['Plug in x = 0, a large x and a very negative x. Then compare with the picture.','Sigmoid 0 to 1, tanh −1 to 1, ReLU has one kink at −w₀/w₁.','ln turns times into plus and keeps the order.','½ ln a = ln √a.']}
];
