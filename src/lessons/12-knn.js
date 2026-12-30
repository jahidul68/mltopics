const r=String.raw;
module.exports=[{id:'t2',part:1,min:30,title:'Nearest neighbours (KNN)',tag:'Ask the people who live next door',need:['b2','b1'],
why:r`The simplest idea in machine learning: to guess something about a new point, look at the points closest to it. No training, no formula. And still it shows all the big questions of the course: what does "close" mean, how flexible should a model be, and how do we test it honestly?`,
can:['classify a point by hand with K neighbours','explain what K does to the boundary, with bias and variance','see how the distance and the scaling change the answer','do leave-one-out with a distance table'],
watch:[{v:'HVXime0nQeI',t:'K-nearest neighbors, clearly explained',by:'StatQuest',look:'the last minute: what goes wrong with a very small and a very large K.'}],
learn:r`### The method

1. Choose $K$ and a distance.
2. Measure the distance from the new point to **every** training point.
3. Take the $K$ closest.
4. Classification: the majority class wins. Regression: take their average.

That is all. "Training" is just storing the data. The price is paid later: each prediction must look at all points.

@w knn
@try Set K = 1 and look for small islands of colour. Then K = 21: what happens to the blue area? Then set K = 5 and change only the distance.

### What K does

- **K = 1**: each training point owns a small territory. The boundary is jagged, and one strange point makes its own island. The training error is 0, because each point's nearest neighbour is itself. Flexible, nervous: **low bias, high variance**.
- **K large**: many voices, smooth boundary, calm. But far away points vote too, and small groups disappear. **High bias, low variance**.
- **K = N**: everybody votes about everything. The answer is always the most common class.

There is no best $K$ from theory. You pick it with cross-validation.

### Ties

With two classes an odd $K$ avoids ties. If a tie happens, a common rule is: the class of the closest one wins.

### What distance does

The territory of "near me" is a circle for $d_2$, a diamond for $d_1$ and a square for $d_\infty$. So the boundaries look different too. For two points and $K=1$, $d_2$ gives a perfectly straight line halfway between them. $d_1$ and $d_\infty$ give lines with bends made of pieces that are horizontal, vertical or at 45°.

### What scaling does

In the drawing, "stretch $x_2$" multiplies one column. The answer changes, although the data did not. If one column has large numbers, KNN listens only to that one. **Standardize first**, and use the *training* mean and standard deviation for new points as well.

### Many columns

In very many dimensions, all points become almost equally far from each other. "Nearest" loses its meaning, and you would need enormously much data to fill the space. This is called the **curse of dimensionality**.

### Leave-one-out with a table

To test KNN honestly, hide one point, classify it with the others, and compare with the truth. Do this for each point. In a distance table this means: go to the row of the point, **ignore the 0 on the diagonal**, and find the $K$ smallest numbers.

### Error rate and accuracy

Accuracy = right predictions / all predictions. Error rate = 1 − accuracy. A **confusion matrix** counts how often each true class got each predicted class.`,
read:['Course book, chapter 12','Course book, chapter 4.3 for distances'],
worked:[{q:r`**By hand.** Training: A(2,3) red, B(4,3) green, C(1,4) green, D(6,2) red, E(2,6) red. New point $(2,2)$, distance $d_1$. Classify with $K=1$, $3$ and $5$.`,s:[r`Distances: A $0+1=1$. B $2+1=3$. C $1+2=3$. D $4+0=4$. E $0+4=4$.`,r`Sorted: A (red), B (green), C (green), D (red), E (red).`,r`$K=1$: red. $K=3$: one red, two green, so **green**. $K=5$: three red, two green, so **red** again.`,r`The answer went red, green, red. K is not a detail. And $K=5=N$ only tells you that red is the bigger class.`]},
{q:r`**Leave-one-out.** Distances between four points: P1–P2 = 2, P1–P3 = 5, P1–P4 = 6, P2–P3 = 3, P2–P4 = 7, P3–P4 = 1. Classes: P1 blue, P2 blue, P3 red, P4 red. Error for $K=1$? For $K=3$?`,s:[r`$K=1$. P1: nearest P2 (2), blue, right. P2: nearest P1 (2), blue, right. P3: nearest P4 (1), red, right. P4: nearest P3, red, right. Error 0.`,r`$K=3$. Each point has only 3 others, so all of them vote.`,r`P1 sees blue, red, red: red. Wrong. The same happens to every point, because its own class always has only 1 voter left.`,r`Error 4 out of 4. Leaving a point out makes its own class smaller. With small data and large $K$ this can turn everything around.`]}],
py:`import numpy as np
from sklearn.neighbors import KNeighborsClassifier
from sklearn.model_selection import LeaveOneOut, cross_val_score
rng = np.random.default_rng(0)
X = np.r_[rng.normal(0, 1, (30, 2)), rng.normal(1.5, 1, (30, 2))]
y = np.r_[np.zeros(30), np.ones(30)]
for k in (1, 5, 15, 45):
    acc = cross_val_score(KNeighborsClassifier(k), X, y, cv=LeaveOneOut()).mean()
    print(k, round(1 - acc, 2))      # leave-one-out error`,
explain:[['Why is the training error of 1-nearest-neighbour zero, and why is that not good news?',r`Each training point is its own nearest neighbour, at distance 0, so it always gets its own label. That is copying, not learning. It says nothing about new points.`],['A friend changed one column from metres to millimetres, and KNN got worse. Explain.',r`The gaps in that column became 1000 times larger, so they decide every distance. The other columns are ignored now. Standardizing would have prevented it.`]],
quiz:[
{q:r`Distances from a new point: 1.0 (red), 1.2 (green), 1.5 (green), 1.9 (red), 2.0 (red). What do $K=1$, $K=3$ and $K=5$ say?`,o:[['red, green, red',r`K = 1: red. K = 3: one red, two green. K = 5: three red, two green.`],['red, green, green',r`Count again for K = 5: red has three votes.`],['red, red, red',r`For K = 3 the voters are red, green, green.`],['green, green, red',r`The nearest one, at 1.0, is red.`]]},
{k:'x',q:r`There are only two training points, one of each class, and $K=1$. This is the boundary. Which distance was used?

@fig {"x":[-4,4],"y":[-3,3],"h":230,"heat":"(Math.abs(x-1.5)+Math.abs(y-1))<(Math.abs(x+1.5)+Math.abs(y+1))","pts":[[-1.5,-1,0],[1.5,1,1]]}`,o:[['d₁',r`The boundary is vertical at the ends and at 45° in the middle, which happens when you add the gaps of both coordinates.`],['d₂',r`d₂ always gives one straight line, at a right angle to the line between the points.`],['d∞',r`d∞ gives a different bend: here its middle part would be vertical and its ends would run at 45°.`],['Any distance gives this picture',r`The boundary is where both distances are equal, so it depends on the distance.`]]},
{k:'x',q:r`$N=10$ training points: 6 blue, 4 orange. You use leave-one-out with $K=9$. What is the error rate?`,o:[['0.4',r`All 9 others vote. A blue point sees 5 blue, 4 orange: right. An orange point sees 6 blue, 3 orange: wrong. 4 of 10 wrong.`],['0',r`Orange points are always outvoted.`],['0.6',r`Blue still wins 5 to 4 when one blue point is hidden.`],['1',r`That would happen with 5 blue and 5 orange.`]]},
{k:'t',q:r`Which statement about KNN is correct?`,o:[['Increasing K usually makes the boundary smoother and lowers the variance',r`More voters, so one odd point matters less.`],['Increasing K always lowers the test error',r`Too large K ignores local structure. At K = N it always answers the biggest class.`],['KNN learns a weight for each feature during training',r`There is no training. Every feature counts by the size of its gaps.`],['KNN is fast at prediction time, because the training was done before',r`It is the opposite: storing is quick, and predicting must check all points.`]]},
{k:'x',q:r`A test point is orange with $d_2$ and blue with $d_\infty$ ($K=1$). Which training points could cause this? The test point is $(0,0)$.`,o:[['orange (0, 4), blue (3, 3)',r`d₂: 4 against 4.24, so orange. d∞: 4 against 3, so blue.`],['orange (3, 3), blue (0, 4)',r`The other way round: d₂ gives blue and d∞ gives orange.`],['orange (0, 2), blue (3, 3)',r`Orange is closest for both: 2 against 4.24, and 2 against 3.`],['orange (0, 4), blue (4, 4)',r`d∞ ties at 4, and d₂ gives orange.`]]},
{q:r`KNN **regression** with $K=3$. The nearest three have targets 10, 14, 30 at distances 1, 2, 3. What is the prediction?`,o:[['18',r`The plain average: 54/3.`],['14',r`This is the median.`],['10',r`This is K = 1.`],['Impossible, because KNN is only for classes',r`For numbers you take the average instead of a vote.`]]}],
cards:[['K = 1: bias, variance, training error','low bias, high variance, training error 0'],['K = N: what does KNN predict?','Always the biggest class'],['What must you do before KNN with mixed units?','Standardize the columns'],['Leave-one-out in a distance table: what must you skip?','The point itself (the 0)'],['Curse of dimensionality','In many dimensions all points are almost equally far apart']],
sum:['Distances to all, take K closest, vote or average.','Small K: nervous. Large K: calm, too calm at the end.','Distance and scaling are part of the model.','Leave-one-out: hide the point itself before you look for neighbours.']}];
