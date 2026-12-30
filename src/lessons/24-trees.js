const r=String.raw;
module.exports=[{id:'t7',part:2,min:35,title:'Decision trees',tag:'Twenty questions, chosen well',need:['b7'],
why:r`You play "guess the animal". A good first question splits the possibilities so that each half is less mixed than before. A decision tree does the same with data: it asks yes/no questions, and always picks the one that makes the groups **purest**. The result is a model that a person can read.`,
can:['compute Gini, entropy and class error, and the gain of a split','choose the best split by hand','turn a tree into coloured regions and back','say what greedy means, and when to stop'],
watch:[{v:'_L39rN6gz7Y',t:'Decision and classification trees, clearly explained',by:'StatQuest',look:'how he compares candidate questions with one number for "how mixed is it still".'},{v:'g9c66TUylZ4',t:'Regression trees, clearly explained',by:'StatQuest',opt:1,look:'the leaf predicts the average, and the split is chosen by squared error.'}],
learn:r`### How mixed is a group?

Let $p_c$ be the share of class $c$ in the group. Three measures of **impurity**:

$$\text{Gini}=1-\sum_cp_c^2\qquad\text{Entropy}=-\sum_cp_c\log_2p_c\qquad\text{Class error}=1-\max_cp_c$$

All three are 0 for a pure group, and largest when all classes are equally common. Gini has a nice meaning: pick two members at random (with replacement); it is the chance that they have different classes.

| two classes, share of the first | Gini | entropy | class error |
|---|---|---|---|
| 1 | 0 | 0 | 0 |
| 3/4 | 3/8 | 0.81 | 1/4 |
| 1/2 | 1/2 | 1 | 1/2 |

### How good is a question?

Compare before with after. "After" is the **weighted** average over the branches: a branch with more points counts more.

$$\Delta=I(\text{parent})-\sum_k\frac{N_k}{N}\,I(\text{branch }k)$$

@w split
@try Find the cut with the largest gain. Is it where you would have put it by eye? Move the cut to the far left: why is the gain there almost 0?

### Building the tree: Hunt's algorithm

1. If the group is pure (or too small, or deep enough): make a **leaf**. It predicts the most common class.
2. Otherwise try all allowed questions, and take the one with the largest gain.
3. Send the points down the branches, and do the same in each.

It is **greedy**: it takes the best question *now*, and never looks ahead or goes back. So the finished tree is not guaranteed to be the best possible one.

For a number, the questions are "$x_j<t$?". Only cuts *between* neighbouring values make a difference, so $n$ different values give $n-1$ useful cuts.

### Regions

Each question $x_1<3$ cuts the plane with a vertical line, and $x_2<5$ with a horizontal one. A later cut only cuts **inside its own piece**. So the regions are boxes. To check whether a tree matches a coloured picture, walk one test point from each box down the tree.

A question may also be something else, such as "is the distance to $(2,1)$ smaller than 3?" Then the region is a circle, a diamond or a square, depending on the distance.

### When to stop

Let the tree grow until every leaf is pure and it has learned the noise by heart: training error 0, poor on new data. Remedies: stop early (minimum points per leaf, maximum depth), or grow it fully and then **prune** branches back. How much? Cross-validation decides.

Class error is good for judging a finished tree, but poor for growing one. It only sees the majority, so it often gives gain 0 to a question that is useful as a preparation. Gini and entropy reward it.

### Regression trees

The target is a number: the leaf predicts the **mean** of its points, and the impurity is the average squared distance to that mean. The prediction is a staircase, always flat inside a box.`,
read:['Course book, chapter 9','<a href="https://mlu-explain.github.io/decision-tree/">MLU-Explain: Decision trees</a>'],
worked:[{q:r`**Two candidate questions.** 12 patients: 6 sick, 6 healthy. Question P splits into (5 sick, 1 healthy) and (1 sick, 5 healthy). Question Q splits into (3 sick, 0 healthy) and (3 sick, 6 healthy). Which is better by Gini?`,s:[r`Parent: $1-\frac14-\frac14=\frac12$.`,r`P: each branch $1-\left(\frac56\right)^2-\left(\frac16\right)^2=1-\frac{26}{36}=\frac{5}{18}$. Weighted: $\frac{5}{18}$. Gain $\frac12-\frac{5}{18}=\frac{4}{18}\approx0.22$.`,r`Q: first branch pure, 0. Second: $1-\frac19-\frac49=\frac49$, with weight $\frac{9}{12}$. Weighted: $\frac13$. Gain $\frac12-\frac13\approx0.17$.`,r`P wins. One perfectly clean but small branch does not beat two nearly clean large ones.`]},
{q:r`**From tree to regions.** Root: $x_1<4$? Yes: is $x_2<2$? (yes red, no blue). No: blue. Which colour have $(1,1)$, $(1,5)$, $(6,1)$? How large is the red region?`,s:[r`$(1,1)$: $1<4$ yes, $1<2$ yes: red.`,r`$(1,5)$: yes, then $5<2$ no: blue.`,r`$(6,1)$: $6<4$ no: blue. The $x_2$ question is never asked on this side.`,r`Red is only the box to the left of 4 **and** below 2. The horizontal line stops at $x_1=4$.`]}],
py:`from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.datasets import load_iris
d = load_iris()
t = DecisionTreeClassifier(max_depth=2, random_state=0).fit(d.data, d.target)
print(export_text(t, feature_names=d.feature_names))`,
explain:[['Why do we weight the branches by their size?',r`A question that cleans 2 points and leaves 98 mixed has hardly helped. The weights make sure that the measure is about the average point, not the average branch.`],['What does greedy mean, and what can go wrong?',r`At each step the tree takes the question with the largest gain right now. A question that looks useless alone, but would make the next one perfect, is skipped. The classic example is a chessboard pattern: no single cut helps, but two together solve it.`]],
quiz:[
{q:r`A group has 8 points: 4 red, 2 blue, 2 green. What is its Gini?`,o:[['5/8',r`1 − 1/4 − 1/16 − 1/16 = 1 − 6/16 = 10/16.`],['1/2',r`That is the class error, 1 − 4/8.`],['3/8',r`That is the sum of squares. Subtract it from 1.`],['2/3',r`That would be three equally common classes.`]]},
{k:'x',q:r`20 points, 10 of each class. A split has gain $\frac12$ by Gini. What do you know?`,o:[['Both branches are pure',r`The parent has Gini ½, so nothing is left after the split.`],['The branches have 10 points each, half of each class',r`Then the gain would be 0.`],['One branch is pure and the other is half and half',r`Then some impurity remains, so the gain is below ½.`],['One branch has 1 point and the other has 19',r`Then the large branch would still be almost evenly mixed.`]]},
{k:'x',q:r`Which tree gives this picture? ("Orange" is the answer for the coloured-in upper left box and the lower right box.)

@fig {"x":[0,8],"y":[0,6],"h":230,"heat":"(x<3&&y>4)||(x>=3&&y<2)","n":160}`,o:[[r`$x_1<3$? If yes: orange when $x_2>4$. If no: orange when $x_2<2$.`,r`The vertical line runs over the full height, so it was asked first. Each side then has its own horizontal cut.`],[r`$x_1<3$? If yes: orange when $x_2<2$. If no: orange when $x_2>4$.`,r`Test (1, 5): this tree says blue, the picture says orange.`],[r`$x_2>4$? If yes: orange when $x_1<3$. If no: blue.`,r`Test (6, 1): this tree says blue, the picture says orange.`],[r`$x_2<2$? If yes: orange. If no: orange when $x_1<3$.`,r`Test (1, 1): this tree says orange, the picture says blue.`]]},
{k:'t',q:r`Which statement about decision trees is correct?`,o:[['Standardizing the features does not change the tree’s predictions',r`A cut only uses the order of the values, and standardizing keeps the order.`],['Hunt’s algorithm finds the smallest tree with zero training error',r`It is greedy, so nothing is guaranteed.`],['A split with gain 0 by class error also has gain 0 by Gini',r`Class error only sees the majority. Gini can still improve when one branch gets cleaner.`],['A pure leaf shows that the tree will be right on new data in that box',r`It may hold a single noisy point.`]]},
{k:'x',q:r`Parent: 8 A, 4 B. The split gives branch 1: 4 A, 0 B, and branch 2: 4 A, 4 B. What are the gains by class error and by Gini?`,o:[['0 by class error, 1/9 by Gini',r`Class error: 1/3 before, (8/12)·½ = 1/3 after. Gini: 4/9 before, (8/12)·½ = 1/3 after.`],['1/9 by both',r`Class error does not see the improvement.`],['0 by both',r`Gini notices the clean branch.`],['1/3 by class error, 4/9 by Gini',r`These are the impurities of the parent, not gains.`]]},
{k:'x',q:r`A regression tree has one question, $x<2$. Training points: $(0,3),(1,5),(3,10),(5,14)$. What does it predict for $x=100$?`,o:[['12',r`The leaf for x ≥ 2 holds 10 and 14. It predicts their mean, however far away x is.`],['14',r`That is the nearest training point, KNN thinking.`],['About 200',r`That would be a line. Trees are flat inside a leaf.`],['8',r`That is the mean of all points. 100 goes to the right branch.`]]}],
cards:[['Gini of a 3/4 – 1/4 group','3/8'],['Gain of a split','Impurity before − weighted average of the impurity after'],['Greedy means','best question now, never looking ahead'],['Leaf of a regression tree predicts','the mean of its training points'],['Shape of the regions for x₁ < t questions','Boxes'],['Does scaling a feature change a tree?','No, only the order matters']],
sum:['Impurity 0 = pure. Gain = before minus weighted after.','Largest gain now: greedy, no guarantee.','Later cuts live only inside their own piece.','Fully grown trees learn noise. Stop early or prune.']}];
