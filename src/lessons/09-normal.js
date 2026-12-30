const r=String.raw;
module.exports=[{id:'b9',part:0,min:20,title:'The normal curve and densities',tag:'Height is not probability. Area is.',
why:r`The bell curve returns in naive Bayes, linear regression, Gaussian mixtures, kernel density and t-SNE. Each time you need the same three facts: where the top is, how high it is, and how fast it falls. Learn to read them from a picture and you will not need a calculator.`,
can:['explain what a density is and why it can be larger than 1','find the peak height and the height at 1, 2 and 3 σ','read μ and σ from a picture'],
watch:[{v:'rzFX5NWojp0',t:'The normal distribution, clearly explained',by:'StatQuest',look:'the width decides the height, because the area must stay 1.'}],
learn:r`### Density

What is the chance that a person is *exactly* 180.0000… cm tall? Zero. For continuous numbers, only **ranges** have a probability, and the probability is the **area** under the density curve over that range.

- The total area is 1.
- The height is never negative, **but it can be larger than 1** if the curve is narrow.

### The bell

$$\mathcal N(x\mid\mu,\sigma^2)=\frac{1}{\sigma\sqrt{2\pi}}\;e^{-\frac{(x-\mu)^2}{2\sigma^2}}$$

Read it in two parts. The part in front is the **height at the top**. Since $1/\sqrt{2\pi}\approx0.4$, the peak is

$$\text{peak}\approx\frac{0.4}{\sigma}$$

Twice as wide means half as high. The second part says **how much is left of the peak** when you walk away from the centre. It only depends on how many $\sigma$ you walked:

| distance from μ | share of the peak left |
|---|---|
| 0 | 1 |
| 1σ | 0.61 |
| 2σ | 0.14 |
| 3σ | 0.01 |

@w normal
@try Set σ = 0.5. How high is the top? Then find two different settings that give the same height at x = 1.

### Reading σ from a picture

Find the top. Go down to 0.6 of it. How far have you moved sideways? That is $\sigma$. Or use the height: $\sigma\approx0.4/\text{peak}$.

### Areas worth knowing

Within 1σ: 68%. Within 2σ: 95%. Within 3σ: 99.7%.

### Variance or standard deviation?

Books write $\mathcal N(x\mid\mu,\sigma^2)$: the second number is the **variance**. So $\mathcal N(0,4)$ has $\sigma=2$. Read this slowly every time.

### Likelihood: the same formula, seen from the other side

Fix the curve and ask about $x$: that is a density. Fix the *data* and move the curve: that is a **likelihood**. "Which $\mu$ makes the points I saw most plausible?" This is **maximum likelihood**. For a normal curve the answer is simple: $\mu$ = the mean of the data. For a coin: the share of heads, $m/N$.`,
read:['Course book, chapter 6.1 to 6.3','StatQuest: <a href="https://www.youtube.com/watch?v=pYxNSUDSFH4">Probability is not likelihood</a>'],
worked:[{q:r`**Heights without a calculator.** $\mathcal N(x\mid3,\,4)$ at $x=7$.`,s:[r`Variance 4, so $\sigma=2$.`,r`Peak: $0.4/2=0.2$.`,r`Distance: $(7-3)/2=2$ standard deviations, so 0.14 of the peak is left.`,r`Height $\approx0.2\cdot0.14=0.028$.`]},
{q:r`**Which curve explains the point better?** $x=2$. Curve A: $\mu=0,\sigma=1$. Curve B: $\mu=0,\sigma=2$.`,s:[r`A: peak 0.4, 2σ away: $0.4\cdot0.14=0.056$.`,r`B: peak 0.2, 1σ away: $0.2\cdot0.61=0.122$.`,r`B wins, although its top is lower. For points far out, the wide curve is better. Near the centre, the narrow curve is better.`]}],
explain:[['How can a density be 2 at some place, when a probability is never above 1?',r`A density is not a probability. The area is. A curve that is 2 high but only 0.5 wide has area 1. Very narrow curves must be very high.`],['What happens to the top of the bell when σ becomes 3 times larger, and why?',r`It becomes 3 times lower. The area must stay 1, and the curve is 3 times wider.`]],
quiz:[
{q:r`How high is the top of $\mathcal N(x\mid10,\,0.25)$?`,o:[['About 0.8',r`Variance 0.25 means σ = 0.5. 0.4/0.5 = 0.8.`],['About 1.6',r`This used 0.25 as σ. It is the variance.`],['About 0.1',r`This multiplied by 0.25. Narrow curves are high, not low.`],['About 0.04',r`This divided by μ. The centre has no effect on the height.`]]},
{k:'x',q:r`What are $\mu$ and $\sigma$ of this curve?

@fig {"x":[-4,8],"y":[0,0.25],"h":190,"dy":0.1,"dx":1,"fn":[["N(x,2,2)"]]}`,o:[['μ = 2, σ = 2',r`The top is at 2 with height 0.2 = 0.4/σ, so σ = 2.`],['μ = 2, σ = 4',r`4 is the variance. With σ = 4 the top would be at 0.1.`],['μ = 0.2, σ = 2',r`0.2 is the height of the top, not its place.`],['μ = 2, σ = 1',r`Then the top would be at 0.4.`]]},
{k:'x',q:r`Two curves have the same $\mu$. At $x$, curve A ($\sigma=1$) and curve B ($\sigma=3$) are compared. Which statement is right?`,o:[['Close to μ A is higher, far from μ B is higher',r`A starts 3 times higher, but falls much faster.`],['A is higher everywhere',r`Then its area would be larger than 1.`],['B is higher everywhere, because it is wider',r`Wider means lower in the middle.`],['They have the same height at x = μ',r`The top is 0.4/σ, and σ is different.`]]},
{q:r`You flip a coin 10 times and get 7 heads. What is the maximum likelihood estimate of $p(\text{heads})$?`,o:[['0.7',r`The value that makes the data most plausible is simply 7/10.`],['0.5',r`That is a belief about coins (a prior). Maximum likelihood only looks at the data.`],['0.67',r`(7+1)/(10+2) is what you get by adding two imagined flips, a prior.`],['It is the chance of 7 heads in 10',r`That is the likelihood itself, not the θ that makes it largest.`]]}],
cards:[['Peak of a normal curve','0.4/σ'],['Left of the peak at 1σ, 2σ, 3σ','0.61, 0.14, 0.01'],['N(x | 5, 9): what is σ?','3 (9 is the variance)'],['Can a density be above 1?','Yes. Only the area must be 1'],['Maximum likelihood, in words','Pick the parameters that make the seen data most plausible']],
sum:['Probability = area. Height = density.','Peak 0.4/σ. Then 0.61, 0.14, 0.01 at 1, 2, 3 σ.','Second number in N( , ) is the variance.','Far away the wide curve wins.']}];
