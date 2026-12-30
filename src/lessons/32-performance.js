const r=String.raw;
module.exports=[{id:'t9',part:3,min:40,title:'Confusion matrix, ROC and AUC',tag:'Which mistakes does it make, and what do they cost?',need:['b7','t6'],
why:r`1 of 1000 passengers carries a weapon. A scanner that never beeps is 99.9% accurate, and useless. One number hides *which* mistakes happen. This stop gives you the tools to look inside, and the ROC curve, which shows all possible settings of a classifier in one picture.`,
can:['compute accuracy, precision, recall and FPR from counts','draw a ROC curve by hand from scores','go from two score curves to a ROC, and back','choose a threshold when the mistakes have different prices'],
watch:[{v:'Kdsp6soqA7o',t:'The confusion matrix',by:'StatQuest',look:'the diagonal is right, everything else is a type of mistake.'},{v:'4jRBRDbJemM',t:'ROC and AUC, clearly explained',by:'StatQuest',look:'each dot on the curve is one threshold.'}],
learn:r`### Four kinds of answers

"Positive" is the class you are looking for (sick, fraud, weapon).

| | said positive | said negative |
|---|---|---|
| **really positive** | TP | FN (missed!) |
| **really negative** | FP (false alarm) | TN |

- **Accuracy** $=\frac{TP+TN}{\text{all}}$
- **Recall** = TPR $=\frac{TP}{TP+FN}$: of the real positives, how many did we find?
- **Precision** $=\frac{TP}{TP+FP}$: of our alarms, how many were real?
- **FPR** $=\frac{FP}{FP+TN}$: of the real negatives, how many got a false alarm?

Learn the bottoms: recall and FPR divide by a **true** group (a row), precision divides by what **we said** (a column).

Looking for a disease or fraud, where missing one is terrible: you want high **recall**. Deleting mails as spam, where a false alarm hurts: you want high **precision**.

### One classifier is really many

A classifier gives a **score**, for example $p(y=1\mid x)$. You choose the **threshold**: positive if score > $t$. Low $t$: many alarms, so TPR and FPR are both high. High $t$: few alarms, both low.

@w roc
@try Slide the threshold from far right to far left, and follow the black dot. Then set the distance to 0, then to 3. What happens to the green curve? Then try −1.

### The ROC curve

Every threshold gives one point (FPR, TPR). Connect them all:

- It starts at $(0,0)$ (threshold very high, nobody is positive) and ends at $(1,1)$ (everybody is).
- Top left corner $(0,1)$: perfect.
- The diagonal: guessing.
- Below the diagonal: worse than guessing. Turn its answers around and it becomes good.

**By hand.** Sort the points by score, highest first. Start at $(0,0)$. For each point: a real positive goes **up** by $1/P$, a real negative goes **right** by $1/N$. If a positive and a negative have the same score, go diagonally.

### AUC

The **area under the curve**. 1 is perfect, 0.5 is guessing. It has a beautiful meaning:

> AUC = the chance that a random positive gets a higher score than a random negative.

So you can count it: look at all pairs (positive, negative), and count how often the positive is on top. Ties count one half.

Only the **order** of the scores matters. Multiply all scores by 10, or take their log: same ROC, same AUC.

### From ROC back to the score curves

Turn the picture around. A steep start means: the highest scores are only positives. A flat end piece at the top means: the lowest scores are only negatives. A diagonal stretch means: in that range of scores, both classes are mixed in constant proportion. A curve that first goes right and then up: the highest scores are *negatives*.

### When the prices differ

A missed weapon costs 1000, and a false alarm costs 1. Then beep already when $p\cdot1000>(1-p)\cdot1$. In general, say positive if

$$p>\frac{C_{FP}}{C_{FP}+C_{FN}}$$

Equal prices give ½. Expensive misses push the threshold **down**.

### Class imbalance

With 99% negatives, accuracy is nearly useless. Options: use recall, precision or AUC. Give the rare class more weight in the cost. Or resample: **undersampling** the big class throws away data, and **oversampling** the small class copies points and costs more time. Resample only the training part, never the test part.`,
read:['Course book, chapter 16','<a href="https://mlu-explain.github.io/roc-auc/">MLU-Explain: ROC and AUC</a>','<a href="https://mlu-explain.github.io/precision-recall/">MLU-Explain: Precision and recall</a>'],
worked:[{q:r`**ROC by hand.** Scores: 0.9 (+), 0.8 (−), 0.7 (+), 0.6 (+), 0.4 (−), 0.2 (+), 0.1 (−). Draw the curve and find the AUC.`,s:[r`$P=4$, $N=3$. Up-steps are $\frac14$, right-steps are $\frac13$.`,r`Order: + − + + − + −. Path: up, right, up, up, right, up, right.`,r`Points: $(0,\frac14),(\frac13,\frac14),(\frac13,\frac34),(\frac23,\frac34),(\frac23,1),(1,1)$.`,r`Area = each right-step times the height there: $\frac13\left(\frac14+\frac34+1\right)=\frac23$.`,r`Check by pairs: negative 0.8 is beaten by 1 positive, 0.4 by 3, and 0.1 by 4. Together 8 of 12 pairs $=\frac23$.`]},
{q:r`**Counts.** 200 patients, 40 sick. The test says "sick" for 50, and 30 of these are really sick. Find accuracy, precision, recall, FPR.`,s:[r`TP = 30. FP = 50 − 30 = 20. FN = 40 − 30 = 10. TN = 160 − 20 = 140.`,r`Accuracy $170/200=0.85$. Precision $30/50=0.6$. Recall $30/40=0.75$. FPR $20/160=0.125$.`,r`Compare: always saying "healthy" has accuracy $160/200=0.80$. So 0.85 is less impressive than it sounds.`]}],
py:`from sklearn.metrics import roc_auc_score, confusion_matrix
y = [1, 0, 1, 1, 0, 1, 0]; s = [.9, .8, .7, .6, .4, .2, .1]
print(roc_auc_score(y, s))
print(confusion_matrix(y, [v > .5 for v in s]))   # rows = truth`,
explain:[['Why does moving the threshold not change the AUC?',r`The ROC curve already contains every threshold. Moving it only moves you to another point on the same curve.`],['Explain AUC = 0.8 to a doctor.',r`Take one sick and one healthy patient at random. In 80% of such pairs the test gives the sick one the higher score.`],['The highest scores all belong to negatives, then everything else is mixed. How does the ROC start?',r`It goes right along the bottom first, because each of these negatives is a false alarm and no positive has been found yet. Then it climbs.`]],
quiz:[
{k:'x',q:r`Which pair of score densities gives this ROC curve? (Blue = negatives, orange = positives.)

@fig {"x":[0,1],"y":[0,1],"h":230,"dx":0.5,"dy":0.5,"path":[[[[0,0],[0,0.5],[0.5,0.5],[0.5,1],[1,1]],"s3"]]}`,o:[[r`From high to low score: half of the positives, half of the negatives, the other positives, the other negatives

@fig {"x":[0,8],"y":[0,0.7],"h":100,"noy":1,"area":[["(x>0&&x<1.6)||(x>4&&x<5.6)?0.5:0",0,8,"f1"],["(x>2&&x<3.6)||(x>6&&x<7.6)?0.5:0",0,8,"f2"]]}`,r`Up ½, right ½, up ½, right ½. Read the densities from the right side, because high scores come first.`],[r`All positives above all negatives

@fig {"x":[0,8],"y":[0,0.7],"h":100,"noy":1,"area":[["(x>0&&x<1.6)||(x>2&&x<3.6)?0.5:0",0,8,"f1"],["(x>4&&x<5.6)||(x>6&&x<7.6)?0.5:0",0,8,"f2"]]}`,r`This would go straight up to 1, then right. AUC 1.`],[r`Negatives on top, then positives, negatives, positives

@fig {"x":[0,8],"y":[0,0.7],"h":100,"noy":1,"area":[["(x>2&&x<3.6)||(x>6&&x<7.6)?0.5:0",0,8,"f1"],["(x>0&&x<1.6)||(x>4&&x<5.6)?0.5:0",0,8,"f2"]]}`,r`This starts to the right: the first alarms are false. It is the mirrored staircase below the diagonal.`],[r`Positives at both ends, negatives in the middle

@fig {"x":[0,8],"y":[0,0.7],"h":100,"noy":1,"area":[["(x>2&&x<3.6)||(x>4&&x<5.6)?0.5:0",0,8,"f1"],["(x>0&&x<1.6)||(x>6&&x<7.6)?0.5:0",0,8,"f2"]]}`,r`This goes up ½, right 1, up ½.`]]},
{q:r`TP = 18, FN = 2, FP = 12, TN = 68. What are recall and precision?`,o:[['0.9 and 0.6',r`18/20 and 18/30.`],['0.6 and 0.9',r`Swapped. Recall divides by the real positives.`],['0.9 and 0.15',r`12/80 is the FPR.`],['0.86 and 0.6',r`0.86 is the accuracy.`]]},
{k:'x',q:r`Scores of positives: 5, 3. Scores of negatives: 4, 3, 1. What is the AUC?`,o:[['0.75',r`5 beats all 3. The 3 loses to 4, ties with 3 (½), beats 1. (3 + 1.5)/6.`],['0.67',r`The tie was counted as a loss. It counts ½.`],['0.83',r`The tie was counted as a win.`],['0.5',r`Count the six pairs one by one.`]]},
{k:'t',q:r`A missed disease costs 9 times as much as a false alarm. Which rule has the lowest expected cost?`,o:[['Say "sick" when p > 0.1',r`1/(1 + 9). Better nine false alarms than one miss.`],['Say "sick" when p > 0.9',r`This is for the opposite prices.`],['Say "sick" when p > 0.5',r`This is for equal prices.`],['Say "sick" always',r`For someone with p = 0.01, the alarm costs 0.99 and silence costs 0.09.`]]},
{k:'t',q:r`Which statement about ROC curves is correct?`,o:[['Replacing every score s by s³ (scores positive) leaves the curve unchanged',r`The order stays, and only the order matters.`],['A higher threshold moves you up and to the right',r`Fewer alarms: down and to the left.`],['A classifier with AUC 0.2 is useless',r`Turn its answers around, and it has AUC 0.8.`],['If the curve of A is above B at one point, then A has the larger AUC',r`Curves can cross. The area counts the whole range.`]]},
{k:'x',q:r`You have 990 negatives and 10 positives. A model finds 8 of the positives and has FPR 0.1. What is its precision, roughly?`,o:[['0.07',r`FP = 99, TP = 8. 8/107. When positives are rare, even a small FPR makes most alarms false.`],['0.8',r`That is the recall.`],['0.9',r`That is 1 − FPR.`],['0.5',r`Count the false alarms: 10% of 990 is 99, not 8.`]]}],
cards:[['Recall and precision: what is in the bottom?','Recall: real positives. Precision: our alarms'],['ROC axes','x: FPR, y: TPR'],['AUC in words','Chance that a random positive scores above a random negative'],['ROC by hand','Sort by score, highest first: + goes up 1/P, − goes right 1/N'],['A miss is much more expensive than a false alarm','Lower the threshold'],['AUC 0.2?','Turn the answers around: 0.8']],
sum:['Look at the bottoms: true group or our alarms.','ROC: up for positives, right for negatives, highest score first.','AUC counts pairs. Only order matters.','Threshold = C_FP/(C_FP + C_FN).','Imbalance: do not trust accuracy.']}];
