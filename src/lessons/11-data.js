const r=String.raw;
module.exports=[{id:'t1',part:1,min:30,title:'Data, histograms and box plots',tag:'What a dataset is, and what a picture of one column tells you',need:['b1','b10'],
why:r`A model never sees the world. It sees a table. If you misread the table, everything after it is wrong. This stop is about reading: what kind of column is this, what does its histogram say, and which of these can survive a change of units.`,
can:['name the task: classification, regression, clustering, density, representation','name the attribute type of a column','match histograms, box plots and summary numbers to each other, also after standardizing'],
watch:[{v:'Gv9_4yMHFhI',t:'A gentle introduction to machine learning',by:'StatQuest',look:'why the model that fits the training data best is not the winner.'},{v:'qBigTkBLU6g',t:'Histograms, clearly explained',by:'StatQuest',look:'how the bin width changes what you see.'},{v:'fHLhBnmwUM0',t:'Boxplots, clearly explained',by:'StatQuest',opt:1,look:'which part of the box holds half of the data.'}],
learn:r`### Which job is it?

- **Classification**: there is an answer column, and it is a category (spam or not).
- **Regression**: the answer column is a number (price).
- **Clustering**: no answer column. Find groups.
- **Density estimation, anomaly detection**: where is data common, and which points are odd?
- **Representation learning**: find a shorter description of each point.

The first two are **supervised** (answers are given), and the others are **unsupervised**. Ask only one question: "is there an answer column, and is it a number or a category?"

### What kind of column is it?

Climb this ladder. At each step you may do one thing more.

| type | what makes sense | example |
|---|---|---|
| nominal | equal or not | blood type, postcode |
| ordinal | also order | small, medium, large |
| interval | also differences | temperature in °C, year |
| ratio | also "twice as much" (a true zero) | weight, count, kelvin |

Each step includes the ones before it, so a ratio column is also interval. The test for ratio: "does zero mean *nothing there*?" 0 kg is no weight. 0 °C is not "no temperature", so 20 °C is not twice as warm as 10 °C.

**Discrete or continuous** is a separate question. A count is discrete and ratio.

### Categories must become numbers

"Red, green, blue" as 1, 2, 3 would claim that blue is further from red than green is. That is nonsense. **One-out-of-K coding** gives each category its own 0/1 column: red = (1,0,0), green = (0,1,0), blue = (0,0,1). Now all are equally far apart.

### Trouble in the table

**Noise**: small random errors. **Outlier**: a point far from the rest. It may be a mistake or the most interesting person in the data. **Missing values**: remove the row, or fill in a guess such as the median. Never fill in 0 without thinking.

### Reading a histogram

Cut the axis in bins, and count. Look for four things: where is the top (the **mode**), how many tops, which side has the long tail, and are there gaps?

The tail gives the name: **right-skewed** has its long tail to the right. Then the few huge values pull the mean to the right: mode < median < mean.

@w stdhist
@try Pick "right tail". Change stretch and shift. The blue picture changes, and the orange one never does. Now pick "left tail" and compare the orange pictures only.

> When columns are standardized, centre and width are useless clues: they are 0 and 1 for everybody. Use the **shape**: which side the tail is on, where the top sits compared with 0, the number of tops, and how far the extremes reach.

A right-skewed column, standardized: the top is **left** of 0 (many ordinary small values), and the tail reaches +3 or +4. On the left side it stops early, maybe at −1.

### Box plots

Sort the data. The **25th percentile** has a quarter of the data below it. The box goes from the 25th to the 75th percentile, so it holds the middle half, and the line inside is the median. The whiskers reach the last point within 1.5 box lengths, and points beyond are drawn alone.

A box plot shows skew (a long whisker on one side). It hides peaks: a two-peak column and a flat one can have the same box. And two box plots side by side never tell you whether the columns are *correlated*, because the pairing of the rows is lost.

### Two columns

A **scatter plot** shows pairs. A **scatter plot matrix** shows all pairs. Remember: the marginal shape (what you see if you squash the cloud onto one axis) is the histogram of that column.`,
read:['Course book, chapters 1.2, 2 and 7'],
worked:[{q:r`**From numbers to shape.** A column has mean 40, median 25, 25th percentile 15, 75th percentile 45. What does the histogram look like, and where is the top after standardizing?`,s:[r`Mean far above median: a few very large values pull it up. Right-skewed.`,r`The distances agree: the median is 10 above the lower box edge, but 20 below the upper one. The right side is stretched.`,r`The top is on the left, probably near 20, below the mean.`,r`Standardized: the mean becomes 0, so the top is at a negative number, and the long tail reaches far into the positive side.`]},
{q:r`**What survives?** You standardize a column. Which of these change: median, skew, the share of points above the mean, the correlation with another column, the range?`,s:[r`Median: changes, it moves and shrinks like every point.`,r`Skew: does not change. Shape is kept.`,r`Share above the mean: does not change. The order is kept, and the mean moves along.`,r`Correlation: does not change. It never had units.`,r`Range: changes. It is divided by $s$.`]}],
explain:[['Why does a long right tail put the top of a standardized histogram on the negative side?',r`The mean is the balance point. A few points far to the right pull it away from the crowd. Standardizing puts the mean at 0, so the crowd ends up a little to the left of 0.`],['Why is coding colours as 1, 2, 3 a mistake for a model that uses distances?',r`It invents an order and unequal distances. The model would believe that red and blue are twice as different as red and green. With one-out-of-K coding every pair is equally far apart.`]],
quiz:[
{k:'x',q:r`This is a **standardized** column. Which description fits the original?

@fig {"x":[-4,4],"y":[0,1.08],"h":170,"noy":1,"hist":"1+Math.log(x()+1e-9)","bins":32}`,o:[['Ages in a home for old people: most are around 85, a few are only 50',r`The crowd is on the high side and a few low values make a long left tail.`],['Incomes: most are ordinary, a few are huge',r`That has a long right tail, and its top is left of 0.`],['Heights of adults of one sex',r`That is close to a symmetric bell.`],['The last digit of phone numbers',r`That is flat, with all digits equally common.`]]},
{k:'t',q:r`Which statement about attribute types is correct?`,o:[['The number of children in a family is discrete and ratio',r`It is a count (discrete), and 0 means none, so "twice as many" makes sense.`],['A year such as 2027 is ratio, because it is a number',r`Year 0 is not "no time". Differences make sense, but doubling does not. It is interval.`],['A postcode is interval, because you can subtract postcodes',r`You can, but the result means nothing. It is only a name: nominal.`],['Exam grades "low, middle, high" are nominal',r`They have an order, so they are ordinal.`]]},
{k:'x',q:r`Two columns have exactly the same box plot. What can you be sure of?`,o:[['Half of the points lie between the same two values in both columns',r`The box is the 25th to the 75th percentile, so it holds the middle half.`],['The histograms look the same',r`A box plot hides peaks and gaps.`],['The columns are strongly correlated',r`Correlation is about pairs. A box plot forgets which values belong together.`],['The means are equal',r`The line shows the median. The mean is usually not drawn.`]]},
{k:'x',q:r`Columns A and B are standardized. A has its top at −0.6, and its largest value is 4.1. B has its top at 0, and its largest value is 2.2. Which is true?`,o:[['In the original data, A had mean above median',r`Top left of the mean and a far right end: right-skewed, so the mean is pulled up.`],['A had the larger standard deviation originally',r`Standardizing deletes that information.`],['B had the smaller mean originally',r`This is deleted too.`],['A has more points than B',r`Nothing here tells you about N.`]]},
{q:r`A dataset has photos of leaves and, for each photo, the name of the tree. You want a program that names the tree for a new photo. Which task?`,o:[['Classification',r`There is an answer column, and it is a category.`],['Clustering',r`Clustering is for data without answers. Here the names are given.`],['Regression',r`The answer is a name, not a number.`],['Anomaly detection',r`You are not looking for odd photos.`]]},
{k:'t',q:r`You replace each missing income with the mean income of the others. Which statement is correct?`,o:[['The mean of the column stays the same, and its variance gets smaller',r`The new points sit exactly at the mean, so they add no distance, but N grows.`],['Both the mean and the variance stay the same',r`Points with distance 0 pull the average squared distance down.`],['The variance gets larger, because there are more points',r`More points at the centre make the spread smaller.`],['The mean moves towards 0',r`Only filling in 0 would do that.`]]}],
cards:[['Four attribute types in order','nominal, ordinal, interval, ratio'],['Test for ratio','Does zero mean "nothing there"?'],['Right-skewed: order of mode, median, mean','mode < median < mean'],['Right-skewed and standardized: where is the top?','Left of 0'],['What is inside the box of a box plot?','The middle half of the data (25th to 75th percentile)']],
sum:['Answer column? Number: regression. Category: classification. None: unsupervised.','Tail to the right pulls the mean to the right.','For standardized columns, use only shape: tail side, top against 0, number of tops, how far the ends reach.','Box plots hide peaks and say nothing about correlation.']}];
