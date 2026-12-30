# 7. Теорема на Линденбаум за теории и следствия

[← Тема 6](06-theories.md) · [Съдържание](../README.md#съдържание) · [Тема 8 →](08-completeness.md)

## 7.1 Теорема на Линденбаум

**Теорема** (Теорема на Линденбаум за съждителното смятане): Всяка непротиворечива теория може да се разшири до пълна теория.

**Доказателство**: Подреждаме всички формули в една безкрайна редица $`A_{1},A_{2},\ldots`$ (те са изброимо много — това може да се покаже с намиране на подходящо кодиране на формула). Нека $\Gamma$ е непротиворечива теория.

Дефинираме по индукция една растяща редица от непротиворечиви теории $`\Gamma_{0}\subseteq\Gamma_{1}\subseteq\Gamma_{2}\subseteq\ldots`$.

1\) база: $`\Gamma_{0}=_{\mathrm{def}}\Gamma`$

2\) индукционно предположение: Предполагаме, че $`\Gamma_{n}`$ вече е дефинирана.

3\) индукционна стъпка: Дефинираме $`\Gamma_{n+1}`$ по следния начин:

3.1) Ако $`\Gamma_{n}\oplus A_{n}`$ е непротиворечива полагаме $`\Gamma_{n+1}=\Gamma_{n}\oplus A_{n}`$

3.2) Ако $`\Gamma_{n}\oplus A_{n}`$ е противоречива (в този случай $`\neg A_{n}\in\Gamma_{n}`$) полагаме $`\Gamma_{n+1}=\Gamma_{n}`$.

Полагаме $`\Delta=_{\mathrm{def}} \bigcup_{n=0}^{\infty} \Gamma_{n}`$ и $\Gamma\subseteq\Delta$. Ще докажем, че $\Delta$ е пълна теория.

1\. $\Delta$ е теория

2\. $\Delta$ е непротиворечива теория

3\. $\forall A : A\in\Delta$ или $\neg A\in\Delta$

Доказателство на 1: Понеже $\Gamma\subseteq\Delta$, а $\Gamma$ съдържа всички теореми на СС следователно $\Delta$ съдържа всички теореми на СС. Трябва да пожем, че $\Delta$ е затворена относно $\mathcal{M} \mathcal{P}$. Нека $`A\in\Delta\rightarrow\exists i : A\in\Gamma_{i}`$ и $`A\Rightarrow B\in\Delta\rightarrow\exists j : A\Rightarrow B\in\Gamma_{j}`$.

Нека $`k=max\{i,j\}`$. Например $k=j$ тогава $`\Gamma_{i}\subseteq\Gamma_{j}, A\in\Gamma_{j}, A\Rightarrow B\in\Gamma_{j}`$ и $`\Gamma_{j}`$ e теория следователно е затворена относно $\mathcal{M} \mathcal{P}$ $`\rightarrow B\in\Gamma_{j}\subseteq\Delta\rightarrow B\in\Delta`$.

Доказателство на 2: Да допуснем, че $\Delta$ е противоречива теория т.е.

$`A\wedge\neg A\in\Delta\rightarrow\exists i : A\wedge\neg A\in\Gamma_{i}`$ т.е. $`\Gamma_{i}`$ е противоречива теория, което е невъзможно спрямо индуктивната дефиниция.

Доказателство на 3: Нека $A$ е произволна формула. Тогава $`\exists n : A=A_{n}`$ от безкрайната редица на формулите. Разглеждаме следните 2 случая:

1сл) $`A_{n}\in\Gamma_{n+1} \rightarrow A_{n}\in\Delta`$

2сл) $`\neg A_{n}\in\Gamma_{n}=\Gamma_{n+1} \rightarrow\neg A_{n}\in\Delta`$

Следователно $\Delta$ е пълна теория.

## 7.2 Следствия

**Следствие**: Съществуват пълни теории.

**Доказателство**: Нека $X$ е произволна теория от Теоремата на Линденбаум имаме, че съществува пълна теория $Y$ такава, че $X\subseteq Y$.

**Теорема**: Нека $\Gamma$ е пълна теория в сила са следните свойства:

1\) $\neg A\in\Gamma$ т.с.т.к. $A\notin\Gamma$

2\) $A\wedge B\in\Gamma$ т.с.т.к. $A\in\Gamma$ и $B\in\Gamma$ (вярно за произволни теории)

3\) $A\vee B\in\Gamma$ т.с.т.к. $A\in\Gamma$ или $B\in\Gamma$

**Доказателство**:

Доказателство на 1:

$(\rightarrow)$ Нека $\neg A\in\Gamma$ и да допуснем, че $A\in\Gamma$ следователно $A\wedge\neg A\in\Gamma$ т.е. $\Gamma$ е противоречива теория, което е противоречие с това, че тя е пълна теория

$\rightarrow A\notin\Gamma$.

$(\leftarrow)$ Нека $A\notin\Gamma$ и $\Gamma$ е пълна теория $\rightarrow$ $\neg A\in\Gamma$.

Доказателство на 2:

$(\leftarrow)$ Нека $A\in\Gamma$ и $B\in\Gamma$. Следната редица е исканото доказателство:

1\) $A$

2\) $B$

3\) $A\Rightarrow(B\Rightarrow A\wedge B)$ — теорема на СС

4\) $B\Rightarrow(A\wedge B)$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

5\) $A\wedge B$ — от 2) и 4) по $\mathcal{M} \mathcal{P}$ $\rightarrow A\wedge B\in\Gamma$.

$(\rightarrow)$ Нека $A\wedge B\in\Gamma$ и от Аксиома 3 $A\wedge B\Rightarrow A \in\Gamma$ следва $A\in\Gamma$, а от Аксиома 4 $A\wedge B\Rightarrow B\in\Gamma$ следва $B\in\Gamma\rightarrow A,B\in\Gamma$.

Доказателство на 3:

$(\leftarrow)$ Нека $A\in\Gamma$ или $B\in\Gamma$.

1сл) $A\in\Gamma$ и от Аксиома 6 $A\Rightarrow A\vee B \rightarrow A\vee B\in\Gamma$

2сл) $B\in\Gamma$ и от Аксиома 7 $B\Rightarrow A\vee B \rightarrow A\vee B\in\Gamma$

$(\rightarrow)$ Нека $A\vee B\in\Gamma$. $\Gamma$ е пълна теория, следователно е е дизюктивна $\rightarrow$ $A\in\Gamma$ или $B\in\Gamma$.

---

[← Тема 6](06-theories.md) · [Съдържание](../README.md#съдържание) · [Тема 8 →](08-completeness.md)
