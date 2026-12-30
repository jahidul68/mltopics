const r=String.raw;
module.exports=[{id:'t14',part:4,min:30,title:'Training a network',tag:'Backpropagation, valleys, momentum and overfitting',need:['t13','b6'],
why:r`We know how a network computes. But who chooses the hundreds of weights? The same method as before, walking downhill, with two complications: the slope must be passed back through the layers, and the landscape has many valleys. This stop explains what can go wrong, and what every training knob does.`,
can:['explain backpropagation in words','describe the path of gradient descent with different step sizes and with momentum','say why two trainings give two networks','know the tools against overfitting'],
watch:[{v:'IHZwWFHWa-w',t:'Gradient descent, how neural networks learn',by:'3Blue1Brown',look:'the cost is a function of thousands of weights, and we only need its slope.'},{v:'IN2XmBhILt4',t:'Backpropagation, main ideas',by:'StatQuest',look:'the chain rule: how much does the error change if this one weight changes?'},{v:'vMh0zPT0tLI',t:'Stochastic gradient descent, clearly explained',by:'StatQuest',opt:1,look:'why using a few points per step is enough.'}],
learn:r`### The cost

Regression: average squared error. Two classes: cross-entropy. K classes: cross-entropy with softmax. As before: *minus the log of the likelihood*.

### Backpropagation

For each weight we need: "if I raise you a little, how does the error change?" The **chain rule** answers it by multiplying the effects along the way: weight → hidden value → output → error.

Backpropagation starts at the error and works backwards, layer by layer. It re-uses what it computed for the later layers, so one pass gives *all* slopes. It only **computes** the gradient. The step itself is gradient descent.

One detail with ReLU: a dead unit has slope 0. For a point where the unit is dead, its weights get no push.

### The landscape

For linear and logistic regression, the cost is one bowl. For a network it is not: there are many valleys (**local minima**) and flat places. So

- the result depends on the **random start**, and two trainings give two different networks;
- gradient descent does not promise the best network;
- there is **no formula** for the best weights;
- starting with all weights equal is bad: all hidden units would get the same pushes and stay copies of each other.

@w live
@try Choose Spiral and press "Forget and learn again" three times. The result looks different every time, because the start is random. Then draw your own points and try to make it fail.

@w paths
@try Drag the start to the right of the hill, then to the left. Two valleys. Then set η = 0.4 and look at the zigzag. Then η = 0.05 and momentum 0.8.

### Reading a path

- **Small η, no momentum**: a smooth path that always leaves at a right angle to the height lines. It never jumps over a ridge.
- **Large η**: zigzag across the narrow valley, or it flies away.
- **Momentum**: the step remembers the last step, like a heavy ball. It can roll past the lowest point, curl back, and even roll through a small dip.

### Cheaper steps

**Stochastic** gradient descent (SGD) uses only a few random points (a mini-batch) for each step. The direction is noisy but right on average, and you can take many more steps in the same time. One pass through all the data is an **epoch**. **Adam** and **RMSprop** adapt the step size for each weight.

### Networks love to overfit

They are very flexible. The tools:

- fewer hidden units or layers;
- a penalty $\lambda\lVert w\rVert^2$, here called **weight decay**;
- **early stopping**: watch the validation error, and stop when it starts to rise;
- more data.

How many units, which λ, which activation? Cross-validation decides. The training error is no guide: more units nearly always lower it.

### When things go wrong

| what you see | probably |
|---|---|
| cost explodes or jumps up and down | η too large |
| cost falls extremely slowly | η too small |
| training low, validation high | overfitting |
| both high | too small a network, or stuck |`,
worked:[{q:r`**Backpropagation by hand.** One input, one ReLU unit, linear output: $\hat y=v\cdot\text{ReLU}(wx)$. Now $x=2$, $w=1$, $v=3$, target $y=4$, cost $E=(\hat y-y)^2$. Find both slopes, and do a step with $\eta=0.01$.`,s:[r`Forward: $h=\text{ReLU}(2)=2$, $\hat y=6$, $E=4$.`,r`Error to output: $\frac{\partial E}{\partial\hat y}=2(\hat y-y)=4$.`,r`Output to $v$: $h=2$. So $\frac{\partial E}{\partial v}=4\cdot2=8$.`,r`Output to $h$: $v=3$. $h$ to $w$: $x=2$ (the unit is alive). So $\frac{\partial E}{\partial w}=4\cdot3\cdot2=24$.`,r`Step: $v=3-0.08=2.92$, $w=1-0.24=0.76$. New output $2.92\cdot1.52\approx4.44$, closer to 4.`]},
{q:r`**Which path?** From the same start, one path goes smoothly to the nearest valley. One zigzags. One swings past the valley and curls back. Match: (a) momentum, (b) large step, (c) small step.`,s:[r`Smooth to the nearest valley: small step (c).`,r`Zigzag from side to side, with corners: each step jumps over the valley floor: large step (b).`,r`Swinging past in a curve and coming back: it has speed: momentum (a).`]}],
py:`import numpy as np
from sklearn.neural_network import MLPRegressor
rng = np.random.default_rng(0)
x = np.linspace(-3, 3, 60)[:, None]; y = np.sin(2 * x[:, 0])
for seed in range(3):
    m = MLPRegressor(hidden_layer_sizes=(6,), activation="tanh", solver="lbfgs", max_iter=3000, random_state=seed)
    print(seed, round(((m.fit(x, y).predict(x) - y) ** 2).mean(), 4))  # same data, other valley`,
explain:[['What is backpropagation, in four sentences?',r`We run the network forward and measure the error. Then we go backwards from the error and ask at every step how much the thing before it contributed. Multiplying these effects along the path gives the slope for each weight. With the slopes, gradient descent changes all weights a little.`],['Two friends train the same network on the same data and get different errors. Is there a mistake?',r`Not necessarily. They started from different random weights, so they rolled into different valleys. That is why people train several times and keep the best on validation data.`]],
quiz:[
{k:'t',q:r`Which statement about training a neural network is correct?`,o:[['The result can depend on the random starting weights',r`Different starts can end in different valleys.`],['With a small enough learning rate it always reaches the global minimum',r`It reaches a nearby valley, and that may be a local one.`],['The best weights can be computed with the least squares formula',r`Only for a model that is linear in all its weights.`],['Backpropagation is another name for the forward pass',r`It computes the slopes, going backwards.`]]},
{k:'x',q:r`Which path belongs to plain gradient descent with a small step?

@fig {"x":[-3,3],"y":[-2,2],"h":230,"path":[[[[-2.6,1.6],[-2.2,0.7],[-1.5,0.22],[-0.8,0.07],[-0.2,0.01],[0,0]],"s1"],[[[-2.6,1.6],[-1.9,-1.3],[-1.35,1.05],[-0.9,-0.8],[-0.5,0.6],[-0.2,-0.4],[0,0.2]],"s2"],[[[-2.6,1.6],[-1.9,0.2],[-0.6,-0.85],[0.9,-0.75],[1.3,0.1],[0.6,0.45],[-0.2,0.2],[-0.1,-0.05],[0,0]],"s3"]],"pts":[[0,0]],"txt":[[-2.72,0.45,"P blue"],[-1.35,1.25,"Q orange"],[1.35,-0.8,"R green"]]}`,o:[['P',r`Smooth, always downhill, without passing the valley.`],['Q',r`The zigzag means that each step jumps across: large η.`],['R',r`Overshooting and curling back is what momentum does.`],['P and R',r`R goes uphill for a while after the lowest point. Small plain steps never do that.`]]},
{k:'x',q:r`All weights of a tanh network, including the output weights, start at the same value. What happens?`,o:[['All hidden units stay identical, as if there were only one',r`Same input, same weights, same slope, same step. Random starts break the symmetry.`],['Nothing special, gradient descent will separate them',r`They get exactly the same push each time.`],['The network becomes linear',r`tanh is still bent. There is just effectively one unit.`],['The cost is zero',r`Only by an extremely lucky accident.`]]},
{k:'t',q:r`The training error falls all the time. The validation error fell until epoch 40, and rises since then. Which action is sensible?`,o:[['Use the weights from around epoch 40',r`That is early stopping.`],['Train longer, because the training error still improves',r`It is learning noise now.`],['Remove the weight decay',r`That would make the overfitting stronger.`],['Add more hidden units',r`More flexibility, more overfitting.`]]},
{k:'x',q:r`$\hat y=v\cdot\text{ReLU}(wx)$ with $w=-1$, $x=2$. What is $\frac{\partial E}{\partial w}$ for this point?`,o:[['0',r`wx = −2, so the unit is dead. A small change of w keeps it dead and changes nothing.`],['It depends on v and y',r`The slope of ReLU on the dead side is 0, and 0 times anything is 0.`],['Negative, because w is negative',r`The sign of w does not decide the slope.`],['Undefined',r`Only exactly at the kink, where wx = 0.`]]},
{k:'t',q:r`Which statement about stochastic gradient descent is correct?`,o:[['Each step uses only some of the points, so the cost over all data may go up for a moment',r`The direction is noisy, and right only on average.`],['It needs all the data for each step',r`That is ordinary (full batch) gradient descent.`],['It guarantees that no local minimum is found',r`The noise can help it out of a small dip. There is no guarantee.`],['It works only for networks',r`It works for any cost that is a sum over the points.`]]}],
cards:[['Backpropagation computes','the slope of the error for every weight, from the back to the front'],['Cost landscape: logistic regression against network','one bowl; many valleys'],['Path that swings past and curls back','momentum'],['Path that zigzags across the valley','step size too large'],['Early stopping','Stop when the validation error starts to rise'],['Epoch','One pass through all training data']],
sum:['Forward, error, backward, small step. Repeat.','Many valleys: random start matters, no guarantee, no formula.','Small step: smooth. Large: zigzag. Momentum: swings.','Weight decay, early stopping, fewer units against overfitting.']}];
