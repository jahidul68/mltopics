const r=String.raw;
module.exports=[{id:'b7',part:0,min:25,title:'Probability by counting',tag:'Joint, marginal, conditional: three questions to one table',
why:r`Most mistakes with probability are not calculation mistakes. They are *reading* mistakes: mixing up "how many sick people test positive" with "how many positive people are sick". A counting table removes the confusion. Draw it every time.`,
can:['read joint, marginal and conditional probabilities from a table','use the sum rule and the product rule','check whether two things are independent'],
watch:[{v:'_IgyaD7vOOA',t:'Conditional probabilities, clearly explained',by:'StatQuest',look:'the bottom of the fraction changes. That is what "given" does.'}],
learn:r`### One table, three questions

20 students. Did they do the exercises (E), and did they pass (P)?

| | pass | fail | sum |
|---|---|---|---|
| exercises | 9 | 3 | **12** |
| no exercises | 2 | 6 | **8** |
| sum | **11** | **9** | **20** |

- **Joint**, "both": $p(E,P)=9/20$. One cell, divided by everybody.
- **Marginal**, "ignoring the other": $p(P)=11/20$. A sum at the edge, divided by everybody.
- **Conditional**, "among those": $p(P\mid E)=9/12$. One cell, divided by **its row**.

The bar $\mid$ means "given" or "among". What stands after the bar tells you which group you look at, and that group goes in the bottom of the fraction.

Now swap them: $p(E\mid P)=9/11$. A different question with a different answer.

### Two rules carry the whole course

**Sum rule**: to forget about something, add over all its possibilities.
$$p(P)=p(P,E)+p(P,\bar E)=\tfrac{9}{20}+\tfrac{2}{20}$$

**Product rule**: both = first one, then the other given the first.
$$p(P,E)=p(P\mid E)\,p(E)=\tfrac{9}{12}\cdot\tfrac{12}{20}=\tfrac{9}{20}$$

$\bar E$ means "not E", and $p(\bar E)=1-p(E)$. Also inside a condition: $p(\bar P\mid E)=1-p(P\mid E)=3/12$. (Careful: $p(P\mid\bar E)$ is something else. You cannot get it by "1 minus".)

### From a sentence to a formula

"**If** a student does the exercises, the chance of passing is 75%." The *if* part goes **after** the bar: $p(P\mid E)=0.75$.

### Independent

$A$ and $B$ are independent if knowing one tells you nothing about the other: $p(A\mid B)=p(A)$. This is the same as $p(A,B)=p(A)\,p(B)$. In our table $p(P\mid E)=0.75$ but $p(P)=0.55$, so they are **not** independent.

**Conditionally independent** means: independent *once you know* some third thing $C$: $p(A,B\mid C)=p(A\mid C)\,p(B\mid C)$. Shoe size and reading skill are linked in a school. But among children of the same age the link disappears. Naive Bayes is built on this idea.

### Repeated events: the binomial

A coin gives heads with chance $\theta$. In $N$ flips, the chance of exactly $m$ heads is
$$\binom{N}{m}\theta^m(1-\theta)^{N-m}$$
$\binom{N}{m}$ counts in how many orders it can happen. For 2 heads in 3 flips: HHT, HTH, THH, so 3.

### Expected value

The average in the long run: each value times its chance, added up. A game pays 10 kr with chance 0.2 and costs you 1 kr otherwise: $10\cdot0.2-1\cdot0.8=1.2$ kr per game.`,
read:['Course book, chapter 5.1 to 5.4','<a href="https://seeing-theory.brown.edu/">Seeing Theory</a>: moving pictures of chance (Brown University)'],
worked:[{q:r`**Fill the table from percentages.** 40% of mails are spam. 70% of spam contains the word "free". 10% of normal mail does. What share of all mail contains "free"?`,s:[r`Imagine 100 mails: 40 spam, 60 normal.`,r`Spam with "free": 70% of 40 = 28. Normal with "free": 10% of 60 = 6.`,r`Together $34$ of 100: $p(\text{free})=0.34$.`,r`In formulas it is the product rule, then the sum rule: $0.7\cdot0.4+0.1\cdot0.6=0.34$.`]},
{q:r`**Three voters.** Each is right with chance 0.8, independently. What is the chance that the majority is right?`,s:[r`Majority of 3 means 2 or 3 are right.`,r`Exactly 2: 3 orders, $3\cdot0.8^2\cdot0.2=3\cdot0.128=0.384$.`,r`All 3: $0.8^3=0.512$.`,r`Sum: $0.896$. Better than one voter alone. Keep this result: it is the reason ensembles work.`]}],
explain:[['Explain the difference between p(A, B) and p(A | B) with an example of your own.',r`$p(A,B)$: of *everybody*, how many are both A and B? $p(A\mid B)$: of *the B people only*, how many are A? The top of the fraction is the same. The bottom changes from everybody to the B group, so the conditional one is never smaller.`],['How do you test independence with a table?',r`Compare $p(A\mid B)$ with $p(A)$. If they are equal, B gives no information about A. Or check for one cell: joint = product of the two edges.`]],
quiz:[
{q:r`50 people. 20 wear glasses, 30 drink coffee, 15 do both. What is $p(\text{glasses}\mid\text{coffee})$?`,o:[['½',r`Look only at the 30 coffee drinkers. 15 of them wear glasses.`],['¾',r`15/20 is p(coffee | glasses), the other way round.`],['0.3',r`15/50 is the joint probability.`],['0.4',r`20/50 is the marginal p(glasses).`]]},
{k:'x',q:r`$p(A)=0.5$, $p(B)=0.4$, and $p(A\text{ or }B)=0.7$. Are $A$ and $B$ independent?`,o:[['Yes: p(A, B) = 0.2 = 0.5 · 0.4',r`"Or" counts the overlap once: 0.5 + 0.4 − p(A,B) = 0.7, so p(A,B) = 0.2, which equals the product.`],['No: p(A, B) = 0.2, which is not 0',r`Independent does not mean "never together". That would be exclusive, and exclusive events are strongly linked.`],['No: 0.5 + 0.4 is not 0.7',r`The gap 0.2 is the overlap. It must be compared with the product.`],['It cannot be decided',r`The three numbers are enough to find the joint probability.`]]},
{k:'x',q:r`"If the alarm rings, there is a 5% chance that there is no fire." Which formula says this?`,o:[[r`$p(\bar F\mid A)=0.05$`,r`The "if" part, the alarm, goes after the bar. No fire is what we ask about.`],[r`$p(A\mid\bar F)=0.05$`,r`This says: when there is no fire, the alarm rings 5% of the time.`],[r`$p(\bar F,A)=0.05$`,r`This says: 5% of all days have an alarm and no fire.`],[r`$p(F\mid\bar A)=0.95$`,r`This talks about days when the alarm is silent.`]]},
{k:'t',q:r`Which one is always true?`,o:[[r`$p(A\mid B)+p(\bar A\mid B)=1$`,r`Among the B people, everyone is either A or not A.`],[r`$p(A\mid B)+p(A\mid\bar B)=1$`,r`These are two different groups. Both could be 0.9.`],[r`$p(A\mid B)=p(B\mid A)$`,r`Only when p(A) = p(B) (or nobody is both).`],[r`$p(A,B)>p(A)$`,r`"Both" can never be more likely than one of them alone.`]]}],
cards:[['p(A | B): what goes in the bottom?','Only the B group'],['Sum rule','To forget B, add p(A, B) over all values of B'],['Product rule','p(A, B) = p(A | B) p(B)'],['Independent means','p(A, B) = p(A) p(B): knowing B tells nothing about A'],['"If X then the chance of Y is 0.9"','p(Y | X) = 0.9: the "if" goes after the bar']],
sum:['Draw the table with counts.','Joint: cell/all. Marginal: edge/all. Conditional: cell/its own group.','Sum rule and product rule are the only two tools.','"1 minus" works in front of the bar, never behind it.']}];
