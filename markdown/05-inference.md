# 5. Приложения на теоремата за дедукцията, производни правила за извод и примери

[← Тема 4](04-deduction.md) · [Съдържание](../README.md#съдържание) · [Тема 6 →](06-theories.md)

Правило: $\frac{X,\neg A\vdash B, X,\neg A\vdash\neg B}{X\vdash A}$ (правило за свеждане към абсурд)

**Теорема**: $X,\neg A\vdash B$ и $X,\neg A\vdash\neg B$ то $X\vdash A$.

**Доказателство**: Ще докажем правилото за привеждане към абсурд.

Нека $X,\neg A\vdash B\longleftrightarrow X\vdash\neg A\Rightarrow B$ от ТД и $X,\neg A\vdash\neg B \longleftrightarrow X\vdash\neg A\Rightarrow\neg B$. Ще докажем, че $\neg A\Rightarrow B,\neg A\Rightarrow\neg B\vdash A$.

Тогава от транзитивността на $\vdash$ получаваме $X\vdash A$.

Следната редица е търсеното доказателство:

1\) $\neg A\Rightarrow B$

2\) $\neg A\Rightarrow\neg B$

3\) $(\neg A\Rightarrow B)\Rightarrow((\neg A\Rightarrow\neg B)\Rightarrow\neg\neg A)$ — Аксиома 9

4\) $(\neg A\Rightarrow\neg B)\Rightarrow\neg\neg A$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

5\) $\neg\neg A$ — от 2) и 4) по $\mathcal{M} \mathcal{P}$

6\) $\neg\neg A\Rightarrow A$ — Аксиома 10

7\) $A$ — от 5) и 6) по $\mathcal{M} \mathcal{P}$

Нека разгледаме следния логически закон: $\neg(A\wedge\neg A)$ — закон за непротиворечие. Трябва да покажем, че $\varnothing\vdash\neg(A\wedge\neg A)$ или от правилото за привеждане към абсурд имаме следното: $\neg\neg(A\wedge\neg A)\vdash$ да получим абсурд примерно $\neg\neg(A\wedge\neg A)\vdash A\wedge\neg A.$ От Аксиома 10($\neg\neg A\Rightarrow A$), $\varnothing\vdash\neg\neg A\Rightarrow A$ и ТД следва $\neg\neg A\vdash A \rightarrow\neg\neg(A\wedge\neg A)\vdash A\wedge\neg A$. От Аксиома 3 $(A\wedge B\Rightarrow A)$ имаме, че $A\wedge\neg A\vdash A$ (от ТД), а от Аксиома 4 $(A\wedge B\Rightarrow B)$ имаме $A\wedge\neg A\Rightarrow\neg A$ (от ТД).

Имаме $`\frac{\neg\neg(A\wedge\neg A)\vdash A \;\text{и}\; \neg\neg(A\wedge\neg A)\vdash\neg A}{\varnothing\vdash\neg(A\wedge\neg A)}`$ (правило за привеждане към абсурд).

Правило: $\frac{X,A\vdash B, X,A\vdash\neg B}{X\vdash\neg A}$ (негативна форма на правилотото за привеждане към абсурд).

Правило: $\frac{X,\neg A\vdash B\wedge\neg B}{X\vdash A}$ (правило за извод чрез свеждане към противоречие $B\wedge\neg B)$

Формулата $\neg B\Rightarrow\neg A$ наричаме контрапозиция на $A\Rightarrow B$.

Правила: $\frac{A\vdash B}{\neg B\vdash\neg A}$ и $\frac{\neg B\vdash\neg A}{A\vdash B}$ (правила за контрапозицията).

$(A\Rightarrow B)\Longleftrightarrow(\neg B\Rightarrow\neg A)$ (закон за контрапозицията)

Правила: $\frac{X,A\vdash B}{X,\neg B\vdash\neg A}$ и $\frac{X,\neg B\vdash\neg A}{X,A\vdash B}$ (правила за разширена контрапозиция)

Доказателство: на правилата за разширена контрапозиция.

1\) $\frac{X,A\vdash B}{X,\neg B\vdash\neg A}$. Нека $X,A\vdash B$ ще докажем, че $X,\neg B\vdash\neg A$. $X,A\vdash B \longleftrightarrow$ $X\vdash A\Rightarrow B$ от ТД. $X,\neg B\vdash\neg A \longleftrightarrow X\vdash\neg B\Rightarrow\neg A$ от ТД. Ще покажем, че $A\Rightarrow B\vdash\neg B\Rightarrow\neg A$ т.е. $A\Rightarrow B,\neg B\vdash\neg A$ от ТД. Ще използваме правилото за привеждане към абсурд:

$\frac{A\Rightarrow B,\neg B,A(\neg\neg A)\vdash C\wedge\neg C}{A\Rightarrow B,\neg B\vdash\neg A}$, където $C\wedge\neg C$ е абсурд.

Построчваме следната редица, която е търсеното доказателство:

1\) $A\Rightarrow B$

2\) $\neg B$

3\) $A$

4\) $B$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

Където от 2) и 4) получаваме абсурд, следователно $A\Rightarrow B\vdash\neg B\Rightarrow\neg A$ от ТД.

Имаме $X\vdash A\Rightarrow B, A\Rightarrow B\vdash\neg B\Rightarrow\neg A$ от транзитивността на $\vdash$ следва $X\vdash\neg B\Rightarrow\neg A$.

2\) $\frac{X,\neg B\vdash\neg A}{X,A\vdash B}$. Нека $X,\neg B\vdash\neg A \longleftrightarrow X\vdash\neg B\Rightarrow\neg A$ от ТД. Ще докажем, че $X,A\vdash B \longleftrightarrow X\vdash A\Rightarrow B$ от ТД. Ще покажем, че $\neg B\Rightarrow\neg A\vdash A\Rightarrow B \longleftrightarrow$ $\neg B\Rightarrow\neg A,A\vdash B$. Ще използваме правилото за привеждане към абсурд:

$\frac{\neg B\Rightarrow\neg A,A,\neg B\vdash C\wedge\neg C}{\neg B\Rightarrow\neg A,A\vdash B}$, където $C\wedge\neg C$ е абсурд.

Построчваме следната редица, която е търсеното доказателсто:

1\) $\neg B\Rightarrow\neg A$

2\) $A$

3\) $\neg B$

4\) $\neg A$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

Където от 2) и 4) получаваме абсурд, следователно $\neg B\Rightarrow\neg A,A\vdash B \longleftrightarrow$ $\neg B\Rightarrow\neg A\vdash A\Rightarrow B$ от ТД.

Имаме $X\vdash\neg B\Rightarrow\neg A, \neg B\Rightarrow\neg A\vdash A\Rightarrow B$ от транзитивността на $\vdash$ следва $X\vdash A\Rightarrow B$.

Да разгледаме следния закон на ДеМорган: $\neg(A\vee B)\Longleftrightarrow\neg A\wedge\neg B$.

Ще го докажем синтактично в едната посока: $\neg(A\vee B)\Rightarrow\neg A\wedge\neg B$ следователно трябва да намерим доказателство на $\varnothing\vdash\neg(A\vee B)\Rightarrow\neg A\wedge\neg B$ $\longleftrightarrow\neg(A\vee B)\vdash\neg A\wedge\neg B$ от ТД. Трябва да покажем $\neg(A\vee B)\vdash\neg A$ и $\neg(A\vee B)\vdash\neg B \rightarrow\neg(A\vee B)\vdash\neg A\wedge\neg B$.

Като използваме правилото за контрапозиция получаваме следното:

$\frac{A\vdash A\vee B}{\neg(A\vee B)\vdash\neg A}$, а $A\vdash A\vee B$ е изпълнено от Аксиома 6($A\Rightarrow A\vee B$) и ТД.

$\frac{B\vdash A\vee B}{\neg(A\vee B)\vdash\neg B}$, a $B\vdash A\vee B$ е изпълнено от Акисома 7($B\Rightarrow A\vee B$) и ТД.

Следователно $\neg(A\vee B)\vdash\neg A\wedge\neg B$.

Нека докажем, че $A\wedge\neg A\vdash B$ където $B$ е произволна формула.

Като използваме правилото за привеждане към абсурд получаваме следното:

$\frac{A\wedge\neg A,\neg B\vdash\mathbf{0}}{A\wedge\neg A\vdash B}$, $\mathbf{0}$-логически абсурд.

От свойството рефлексивност на $\vdash$ имаме $A\wedge\neg A,\neg B\vdash A\wedge\neg A$, следователно $A\wedge\neg A\vdash B$.

**Дефиниция**: $`A\vdash\dashv B =_{\mathrm{def}}A\vdash B`$ и $B\vdash A$ ($\vdash\dashv$ наричаме синтактична еквиваленция).

Примерно $A\wedge\neg A\vdash B\wedge\neg B$ и $B\wedge\neg B\vdash A\wedge\neg A$ можем да запишем по следния начин $A\wedge\neg A\vdash\dashv B\wedge\neg B$.

**Лема**: Нека $T$ е произволна теорема на СС. Тогава $\neg T\vdash\dashv A\wedge\neg A$.

**Доказателство**:

($\dashv$) $A\wedge\neg A\vdash B, B=\neg T \rightarrow A\wedge\neg A\vdash\neg T$.

($\vdash$) $\neg T\vdash A\wedge\neg A$ ?

Ще използваме следния закон на СС: $P\Rightarrow(\neg P\Rightarrow Q)$.

Доказателство на закона: Трябва да докажем $\varnothing\vdash P\Rightarrow(\neg P\Rightarrow Q) \longleftrightarrow$ $P\vdash\neg P\Rightarrow Q \longleftrightarrow P,\neg P\vdash Q$ от ТД. Като приложим правилото за привеждане към абсурд получаваме: $\frac{P,\neg P,\neg Q\vdash\mathbf{0}}{P,\neg P\vdash Q}$, $\mathbf{0}$ — абсурд.

От рефлексивността на $\vdash$ имаме $P,\neg P,\neg Q\vdash P$ и $P,\neg P,\neg Q\vdash\neg P \rightarrow$ $P,\neg P,\neg Q\vdash P\wedge\neg P$, следователно $P,\neg P\vdash Q$. Ще докажем по-силното твърдение $\neg T\vdash Q$, където $Q$ е произволна формула, а при $Q=A\wedge\neg A$ получаваме исканото доказателство.

1\) $\neg T$

2\) $T$ — $T$ е теорема

3\) $T\Rightarrow(\neg T\Rightarrow Q)$ — Теорема на СС

4\) $\neg T\Rightarrow Q$ — от 2) и 3) по $\mathcal{M} \mathcal{P}$

5\) $Q$ — от 1) и 4) по $\mathcal{M} \mathcal{P}$ и при $Q=A\wedge\neg A$ получаваме $\neg T\vdash\dashv A\wedge\neg A$.

Връзка между импликация и отрицание

**Твърдение**: $\neg A\vdash\dashv A\Rightarrow B\wedge\neg B ( \neg A\vdash\dashv A\Rightarrow\mathbf{0})$.

**Доказателство**:

$(\vdash) \neg A\vdash A\Rightarrow B\wedge\neg B \longleftrightarrow\neg A,A\vdash B\wedge\neg B$, което се показва директно с прилагане на правилото за привеждане към абсурд.

$(\dashv) A\Rightarrow B\wedge\neg B\vdash\neg A$ ? Прилагаме правилото за привеждане към абсурд:

$\frac{A\Rightarrow B\wedge\neg B,A\vdash\mathbf{0}}{A\Rightarrow B\wedge\neg B\vdash\neg A}$. Имаме $A\Rightarrow B\wedge\neg B,A\vdash(B\wedge\neg B)=\mathbf{0}$ се получава по $\mathcal{M} \mathcal{P}$.

Ще докажем и обратната посока на закона на ДеМорган:

$\neg A\wedge\neg B\vdash\neg(A\vee B)$. Ще приложим правилото за привеждане към абсурд:

$\frac{\neg A\wedge\neg B,A\vee B\vdash\mathbf{0}}{\neg A\wedge\neg B\vdash\neg(A\vee B)} ?$

1\) $\neg A\wedge\neg B$

2\) $A\vee B$

3\) $\neg A\wedge\neg B\Rightarrow\neg A$ — Аксиома 3

4\) $\neg A$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

5\) $\neg A\wedge\neg B\Rightarrow\neg B$ — Аксиома 4

6\) $\neg B$ — от 1) и 5) по $\mathcal{M} \mathcal{P}$

7\) $\neg A\Rightarrow(A\Rightarrow B\wedge\neg B)$ — Теорема на СС ($P\Rightarrow(\neg P\Rightarrow Q)$)

8\) $A\Rightarrow B\wedge\neg B$ — от 4) и 7) по $\mathcal{M} \mathcal{P}$

9\) $\neg B\Rightarrow(B\Rightarrow B\wedge\neg B)$ — Теорема на СС (връзката между импликация и отрицание)

10\) $B\Rightarrow B\wedge\neg B$ — от 6) и 9) по $\mathcal{M} \mathcal{P}$

11\) $(A\Rightarrow B\wedge\neg B)\Rightarrow((B\Rightarrow B\wedge\neg B)\Rightarrow((A\vee B)\Rightarrow(B\wedge\neg B)))$ — Аксиома 8

12\) $(B\Rightarrow B\wedge\neg B)\Rightarrow((A\vee B)\Rightarrow(B\wedge\neg B))$ — от 8) и 11) по $\mathcal{M} \mathcal{P}$

13\) $(A\vee B)\Rightarrow(B\wedge\neg B)$ — от 10) и 12) по $\mathcal{M} \mathcal{P}$

14\) $((A\vee B)\Rightarrow(B\wedge\neg B))\Rightarrow\neg(A\vee B)$

15\) $\neg(A\vee B)$ — от 13) и 14) по $\mathcal{M} \mathcal{P}$

Ще докажем следния закон: $A\vee\neg A$ — закон за изключващото трето.

Ще приложим правилото за привеждане към абсурд:

$\frac{\neg(A\vee\neg A)\vdash\mathbf{0}}{\varnothing\vdash A\vee\neg A}$, от закона на ДеМорган $\neg(A\vee\neg A)\vdash\neg A\wedge\neg\neg A\vdash\neg A\wedge A=\mathbf{0}$, което е абсурд.

---

[← Тема 4](04-deduction.md) · [Съдържание](../README.md#съдържание) · [Тема 6 →](06-theories.md)
