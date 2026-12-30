# 4. Теорема за дедукцията и примери

[← Тема 3](03-axioms.md) · [Съдържание](../README.md#съдържание) · [Тема 5 →](05-inference.md)

## 4.1 Теорема за дедукцията

Ще въведем следните съкратени означения:

Вместо $`\{B_{1},\ldots,B_{m}\}\vdash A`$ ще пишем $`B_{1},\ldots,B_{m}\vdash A`$.

Вместо $`\{B_{1},\ldots,B_{m}\}\cup\{C_{1},\ldots,C_{k}\}\vdash A`$ ще пишем $`B_{1},\ldots,B_{m},C_{1},\ldots,C_{k}\vdash A`$.

**Теорема** (Права Теорема за Дедукцията): Нека $X$ е множество от формули и $A$ и $B$ са формули. Тогава ако $X,A\vdash B$ то $X\vdash A\Rightarrow B$.

**Доказателство**: Нека $X,A\vdash B$ т.е. съществува доказателство $`B_{1},\ldots,B_{n}=B`$ на $B$ от $X,A$. Ще намерим доказателство на $A\Rightarrow B$ от $X$.

**Лема**: За всяко $i=1,\ldots,n$ е вярно $`X\vdash A\Rightarrow B_{i}`$.

При $i=n$ имаме $`X\vdash A\Rightarrow B_{n} \longleftrightarrow X\vdash A\Rightarrow B (B_{n}=B)`$.

**Доказателство** (на лемата): Ще приложим индукция по $i$.

1\) база: $`i=1, X\vdash A\Rightarrow B_{1}`$ ?

За $`B_{1}`$ имаме следните възможности:

1.1) $`B_{1}`$ е аксиома или $`B_{1}\in X`$.

Следната редица е доказателство на $`X\vdash A\Rightarrow B_{1}`$. Следната редица е търсеното доказателство.

1чл.) $`B_{1}`$

2чл.) $`B_{1}\Rightarrow(A\Rightarrow B_{1})`$ — Аксиома 1

3чл.) $`A\Rightarrow B_{1}`$ — 1чл. и 2чл. по $\mathcal{M} \mathcal{P}$.

1.2) $`B_{1}=A`$. Търсим доказателство на $`A\Rightarrow B_{1}`$, но $`B_{1}=A \rightarrow A\Rightarrow A`$, което е теорема на СС от Метатеоремата.

2\) индукционно предположение: $`i=k< n`$. Предполагаме, че за $i=1,\ldots,k$ твърдението е вярно.

3\) индукционна стъпка: $i=k+1.$ Ще докажем, че от $`X\vdash A\Rightarrow B_{k+1}`$, т.е. да намерим доказателство на $`A\Rightarrow B_{k+1}`$ от $X$, разглеждаме същите случаи в както в базата.

3.1) $`B_{k+1}\in X`$ или е аксиома или $`B_{k+1}=A`$. За да намерим търсеното доказателство процедираме както в базата.

3.2) $`B_{k+1}`$ се получава от два члена $`B_{l}`$ и $`B_{m}`$ по $\mathcal{M} \mathcal{P}$, където $`l,m< k+1 \rightarrow`$ $l,m\leqslant k$ и $`B_{m}`$ e от вида $`B_{m}=(B_{l}\Rightarrow B_{k+1}).`$ От $l,m\leqslant k$ следва, че може да приложим индукционното предположение, че: $`X\vdash A\Rightarrow B_{l}`$ и $`X\vdash A\Rightarrow B_{m}`$, където $`B_{m}=(B_{l}\Rightarrow B_{k+1}).`$ Ще покажем, че $`A\Rightarrow B_{l},A\Rightarrow(B_{l}\Rightarrow B_{k+1})\vdash(A\Rightarrow B_{k+1})`$. От свойството транзитивност на $\vdash$ получаваме $`X\vdash(A\Rightarrow B_{k+1}).`$

Следната редица е нужното доказателсто:

1\) $`A\Rightarrow B_{l}`$

2\) $`A\Rightarrow(B_{l}\Rightarrow B_{k+1})`$

3\) $`(A\Rightarrow(B_{l}\Rightarrow B_{k+1}))\Rightarrow((A\Rightarrow B_{l})\Rightarrow(A\Rightarrow B_{k+1}))`$ — от Аксиома 2

4\) $`((A\Rightarrow B_{l})\Rightarrow(A\Rightarrow B_{k+1}))`$ — от 2) и 3) по $\mathcal{M} \mathcal{P}$

5\) $`A\Rightarrow B_{k+1}`$ — от 1) и 4) по $\mathcal{M} \mathcal{P}$

Следователно $`X\vdash A\Rightarrow B_{k+1}`$.

**Теорема** (Обратна Теорема за Дедукцията): Нека $X$ е множество от формули и $A$ и $B$ са формули. Тогава ако $X\vdash A\Rightarrow B$ то $X,A\vdash B$.

**Доказателство**: Нека $X\vdash A\Rightarrow B$. Нека $`A_{1},\ldots,A_{n}=(A\Rightarrow B)`$ е доказателство на $A\Rightarrow B$ от $X$. Тогава редицата $`A_{1},\ldots,A_{n}=(A\Rightarrow B),A,B`$ е доказателство на $B$ от $X,A$.

**Теорема** (Теорема за Дедукцията (ТД)): Нека $X$ е множество от формули и $A$ и $B$ са формули, то $X,A\vdash B$ т.с.т.к. $X\vdash A\Rightarrow B$.

## 4.2 Примери

1\. $`X=\{A_{1},A_{2},A_{3}\}`$. Имаме $`A_{1},A_{2},A_{3}\vdash B \longleftrightarrow A_{1},A_{2}\vdash A_{3}\Rightarrow B`$ от ТД.

$`A_{1},A_{2}\vdash A_{3}\Rightarrow B \longleftrightarrow A_{1}\vdash A_{2}\Rightarrow(A_{3}\Rightarrow B) \longleftrightarrow\varnothing\vdash A_{1}\Rightarrow(A_{2}\Rightarrow(A_{3}\Rightarrow B))`$ от ТД. (Вместо $\varnothing\vdash C$ ще пишем $\vdash C$).

2\. Да докажем следния закон: $(A\Rightarrow B)\Rightarrow((B\Rightarrow C)\Rightarrow(A\Rightarrow C))$ — закон за транзививност. Трябва да покажем, че $\varnothing\vdash(A\Rightarrow B)\Rightarrow((B\Rightarrow C)\Rightarrow(A\Rightarrow C))$.

$\longleftrightarrow A\Rightarrow B,B\Rightarrow C,A\vdash C$ от ТД.

Доказателство:

1\) $A\Rightarrow B$

2\) $B\Rightarrow C$

3\) $A$

4\) $B$ — от 1) и 3) по $\mathcal{M} \mathcal{P}$

5\) C — от 2) и 4) по $\mathcal{M} \mathcal{P}$

3\. Да докажем: $A,B\vdash A\wedge B \longleftrightarrow\varnothing\vdash A\Rightarrow(B\Rightarrow A\wedge B)$.

Доказателство:

1\) $A$

2\) $B$

3\) C — произволна аксиома

4\) $A\Rightarrow(C\Rightarrow A)$ — Аксиома 1

5\) $C\Rightarrow A$ — от 1) и 4) по $\mathcal{M} \mathcal{P}$

6\) $B\Rightarrow(C\Rightarrow B)$ — Аксиома 1

7\) $C\Rightarrow B$ — от 2) и 6) по $\mathcal{M} \mathcal{P}$

8\) $(C\Rightarrow A)\Rightarrow((C\Rightarrow B)\Rightarrow(C\Rightarrow A\wedge B))$ — Аксиома 5

9\) $(C\Rightarrow B)\Rightarrow(C\Rightarrow A\wedge B)$ — от 5) и 8) по $\mathcal{M} \mathcal{P}$

10\) $(C\Rightarrow A\wedge B)$ — от 7) и 9) по $\mathcal{M} \mathcal{P}$

11\) $A\wedge B$ — от 3) и 10) по $\mathcal{M} \mathcal{P}$

---

[← Тема 3](03-axioms.md) · [Съдържание](../README.md#съдържание) · [Тема 5 →](05-inference.md)
