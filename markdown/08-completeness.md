# 8. Канонични оценки, породени от максимални теории, теореми за пълнота и компактност

[← Тема 7](07-lindenbaum.md) · [Съдържание](../README.md#съдържание) · [Тема 9 →](09-predicate-logic.md)

## 8.1 Канонични оценки породени от максимални теории

**Дефиниция**: Нека $\Gamma$ е максимална теория. Дефинираме оценка $`V_{\Gamma}`$ на съждителните променливи по следния начин: $`V_{\Gamma}(p)=\begin{cases}1, & p\in\Gamma\\ 0, & \neg p\in\Gamma\end{cases}`$.

**Теорема** (Теорема за истинност на каноничните оценки): Нека $\Gamma$ е максимална теория. Тогава за произволна формула $A$ е вярно:

$`(i) V_{\Gamma}(A)=1`$ т.с.т.к. $A\in\Gamma$

$`(i i) V_{\Gamma}(A)=0`$ т.с.т.к. $A\notin\Gamma$

**Доказателство**:

Доказателство на: Твърдението $(i)\rightarrow(i i)$. Нека $`V_{\Gamma}(A)=0 \longleftrightarrow`$ $`V_{\Gamma}(A)\neq1 \longleftrightarrow_{(i)}`$ $A\notin\Gamma$.

Твърдението $(i)$ ще докажем с индукция по постояването на формулата $A$.

1\) база: Нека $A=p$- съждителна променлива. Тогава $`V_{\Gamma}(A)=V_{\Gamma}(p)=1 \longleftrightarrow`$ $p\in\Gamma$ от дефиницията на $`V_{\Gamma}`$.

2\) индукционно предположение: Нека твърдението е вярно за формулите $B$ и $C$.

3\) индукционна стъпка:

3.1) $`A=\neg B : V_{\Gamma}(\neg B)=1 \longleftrightarrow V_{\Gamma}(B)=0 \longleftrightarrow B\notin\Gamma`$ (от индукционното предположение) $\longleftrightarrow\neg B\in\Gamma$, защото $\Gamma$ е пълна теория.

3.2) $`A=B\wedge C : V_{\Gamma}(B\wedge C)=1 \longleftrightarrow V_{\Gamma}(B)=1`$ и $`V_{\Gamma}(C)=1 \longleftrightarrow B\in\Gamma`$ и $C\in\Gamma$ (от индукционната хипотеза) $\longleftrightarrow B\wedge C\in\Gamma$.

3.3) $`A=B\vee C : V_{\Gamma}(B\vee C)=1 \longleftrightarrow`$ (от ИП) $`V_{\Gamma}(B)=1`$ или $`V_{\Gamma}(C)=1`$ $\longleftrightarrow$ $B\vee C\in\Gamma$ (от това, че $\Gamma$ е пълна=дизюнктивна теория).

3.4) $`A=B\Rightarrow C : V_{\Gamma}(B\Rightarrow C)=1`$. От следната теорема на СС $`(B\Rightarrow C)\Longleftrightarrow\neg B\vee C \rightarrow V_{\Gamma}(\neg B\vee C)=1 \longleftrightarrow V_{\Gamma}(\neg B)=1`$ или $`V_{\Gamma}(C)=1 \longleftrightarrow`$ (от ИП) $`V_{\Gamma}(B)=0`$ или $`V_{\Gamma}(C)=1`$ $\longleftrightarrow B\notin\Gamma$ или $C\in\Gamma\longleftrightarrow$ (от това, че $\Gamma$ е пълна=максимална теория) $\neg B\in\Gamma$ или $C\in\Gamma\longleftrightarrow\neg B\vee C\in\Gamma\longleftrightarrow B\Rightarrow C\in\Gamma$.

## 8.2 Теорема за пълнота на съждителното смятане

**Теорема** (Теорема за пълнота на съждителното смятане): Нека $X$ е множество от формули и $A$ е формула. Тогава следните две еквивалентности са в сила

$(i) X\vdash A \longleftrightarrow X\vDash A$

$(i i) A$ е теорема на СС т.с.т.к. $A$ е логически закон.

**Доказателство**: Ще докажем следното твърдение $(i)\rightarrow(i i)$. Нека $A$ теорема на СС $`\longleftrightarrow\varnothing\vdash A \longleftrightarrow_{(i)} \varnothing\vDash A \longleftrightarrow A`$ е логически закон.

Доказателство на $(i)$:

$(\rightarrow)$ Твърдението в тази посока се нарича Теорема за коректност на $\vdash$.

Нека $X\vdash A$ т.е. съществува доказателство $`A_{1},\ldots,A_{n}=A`$ на $A$ от $X$. Ще докажем, че $X\vDash A$ т.е. всеки модел на $X$ е модел на $A$.

**Лема**: За всяко $i=1,\ldots,n$ $`X\vDash A_{i}`$.

1\) база: $i=1$ т.е. $`X\vDash A_{1}`$. За $`A_{1}`$ имаме два случая':

1.1) $`A_{1}\in X \rightarrow X\vDash A_{1}`$ (от свойството рефлексивност на $\vDash$)

1.2) $`A_{1}`$ е аксиома на СС. Нека $v$ е произволен модел на $X$. Понеже всички аксиоми са логически закони на СС имаме $`v(A_{1})=1`$ т.е. $v$ е модел на $`A_{1} \rightarrow`$ $`X\vDash A_{1}`$.

2\) индукционно предположение: Нека за $`i=1,\ldots,k< n`$ твърдението е вярно.

3\) индукционна стъпка: $i=k+1$. За $`A_{k+1}`$ имаме следните случаи:

3.1) $`A_{k+1}\in X \rightarrow X\vDash A_{k+1}`$ (от свойството рефлексивност на $\vDash$)

3.2) $`A_{k+1}`$ е аксиома на СС. Нека $v$ е произволен модел на $X$. Понеже всички аксиоми са логически закони на СС имаме $`v(A_{k+1})=1`$ т.е. $v$ е модел на $`A_{k+1} \rightarrow`$ $`X\vDash A_{k+1}`$.

3.3) $`A_{k+1}`$ се получава от $`A_{l}`$ и $`A_{p}=A_{l}\Rightarrow A_{k+1}`$ по $\mathcal{M} \mathcal{P}$, където $l,p\leqslant k$. От индукционното предположение имаме, че за $`A_{l}`$ и $`A_{p}`$ твърдението е вярно.

Следователно имаме $`X\vDash A_{l}, X\vDash A_{l}\Rightarrow A_{k+1}`$ и $`A_{l},A_{l}\Rightarrow A_{k+1}\vDash A_{k+1}`$ и от свойството транзитивност на $\vDash$ получаваме $`X\vDash A_{k+1}`$. Нека $v$ е модел на $`A_{l}`$ и $`A_{l}\Rightarrow A_{k+1} \rightarrow v(A_{l})=1`$ и $`v(A_{l}\Rightarrow A_{k+1})=1`$ тогава $`v(A_{k+1})=1`$.

$(\leftarrow)$ Нека $X\vDash A$ и нека допуснем, че $X\nvdash A$. От $X\nvdash A$ имаме, че $A\notin\mathrm{Th}(X)$.

Нека $`\Gamma_{0}=\mathrm{Th}(X)\oplus\neg A, \Gamma_{0}`$ е теория. Ще докажем, че $`\Gamma_{0}`$ е непротиворечива.

Да допуснем, че тя е противоречива. От критерия за противоречивост имаме, че ако $\mathrm{Th}(X)\oplus\neg A$ е противоречива то $\neg\neg A\in\mathrm{Th}(X)$, а от Аксиома 10 ($\neg\neg A\Rightarrow A$) имаме, че $A\in\mathrm{Th}(X)$ т.е. $X\vdash A$, което е в противоречие с $X\nvdash A$.

Следователно $`\Gamma_{0}`$ е непротиворечива теория. Тогава от Теоремата на Линденбаум следва, че съществува максимална теория $\Delta$ такава, че $`\Gamma_{0}\subseteq\Delta`$ т.е. $\mathrm{Th}(X)+\neg A\subseteq\Delta$. Имаме $X\subseteq\mathrm{Th}(X)\subseteq\mathrm{Th}(X)+\neg A\subseteq\Delta\rightarrow X\subseteq\Delta$ и $\neg A\in\mathrm{Th}(X)+\neg A\subseteq\Delta\rightarrow\neg A\in\Delta$ и $\Delta$ е максимална теория $\rightarrow$ $A\notin\Delta$.

Дефинираме оценката $`V_{\Delta}`$. Понеже $A\notin\Delta$ и от Теоремата за истинност на каноничните оценки имаме $`V_{\Delta}(A)=0`$. $X\subseteq\Delta$ значи за всяка формула $B\in X$ имаме, че $B\in\Delta$ и следователно $`V_{\Delta}(B)=1`$ т.е. $`V_{\Delta}`$ е модел на $`X \rightarrow V_{\Delta}`$ не е модел на $A$, следователно $X\nvDash A$ ($`V_{\Delta}`$ е модел на $X$ но не е модел на $A$) получаваме противоречие $\rightarrow X\vdash A$.

**Следствие**: Съществува алгоритъм, по който можем да познаваме дали една формула е теорема на СС.

**Доказателство**: Чрез таблица за истинност и твърдението, че логическите закони за теореми на СС.

## 8.3 Теорема за компактност

**Теорема** (Теорема за компактност): Ако $X\vDash A$ то съществува крайно $`X_{0}\subseteq X`$ такова, че $`X_{0}\vDash A`$.

**Доказателство**: От Теоремата за пълнота имаме $X\vDash A \longleftrightarrow X\vdash A$, от свойството за компактност имаме, че съществува крайно $`X_{0}\subseteq X : X_{0}\vdash A`$ и от Теоремата за пълнота имаме $`X_{0}\vdash A \longleftrightarrow X_{0}\vDash A`$.

**Теорема** (Теорема за компактност II форма): Едно множество от формули $X$ има модел т.с.т.к. всяко негово крайно подмножество има модел.

**Доказателство**:

$(\rightarrow)$ Нека $X$ има модел, следователно съществува оценка $v$ такава, че за всяка формула $B\in X, v(B)=1$. Нека $`X_{0}`$ e крайно подмножество на $X$, следователно $v$ е модел и на $`X_{0}`$.

$(\leftarrow)$ Нека всяко крайно подмножесто на $X$ има модел и да допуснем, че $X$ няма модел, но $X$ няма модел т.с.т.к. $X\vDash A\wedge\neg A$. По Теоремата за компактност следва, че съществува крайно подмножество $`X_{0}\subseteq X`$ такава, че $`X_{0}\vDash A\wedge\neg A`$. От Лемата ($X$ няма модел т.с.т.к. $X\vDash A\wedge\neg A$) следва, че $`X_{0}`$ няма модел. Това противоречи на условието, че всяко крайно подмножество на $X$ има модел.

---

[← Тема 7](07-lindenbaum.md) · [Съдържание](../README.md#съдържание) · [Тема 9 →](09-predicate-logic.md)
