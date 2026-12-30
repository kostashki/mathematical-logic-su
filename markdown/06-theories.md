# 6. Теории в съждителното смятане, критерий за противоречивост, максимални, пълни и дизюнктивни теории

[← Тема 5](05-inference.md) · [Съдържание](../README.md#съдържание) · [Тема 7 →](07-lindenbaum.md)

## 6.1 Теории в съждителното смятане

**Дефиниция**: Едно множество от формули $\Gamma$ се нарича теория (в СС) ако е в сила следното:

$`(t_{1})`$ $\Gamma$ съдържа всички теореми на СС.

$`(t_{2})`$ Ако $A\in\Gamma$ и $A\Rightarrow B\in\Gamma$ то $B\in\Gamma$ ($\Gamma$ е затворено относно $\mathcal{M} \mathcal{P}$).

Примери:

1\) Множеството на всички формули на СС е теория (тривиалната теория — най-голямата).

2\) Множеството от теоремите на СС е теория (най-малката теория).

**Дефиниция**: Нека $X$ е множество от формули. С $\mathrm{Th}(X)$ бежелим теорията породена от $X$ и $`\mathrm{Th}(X)=_{\mathrm{def}}\{A \vert X\vdash A\}`$. Може да кажем, че $X$ е множеството от „аксиомите на теорията $\mathrm{Th}(X)$“.

**Теорема**: $\mathrm{Th}(X)$ е най-малката по включване теория съдържаща $X$.

**Доказателство**:

Трябва да докажем следните 3 неща:

1\) $X\subseteq\mathrm{Th}(X)$

2\) $\mathrm{Th}(X)$ е теория

3\) Ако $\Gamma$ е теория, такава че $X\subseteq\Gamma$ то $\mathrm{Th}(X)\subseteq\Gamma$

Доказателство на 1: От свойството рефлексивност на $\vdash$ имаме $A\in X \rightarrow$ $X\vdash A$. Нека $\frac{A\in X}{X\vdash A}$ следователно $A\in\mathrm{Th}(X) \rightarrow X\subseteq\mathrm{Th}(X)$.

Доказателство на 2: Трабва да проверим двете условия за теория.

$`(t_{1})`$ Нека $T$ е теорема на СС. Ще докажем, че $T\in\mathrm{Th}(X)$?От това, че $T$ е теорема следва $\varnothing\vdash T$. От $\varnothing\subseteq X$ и свойството монотонност на $\vdash$ следва $\frac{X\vdash T}{T\in\mathrm{Th}(X)}.$

$`(t_{2})`$ Ще докажем, че $`\frac{A\in\mathrm{Th}(X) \;\text{и}\; A\Rightarrow B\in\mathrm{Th}(X)}{B\in\mathrm{Th}(X)}`$. От $A\in\mathrm{Th}(X) \rightarrow X\vdash A$, а от $A\Rightarrow B\in\mathrm{Th}(X) \rightarrow X\vdash A\Rightarrow B$. От $A,A\Rightarrow B\vdash B$ от транзитивността на $\vdash$ имаме $X\vdash B$ т.е. $B\in\mathrm{Th}(X)$.

Доказателство на 3: Нека $\Gamma$ е теория и $X\subseteq\Gamma$. Трябва да покажем, че $A\in\mathrm{Th}(X)\rightarrow A\in\Gamma$. От $X\subseteq\Gamma, X\vdash A$ и монотонноста на $\vdash$ следва $\Gamma\vdash A \rightarrow$ $\mathrm{Th}(X)\subseteq\Gamma$.

**Лема**: Нека $\Gamma$ е теория. Тогава $\Gamma\vdash A$ т.с.т.к. $A\in\Gamma$.

**Доказателство**: Нека $\Gamma\vdash A$ т.е. $A$ има доказателство $`A_{1},\ldots,A_{n}=A`$ на $A$ от $\Gamma$. С индукция по $i=1\ldots n$ ще докажем, че $A\in\Gamma$ (при $i=n$ имаме $`A_{n}=A\in\Gamma`$).

1\) база: $i=1$. Трябва да покажем, че $`A_{1}\in\Gamma`$ — имаме 2 случая.

1.1) $`A_{1}\in\Gamma`$ — което се иска

1.2) $`A_{1}`$ е аксиома (теорема с доказателство едночленна редица). От първото изискване за теория ($`t_{1}`$) следва, че $`A_{1}\in\Gamma`$.

2\) индукционно предположение: Нека $`1\leqslant k< n`$ и за $1,\ldots,k$ твърдението е вярно т.е. $`A_{1},\ldots,A_{k}\in\Gamma`$.

3\) индукционна стъпка: $i=k+1$. Разглеждаме следните случаи:

3.1) $`A_{k+1}\in\Gamma`$ — което се иска

3.2) $`A_{k+1}`$ е аксиома и от първото изискване за теория ($`t_{1}`$) следва, че $`A_{k+1}\in\Gamma`$

3.3) $`A_{k+1}`$ се получава по $\mathcal{M} \mathcal{P}$ от $`A_{m}`$ и $`A_{p}=(A_{m}\Rightarrow A_{k+1})`$, където $m,p\leqslant k$.

От индукционното предположение — $`A_{m},A_{p}\in\Gamma`$ и второто изискване за теория ($`t_{2}`$) следва $`A_{k+1}\in\Gamma`$.

**Лема**: Ако $\Gamma$ е теория то съществува множество $X$ такова, че $\Gamma=\mathrm{Th}(X)$.

**Доказателство**: Ще докажем, че $\Gamma=\mathrm{Th}(\Gamma)$ т.е. $X=\Gamma$. От предидната теорема имаме $\Gamma\subseteq\mathrm{Th}(\Gamma)$. Трябва да покажем $\mathrm{Th}(\Gamma)\subseteq\Gamma$. Нека $A\in\mathrm{Th}(\Gamma)$ следва, че $\Gamma\vdash A$ и от предната лема следва $A\in\Gamma$ т.е. $\mathrm{Th}(\Gamma)\subseteq\Gamma\rightarrow$ $\Gamma=\mathrm{Th}(\Gamma)$.

Примери:

1\) $`\mathrm{Th}(\varnothing)=\{A\vert\varnothing\vdash A\}=`$ множеството на всички теореми на СС.

2\) $`\mathrm{Th}(\{A,\neg A\})=\{B\vert A,\neg A\vdash B\}=`$ множеството от всички формули (тривиалната теорея).

## 6.2 Критерий за противоречивост

**Дефиниция**: Една теория $\Gamma$ се нарича противоречива, ако съществува формула $A$, такава че $\Gamma\vdash A\wedge\neg A (A\wedge\neg A\in\Gamma)$.

**Дефиниция**: Една теория $\Gamma$ се нарича непротиворечива ако $\Gamma$ не е противоречива.

**Теорема**: Една теория $\Gamma$ е противоречива т.с.т.к. $\Gamma$ е тривиалната теория.

**Доказателство**:

$(\leftarrow)$ твърдението е очевидно.

$(\rightarrow)$ Нека $\Gamma$ е противоречива т.е. има формула $A : A\wedge\neg A\in\Gamma$. Ще покажем, че $\Gamma$ е тривиалната теория т.е. $\forall B: B\in\Gamma$. Имаме, че $A\wedge\neg A\Rightarrow B$ е теорема на СС и от $A\wedge\neg A\in\Gamma$ следва $B\in\Gamma$.

**Лема**: Едно множество от формули $X$ няма модел т.с.т.к. $X\vDash A\wedge\neg A$.

**Доказателство**:

$(\rightarrow)$ Нека $X$ няма модел. Да допуснем, че $X\nvDash A\wedge\neg A$, следователно съществува модел $v$ на $X$ и $v(X)=1$ такъв, че $v(A\wedge\neg A)=0$. Получаваме противоречие в съществуването на модел $\rightarrow$ не съществува модел.

$(\leftarrow)$ Нека $X\vDash A\wedge\neg A$. Да допуснем, че $X$ има модел $v$. Тогава $v$ е модел на $A\wedge\neg A$ т.е. $v(A\wedge\neg A)=1$, което е невъзможно и следователно $X$ няма модел.

**Теорема**: Една теория $\Gamma$ е противоречива т.с.т.к. $\Gamma$ няма модел (т.е. не съществува оценка $v : v(\Gamma)=1$)(Семантичен критерий за противоречивост).

$\Gamma$ е непротиворечива т.с.т.к. $\Gamma$ има модел (Семантичен критерий за непротиворечивост).

**Доказателство**: Ще докажем само, че ако $\Gamma$ има модел то $\Gamma$ е непротиворечива теория.

Нека $\Gamma$ има модел $v$ и да допуснем, че $\Gamma$ е противоречива т.е. съществува формула $A$ такава, че $A\wedge\neg A\in\Gamma$ и $v(A\wedge\neg A)=1$, което не е възможно.

**Лема**: Ако $X$ е множество от формули, което има модел то $\mathrm{Th}(X)$ е непротиворечива теория.

**Доказателство**: Нека $X$ има модел $v$ и да допуснем, че $\mathrm{Th}(X)$ е противоречива т.е. съществува формула $A: \frac{A\wedge\neg A\in\mathrm{Th}(X)}{X\vdash A\wedge\neg A}$ т.е. $A\wedge\neg A$ има доказателство $`B_{1},\ldots,B_{n}=A\wedge\neg A`$ от $X$. С индукция по $i=1,\ldots,n$ ще докажем, че $v$ е модел на всяко $`B_{i}(`$ т.е. $`v(B_{i})=1).`$ От тук при $i=n$ получаваме $`v(B_{n})=1`$ т.е.

$v(A\wedge\neg A)=1$, което е невъзможно.

1\) база: $i=1$

1.1) $`B_{1}\in X`$ следователно $v$ е модел на $`B_{1}`$

1.2) $`B_{1}`$ е аксиома на СС и тогава $`v(B_{1})=1`$

2\) индукционно предположение: Нека за $`i=1,\ldots,k< n`$ твърдението е вярно т.е. $`v(B_{i})=1,i=1,\ldots,k< n`$

3\) индукционна стъпка: $i=k+1$.

3.1) $`B_{k+1}\in X`$ — твърдението е тривиално

3.2) $`B_{k+1}`$ е аксиома, следователно $`v(B_{k+1})=1`$

3.3) $`B_{k+1}`$ се получава по $\mathcal{M} \mathcal{P}$ от $`B_{l}`$ и $`B_{m}=(B_{l}\Rightarrow B_{k+1})`$, където $l,m\leqslant k$.

От индукционната хипотеза имаме $`v(B_{l})=v(B_{l}\Rightarrow B_{k+1})=1`$, следователно $`v(B_{k+1})=1`$ т.е. $v$ е модел на $`B_{k+1}`$.

Примери:

1\. $\mathrm{Th}(\varnothing)=$ множеството от всички теореми е непротиворечива теория.

2\. $`X=\{p\}`$, $p$ — съждителна променлива. Тогава $\mathrm{Th}(X)$ е непротиворечива теория като модел на $\mathrm{Th}(X)$ е $v(p)=1$.

3\. $`X=\{p_{1},\ldots,p_{n}\}, p_{1},\ldots,p_{n} -`$ съждителни променливи. Тогава $\mathrm{Th}(X)$ е непротиворечива теория като модел на $\mathrm{Th}(X)$ е $`v(p_{1})=\ldots=v(p_{n})=1`$.

4\. $`X=\{p\vee q,p\vee\neg q,\neg p\vee q,\neg p\vee\neg q\}, p,q-`$ съждителни променливи. Тогава теорията $\mathrm{Th}(X)$ е противоречива.

## 6.3 Видове теории

**(максимални, пълни и дизюнктивни теории)**

**Дефиниция**: Една теория $\Gamma$ се нарича пълна ако е непротиворечива и за всяка формула $A$ имаме $A\in\Gamma$ или $\neg A\in\Gamma$.

**Дефиниция**: Една теория $\Gamma$ се нарича дизюнктивна ако е непротиворечива и за всеки две формули $A$ и $B$ имаме: ако $A\vee B\in\Gamma$ то $A\in\Gamma$ или $B\in\Gamma$.

**Дефиниция**: Една теория $\Gamma$ се нарича максимална ако е непротиворечива и за всяка непротиворечива теория $\Delta$ е изпълнено следното: ако $\Gamma\subseteq\Delta$ то $\Gamma=\Delta$.

**Дефиниция**: Нека $\Gamma$ е теория и $A$ е формула. Дефинираме следната операция $`\Gamma\oplus A=_{\mathrm{def}}\{B\vert A\Rightarrow B\in\Gamma\}.`$

**Лема** (1): $\Gamma\oplus A$ е най-малката теория съдържаща $\Gamma$ и $A$.

**Доказателство**: Трябва да докажем следните неща:

1\) $A\in\Gamma\oplus A$

2\) $\Gamma\subseteq\Gamma\oplus A$

3\) $\Gamma\oplus A$ е теория

4\) Ако $\Delta$ е теория съдържаща $\Gamma$ и $A$ то $\Gamma\oplus A\subseteq\Delta$

Доказателство на 1: От дефиницията на $\Gamma\oplus A$ имаме, че $A\in\Gamma\oplus A$ т.с.т.к.

$A\Rightarrow A\in\Gamma$, което е вярно защото $A\Rightarrow A$ е теорема на СС, следователно

$A\in\Gamma\oplus A$.

Доказателство на 2: Нека $B\in\Gamma$ трябва да покажем, че $B\in\Gamma\oplus A$. От дефиницията имаме $B\in\Gamma\oplus A \rightarrow A\Rightarrow B\in\Gamma$. Имаме $B\in\Gamma$ и $B\Rightarrow(A\Rightarrow B)$ е аксиома на СС т.е. от $B\Rightarrow(A\Rightarrow B)\in\Gamma$ и $B\in\Gamma$ следва, че $A\Rightarrow B\in\Gamma$.

Доказателство на 3: За да бъде $\Gamma\oplus A$ теория трябва да са в сила следните две условия:

$`(t_{1})`$ Нека $T$ е теорема на СС. От $T\in\Gamma$ и $\Gamma\subseteq\Gamma\oplus A \rightarrow T\in\Gamma\oplus A$.

$`(t_{2}) \Gamma\oplus A`$ трябва да е затворено относно $\mathcal{M} \mathcal{P}$. Нека $B\in\Gamma\oplus A \rightarrow A\Rightarrow B\in\Gamma$ и $B\Rightarrow C\in\Gamma\oplus A$ т.с.т.к.(от Дефиницията) $A\Rightarrow(B\Rightarrow C)\in\Gamma$. Тогава $C\in\Gamma\oplus A$ т.с.т.к.(от Дефиницията) $A\Rightarrow C\in\Gamma$. От Аксиома 2:

$(A\Rightarrow(B\Rightarrow C))\Rightarrow((A\Rightarrow B)\Rightarrow(A\Rightarrow C))$ от $(A\Rightarrow(B\Rightarrow C))$ и $(A\Rightarrow B)$ по $\mathcal{M} \mathcal{P}$ следва $A\Rightarrow C\in\Gamma\rightarrow C\in\Gamma\oplus A$.

Доказателство на 4: Нека $B\in\Gamma\oplus A$ от дефиницията имаме $A\Rightarrow B\in\Gamma$. Имаме, че $A\in\Delta$ и $\Gamma\subseteq\Delta$. От $A\Rightarrow B\in\Gamma\subseteq\Delta\rightarrow A\Rightarrow B\in\Delta$ и $A\in\Delta$ понеже $\Delta$ е теория и е затворена относно $\mathcal{M} \mathcal{P}$ от $A\in\Delta$ и $A\Rightarrow B\in\Delta$ по $\mathcal{M} \mathcal{P}$ получаваме $B\in\Delta$.

Следователно $\Gamma\oplus A\subseteq\Delta$.

**Лема** (2): $\Gamma\oplus A$ е противоречива теория т.с.т.к. $\neg A\in\Gamma$.

**Доказателство**: $\Gamma\oplus A$ е противоречива т.с.т.к. $B\wedge\neg B\in\Gamma\oplus A$ от дефиницията имаме $A\Rightarrow(B\wedge\neg B)\in\Gamma$ и $A\vdash\dashv(B\wedge\neg B)$ т.с.т.к. $\neg A\in\Gamma$.

**Теорема**: Следните условия са еквивалентни за произволна теория $\Gamma$.

$(i) \Gamma$ е дизюнктивна теория

$(i i) \Gamma$ е пълна теория

$(i i i) \Gamma$ е максимална теория

**Доказателство**: Ще докажем следната верига: $(i)\rightarrow(i i)\rightarrow(i i i)\rightarrow(i)$.

1\) $(i)\rightarrow(i i)$. Нека $\Gamma$ е дизюнктивна теория. Ще докажем, че $\Gamma$ е пълна теория.

Имаме, че $\Gamma$ е непротиворечива и ако $A\vee B\in\Gamma\rightarrow A\in\Gamma$ или $B\in\Gamma$. Нека $A$ е произволна формула, ще покажем, че $A\in\Gamma$ или $\neg A\in\Gamma$. Имаме, че $A\vee\neg A$ е теорема на СС, следователно $A\vee\neg A\in\Gamma. \Gamma$ е дизюнктивна $\rightarrow A\in\Gamma$ или $\neg A\in\Gamma$ т.е. $\Gamma$ е пълна теория.

2\) $(i i)\rightarrow(i i i)$. Нека $\Gamma$ е пълна теория. Ще докажем, че $\Gamma$ е максимална теория. Имаме, че $\Gamma$ е непротиворечива и за всяка формула или $A\in\Gamma$ или $\neg A\in\Gamma$. Нека $\Delta$ е непротиворечива и $\Gamma\subseteq\Delta$. Ще покажем, че $\Gamma=\Delta$. Достатъчно е да докажем, че $\Delta\subseteq\Gamma$. Да допуснем, че $\Delta\nsubseteq\Gamma$ т.е. съществува формула $A$:

$A\in\Delta$ и $A\notin\Gamma$ обаче $\Gamma$ е пълна следователно $\neg A\in\Gamma$, но имаме $\Gamma\subseteq\Delta\rightarrow\neg A\in\Delta$ обаче и $A\in\Delta$ следователно $\Delta$ е противоречива, с което стигнахме до противоречие което показва $\Gamma=\Delta$.

3\) $(i i i)\rightarrow(i)$. Нека $\Gamma$ е максимална теория. Ще докажем, че $\Gamma$ е дизюнктивна теория. Имаме, че $\Gamma$ е непротиворечива. Да допуснем, че $\Gamma$ не е дизюнктивна теория. Тъй като тя е непротиворечива е нарушено условието за дизюнктивността т.е. $\exists A,B : A\vee B\in\Gamma$ то $A\notin\Gamma$ и $B\notin\Gamma$. Нека $`\Gamma_{1}=\Gamma\oplus A, \Gamma\subset\Gamma_{1}`$ от $\neg A\in\Gamma$ и Лема (2) следва, че $`\Gamma_{1}`$ е противоречива теория.

Нека $`\Gamma_{2}=\Gamma\oplus B,\Gamma\subset\Gamma_{2}`$ от $\neg B\in\Gamma$ и Лема (2) следва, че $`\Gamma_{2}`$ е противоречива теория. $\Gamma$ е теория следователно $\neg A\wedge\neg B\in\Gamma$. От закона на ДеМорган:

$\neg(A\vee B)\vdash\dashv\neg A\wedge\neg B$ и $\neg A\wedge\neg B\Rightarrow\neg(A\vee B)$ е теорема на СС, следователно

$\neg(A\vee B)\in\Gamma$, но имаме също $A\vee B\in\Gamma$, от което получаваме, че $\Gamma$ е противоречива теория, което противоречие $\rightarrow\Gamma$ е дизюнктивна теория.

---

[← Тема 5](05-inference.md) · [Съдържание](../README.md#съдържание) · [Тема 7 →](07-lindenbaum.md)
