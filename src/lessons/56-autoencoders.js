const r=String.raw;
module.exports=[{id:'t20',part:5,min:35,title:'Representation learning and autoencoders',tag:'Say it shorter, then say it back',need:['t3','t13'],
why:r`Explain a film to a friend in one sentence. If your friend can then retell the story, your sentence kept what matters. An **autoencoder** is trained in exactly this way: squeeze the input through a narrow gate, rebuild it on the other side, and learn from the difference. No labels needed: the input is its own answer.`,
can:['describe encoder, code, decoder and loss','compute a code and a reconstruction by hand','explain how PCA is a linear autoencoder','say what the size of the code and the regularization do, and how to generate new data'],
watch:[{v:'xFOnqNbCQ9o',t:'Autoencoders, explained',by:'DataMListic',look:'the bottleneck in the middle: why a narrow code forces the network to find structure.'}],
learn:r`### What is a good representation?

A **representation** is another description of the same thing. Good ones are **short** (few numbers), **faithful** (you can rebuild the original), **meaningful** (one number for the age, one for the smile) and **useful** for a later task.

### The machine

$$x\;\xrightarrow{\text{encoder }f_e}\;z\;\xrightarrow{\text{decoder }f_d}\;x'\qquad\text{loss}=\sum_i\lVert x_i-x_i'\rVert^2$$

- $x$ has $M$ numbers, the **code** $z$ has $K$ numbers, usually $K<M$ (the **bottleneck**).
- Encoder and decoder are ordinary networks. You compute them like any forward pass, one after the other.
- To get **codes** you need only the encoder. To make data **from** codes you need only the decoder. To train you need both.

Since it is trained with inputs only, it is unsupervised.

@w ae
@try With the bias off, find the best direction. Then switch the bias on and find it again. Why is the loss so much lower now? This is the step "subtract the mean" in PCA.

### PCA is the linear autoencoder

Encoder: $z=V_K^\top(x-\mu)$. Decoder: $x'=\mu+V_Kz$. If all activations are linear and the loss is the squared error, **no linear autoencoder can beat PCA** with the same $K$. It can only reach the same loss.

But the best weights are not unique: $W_dW_e$ is what counts. Multiply the codes by 2 in the encoder and divide by 2 in the decoder, and nothing changes. So a trained linear autoencoder finds the same *plane* as PCA, but its axes need not be at right angles or sorted.

If $K\ge M$ there is no squeeze. The network can learn to copy ($W_dW_e=I$), reach loss 0, and learn nothing.

### What the bends add

Data often lies on a **curved** sheet (think of a rolled-up carpet). A straight projection squashes it. With tanh or ReLU, an autoencoder can follow the curve and unroll it.

The activation of the last encoder layer limits the codes: ReLU codes are never negative, tanh codes stay between −1 and 1. And the last decoder layer limits the reconstruction: for data with negative values, a ReLU at the end is a mistake.

### Keeping it honest

A flexible autoencoder can learn the training data by heart. The tools:

- a **smaller code**;
- **L2 on the codes**, $\lambda\lVert z\rVert^2$: pulls all codes together towards 0, a compact cloud without big holes;
- **L1 on the codes**: most entries become 0 (**sparse**);
- **denoising**: add noise to the input, and ask for the clean original. Copying does not work any more. It acts much like L2;
- **contractive**: small changes of $x$ may only change $z$ a little;
- early stopping.

How large should $K$ be? Look at the reconstruction error on **held-out** data.

### Making new data

Decode a random $z$? If you pick it from an empty part of the code space, the decoder has never seen anything like it, and the result is nonsense. So first learn where the codes live: fit a **density** (a normal, GMM or KDE) to the codes of the training data. Then sample $z$ from it, and decode. This is the simple way to a generative model. (Variational autoencoders do it in one principled training.)

With a KDE with a *very* small $\sigma$, the samples sit on top of old codes, and you only get near-copies of the training data.`,
read:['Lecture on representation learning in the course slides (there is no chapter in the older book)'],
worked:[{q:r`**A full pass by hand.** $x=(1,-2)$. Encoder: hidden = ReLU$(W_1x)$ with $W_1=\begin{pmatrix}1&0\\1&-1\\0&1\end{pmatrix}$, code $z=W_2h$ with $W_2=(1\;\;1\;\;2)$, no bias, linear code. Decoder: $x'=W_3z$ with $W_3=\begin{pmatrix}0.5\\-0.5\end{pmatrix}$. Find $z$, $x'$ and the loss.`,s:[r`$W_1x$: rows give $1$, $1+2=3$, $-2$. ReLU: $h=(1,3,0)$.`,r`$z=1+3+0=4$.`,r`$x'=(2,-2)$.`,r`Loss: $(1-2)^2+(-2+2)^2=1$.`]},
{q:r`**Is this linear autoencoder perfect?** $W_e=\begin{pmatrix}2&0\\1&1\end{pmatrix}$, $W_d=\begin{pmatrix}0.5&0\\-0.5&1\end{pmatrix}$, two inputs, two codes.`,s:[r`Everything linear: $x'=W_dW_ex$.`,r`$W_dW_e$: row 1: $0.5\cdot2+0=1$, $0$. Row 2: $-0.5\cdot2+1=0$, $0+1=1$.`,r`It is the identity: loss 0 for every input.`,r`Impressive? No. $K=M$, so it just copies. The codes are not a shorter description.`]}],
py:`import numpy as np
from sklearn.decomposition import PCA
from sklearn.neural_network import MLPRegressor
rng = np.random.default_rng(0)
t = rng.uniform(-2, 2, 400)
X = np.c_[t, t**2] + .05 * rng.normal(size=(400, 2)); X = (X - X.mean(0)) / X.std(0)
p = PCA(1).fit(X); print("PCA loss", ((X - p.inverse_transform(p.transform(X)))**2).sum(1).mean().round(3))
ae = MLPRegressor(hidden_layer_sizes=(20, 1, 20), activation="tanh", solver="lbfgs", max_iter=5000, random_state=3).fit(X, X)
print("autoencoder loss", ((X - ae.predict(X))**2).sum(1).mean().round(3))`,
explain:[['Why does the bottleneck matter?',r`Without it, the network can simply pass the input through. A narrow code cannot hold everything, so the network must find the patterns that many inputs share and keep only those.`],['In what way is PCA an autoencoder, and what can a neural one do that PCA cannot?',r`PCA encodes with $V^\top(x-\mu)$, decodes with $\mu+Vz$, and has the smallest squared error of all linear ways. A neural one can bend, so it can follow a curved sheet with fewer codes.`],['Why do we fit a density to the codes before we generate?',r`The decoder only works well where training codes were. A density tells us which codes are typical, so we sample there and not in an empty corner.`]],
quiz:[
{q:r`Encoder $z=\text{ReLU}(w^\top x)$ with $w=(2,-1)$, decoder $x'=(z,\,0.5z)$. What is $x'$ for $x=(1,4)$?`,o:[['(0, 0)',r`2 − 4 = −2, ReLU gives 0, so the decoder gets 0.`],['(−2, −1)',r`The ReLU was forgotten.`],['(2, 1)',r`ReLU does not take the size, it cuts negatives to 0.`],['(6, 3)',r`The weight of the second input is −1.`]]},
{k:'x',q:r`Here are the 2D codes of an autoencoder. Which activation can the **last encoder layer** not have?

@fig {"x":[-3,3],"y":[-3,3],"h":240,"cloud":[[70,-1.6,1.2,0.4,0.5,0,1],[70,1.3,-0.8,0.6,0.4,0.4,2],[60,0.2,1.9,0.5,0.3,0,3]],"seed":6}`,o:[['ReLU, and also not tanh',r`There are negative codes, so not ReLU. There are codes beyond ±1, so not tanh. It could be linear.`],['Only ReLU is impossible',r`tanh is impossible too: it never passes 1 or −1.`],['Linear',r`Linear codes can be anywhere.`],['All three are possible',r`The activation limits where codes can be.`]]},
{k:'t',q:r`Which statement about linear autoencoders and PCA is correct?`,o:[['With K codes and squared loss, the linear autoencoder cannot have a lower training loss than PCA with K components',r`PCA is the best linear reconstruction of that size.`],['The weights of the trained linear autoencoder must be the principal directions',r`It finds the same plane, but any mix of the axes inside it works equally well.`],['With K = M a linear autoencoder finds the most meaningful codes',r`It can just copy.`],['PCA needs labels, an autoencoder does not',r`Neither uses labels.`]]},
{k:'x',q:r`You train an autoencoder on photos of cats, then give it a photo of a car. What do you expect?`,o:[['A large reconstruction error, which can be used to detect anomalies',r`The code only learned to describe cats.`],['A small error, because the decoder can rebuild any image',r`Only if it learned to copy.`],['The code is always zero',r`It gets some code, just not a useful one.`],['The network says "car"',r`It has no classes.`]]},
{k:'t',q:r`You add $\lambda\lVert z\rVert^2$ to the loss of an autoencoder and increase λ. Which statement is correct?`,o:[['The codes move closer to 0, and the training reconstruction error does not get better',r`Part of the effort now goes into small codes.`],['The codes spread out more',r`Large codes are punished.`],['Most codes become exactly 0 in many entries',r`That is typical for L1, not L2.`],['The decoder is not needed any more',r`Without it there is no reconstruction to learn from.`]]},
{k:'x',q:r`You generate new faces: fit a KDE to the training codes, sample a code, decode it. All results look exactly like training faces. What is the most likely reason?`,o:[['The σ of the KDE is much too small',r`Each sample is an old code plus nearly nothing.`],['The σ is much too large',r`Then codes from empty areas would give strange faces.`],['The code has too few dimensions',r`Then all faces, also rebuilt ones, would be blurry.`],['The decoder is linear',r`That does not turn samples into copies.`]]}],
cards:[['Autoencoder loss','‖x − x′‖²: the input is its own target'],['Which part do you need to get codes? To generate?','Encoder; decoder'],['Best linear autoencoder =','PCA (same loss; the axes need not be the same)'],['K ≥ M without regularization','It can copy, and learns nothing'],['Denoising autoencoder','Noisy input, clean target; acts like L2'],['How to generate','Fit a density to the codes, sample, decode']],
sum:['Encoder, narrow code, decoder, compare with the input.','Linear + squared loss = at best PCA.','ReLU codes ≥ 0, tanh codes in (−1, 1).','Judge K on held-out reconstruction error.','Generate: density on the codes, sample, decode.']}];
