const r=String.raw;
module.exports=[{id:'t8',part:3,min:40,title:'Overfitting and cross-validation',tag:'Never grade a student on the questions they practised',need:['t2','t7'],
why:r`A student who has memorized the answers gets 100% on the practice test, and fails the real one. Models do the same. So we always ask: **how good is it on data it has never seen?** Cross-validation is the honest way to answer, and to choose between models without fooling yourself.`,
can:['tell apart training error, test error and generalization error','do hold-out, K-fold, leave-one-out and two-level cross-validation','count how many models are trained','say which error you may report, and why'],
watch:[{v:'fSytzGwwBVw',t:'Machine learning fundamentals: cross validation',by:'StatQuest',look:'each block gets one turn as the test block.'},{v:'37NIM3RSMz4',t:'A gentle introduction to nested cross-validation',by:'Ploomber',look:'the inner loop chooses, the outer loop judges.'}],
learn:r`### Three errors

- **Training error**: on the data used for fitting. Goes down when the model gets more flexible, always.
- **Test error**: on data that was kept away. Goes down first, then up again.
- **Generalization error**: the average error on *all* future data. We can never compute it. The test error is our estimate.

When the training error keeps falling while the test error rises, the model learns the noise: **overfitting**. When both are high, it is too simple: **underfitting**.

### Three ways to keep data away

**Hold-out.** Split once, for example 2/3 for training and 1/3 for testing. Cheap: one model. But the answer depends on the luck of one split, and a third of the data is not used for learning.

**K-fold.** Cut the data in $K$ blocks. Each block is the test set once, and the other $K-1$ blocks train. Average the $K$ errors. $K$ models. Every point is tested exactly once.

**Leave-one-out** (LOO). $K=N$: the test block is one single point. $N$ models. Almost all data is used for training, so the estimate is hardly too pessimistic. But it is expensive, and the training sets are nearly identical, so the estimate can swing more from one dataset to another.

With small $K$, the models train on less data than the final one will, so the error comes out a bit too high (pessimistic), but it is more stable. $K=5$ or $10$ is the usual middle way.

If the blocks have different sizes, weight each error by the size of its test block.

### Choosing a model (one level)

You have $S$ candidates: tree depth 1, 2, 3, … Run K-fold for each, and pick the lowest estimated error. That trains $K\cdot S$ models, plus one more if you train the winner on all the data.

### The trap

You tested 100 candidates and report the error of the best one. That number is **too good**. Among 100 noisy estimates, the lowest is partly the best model and partly the *luckiest* one. The more candidates, the more luck.

So the error that you used for choosing cannot also be the error that you report. You need data that had no part in the choice.

### Two levels

- **Outer loop** ($K_1$ folds): put an outer test block aside. Do not look at it.
- **Inner loop** ($K_2$ folds): on the remaining data, run cross-validation for all $S$ candidates. Pick the winner.
- Train the winner on all the data of the inner part. **Now** test it on the outer block.
- The average of the outer test errors is the number you report.

$$\text{models trained}=K_1\,(K_2\,S+1)$$

@w cv
@try 5 outer folds, 10 inner folds, 4 settings. Say the number before you look. Which part grows fastest?

Different outer folds may pick different winners. That is fine. The two-level error judges the **whole procedure** "choose with cross-validation, then train", not one particular model.

### Leaks

Everything that learns from data belongs inside the training part: the mean and spread for standardizing, PCA directions, chosen features. If you standardize with all the data first, the test block has already whispered to the model.

And never add a penalty such as $\lambda\lVert w\rVert^2$ to a test error. The penalty is a training tool. The test asks only: how wrong are the predictions?`,
read:['Course book, chapter 10','<a href="https://mlu-explain.github.io/cross-validation/">MLU-Explain: Cross-validation</a>','<a href="https://mlu-explain.github.io/train-test-validation/">MLU-Explain: Train, test and validation sets</a>'],
worked:[{q:r`**Two-level by hand.** Three outer folds, equal size. The table shows the inner (validation) errors for models A, B, C, and the outer test errors.

| fold | inner A | inner B | inner C | test A | test B | test C |
|---|---|---|---|---|---|---|
| 1 | 0.20 | **0.15** | 0.30 | 0.18 | 0.22 | 0.25 |
| 2 | **0.10** | 0.12 | 0.20 | 0.16 | 0.10 | 0.21 |
| 3 | 0.25 | **0.20** | 0.22 | 0.20 | 0.25 | 0.19 |

What do you report?`,s:[r`In each row choose with the **inner** errors only. Winners: B, A, B.`,r`Read the **test** error of that winner: fold 1 B: 0.22, fold 2 A: 0.16, fold 3 B: 0.25.`,r`Average: $0.63/3=0.21$.`,r`Do not be tempted by smaller test errors in the same row (0.10 in fold 2). Using them to choose would be the trap again.`]},
{q:r`**Counting with time.** Training one model takes 2 minutes. $K_1=4$, $K_2=5$, and you compare 3 depths and 6 other settings, one at a time (9 candidates in all). How long?`,s:[r`Inner: $5\cdot9=45$ models per outer fold.`,r`Plus 1 for training the winner: 46.`,r`Four outer folds: 184 models, 368 minutes, a bit more than 6 hours.`]}],
py:`from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV, cross_val_score
from sklearn.tree import DecisionTreeClassifier
X, y = load_breast_cancer(return_X_y=True)
inner = GridSearchCV(DecisionTreeClassifier(random_state=0),
                     {"max_depth": [1, 2, 3, 5, 8]}, cv=5)   # chooses
outer = cross_val_score(inner, X, y, cv=5)                  # judges
print("honest accuracy", outer.mean().round(3))`,
explain:[['Why is the error of the chosen model too optimistic in one-level cross-validation?',r`All estimates are a bit noisy. By taking the lowest, we also pick the one that was lucky. So its number is, on average, lower than its true error. Fresh data that had no part in the choice does not have this problem.`],['What does each loop do in two-level cross-validation?',r`The inner loop chooses a model. The outer loop judges how good the choice is, on data that the inner loop has never seen.`],['A friend standardizes the whole dataset and then does 10-fold. What is wrong?',r`The mean and spread include the test blocks. The training has seen a little of the test data. Compute them on the training part of each fold instead.`]],
quiz:[
{q:r`$K_1=5$, $K_2=4$, six values of λ. How many models are trained in two-level cross-validation?`,o:[['125',r`5 · (4 · 6 + 1).`],['120',r`The winner must also be trained once in each outer fold.`],['24',r`That is only one inner loop.`],['121',r`The +1 comes once per outer fold, so 5 times.`]]},
{k:'t',q:r`You compare 200 models with 10-fold cross-validation and pick the best, with estimated error 8%. Which statement is correct?`,o:[['Its true error is probably higher than 8%',r`The lowest of 200 noisy numbers is partly luck.`],['Its true error is 8% on average, because 10-fold is unbiased',r`For one model that you fixed beforehand this is about right. After choosing the minimum it is not.`],['Its true error is probably lower than 8%, because the final model gets more data',r`That effect exists but is small. Choosing among 200 matters more.`],['Using leave-one-out instead would remove the problem',r`The problem is the choice, not the number of folds.`]]},
{k:'x',q:r`Two outer folds with test blocks of 30 and 10 points. In the first, the winner makes 6 errors. In the second, 4. What is the estimated error?`,o:[['0.25',r`10 errors in 40 points. Large blocks count more.`],['0.30',r`(0.2 + 0.4)/2 treats the small block as equally important.`],['0.20',r`That is the first fold only.`],['0.10',r`This divided the errors by 100.`]]},
{k:'x',q:r`The picture shows error against model flexibility. Which curve is which?

@fig {"x":[0,10],"y":[0,1],"h":190,"noy":1,"fn":[["0.85*Math.exp(-0.45*x)+0.05","s1"],["0.7*Math.exp(-0.7*x)+0.22+0.006*x*x","s2"]],"txt":[[8.6,0.15,"P"],[8.6,0.78,"Q"]]}`,o:[['P is training and Q is test. The best flexibility is near 4',r`Training error only falls. Test error turns up again, and its lowest point is where to stop.`],['P is test and Q is training. The best is 10',r`Training error never rises when a model gets more flexible.`],['P is training and Q is test. The best is 10, where training is lowest',r`Low training error at 10 is memorizing.`],['Both are test errors of two folds',r`A test curve that falls for ever is not realistic.`]]},
{k:'t',q:r`Which statement about leave-one-out is correct?`,o:[['It trains on more data per model than 10-fold, but needs N models',r`N − 1 points against about 0.9N.`],['It is unreliable, because only one point is ever tested',r`Each round tests one point, but over all rounds every point is tested once.`],['It is cheaper than 10-fold',r`N models are usually far more than 10.`],['It makes a second level unnecessary',r`If you use it to choose, you still need fresh data to judge.`]]},
{k:'x',q:r`A data set has 1000 rows, but they are photos of 50 people, 20 photos each. You use ordinary random 10-fold to test "recognize the mood". Why is the result misleading?`,o:[['Photos of the same person are in both training and test, so the test is too easy',r`The model can recognize the person. Put all photos of one person in the same fold.`],['1000 rows are too few for 10-fold',r`The number is fine.`],['The classes become unbalanced',r`Random folds keep the balance roughly.`],['The training error will be too high',r`That is not the problem. The test error is too low.`]]},
{k:'t',q:r`Which number should you report as the performance of your method?`,o:[['The average test error of the outer folds',r`Those points had no part in fitting or choosing.`],['The lowest inner error',r`It was used for choosing, so it is optimistic.`],['The test error plus λ‖w‖²',r`The penalty belongs to training only.`],['The lowest test error among the outer folds',r`Picking the best fold is choosing by luck once more.`]]}],
cards:[['Models trained in two-level CV',r`$K_1(K_2S+1)$`],['Inner loop / outer loop','chooses / judges'],['Why is the lowest CV error optimistic?','It is partly the luckiest one'],['Leave-one-out: plus and minus','Uses nearly all data; N models, and can swing more'],['Where do you compute μ and s for standardizing?','On the training part of each fold']],
sum:['Training error always falls with flexibility. Test error turns.','K-fold: every point is tested once.','Choose with inner errors, report outer errors.','Different block sizes: weight them.','Nothing may learn from the test block, not even the mean.']}];
