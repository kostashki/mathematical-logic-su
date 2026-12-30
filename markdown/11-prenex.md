# 11. Пренексна нормална форма за формулите на предикатната логика и скулемизация

[← Тема 10](10-first-order.md) · [Съдържание](../README.md#съдържание) · [Тема 12 →](12-lowenheim-skolem.md)

## 11.1 Пренексна нормална форма за формулите на предикатната логика

**Дефиниция**: За една формула ще казваме, че е в пренексна нормална форма ако е от вида: $`(Q_{1}x_{1})\ldots(Q_{n}x_{n})B`$, където $`Q_{i}`$ е или $\forall$ или $\exists$, а $B$ не съдържа квантори (безкванторна формула).

Еквивалентности 1:

1\. $`\begin{cases}\neg(\forall x)A\equiv(\exists x)\neg A \\ \neg(\exists x)A\equiv(\forall x)\neg A \\ \neg(A\wedge B)\equiv\neg A\vee\neg B \\ \neg(A\vee B)\equiv\neg A\wedge\neg B \\ A\Rightarrow B\equiv\neg A\vee B \\ A\Longleftrightarrow\equiv(A\wedge B)\vee(\neg A\wedge\neg B)\end{cases}`$

**Редакторска бележка.** На с. 59 от оригинала липсва $B$ след знака $\Longleftrightarrow$ на последния ред. Лявата страна на тъждеството е $A\Longleftrightarrow B$.

**Доказателство**: на $\neg(\forall x)A\equiv(\exists x)\neg A$.

Нека си вземем произволна интерпретация $I=(U,\rho)$. Нека $v$ е произволна оценка в $I$. Трябва да докажем, че $v(\neg(\forall x)A)=v((\exists x)\neg A)$.

Случай 1: $v(\neg(\forall x)A)=1 \longleftrightarrow v((\forall x)A)=0 \longleftrightarrow$ съществува $`a\in U : V_{a}^{x}(A)=0\longleftrightarrow`$ съществува $`a\in U:V_{a}^{x}(\neg A)=1 \longleftrightarrow v((\exists x)\neg A)=1`$.

Случай 2: $v(\neg(\forall x)A)=0$ е аналогичен на Случай 1.

Бележка: С помощта на еквивалентности 1 всяка формула може да се приведе в ННФ.

Еквивалентности 2:

$A\circ(Q x)B\equiv(Q x)(A\circ B)$, където $\circ=\wedge,\vee, Q=\exists,\forall$ и $x$ не се среща в $A$.

$(Q x)A\circ B\equiv(Q x)(A\circ B)$, където $\circ=\wedge,\vee,Q=\exists,\forall$ и $x$ не се среща в $B$.

**Доказателство**: При $\circ=\wedge$ и $Q=\exists$.

Нека $I=(U,\rho)$ е произволна интерпретация и $v$ е произволна оценка в $I$.

Трябва да докажем, че $v(A\wedge(\exists x)B)=v((\exists x)(A\wedge B))$ и $x$ не се среща в $A$.

Случай 1: $v(A\wedge(\exists x)B)=1 \longleftrightarrow v(A)=1$ и $v((\exists x)B)=1 \longleftrightarrow v(A)=1$ и съществува $`a\in U:V_{a}^{x}(B)=1 \longleftrightarrow`$ съществува $a\in U:v(A)=1$ и $`V_{a}^{x}(B)=1`$. От $v(A)=1$ и това, че $x$ не се среща в $A$ следва, че $`V_{a}^{x}(A)=1`$. Имаме че: съществува $a\in U:v(A)=1$ и $`V_{a}^{x}(B)=1\longleftrightarrow`$ съществува $`a\in U:V_{a}^{x}(A)=1`$ и $`V_{a}^{x}(B)=1 \longleftrightarrow`$ съществува $`a\in U:V_{a}^{x}(A\wedge B)=1\longleftrightarrow v((\exists x)(A\wedge B))=1`$.

Случай 2: $v(A\wedge(\exists x)B)=0$ е аналогичен на Случай 1.

**Теорема**: Съществува алгоритъм, който преобразува всяка формула в еквивалентна на нея формула в пренексна нормална форма (Пр. НФ).

**Лема** (Лема за преименуване на свързана променлива): $(Q x)A(x)\equiv(Q y)A(y)$, където $y$ е променлива, която не се среща в $A(x)$, $A(x)$ е едноместна предикатна буква и $Q=\forall,\exists$. Заместваме $x$ с $y$:

$A(x)=\ldots x\ldots x\ldots x\ldots\ldots x\ldots\ldots$

$A(y)=\ldots y\ldots y\ldots y\ldots\ldots y\ldots\ldots$

**Доказателство**: Нека $I=(U,\rho)$ е произволна интерпретация, $v$ е произволна оценка в $I$ и $Q=\exists$. Тогава $v((\exists x)A(x))=1\longleftrightarrow v((\exists y)A(y))=1$. Имаме $v((\exists x)A(x))=1\longleftrightarrow$ съществува $`a\in U : V_{a}^{x}(A(x))=1\longleftrightarrow V_{a}^{x}(x)\in A_{\rho}\longleftrightarrow a\in A_{\rho}`$ и от $v((\exists y)A(y))=1\longleftrightarrow$ съществува $`a\in U:V_{a}^{y}(A(y))=1\longleftrightarrow V_{a}^{y}(y)\in A_{\rho}\longleftrightarrow`$ $`a\in A_{\rho}`$.

Задача: Да се докаже, че $(\forall x)F(x,y)\equiv(\forall z)F(z,y)$, където $F$ е едноместен предикат, а $z=x,y$ е нова променлива.

Примери:

1\. $(\forall x)(\exists y)F(x,y)\Rightarrow(\exists x)(\forall y)G(x,y)$, където $F$ и $G$ са двуместни предикати. От следното тъждество $A\Rightarrow B\equiv\neg A\vee B$ имаме $\neg(\forall x)(\exists y)F(x,y)\vee(\exists x)(\forall y)G(x,y)\equiv(\exists x)(\forall y)\neg F(x,y)\vee(\exists x)(\forall y)G(x,y)$ (преименуваме $x=z$ в първия дизюнкт) $\equiv(\exists z)(\forall y)\neg F(z,y)\vee(\exists x)(\forall y)G(x,y)\equiv(\exists z)((\forall y)\neg F(z,y)\vee(\exists x)(\forall y)G(x,y))$ (преименуваме $y=t$ първия дизюнкт)

```math
\begin{aligned}
&\equiv (\exists z)((\forall t)\neg F(z,t)\vee(\exists x)(\forall y)G(x,y)) \\
&\equiv (\exists z)(\forall t)(\neg F(z,t)\vee(\exists x)(\forall y)G(x,y)) \\
&\equiv (\exists z)(\forall t)(\exists x)(\neg F(z,t)\vee(\forall y)G(x,y)) \\
&\equiv (\exists z)(\forall t)(\exists x)(\forall y)(\neg F(z,t)\vee G(x,y))
\end{aligned}
```

2\. $`(\forall n)(\exists m)(m> n)\equiv(\forall n)(n+1> n)`$, примерно при $m=n+1$.

3\.

3.1 $(\forall x)(\exists y)F(x,y)\equiv(\forall x)F(x,f(x))$.

3.2 $(\forall x)(\forall y)(\exists z)G(x,y,z)\equiv(\forall x)(\forall y)G(x,y,h(x,y))$.

3.3

```math
\begin{aligned}
&(\forall x_{1})\ldots(\forall x_{n})(\exists y_{1})\ldots(\exists y_{m})A(x_{1},\ldots,x_{n},y_{1},\ldots,y_{m}) \\
&\equiv (\forall x_{1})\ldots(\forall x_{n})A(x_{1},\ldots,x_{n},f_{1}(x_{1},\ldots,x_{n}),\ldots,f_{m}(x_{1},\ldots,x_{n}))
\end{aligned}
```

при $`y_{1}=f_{1}(x_{1},\ldots,x_{n}),\ldots,y_{m}=f_{m}(x_{1},\ldots,x_{n})`$.

3.4 $(\forall x)(\exists y)(\forall z)(\exists t)A(x,y,z,t)\equiv(\forall x)(\forall y)A(x,f(x),z,g(x,z))$.

3.5 $(\exists x)(\forall y)F(x,y)\equiv(\forall y)F(a,y)$, при $x=a$.

3.6 $(\exists n)(\forall m)(m\geqslant n)$ в множеството на естествените числа.

3.7 $\mathbb{N} \equiv(\forall m)(m\geqslant0)$.

## 11.2 Скулемизация

**Скулемизация**: Тръгваме от Пр. НФ и елеминираме кванторите за съществуване отляво на дясно по следния начин:

Случай 1: Първи квантор е $`\exists x_{1} : (\exists x_{1})(Q_{1}y_{1},\ldots,Q_{m}y_{m})A(x_{1},y_{1},\ldots,y_{m})\equiv Q_{1}y_{1}\ldots Q_{m}y_{m}A(c_{1},y_{1},\ldots,y_{m})`$, където $`c_{1}`$ е нова индивидна константа.

Случай 2: Първа група квантори са

```math
\begin{aligned}
&(\forall x_{1})\ldots(\forall x_{n})(\exists y_{1}\ldots\exists y_{m})(Q_{1}z_{1}\ldots Q_{i}z_{i})A(x_{1},..,x_{n},y_{1},\ldots,y_{m},z_{1},\ldots z_{i}) \\
&\equiv (\forall x_{1})\ldots(\forall x_{n})(Q_{1}z_{1}\ldots Q_{i}z_{i})A(x_{1},\ldots,x_{n},f_{1}(x_{1},\ldots,x_{n}),\ldots,f_{m}(x_{1},\ldots,x_{n}),z_{1},\ldots,z_{i}).
\end{aligned}
```

Към получения резултат прилагаме същите правила докато изчезнат всичките квантори за съществуване. Новите функции, които се въвеждат в процеса скулемизация се наричат скулемови функции. Новополучената формула е в Скулемовска Нормална Форма (Ск. НФ).

**Теорема**: Нека $A$ е формула в Пр. НФ и $`B(f_{1},\ldots,f_{n})`$ е нейната скулемизация, където $`f_{1},\ldots,f_{n}`$ са скулемовите функции въведени в процеса на скулемизация. Нека $I=(U,\rho)$ е дадена интерпретация. Тогава съществува интерпретация $I'=(U,\rho')$ със същата област $U$ като смисловата функция $\rho'$ съвпада с $\rho$, с изключение на скулемовите функции, такава че $`A\equiv B(f_{1},\ldots,f_{m})`$ в $I$.

**Следствие**: Ако формулата $A$ има модел то всяка скулемизация на $A$ също има модел.

**Доказателство**: Нека $I=(U,\rho)$ е модел на $A$ и нека $B$ е скулемизация на $A$.

Тогава съществува нова смислова функция $\rho'$ такава, че $A\equiv B$ в $(U,\rho')$, но понеже $A$ е вярна, следователно $B$ е вярна в $(U,\rho')$ т.е. $(U,\rho')$ е модел на $B$.

---

[← Тема 10](10-first-order.md) · [Съдържание](../README.md#съдържание) · [Тема 12 →](12-lowenheim-skolem.md)
