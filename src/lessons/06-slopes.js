const r=String.raw;
module.exports=[{id:'b6',part:0,min:15,title:'Slopes, gradients and walking downhill',tag:'How a computer finds the best numbers',
why:r`"Training a model" sounds mysterious. It is this: write down a number that says how *wrong* the model is, then change the weights a little so that the number gets smaller. Again and again. To know which way is smaller, you need the slope. That is all the calculus this course asks of you.`,
can:['say what a derivative and a gradient tell you','do gradient descent steps by hand','explain what a too large and a too small step does'],
watch:[{v:'sDv4f4s2SB8',t:'Gradient descent, step-by-step',by:'StatQuest',look:'the steps get smaller by themselves near the bottom, because the slope gets smaller.'}],
learn:r`### The slope

The derivative $f'(x)$ is the steepness at one spot: "if I move a tiny bit to the right, how fast does $f$ go up?"

- $f'>0$: going right goes up.
- $f'<0$: going right goes down.
- $f'=0$: flat. The bottom of a valley, the top of a hill, or a flat spot.

You need only a few: $(x^2)'=2x$, $(ax+b)'=a$, $\left((x-3)^2\right)'=2(x-3)$.

### Many weights: the gradient

With two weights, there is one slope for each. Put them in a vector: $\nabla E=\left(\frac{\partial E}{\partial w_1},\frac{\partial E}{\partial w_2}\right)$. This arrow points in the direction where $E$ goes **up** fastest. So we go the opposite way.

### Gradient descent

$$w\leftarrow w-\eta\,\nabla E(w)$$

In words: new weight = old weight minus (step size times slope). $\eta$ ("eta") is the **learning rate**, a small number that you choose.

The minus sign does the thinking. If the slope is positive, the valley is to the left, and the minus takes you left. If it is negative, the minus takes you right.

@w descent
@try Take steps with η = 0.1. Then start again with η = 0.9, then 1.02. What happens, and why?

What you saw:

- **Small η**: safe, but slow.
- **Large η**: jumps over the valley to the other side, and back again.
- **Too large η**: every jump lands higher than before. It explodes.

### A valley is not always *the* valley

$(w-3)^2$ has one bottom, so every start ends there. A function with only one bowl like this is called **convex**. A bumpy function has several valleys, and gradient descent stops in the one it happens to roll into. That is a **local minimum**. Remember this difference: linear and logistic regression are bowls, neural networks are mountains.`,
read:['<a href="https://www.3blue1brown.com/lessons/gradient-descent/">3Blue1Brown: Gradient descent, as text</a>'],
worked:[{q:r`**Two steps on $E(w)=w^2$**, start $w=4$, $\eta=0.25$.`,s:[r`Slope: $E'(w)=2w=8$.`,r`Step: $w=4-0.25\cdot8=2$.`,r`Slope now: $2\cdot2=4$. Step: $w=2-0.25\cdot4=1$.`,r`Each step halves $w$. It gets closer and closer to 0 with smaller and smaller steps, and $\eta$ never changed.`]},
{q:r`**Two weights.** $E(w_1,w_2)=w_1^2+3w_2^2$ at $(1,1)$. Which way do we go, with $\eta=0.1$?`,s:[r`Slopes: $2w_1=2$ and $6w_2=6$. Gradient $(2,6)$.`,r`Go the opposite way: $(1,1)-0.1\cdot(2,6)=(0.8,0.4)$.`,r`$E$ went from 4 to $0.64+0.48=1.12$. The step was longer in the steep direction.`]}],
py:`w = 4.0
for step in range(5):
    w = w - 0.25 * 2 * w      # slope of w**2 is 2w
    print(step + 1, w)`,
explain:[['Why is there a minus in w − η∇E?',r`The gradient points uphill. We want the error to go down, so we take the opposite direction.`],['Why do the steps get smaller near the bottom, although η stays the same?',r`A step is $\eta$ times the slope. Near the bottom the slope is close to 0, so the step is small too.`]],
quiz:[
{q:r`$E(w)=(w-5)^2$, $w=2$, $\eta=0.1$. Where is $w$ after one step?`,o:[['2.6',r`Slope 2(2 − 5) = −6. New w = 2 + 0.6.`],['1.4',r`This went uphill. Minus times a negative slope is plus.`],['2.9',r`This used E = 9 instead of the slope: 0.1·9.`],['5',r`One step does not jump to the bottom. That would need η = 0.5 here.`]]},
{k:'x',q:r`On $E(w)=w^2$, gradient descent goes $w=1,\,-1,\,1,\,-1,\dots$ What is $\eta$?`,o:[['1',r`Next = w − η·2w = (1 − 2η)w. To get −w, 1 − 2η must be −1.`],['0.5',r`Then it jumps to 0 in one step.`],['2',r`Then 1 − 4 = −3: it goes 1, −3, 9 and explodes.`],['−1',r`A negative learning rate climbs: 1, 3, 9.`]]},
{k:'t',q:r`Gradient descent has stopped at a point where the gradient is zero. Which statement is always correct?`,o:[['It would stay there, whatever the learning rate',r`The step is η times 0.`],['It has found the lowest point of E',r`Only if E is a single bowl. It could be a local minimum.`],['A smaller learning rate would find a lower point from here',r`Any η times zero is still zero.`],['The error there is zero',r`Flat does not mean zero error. The best model can still be wrong sometimes.`]]}],
cards:[['Gradient descent update',r`$w\leftarrow w-\eta\nabla E(w)$`],['The gradient points ...','uphill, in the steepest direction'],['η too large','It jumps over the valley, or explodes'],['Convex means','one bowl: every local minimum is the global minimum']],
sum:['Slope says which way is up. Go the other way.','Step = learning rate × slope.','Zero slope: it stops, at the lowest point or in a local valley.']}];
