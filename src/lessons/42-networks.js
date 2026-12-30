const r=String.raw;
module.exports=[{id:'t13',part:4,min:45,title:'Neural networks: the forward pass',tag:'Bent lines, added together',need:['t6','b4','b5'],
why:r`A linear model can only draw flat surfaces. The world is not flat. A neural network takes a few linear models, **bends** each one, and adds them up. With enough bent pieces it can follow almost any shape. There is no magic in it: you can compute one by hand in three minutes, and after this stop you will.`,
can:['compute the output of a small network by hand','count parameters','say what each activation does, and choose the output activation','match a network to its picture'],
watch:[{v:'CqOfi41LfDw',t:'The essential main ideas of neural networks',by:'StatQuest',look:'how two bent curves are stretched, flipped and added to make a new shape.'},{v:'68BZ5f7P94E',t:'ReLU in action',by:'StatQuest',look:'the kinks.'},{v:'aircAruvnKk',t:'But what is a neural network?',by:'3Blue1Brown',opt:1,look:'a neuron is just a thing that holds a number.'}],
learn:r`### One hidden unit

$$h=\text{act}\,(b+w_1x_1+w_2x_2)$$

A weighted sum, then a bend. If the bend is a sigmoid, one unit *is* logistic regression.

### The network

$$f(x)=\text{out}\Big(w^{(2)}_0+\sum_{j}w^{(2)}_j\,h_j\Big),\qquad h_j=\text{act}\big(\tilde x^\top w^{(1)}_j\big)$$

- Layer 1: each hidden unit $j$ has its own bias and weights, and makes one number $h_j$.
- Layer 2: a weighted sum of these numbers, plus an output bias, through the output activation.

The little (1) and (2) are layer numbers, not powers.

@w net
@try Make a tent: up, then down. (Two ReLUs with kinks at different places, the second one with a negative output weight.) Then switch to "linear" and move everything: can you get any kink at all?

### Which bends?

| activation | output | shape of the network |
|---|---|---|
| linear | any | only a straight line or flat plane |
| ReLU | 0 and up | straight pieces with kinks |
| tanh | −1 to 1 | smooth, and flat far away |
| sigmoid | 0 to 1 | smooth, and flat far away |

**If all hidden units are linear, the whole network is linear regression**, however many layers it has: a weighted sum of weighted sums is a weighted sum.

### The output activation follows the target

- any number: **linear** (identity)
- a yes/no probability: **sigmoid**
- one of K classes: **softmax**, with K outputs
- a number that cannot be negative: ReLU is possible

A wrong choice shows. With a sigmoid output, the network can never predict 7. With ReLU, never −2.

### Count the parameters

Every unit has one weight per input, plus one bias. With $M$ inputs, $H$ hidden units and $K$ outputs:

$$(M+1)\,H+(H+1)\,K$$

The activation has no parameters.

### Reading a picture of a ReLU network

1. Each hidden ReLU has a **kink line** where its inside is 0. On one side it is dead (0), and on the other it is alive (a slope).
2. Find a region where all units are dead: the output is just the output bias there. Flat.
3. Compute one easy point in each other region, and compare with the picture.

Three points are normally enough. Never try to imagine the whole surface.

### Swapping changes nothing

Exchange hidden units 1 and 2 *together with all their weights*, and the function is the same: the sum has another order. So many different weight sets give the same network. And do not try to read meaning into a single weight, as you do in linear regression.

### More layers

"Deep" means that the output of one layer is the input of the next. Compute layer by layer, left to right. The recipe never changes: *weighted sum, bend, next*.`,
read:['Course book, chapter 15.1 and 15.3','<a href="https://mlu-explain.github.io/neural-networks/">MLU-Explain: Neural networks</a>'],
worked:[{q:r`**Forward pass.** $x=(2,-1)$. ReLU hidden units, linear output.
Unit 1: bias 1, weights $(1,2)$. Unit 2: bias 0, weights $(-1,1)$. Unit 3: bias −1, weights $(2,0)$.
Output: bias 3, weights $(4,5,-1)$.`,s:[r`Unit 1: $1+2-2=1$. ReLU: 1.`,r`Unit 2: $0-2-1=-3$. ReLU: 0. Its output weight 5 plays no role here.`,r`Unit 3: $-1+4+0=3$. ReLU: 3.`,r`Output: $3+4\cdot1+5\cdot0-1\cdot3=4$.`]},
{q:r`**Picture from weights.** One input. $f(x)=1+2\,\text{ReLU}(x)-2\,\text{ReLU}(x-1)$. Sketch it.`,s:[r`Kinks where the insides are 0: $x=0$ and $x=1$.`,r`Left of 0: both dead. $f=1$, flat.`,r`Between 0 and 1: only the first is alive: $f=1+2x$, rising to 3.`,r`Right of 1: $1+2x-2(x-1)=3$. Flat again.`,r`A ramp: flat, up, flat. Two such ramps make a bump, and many bumps can make any curve.`]},
{q:r`**Count.** 8 inputs, a first hidden layer with 10 units, a second with 5, and softmax over 3 classes.`,s:[r`Layer 1: $(8+1)\cdot10=90$.`,r`Layer 2: $(10+1)\cdot5=55$.`,r`Output: $(5+1)\cdot3=18$. Total 163.`]}],
py:`import numpy as np
relu = lambda z: np.maximum(0, z)
x = np.array([2, -1])
W1 = np.array([[1, 2], [-1, 1], [2, 0]]); b1 = np.array([1, 0, -1])
w2 = np.array([4, 5, -1]); b2 = 3
print(b2 + w2 @ relu(b1 + W1 @ x))`,
explain:[['Why does a network with only linear units gain nothing from having many layers?',r`Each layer makes weighted sums. A weighted sum of weighted sums can be written as one single weighted sum. So the whole thing equals one linear model. The bend between the layers is what adds power.`],['How would you choose the output activation for "minutes of delay, which may be negative"?',r`Linear. The target can be any number, negative too. Sigmoid would force it between 0 and 1, and ReLU would forbid early trains.`],['What does a ReLU unit do on its two sides?',r`On one side of its kink it gives 0 and does not influence the output at all. On the other it is a straight slope. So each unit adds a bend to one half of the space.`]],
quiz:[
{q:r`$x=(1,3)$. ReLU units: $h_1$ with bias 2, weights $(-1,-1)$; $h_2$ with bias −1, weights $(1,1)$. Output: bias 0, weights $(10,2)$, linear. What is $f$?`,o:[['6',r`h₁: 2 − 4 = −2 → 0. h₂: −1 + 4 = 3. Output 2·3.`],['−14',r`The ReLU was forgotten on h₁.`],['26',r`h₁ became +2. A negative input to ReLU gives 0, not its size.`],['8',r`The bias of h₂ is −1, so h₂ = 3, not 4.`]]},
{k:'x',q:r`Which network made this curve? (ReLU hidden units, linear output)

@fig {"x":[-4,4],"y":[-1,4],"h":190,"dx":1,"dy":1,"fn":[["3-Math.max(0,x+1)-Math.max(0,-x-1)"]]}`,o:[[r`$3-\text{ReLU}(x+1)-\text{ReLU}(-x-1)$`,r`Peak 3 at x = −1. To each side exactly one unit is alive and pulls down with slope 1.`],[r`$3-\text{ReLU}(x-1)-\text{ReLU}(-x+1)$`,r`Its peak is at x = +1.`],[r`$\text{ReLU}(x+1)+\text{ReLU}(-x-1)$`,r`This is a V with its lowest point 0 at −1.`],[r`$3-\text{ReLU}(x+1)$`,r`This would be flat to the left of −1.`]]},
{k:'x',q:r`A network with one input has this output: smooth, close to 5 for very negative $x$, and close to −1 for very large $x$. Which network can do it?`,o:[['tanh hidden units, linear output',r`tanh becomes flat far away, and the linear output can stretch and shift it to any level.`],['ReLU hidden units, linear output',r`Straight pieces have kinks, so they are not smooth.`],['linear hidden units, linear output',r`Only a straight line.`],['tanh hidden units, sigmoid output',r`The output would stay between 0 and 1.`]]},
{k:'t',q:r`Which statement about neural networks is correct?`,o:[['Exchanging two hidden units with all their weights gives the same function',r`The output is a sum over the hidden units, and the order does not matter.`],['More layers of linear units can model curves',r`Linear of linear is linear.`],['The number of parameters depends on the activation function',r`Only on the number of units and connections.`],['A ReLU network with linear output is smooth everywhere',r`It has kinks.`]]},
{q:r`6 inputs, one hidden layer, one output, biases everywhere, 57 parameters. How many hidden units?`,o:[['7',r`7H + H + 1 = 57, so 8H = 56.`],['8',r`8·8 + 1 = 65.`],['9',r`Without biases you would have 7H, but they are included.`],['6',r`8·6 + 1 = 49.`]]},
{k:'x',q:r`The targets are between −50 and 200. After training, the residual $y-\hat y$ equals exactly $y$ for all points with $y<0$. Which output activation was used?`,o:[['ReLU',r`It cannot go below 0. It gives 0 for these points, so the residual is y itself.`],['Linear',r`It could predict negative values.`],['tanh',r`It would also fail for all large positive targets, since it never passes 1.`],['Sigmoid',r`Same: it is stuck between 0 and 1, so large targets fail too.`]]},
{k:'x',q:r`$f(x_1,x_2)=2-\text{ReLU}(x_1)-\text{ReLU}(x_2)$. In which part of the plane is $f$ constant?`,o:[['Where x₁ < 0 and x₂ < 0',r`Both units are dead there, so f = 2.`],['Where x₁ > 0 and x₂ > 0',r`Both are alive: f = 2 − x₁ − x₂.`],['Nowhere',r`Dead ReLUs always make a flat part when all are dead together.`],['Where x₁ + x₂ < 0',r`At (3, −5) the sum is negative, but the first unit is alive.`]]}],
cards:[['One hidden unit','weighted sum plus bias, then a bend'],['Parameters: M inputs, H hidden, K outputs','(M+1)H + (H+1)K'],['All activations linear','The whole network is linear regression'],['Output activation: any number / yes-no / K classes','linear / sigmoid / softmax'],['ReLU against tanh, far from the centre','ReLU keeps its slope, tanh goes flat'],['Where all ReLUs are dead, the output is','the output bias (through the output activation)']],
sum:['Weighted sum, bend, next layer.','ReLU: pieces and kinks. tanh and sigmoid: smooth, flat far away.','Picture: find the kinks and the dead region, then test one point per region.','(M+1)H + (H+1)K.']}];
