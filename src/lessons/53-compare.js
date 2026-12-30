const r=String.raw;
module.exports=[{id:'t17',part:5,min:25,title:'Comparing two groupings: Rand, Jaccard, NMI',tag:'Do these two clusterings say the same thing?',need:['t15','b7'],
why:r`You found 3 groups. The biologist says there are 4 species. How well do they agree? You cannot compare the numbers directly: your group "1" has nothing to do with species "1". The trick is to ask about **pairs**: "are these two together or apart?" That question has an answer in both groupings.`,
can:['compute Rand and Jaccard by listing pairs','do it faster with a counting table','explain what normalized mutual information measures'],
watch:[{v:'-UBChMttQOI',t:'Rand index for clustering validation, part 1',by:'Computing For All',look:'every pair of points is one yes/no question.'}],
learn:r`### Pairs

With $N$ points there are $\frac{N(N-1)}{2}$ pairs. For each pair ask: together in $Z$? together in $Q$?

- $S$: together in both.
- $D$: apart in both.
- the rest: the groupings disagree.

$$\text{Rand}=\frac{S+D}{N(N-1)/2}\qquad\text{Jaccard}=\frac{S}{N(N-1)/2-D}$$

**Rand**: the share of pairs on which they agree. **Jaccard**: ignores the pairs that are apart in both. With many small groups almost every pair is apart in both, so Rand is close to 1 without any real skill. Jaccard is stricter.

@w rand
@try Make Q say the same as Z with other numbers, for example 3, 3, 3, 1, 1. Rand is 1. Then put everybody in one group: what are S and D?

### Faster: the counting table

Make a table $n$: rows are the groups of $Z$, columns the groups of $Q$, and each cell counts how many points are in both. For a cell or a sum with $m$ points there are $\binom m2=\frac{m(m-1)}{2}$ pairs.

- $S$ = pairs inside the cells.
- $P_Z$ = pairs inside the row sums. $P_Q$ = pairs inside the column sums.
- $D$ = all pairs $-P_Z-P_Q+S$.

Why $+S$? Pairs that are together in both were subtracted twice.

### Mutual information

Another view: "if I tell you the group in $Q$, how much do you learn about the group in $Z$?" **Entropy** measures uncertainty: $H=-\sum p\ln p$. It is 0 when everything is in one group, and largest when all groups are equally big.

$$\text{MI}=H(Z)+H(Q)-H(Z,Q)\qquad\text{NMI}=\frac{\text{MI}}{\sqrt{H(Z)\,H(Q)}}$$

NMI is 1 when the groupings are the same up to names, and 0 when they are independent.

All three do not care about the names of the groups. All three are 1 for a perfect match.`,
read:['Course book, chapter 18.4 and 5.5 (information theory)'],
worked:[{q:r`**With a table of pairs.** Points A, B, C, D. $Z=(1,1,2,2)$. $Q=(1,1,1,2)$.`,s:[r`Six pairs.

| pair | Z | Q | same? |
|---|---|---|---|
| AB | tog | tog | yes |
| AC | apart | tog | no |
| AD | apart | apart | yes |
| BC | apart | tog | no |
| BD | apart | apart | yes |
| CD | tog | apart | no |`,r`Rand: 3 yes of 6 = $0.5$.`,r`$S=1$ (AB), $D=2$ (AD, BD). Jaccard: $\frac{1}{6-2}=0.25$.`]},
{q:r`**With the counting table.** $Z$ has groups of 5 and 5. $Q$: the first $Z$ group splits as 4 and 1, the second as 0 and 5.

| | Q1 | Q2 | sum |
|---|---|---|---|
| Z1 | 4 | 1 | 5 |
| Z2 | 0 | 5 | 5 |
| sum | 4 | 6 | 10 |`,s:[r`All pairs: $45$.`,r`$S=\binom42+\binom12+\binom52=6+0+10=16$.`,r`$P_Z=10+10=20$. $P_Q=\binom42+\binom62=6+15=21$.`,r`$D=45-20-21+16=20$.`,r`Rand $=36/45=0.8$. Jaccard $=16/(45-20)=0.64$.`]}],
py:`from sklearn.metrics import rand_score, normalized_mutual_info_score
Z = [1]*5 + [2]*5; Q = [1]*4 + [2]*6
print(rand_score(Z, Q))
print(normalized_mutual_info_score(Z, Q, average_method="geometric"))`,
explain:[['Why do we compare pairs instead of group numbers?',r`The names of groups are arbitrary. "Group 1" in one method can be "group 3" in the other. But "are these two points together?" has a meaning without names.`],['Why can Rand be high although the clustering is poor?',r`With many groups, nearly all pairs are apart in both groupings. They all count as agreement. Jaccard leaves them out.`]],
quiz:[
{q:r`$Z=(1,1,1,2,2)$ and $Q=(1,1,2,2,2)$. What is the Rand index?`,o:[['0.6',r`10 pairs. Together in both: AB, DE, so S = 2. Apart in both: AD, AE, BD, BE, so D = 4. 6/10.`],['0.8',r`Four of five labels look equal, but Rand counts pairs.`],['0.33',r`2/(10 − 4) is Jaccard.`],['0.2',r`Only S was counted. The apart pairs count too.`]]},
{k:'x',q:r`$Z=(1,1,2,2,3)$ and $Q=(5,5,9,9,2)$. What is the Rand index?`,o:[['1',r`Same grouping with other names.`],['0',r`Names do not matter.`],['0.8',r`No pair disagrees.`],['It is not defined, the labels are different',r`Only together or apart counts.`]]},
{k:'x',q:r`$Q$ puts **every** point alone. $Z$ has two groups of 3. What are Rand and Jaccard?`,o:[['0.6 and 0',r`S = 0. Z has 6 together pairs, so D = 15 − 6 = 9. Rand 9/15, Jaccard 0.`],['0 and 0',r`The 9 pairs that are apart in both count for Rand.`],['0.4 and 0',r`6/15 is the share of disagreement.`],['1 and 0',r`The 6 pairs inside the Z groups disagree.`]]},
{k:'t',q:r`Which statement is correct?`,o:[['Jaccard is never larger than Rand',r`Rand = (S + D)/all, Jaccard = S/(all − D). Adding D to top and bottom of a fraction that is at most 1 can only raise it.`],['Rand 0.5 means that the groupings are independent',r`Independent groupings can have a high Rand, when there are many groups.`],['NMI changes when you rename the groups',r`It uses only the sizes of the overlaps.`],['Both groupings must have the same number of groups',r`Pairs work for any numbers.`]]}],
cards:[['S and D','Pairs together in both; pairs apart in both'],['Rand',r`$(S+D)$ / all pairs`],['Jaccard',r`$S$ / (all pairs $-D$)`],['Pairs in a group of m',r`$m(m-1)/2$`],['D from the counting table','all − row pairs − column pairs + S'],['NMI = 1, NMI = 0','same grouping; independent']],
sum:['Ask pairs: together or apart?','Rand: share of agreement. Jaccard: without the pairs apart in both.','Names never matter.','Counting table: pairs in cells, rows, columns.']}];
