const r=String.raw;
module.exports=[{id:'t15',part:5,min:30,title:'K-means',tag:'Join the nearest centre, move the centre, repeat',need:['b2','b1'],
why:r`A shop has 10 000 customers and no labels. Are there natural types? K-means is the simplest way to look: place a few centres, let each customer join the nearest one, and move each centre to the middle of its people. After a few rounds nothing changes, and you have your groups.`,
can:['run k-means by hand to the end','explain why the cost never goes up','say why the result depends on the start, and where k-means fails'],
watch:[{v:'4b5d3muPQmA',t:'K-means clustering',by:'StatQuest',look:'the same data with different starts, and how he picks K.'}],
learn:r`### The method

1. Choose $K$, and $K$ starting centres.
2. **Assign**: every point joins the nearest centre.
3. **Update**: every centre moves to the mean of its points.
4. Repeat 2 and 3 until no point changes group.

@w kmeans
@try Click through the good start and note the final cost. Then try the unlucky start. It also *finishes*, but with another cost.

### What does it make small?

$$E=\sum_{i=1}^N\lVert x_i-\mu_{z_i}\rVert^2$$

$z_i$ is the group of point $i$. In words: the sum of squared distances from each point to its own centre.

**Each step can only lower $E$ or keep it.** Assign: every point picks the nearest centre, so its own distance cannot grow. Update: the mean is exactly the place with the smallest sum of squared distances. Since there are only finitely many ways to group the points, it must stop.

But it stops in *a* valley, not always the lowest one. So: run it many times from different starts, and keep the result with the lowest $E$. A smarter start also helps, for example **farthest first**: each new centre is the point farthest from the centres you already have.

### One round, or until the end?

Read the question twice. "After one round" and "when it has converged" are different answers. And if a question asks how many distances are computed: each assign step needs $N\cdot K$ of them.

### Choosing K

$E$ always falls when $K$ grows, and with $K=N$ it is 0. So you cannot choose $K$ by the lowest cost. People look for the "elbow", where the improvement becomes small. K-means has no honest likelihood to cross-validate. (Gaussian mixtures do. That is one reason to like them.)

### When it fails

K-means believes that groups are round, of similar size, and separated by straight borders halfway between centres. It cuts long or curved groups in pieces, and a big spread group next to a small dense one gets split wrongly. It also follows outliers, since squares are powerful, and it cares about units. **Standardize first.**

### Kinds of clusters

- **Well separated**: each point is closer to *all* points of its own group than to any other point.
- **Centre-based**: closer to its own centre than to other centres. This is what k-means finds.
- **Contiguity-based**: closer to *at least one* point of its own group than to any point outside. Chains and rings.
- **Density-based**: crowded areas separated by empty ones.`,
read:['Course book, chapter 18.1 and 18.2'],
worked:[{q:r`**To the end, in 1D.** Points 1, 2, 6, 7, 15. $K=2$. Start: centres 1 and 2.`,s:[r`Assign: 1 → A(1). 2, 6, 7, 15 → B(2).`,r`Update: A = 1. B = $(2+6+7+15)/4=7.5$.`,r`Assign: halfway between 1 and 7.5 is 4.25. So 1, 2 → A and 6, 7, 15 → B.`,r`Update: A = 1.5, B = $28/3\approx9.33$. Halfway: 5.4. Nobody changes. Finished.`,r`Cost: $0.25+0.25+(3.33^2+2.33^2+5.67^2)\approx0.5+48.7=49.2$.`,r`Is there something better? {1, 2, 6, 7} and {15}: centre 4, cost $9+4+4+9=26$. Much lower. Our start led to a local minimum.`]},
{q:r`**A quick rule for 1D.** Centres at 3 and 11. Where is the border?`,s:[r`Exactly halfway: 7.`,r`Everything below 7 joins the first, everything above joins the second. You do not need to compute any distances.`]}],
py:`import numpy as np
from sklearn.cluster import KMeans
x = np.array([1, 2, 6, 7, 15.])[:, None]
print(KMeans(2, init=np.array([[1.], [2.]]), n_init=1).fit(x).inertia_)   # unlucky start
print(KMeans(2, n_init=20, random_state=0).fit(x).inertia_)               # best of 20`,
explain:[['Why can the cost never go up?',r`In the assign step each point moves only to a nearer centre. In the update step each centre moves to the mean, which is the best place for its points when we count squared distances. Neither step can make the sum larger.`],['Why is the lowest cost not a good way to choose K?',r`More centres always mean shorter distances. The lowest cost is reached when every point is its own centre, which tells us nothing.`]],
quiz:[
{q:r`1D points 0, 2, 5, 9, 10. $K=2$, start centres 0 and 5. What are the centres when k-means has finished?`,o:[['1 and 8',r`Border 2.5: {0, 2} and {5, 9, 10}. Means 1 and 8. The new border is 4.5: nobody moves.`],['0 and 5',r`The centres must move to the means.`],['2.33 and 9.5',r`That is the grouping {0, 2, 5}, {9, 10}. From this start it is never reached.`],['1 and 5',r`The second centre moves too: (5 + 9 + 10)/3 = 8.`]]},
{k:'x',q:r`Same points: 0, 2, 5, 9, 10. Compare {0,2},{5,9,10} (centres 1, 8) with {0,2,5},{9,10}. Which has the lower cost?`,o:[['The second: about 13.2 against 16',r`First: 1 + 1 + 9 + 1 + 4 = 16. Second: mean 7/3, 5.44 + 0.11 + 7.11 + 0.5 = 13.2. Both are resting places of k-means.`],['The first: 13.2 against 16',r`Compute again: the 5 is 3 away from the centre 8, which costs 9.`],['They are equal, since both are stable',r`Stable means local minimum. The heights can differ.`],['It cannot be compared, the groups have different sizes',r`E is a sum over all points, so it can always be compared for the same K.`]]},
{k:'x',q:r`500 points, $K=4$. K-means stops after 6 assign steps. How many point-to-centre distances were computed?`,o:[['12 000',r`500 · 4 · 6.`],['2 000',r`That is one round.`],['3 000',r`500 · 6 forgets that each point checks all 4 centres.`],['748 500',r`That is all pairs of points, times 6. K-means never compares points with points.`]]},
{k:'t',q:r`Which statement about k-means is correct?`,o:[['Running it again from another start can give a lower cost',r`It stops in a local minimum that depends on the start.`],['The cost can rise in the update step',r`The mean is the best place, so it cannot.`],['With the best K the cost is 0',r`Cost 0 means K = N, the least useful answer.`],['It finds ring-shaped groups if you choose the right K',r`Borders between centres are straight lines. A ring inside a ring cannot be separated.`]]},
{k:'x',q:r`Two long, parallel stripes of points, each like a cigar lying down, close to each other. $K=2$. What will k-means most likely find?`,o:[['A left half and a right half, each with pieces of both stripes',r`Cutting the long direction saves the most squared distance.`],['The two stripes',r`We see them, but points at the two ends of one stripe are very far from its centre.`],['It will not stop',r`It always stops.`],['One group with all the points',r`K = 2 centres will share the points.`]]}],
cards:[['The two steps','Assign to the nearest centre; move the centre to the mean'],['K-means cost','Sum of squared distances to the own centre'],['Can the cost go up?','Never. But it can stop in a local minimum'],['Distances per assign step','N · K'],['What shape of groups does k-means like?','Round, similar size']],
sum:['Assign, update, until nobody moves.','Cost never rises, but the start decides the valley. Run it many times.','More centres always lower the cost, so do not choose K by cost.','"One round" or "until the end"? Read twice.']}];
