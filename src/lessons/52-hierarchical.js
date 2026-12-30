const r=String.raw;
module.exports=[{id:'t16',part:5,min:30,title:'Hierarchical clustering and dendrograms',tag:'A family tree of the data',need:['b2'],
why:r`K-means wants to know $K$ before it starts. Hierarchical clustering does not. It begins with every point alone, and keeps joining the two closest groups until everything is one. The whole story is drawn as a tree, the **dendrogram**, and you decide afterwards where to cut.`,
can:['build a dendrogram from a distance table by hand','use min, max and average linkage','read merges and heights, and cut the tree','go backwards, from the dendrogram to the data'],
watch:[{v:'7xHsRkOdVwo',t:'Hierarchical clustering',by:'StatQuest',look:'the height of each bracket is the distance at which two groups join.'},{v:'YH0r47m0kFM',t:'Single link and complete link, a solved example',by:'Mahesh Huddar',opt:1,look:'updating the distance table after each join.'}],
learn:r`### The method

1. Every point is its own group.
2. Find the two groups with the smallest distance. Join them. Draw a bracket at **that height**.
3. Repeat until one group is left. That takes $N-1$ joins.

### Distance between groups: the linkage

- **Minimum** (single): the closest pair, one from each group. "Are there two neighbours?"
- **Maximum** (complete): the farthest pair. "How far apart are the worst two?"
- **Average**: the mean over all pairs.
- **Ward**: how much would the k-means cost grow if we joined them?

Attention, there are two different "smallest" here. The linkage gives each pair of groups one number (with min *or* max). Then you **always join the pair with the smallest number**, also with maximum linkage.

@w linkage
@try Look at the row of points 1 to 5. With "min", they chain together early. Switch to "max": the same points join later and in another way. Then slide the cut and watch the number of groups.

### What the linkage does to the shape

Minimum linkage makes **long chains**: one neighbour is enough to hold on. It finds curved shapes, but a few noise points can glue two groups together. Maximum linkage makes **compact, round** groups, because one far member blocks the join.

### Cutting

Draw a horizontal line at a height. Every vertical line that you cross is one group. Below the line everything has already been joined. A long vertical piece without joins is a natural place to cut.

### Reading a dendrogram

- The height where two points first meet in the same bracket tells at which distance their groups joined.
- Left and right mean nothing. Each bracket can be flipped like a mobile above a baby's bed.
- The joins are never undone. An early mistake stays.

### By hand: a trick for min and max

After joining $A$ and $B$, the distance from the new group to any $C$ is:
$\min(d_{AC},d_{BC})$ for minimum linkage, and $\max(d_{AC},d_{BC})$ for maximum linkage. So you only cross out rows and take the smaller or larger number.

### From the tree back to the data

You get a tree and four datasets. Check in this order: the lowest join (which two points are closest, and how far apart?), then the second lowest, and then the last one (which point or group stays alone longest?). For minimum linkage, the last height is the gap between the two last groups.`,
read:['Course book, chapter 18.3'],
worked:[{q:r`**Both linkages.** Distances: AB 2, AC 6, AD 10, BC 5, BD 9, CD 4. Build both trees.`,s:[r`Smallest: AB at 2. Both linkages join it first, because single points have only one distance.`,r`**Min**: {AB}–C = min(6, 5) = 5. {AB}–D = min(10, 9) = 9. CD = 4. The smallest is CD at 4.`,r`Then {AB}–{CD} = min(6, 10, 5, 9) = 5. Heights 2, 4, 5.`,r`**Max**: {AB}–C = 6. {AB}–D = 10. CD = 4: join CD at 4.`,r`Then {AB}–{CD} = max(6, 10, 5, 9) = 10. Heights 2, 4, 10. The same tree shape here, but another last height.`]},
{q:r`**When they differ.** Points on a line: 0, 2, 5, 9.`,s:[r`First join: 0 and 2, at 2.`,r`**Min**: {0,2}–5 = 3, and 5–9 = 4. Join {0,2} with 5 at 3. Then 9 joins at 4. A chain: heights 2, 3, 4.`,r`**Max**: {0,2}–5 = 5, and 5–9 = 4. Join 5 with 9 at 4. Then {0,2} and {5,9} at 9. Two compact pairs: heights 2, 4, 9.`,r`Same data, different trees.`]}],
py:`import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster
x = np.array([[0.], [2], [5], [9]])
for m in ("single", "complete"):
    Z = linkage(x, m)
    print(m, "heights", Z[:, 2], "3 groups:", fcluster(Z, 3, "maxclust"))`,
explain:[['With maximum linkage, do we join the groups with the largest distance?',r`No. "Maximum" is only how we measure the distance between two groups: by their farthest pair. Then we join the pair of groups for which this number is smallest.`],['Why does minimum linkage make chains?',r`A new point only needs to be close to one member to join. So a line of points, each near the next, becomes one group, even if the two ends are very far apart.`]],
quiz:[
{q:r`Points on a line: 1, 2, 4, 8. Minimum linkage. At which heights do the joins happen?`,o:[['1, 2, 4',r`1–2 at 1. {1,2}–4 at 2. {1,2,4}–8 at 4.`],['1, 3, 7',r`These are the heights for maximum linkage.`],['1, 2, 7',r`The last one: the closest pair is 4 and 8, distance 4.`],['1, 4, 4',r`{1,2} and 4 are 2 apart by the closest pair.`]]},
{k:'x',q:r`Which data on a line gives this tree with **minimum** linkage?

@fig {"x":[0.5,4.5],"y":[0,6],"h":180,"dy":1,"tree":{"m":[[1,0,2,0,1],[3,0,4,0,2],[1.5,1,3.5,2,5]],"l":["A","B","C","D"]}}`,o:[['A = 0, B = 1, C = 6, D = 8',r`AB 1, CD 2, and the closest pair between them is B–C: 5.`],['A = 0, B = 1, C = 3, D = 5',r`B–C is only 2 here.`],['A = 0, B = 1, C = 5, D = 7',r`B–C is 4. The distance 5 is A–C, but minimum linkage uses the closest pair.`],['A = 0, B = 2, C = 7, D = 8',r`AB would join at 2 and CD at 1. In the tree it is the other way round.`]]},
{k:'x',q:r`The same tree as in the last question, but it was made with **maximum** linkage. Which data fits: heights AB 1, CD 2, all 5?`,o:[['A = 0, B = 1, C = 3, D = 5',r`The farthest pair is A–D, 5. And at the second step CD (2) is smaller than {AB}–C (3).`],['A = 0, B = 1, C = 6, D = 8',r`The farthest pair is 8.`],['A = 0, B = 1, C = 5, D = 7',r`The farthest pair is 7.`],['A = 0, B = 1, C = 2, D = 4',r`The farthest pair is 4.`]]},
{q:r`A dendrogram of 6 points has joins at heights 1, 1.5, 2, 6 and 7. You cut at 4. How many groups?`,o:[['3',r`Three joins have happened, and each one lowers the number by 1: 6 − 3.`],['2',r`Two joins are *above* the cut. That means 2 + 1 = 3 groups.`],['4',r`Count again: 1, 1.5 and 2 are below 4.`],['5',r`There are 5 joins in all, not 5 groups.`]]},
{k:'t',q:r`Which statement about hierarchical clustering is correct?`,o:[['Two points that are drawn side by side can still be far apart',r`Brackets can be flipped. Only the height where they meet counts.`],['You must choose the number of groups before you start',r`You cut afterwards.`],['Maximum linkage joins the two groups that are farthest apart',r`It joins the smallest of the "farthest pair" distances.`],['It can move a point to another group later',r`Joins are final.`]]},
{k:'x',q:r`Two half-moon shapes, thin and dense, one inside the arm of the other, with clear space between. Which method finds the two moons?`,o:[['Minimum linkage, cut to 2 groups',r`Along each moon the neighbours are close, so each becomes a chain before the gap is bridged.`],['Maximum linkage, cut to 2 groups',r`It makes compact groups and would cut the moons.`],['K-means with K = 2',r`A straight border cannot separate them.`],['Ward linkage, cut to 2 groups',r`Ward behaves like k-means: round groups.`]]}],
cards:[['Which pair of groups is always joined next?','The one with the smallest linkage distance (for every linkage)'],['Minimum linkage: distance and shape','closest pair; long chains'],['Maximum linkage: distance and shape','farthest pair; compact groups'],['Number of groups when you cut','1 + the number of joins above the cut'],['Left and right in a dendrogram','mean nothing; only the heights count']],
sum:['Start alone, join the closest two groups, draw the height, repeat.','Min: closest pair, chains. Max: farthest pair, compact.','Cut: count the vertical lines you cross.','Backwards: check the lowest join, the second, and the last.']}];
