const r=String.raw;
module.exports=[{id:'t21',part:5,min:20,title:'t-SNE: a map of neighbours',tag:'Beautiful pictures, and how not to over-read them',need:['t20','b9'],
why:r`You have 784 numbers per image and want to *see* the data. PCA shows the widest directions, but groups may lie on top of each other. t-SNE has only one wish: **neighbours should stay neighbours**. It gives up everything else for that, and this is exactly what you must remember when you read such a map.`,
can:['say what t-SNE keeps and what it loses','explain perplexity','compute a neighbour probability by hand','compare t-SNE, PCA and autoencoders'],
watch:[{v:'NEaUSP4YerM',t:'t-SNE, clearly explained',by:'StatQuest',look:'similar points pull each other, all others push away.'}],
learn:r`### The idea in four steps

1. In the original space, turn distances into "how likely is it that $i$ picks $j$ as a neighbour?" Put a bell on $i$: near points get a high chance, far ones nearly none.

$$p_{j\mid i}=\frac{e^{-\lVert x_i-x_j\rVert^2/2\sigma_i^2}}{\sum_{k\ne i}e^{-\lVert x_i-x_k\rVert^2/2\sigma_i^2}}$$

2. Place all points at random on a 2D sheet. Compute neighbour chances there too, but with a **Student-t** curve, which has heavy tails.
3. Measure how different the two sets of chances are (the KL divergence).
4. Move the points downhill until they agree as well as possible.

You do not have to know the formulas of steps 2 to 4. Step 1 is just "exponential of minus distance squared, divided by the sum", and you can do it by hand.

**Why heavy tails?** There is much less room on a sheet than in 784 dimensions. The t-curve allows points that are moderately far apart to move further apart on the map, so that the middle does not get crowded.

### The knob: perplexity

Roughly "how many neighbours does each point have?" Typical values are 5 to 50. From it, t-SNE computes a $\sigma_i$ for each point: small in crowded areas, large in empty ones.

@w perp
@try Make σ small: only the nearest point counts, perplexity 1. Make it large: all five count the same, perplexity 5.

Low perplexity: only very local structure, many small islands, sometimes from pure noise. High perplexity: more of the big picture. Always look at several values.

### How to read a map

You **may** trust: points that are together were neighbours.

You may **not** trust:

- the **size** of a group: dense groups are blown up, loose ones shrunk;
- the **distance** between groups;
- the axes: they mean nothing;
- one single run: the start is random, and the cost has local minima.

### What it is for

Visualization in 2D or 3D. It is not a general tool for making features: there is **no function** from $x$ to the map, so a new point cannot simply be placed, and there is **no way back** from the map to $x$.

| | PCA | autoencoder | t-SNE |
|---|---|---|---|
| keeps | big distances, straight | what is needed to rebuild | near neighbours |
| new points | yes | yes (encoder) | no |
| way back | yes | yes (decoder) | no |
| solution | formula (SVD) | gradient descent | gradient descent |
| axes | sorted by variance | no order | no meaning |`,
read:['<a href="https://distill.pub/2016/misread-tsne/">Distill: How to use t-SNE effectively</a>. Play with it, it is the best page on this topic.'],
worked:[{q:r`**Neighbour chances.** Point 1 is at distance 1 from point 2, distance 1 from point 3, and distance 3 from point 4. $2\sigma^2=1$. Find $p_{2\mid1}$ and $p_{4\mid1}$.`,s:[r`Squared distances 1, 1, 9. Numbers $e^{-1},e^{-1},e^{-9}$.`,r`$p_{2\mid1}=\frac{e^{-1}}{2e^{-1}+e^{-9}}\approx\frac12$, since $e^{-9}$ is almost nothing.`,r`$p_{4\mid1}=\frac{e^{-9}}{2e^{-1}+e^{-9}}\approx\frac12e^{-8}\approx0.0002$.`,r`Three times the distance is not "a third as likely", but thousands of times less.`]}],
py:`from sklearn.datasets import load_digits
from sklearn.manifold import TSNE
X, y = load_digits(return_X_y=True)
Z = TSNE(perplexity=30, random_state=0).fit_transform(X[:500])
print(Z[:3])     # plot Z[:,0], Z[:,1] with colour y`,
explain:[['A t-SNE map shows group A twice as large as group B, and C very far from both. What can you conclude?',r`Only that there are three groups of neighbours. The sizes and the distances between groups are not reliable. Try other perplexities and starts before you believe even the groups.`],['Why can you not use t-SNE to compress photos?',r`There is no decoder: no way back from the two numbers to the photo. And a new photo has no place on the map without running everything again.`]],
quiz:[
{k:'t',q:r`Which statement about t-SNE is correct?`,o:[['It tries to keep near neighbours near, and is mainly used for pictures in 2D or 3D',r`That is its only wish.`],['Its first axis shows the direction with the most variance',r`That is PCA. t-SNE axes have no meaning.`],['A new point can be placed with the learned function',r`It learns positions, not a function.`],['It has a formula for the best solution',r`It moves points with gradient descent, and starts matter.`]]},
{q:r`From point 1, the values $e^{-d^2/2\sigma^2}$ for points 2, 3, 4 are 0.6, 0.3 and 0.1. Now point 3 is removed from the data. What is $p_{2\mid1}$?`,o:[['0.86',r`0.6/(0.6 + 0.1). The chances always add up to 1 over the remaining points.`],['0.6',r`That was with point 3.`],['0.5',r`Point 2 is much nearer than point 4.`],['0.9',r`The part of point 3 is shared in proportion, not given to point 2 alone.`]]},
{k:'x',q:r`The same data gives (left) many tiny islands and (right) three clear groups. Only the perplexity was changed. Which is right?`,o:[['The left map has the lower perplexity',r`Each point cares for a few neighbours only, so the map breaks into small pieces.`],['The left map has the higher perplexity',r`More neighbours hold larger groups together.`],['The left map must have more data points',r`The data is the same.`],['One of the two maps is computed wrongly',r`Both are fair answers to different questions.`]]},
{k:'x',q:r`Which method fits? "I need 10 numbers per patient that I can compute for **tomorrow's** patients and turn back into approximate measurements."`,o:[['PCA or an autoencoder',r`Both have a way in for new points, and a way back.`],['t-SNE with 10 dimensions',r`No function for new patients and no way back.`],['K-means with K = 10',r`It gives one group number, not ten numbers.`],['KDE',r`It gives a density, not a description.`]]}],
cards:[['What does t-SNE keep?','Near neighbours'],['Perplexity','About how many neighbours each point listens to'],['What must you not read from a t-SNE map?','Group sizes, distances between groups, axes'],['New points or a way back?','Neither'],['Curves used: original space / map','Normal / Student-t (heavy tails)']],
sum:['Neighbours stay neighbours. Nothing else is promised.','Perplexity: number of neighbours that count. Try several.','No new points, no way back, axes without meaning.','p(j|i): e to the minus squared distance, divided by the sum.']}];
