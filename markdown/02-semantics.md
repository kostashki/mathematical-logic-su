# 2. Семантика на съждителното смятане, логически закони, еквивалентност на формули, нормални форми и логическо следване

[← Тема 1](01-syntax.md) · [Съдържание](../README.md#съдържание) · [Тема 3 →](03-axioms.md)

## 2.1 Семантика на съждителното смятане

Логическата стойност на формулите може да бъде „истина“ ($\mathbf{1}$) и „неистина“ — лъжа ($\mathbf{0}$).

**Дефиниция**: Оценка $v$ на съждителните променливите е функция от вида $`v:\mathrm{Var}\rightarrow\{\mathbf{0},\mathbf{1}\}`$.

Оценка на формулите при дадена оценка на променливите:

$A=p$

$v(A)=v(p)$

$`v(\neg A)=\mathbf{1} \longleftrightarrow_{\mathrm{def}} v(A)=\mathbf{0}`$

$v(\neg A)=\mathbf{0} \longleftrightarrow v(A)=\mathbf{1}$

$`v(A\wedge B)=\mathbf{1} \longleftrightarrow_{\mathrm{def}}v(A)=\mathbf{1}`$ и $v(B)=\mathbf{1}$

$`v*(A\wedge B)=\mathbf{0} \longleftrightarrow v(A)=\mathbf{0}`$ или $v(B)=\mathbf{0}$

$`v(A\vee B)=\mathbf{1} \longleftrightarrow_{\mathrm{def}}v(A)=\mathbf{1}`$ или $v(B)=\mathbf{1}$

$v(A\vee B)=\mathbf{0} \longleftrightarrow v(A)=\mathbf{0}$ и $v(B)=\mathbf{0}$

$`v(A\Rightarrow B)=\mathbf{0} \longleftrightarrow_{\mathrm{def}}v(A)=\mathbf{1}`$ и $v(B)=\mathbf{0}$

$v(A\Rightarrow B)=\mathbf{1} \longleftrightarrow v(A)=\mathbf{0}$ или $v(B)=\mathbf{1}$

$`v(A\Longleftrightarrow B)=\mathbf{1} \longleftrightarrow_{\mathrm{def}}v(A)=v(B)`$

$v(A\Longleftrightarrow B)=\mathbf{0} \longleftrightarrow v(A)\neq v(B)$ или $v(A\wedge B)=\mathbf{1} \longleftrightarrow v(A).v(B)=\mathbf{1}$

$v(A\Rightarrow B)=\mathbf{1} \longleftrightarrow v(A)\leqslant v(B)$

## 2.2 Логически закони

**Дефиниция**: Логически закон е формула $A$ такава, че за всяка оценка $v$ $v(A)=\mathbf{1}$.

Примери:

$A\vee\neg A$ — закон за изключеното трето.

$\neg(A\wedge\neg A)$ — закон за непротиворечието.

$A\Longleftrightarrow A$ — закон за тъждеството.

$((A\Rightarrow B)\wedge(A\Rightarrow\neg B))\Rightarrow\neg A$ — закон за привеждане към абсурд.

$(A\Rightarrow(B\wedge\neg B))\Rightarrow\neg A$ — друг вид на закон за привеждане към абсурд.

$((\neg A\Rightarrow B)\wedge(\neg A\Rightarrow\neg B))\Rightarrow A$ — друг вид закон за привеждане към абсурд (разсъждение чрез допускане на противното).

Може да проверим дали дадена формула е логически закон с метода пълното изчерпване като даваме всички възможни оценки за променливите.

Примерно за формула с $n$ съждителни променливи имаме $2^{n}$ възможни оценки.

Съществува и друг метод за проверка: съкратена проверка.

Пример за съкратена проверка на формулата $\alpha=((\neg A\Rightarrow B)\wedge(\neg A\Rightarrow\neg B))\Rightarrow A$.

Да допуснем, че съществува оценка $v$ за която $v(\alpha)=\mathbf{0}$. Записваме това по следния начин:

```math
\begin{array}{cccccccccccc}
((\neg & A & \Rightarrow & B) & \wedge & (\neg & A & \Rightarrow & \neg & B)) & \Rightarrow & A \\
\mathbf{1} & \mathbf{0} & \mathbf{1} & \mathbf{1} & \mathbf{1} & \mathbf{1} & \mathbf{0} & \mathbf{1} & \mathbf{0} & \mathbf{1} & \mathbf{0} & \mathbf{0} \\
 & & & & & & & \mathbf{0} & & & &
\end{array}
```

Получаваме противоречие, с което доказахме, че $\alpha$ е логически закон.

## 2.3 Еквивалентност на формули

**Дефиниция**: Логическа еквивалентност на формулите е релация на две формули такава, че формулите $A$ и $B$ са еквивалентни ($A\equiv B$) т.с.т.к. за всяка оценка $v$ имаме $v(A)=v(B)$.

**Лема**: Нека $A$ и $B$ са формули. Тогава $A\equiv B$ т.с.т.к. $A\Longleftrightarrow B$ е логически закон.

**Доказателство**:

($\rightarrow$) Нека $A\equiv B$. От дефиницията на еквивалентност имаме, че за всяка оценка $v:v(A)=v(B)$ т.е. за всяка оценка имаме $v(A\Longleftrightarrow B)=1$ т.е. $A\Longleftrightarrow B$ е логически закон.

$(\leftarrow)$ Нека $A\Longleftrightarrow B$ е логически закон т.е. за всяка оценка $v:v(A\Longleftrightarrow B)=1$ т.е. $v(A)=v(B)$ за всяка оценка $v$, следователно $A\equiv B$.

Свойства на релацията $\equiv$:

1\) $A\equiv A$

2\) $A\equiv B \rightarrow B\equiv A$ ($v(A)=v(B) \longleftrightarrow v(B)=v(A)$)

3\) $A\equiv B$ и $B\equiv C \rightarrow A\equiv C$

**Примерни тъждества**:

1\) $A\wedge A\equiv A$ (идемпотентност на $\wedge$)

2\) $A\wedge B\equiv B\wedge A$ (комутативност на $\wedge$)

3\) $A\wedge(B\wedge C)\equiv(A\wedge B)\wedge C$ (асоциативност на $\wedge$)

4\) $A\vee A\equiv A$ (идемпотентност на $\vee$)

5\) $A\vee B=B\vee A$ (комутативност на $\vee$)

6\) $A\vee(B\vee C)\equiv(A\vee B)\vee C$ (асоциативност на $\vee$)

7\) $A\wedge(A\vee B)\equiv A$ (закон за поглъщането)

8\) $A\vee(A\wedge B)\equiv A$ (закон за поглъщането)

9\) $A\wedge(B\vee C)\equiv(A\wedge B)\vee(A\wedge C)$ (дистрибутивен закон на $\wedge$ относно $\vee$)

10\) $A\vee(B\wedge C)\equiv(A\vee B)\wedge(A\vee C)$ (дистрибутивен закон на $\vee$ относно $\wedge$)

11\) $\neg\neg A\equiv A$ (закон за двойното отрицание)

12\) $\neg(A\wedge B)\equiv\neg A\vee\neg B$ (закон на Де Морган)

13\) $\neg(A\vee B)\equiv\neg A\wedge\neg B$ (закон на Де Морган)

14\) $A\Rightarrow B\equiv\neg A\vee B$

15\) $A\Longleftrightarrow B\equiv(A\Rightarrow B)\wedge(B\Rightarrow A)$

16\) $A\Longleftrightarrow B\equiv(\neg A\vee B)\wedge(\neg B\vee A)$

$`\mathbf{1} =_{\mathrm{def}} p\vee\neg p`$ — където $p$ е фиксирана променлива

$`\mathbf{0} =_{\mathrm{def}} \neg\mathbf{1}`$ ($\mathbf{0}$ наричаме логически абсурд)

17\) $\neg\mathbf{0} \equiv\mathbf{1}$

18\) $\mathbf{0} \wedge A\equiv\mathbf{0}$

19\) $\mathbf{0} \vee A\equiv A$

20\) $\mathbf{1} \wedge A\equiv A$

21\) $\mathbf{1} \vee A\equiv1$

22\) Ако $A$ е логически закон то $A\equiv\mathbf{1}$

23\) Ако $A$ е логически закон то $A\equiv\neg\mathbf{0}$

**Теорема** (Теорема за еквивалентната замяна, I форма):

Нека $A,B$ и C са формули и $B\equiv C$. Нека $A(B)$ означава формулата $A$, в която $B$ е подформула фиксирана по място, а $A(C)$ означава замяна на $B$ с $C$ в $A$ на същото място. Тогава имаме, че $A(B)\equiv A(C).$

$`A^{/ \vert--( B)--\vert A(B)}_{\backslash\vert--( C)--\vert A(C)}`$

Нека $p$ е променлива която не се среща в $A$ и в $B$:

от $A \vert--( B)--\vert$ следва, че $A(p) \vert--( p)--\vert$

С $A(p/C)$ бележим, че променливата $p$ се замества с $C$. При $A(p/C)$ имаме $A(C) \vert--( C)--\vert$

**Лема** (1): Ако $P\equiv Q$ то $\neg P\equiv\neg Q$.

**Доказателство**:

Нека $P\equiv Q$ т.е. за всяка оценка $v :v(P)=v(Q).$ Трябва да докажем, че за всяка оценка $v$ имаме $v(\neg P)=v(\neg Q)$. Ще разгледаме следните 2 случая.

Случай 1: $v(P)=1 \rightarrow v(\neg P)=0$ и $v(Q)=1 \rightarrow v(\neg Q)=0 \rightarrow v(\neg P)=v(\neg Q).$

Случай 2: $v(P)=0 \rightarrow v(\neg P)=1$ и $v(Q)=0 \rightarrow v(\neg Q)=1 \rightarrow v(\neg P)=v(\neg Q).$

От Случай 1 и Случай 2 следва, че $\neg P\equiv\neg Q$.

**Лема** (2): Ако $P\equiv Q$ то $C\circ P\equiv C\circ Q$ и $P\circ C\equiv Q\circ C$, където $\circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$.

**Доказателство**:

Ще разгледаме само случая $C\circ P\equiv C\circ Q$, при който $\circ=\wedge$ за другите логически съюзи разсъжденията са аналогични.

Имаме $C\wedge P\equiv C\wedge Q$ и $P\equiv Q \rightarrow v(P)=v(Q).$

Случай 1: $v(P)=1$ и $v(P)=v(Q) \rightarrow v(Q)=1$

Случай 1.1: $v(C)=1 \rightarrow v(C\wedge P)=1$ и $v(C\wedge Q)=1 \rightarrow v(C\wedge P)=v(C\wedge Q) \rightarrow$ $C\wedge P\equiv C\wedge Q$.

Случай 1.2: $v(C)=0 \rightarrow v(C\wedge P)=0$ и $v(C\wedge Q)=0 \rightarrow v(C\wedge P)=v(C\wedge Q) \rightarrow$ $C\wedge P\equiv C\wedge Q$.

Случай 2: $v(P)=0$ и $v(P)=v(Q) \rightarrow v(Q)=0$

Случай 2.1: $v(C)=1 \rightarrow v(C\wedge P)=0$ и $v(C\wedge Q)=0 \rightarrow v(C\wedge P)=v(C\wedge Q) \rightarrow$ $C\wedge P\equiv C\wedge Q$.

Случай 2.2: $v(C)=0 \rightarrow v(C\wedge P)=0$ и $v(C\wedge Q)=0 \rightarrow v(C\wedge P)=v(C\wedge Q)\rightarrow$ $C\wedge P\equiv C\wedge Q.$

**Теорема** (Теорема за еквивалентната замяна, II форма):

Нека $A$ е формула, $p$ е съждителна променлива с най-много едно срещане в $A$ и нека $B\equiv C$ ($B$ и $C$ са еквивалентни формули). Тогава $A(p/B)\equiv A(p/C)$.

**Доказателство**:

Ще докажем теоремата с индукция по сложността на формулата $A$.

1\) база: $A$ е съждителна променлива $q$. Променливата $p$ има най-много едно срещане в $A$.

Случай 1: $p$ не се среща в $A$ ($A=q$) следователно $A(p/B)=q, A(p/C)=q$ и $q\equiv q \rightarrow A(p/B)\equiv A(p/C).$

Случай 2: $p$ се среща в $A$ ($A=q$) т.е. $p=q$ т.е. $A=p$. Имаме, че:

$A(p/B)=B$ и $A(p/C)=C$ и от $B\equiv C \rightarrow A(p/B)\equiv A(p/C)$.

2\) индукционно предположение: Нека $A$ е от вида $\neg P$ или $P\circ Q$ и предполагаме че за $P$ и $Q$ твърдението е вярно.

3\) индукционна стъпка:

Случай 1: $A=\neg P, p$ има най-много едно срещане в $A$.

Случай 1.1: $p$ не се среща в $A \rightarrow$ $A(p/B)=A$ и $A(p/C)=A$ и понеже $A\equiv A$ следва, че $A(p/B)\equiv A(p/C)$.

Случай 1.2: $p$ се среща на единствено място в $A$. Имаме, че $A(p/B)=\neg(P(p/B))$ и $A(p/C)=\neg(P(p/C))$. От индукционното предположение имаме, че за $P$ твърдението е вярно следователно $P(p/B)\equiv P(p/C).$ От

Лема (1) следва, че $\neg P(p/B)\equiv\neg P(p/C) \rightarrow A(p/B)\equiv A(p/C).$

Случай 2: $A=P\circ Q$ и от индукционното предположение имаме, че за $P$ и $Q$ твърдението е вярно. Понеже $p$ има единствено срещане в $A$ тя или се среща в $P$ или в $Q$.

Случай 2.1: $p$ не се среща в $A \rightarrow A(p/B)=A$ и $A(p/C)=A$ и понеже $A\equiv A$ следва, че $A(p/B)\equiv A(p/C)$.

Случай 2.2: $p$ се среща на единствено място в $A$. Ще разгледаме следните два случая:

Случай 2.2.1: $A(p/B)=P(p/B)\circ Q$ и $A(p/C)=P(p/C)\circ Q$. Имаме също, че $B\equiv C$. От индукционното предположение, че за $P$ e вярно $P(p/B)\equiv P(p/C)$ и от Лема (2) следва, че $P(p/B)\circ Q\equiv P(p/C)\circ Q \rightarrow A(p/B)=A(p/C)$.

Случай 2.2.2: $A(p/B)=P\circ Q(p/B)$ и $A(p/C)=P\circ Q(p/C)$. Имаме също, че $B\equiv C$. От индукционното предположение, че за $Q$ e вярно $Q(p/B)\equiv Q(p/C)$ и от Лема (2) следва, че $P\circ Q(p/B)\equiv P\circ Q(p/C) \rightarrow A(p/B)=A(p/C)$.

Приложения:

1\) $`\neg\neg\ldots\neg A\equiv\begin{cases}A, & (1) \\ \neg A, & (2)\end{cases}`$ (1) ако броя на $\neg$ е четен; (2) ако броя на $\neg$ е нечетен;

2\) $\neg(A\wedge B)\equiv\neg A\vee\neg B$

3\) $\neg(\neg A\wedge\neg B)\equiv\neg\neg A\vee\neg\neg B\equiv A\vee B$

$^{\updownarrow}\equiv A$ $^{\updownarrow}\equiv B$

4\) $\neg(\neg A\vee\neg B)\equiv\neg\neg A\wedge\neg\neg B\equiv A\wedge B$

Формулите 2), 3) и 4) показват начин за изразяване на конюнкция чрез дизюнкция и обратното.

5\) $\neg(A\Rightarrow B)\equiv\neg(\neg A\vee B)\equiv\neg\neg A\wedge\neg B\equiv A\wedge\neg B$.

## 2.4 Нормални форми

**Дизюнктивна нормална форма**

**Дефиниция**: Елементарна конюнкция на съждителните променливите $`p_{1},p_{2},\ldots,p_{n}`$ (две по две различни) е израз от вида $`p_{1}^{\varepsilon_{1}}\wedge p_{2}^{\varepsilon_{2}}\wedge\ldots\wedge p_{n}^{\varepsilon_{n}}`$, където

$`\varepsilon_{i}\in\{0,1\},p_{j}^{\varepsilon_{i}}=\begin{cases}p_{j}, & \varepsilon_{i}=1 \\ \neg p_{j}, & \varepsilon_{i}=0\end{cases}`$.

**Дефиниция**: Дизюнктивна нормална форма (ДНФ) е формула от вида $`A_{1}\vee A_{2}\vee\ldots\vee A_{m}`$ където $`A_{i}`$ са елементарни конюнкции.

**Дефиниция**: Когато всички членове на ДНФ съдържат едни и същи съждителни променливи казваме, че тя е Съвършена ДНФ (СДНФ).

Примери:

$(p\wedge q)\vee\neg p$ — несъвършена ДНФ.

$(p\wedge q)\vee(\neg p\wedge q)\vee(p\wedge\neg q)$ — СДНФ.

**Дефиниция**: Една формула е в Негативна Норма Форма (ННФ) ако не съдържа $\Rightarrow,\Longleftrightarrow$ и отрицанието участва само пред съждителните променливи.

**Теорема**: Всяка формула може ефективно да се представи в ННФ.

**Доказателство**:

Ще използваме следните правила при преобвазуване на всяка формула в ННФ:

1\) $A\Rightarrow B\equiv\neg A\vee B$

2\) $A\Longleftrightarrow B\equiv(A\wedge B)\vee(\neg A\wedge\neg B)$

3\) $\neg(A\wedge B)\equiv\neg A\vee\neg B$

4\) $\neg(A\vee B)\equiv\neg A\wedge\neg B$

5\) $\neg\neg A\equiv A$

Пример: $(p\Longleftrightarrow q)\Rightarrow\neg p\equiv^{1} \neg(p\Longleftrightarrow q)\vee\neg p\equiv^{2} \neg((p\wedge q)\vee(\neg p\wedge\neg q))\vee\neg p\equiv^{4}$

$\equiv^{4} (\neg(p\wedge q)\wedge\neg(\neg p\wedge\neg q))\vee\neg p\equiv^{3} ((\neg p\vee\neg q)\wedge(\neg\neg p\vee\neg\neg q))\vee\neg p\equiv^{5}$

$\equiv^{5} ((\neg p\vee\neg q)\wedge(p\vee q))\vee\neg p$

**Теорема**: Ако $A$ е формула такава, че $A\not\equiv\mathbf{0}$ то съществува ДНФ $B$ такава, че $A\equiv B$ и свеждането на $A$ до $B$ е ефективно.

**Доказателство**:

Стъпка 1: Превеждаме $A$ в ННФ — получаваме формулата $B$ като резултат.

Стъпка 2: Превеждане на $B$ във вида $`B_{1}\vee B_{2}\vee\ldots\vee B_{k}`$ където $`B_{i}`$ са елементарни конюнкции с различни променливи. За да направим превеждането използваме следния дистрибутивен закон:

$A\wedge(B\vee C)\equiv(A\wedge B)\vee(A\wedge C)$ или $(B\vee C)\wedge A\equiv(B\wedge A)\vee(C\wedge A)$.

**Дефиниция**: Елементарната конюнкция $`p_{1}^{\varepsilon_{1}}\wedge\ldots\wedge p_{n}^{\varepsilon_{n}}`$ с евентуално повтарящи се съждителни променливи ще наричаме псевдоелементарна конюнкция.

Пример: $`p_{1}\wedge p_{1}\wedge\neg p_{2}\equiv p_{1}\wedge\neg p_{2}`$

$`^{\updownarrow}\equiv p_{1}`$

**Конюнктивна нормална форма**

**Дефиниция**: Елементарна дизюнкция на съждителните променливи $`p_{1},p_{2},\ldots,p_{n}`$ (две по две различни) е израз от вида $`p_{1}^{\varepsilon_{1}}\vee p_{2}^{\varepsilon_{2}}\vee\ldots\vee p_{n}^{\varepsilon_{n}}`$, където

$`\varepsilon_{i}\in\{0,1\},p_{j}^{\varepsilon_{i}}=\begin{cases}p_{j}, & \varepsilon_{i}=1 \\ \neg p_{j}, & \varepsilon_{i}=0\end{cases}`$.

**Дефиниция**: Конюнктивна нормална форма (КНФ) е формула от вида $`A_{1}\wedge A_{2}\wedge\ldots\wedge A_{m}`$ където $`A_{i}`$ са елементарни дизюнкции.

**Теорема**: Всяка формула $A$ може да се превърне ефективно или в константата $\mathbf{1}$ или в КНФ.

**Доказателство**:

Стъпка 1: Превръщаме $A$ в ННФ — получаваме формулата $B$ като резултат.

Стъпка 2: Превеждане на $B$ във вида $`B_{1}\wedge B_{2}\wedge\ldots\wedge B_{k}`$ където $`B_{i}`$ са елементарни дизюнкции с различни променливи. За да направим превеждането използваме следния дистрибутивен закон:

$A\vee(B\wedge C)\equiv(A\vee B)\wedge(A\vee C)$ или $(B\wedge C)\vee A\equiv(B\vee A)\wedge(C\vee A)$.

**Дефиниция**: Елементарна дизюнкция, която съдържа най-много едно отрицание наричаме Хорновска.

Нека $A$ е формула то имаме: $A\equiv\neg\neg A\equiv\neg A'\equiv A''$, където $A'$ е ДНФ, a $A''$ е КНФ.

## 2.5 Логическо следване

(Семантично следване)

Примери:

$A(n)$: $n$ се дели на 2

$B(n)$: $n$ се дели на 3

$C(n)$: $n$ се дели на 6

$A(n),B(n)$ следва $C(n)$.

**Дефиниция**: Нека $X$ е множество от формули и $A$ е формула. Дефинираме релацията $X\vDash A :$ „от $X$ следва $A$“. Формулите от $X$ се наричат предпоставки или хипотези а $A$ се нарича заключение.

**Дефиниция**: Една оценка $v$ се нарича модел на формулата $A$ ако $v(A)=\mathbf{1}$.

**Дефиниция**: Оценката $v$ се нарича модел на множеството $X$ от формули ако $v$ е модел на всяка формула от $X$.

**Дефиниция**: Казваме, че $X\vDash A$ т.с.т.к. всеки модел на $X$ е модел и на $A$.

**Дефиниция**: Казваме, че $X\nvDash A$ когато $X\vDash A$ не е изпълнено.т.е съществува модел на $X$ който не е модел на $A$.

Пример:

$D(n)$: $n$ не се дели на 7. $A(n),B(n)\nvDash D(n)$ при $n=6.$

**Лема**: Всяка оценка е модел на празното множество ($\varnothing$) от формули.

**Доказателство**: Да допуснем противното, че има оценка $v$ която не е модел не $\varnothing$, тогава съществува формула $A\in\varnothing: v(A)=\mathbf{0}$. Но получаваме противоречие понеже в $\varnothing$ не принадлежи нито една формула, следователно всяка оценка е модел на празното множество от формули.

**Следствие**: $\varnothing\vDash A$ т.с.т.к. $A$ е логически закон.

**Доказателство**:

($\rightarrow$) Нека $\varnothing\vDash A$. От Лемата следва, че за всяка оценка $v : v(A)=\mathbf{1}$, следователно $A$ е логически закон.

($\leftarrow$) Нека $A$ е логически закон, следователно за всяка оценка $v:v(A)=\mathbf{1}$, а от Лемата имаме, че всяка оценка $v$ е модел на $\varnothing$, следователно е вярно $\varnothing\vDash A$.

**Лема**: $A\equiv B$ т.с.т.к. $`\{A\}\vDash B`$ и $`\{B\}\vDash A`$.

(Вместо $`\{A_{1},\ldots,A_{n}\}\vDash B`$ ще пишем $`A_{1},\ldots,A_{n}\vDash B`$)

**Доказателство**:

Имаме, че $A\equiv B \longleftrightarrow\forall v:v(A)=v(B)$.

($\rightarrow$) Нека $A\equiv B$ и да допуснем, че заключението на Лемата не е вярно т.е. $A\nvDash B$ или $B\nvDash A$.

Случай 1: $A\nvDash B \rightarrow\exists v:v(A)=\mathbf{1}$ и $v(B)=\mathbf{0}$, но $v(A)=v(B) \rightarrow v(B)=\mathbf{1}$, с което получихме противоречие.

Случай 2: $B\nvDash A \rightarrow\exists v:v(A)=\mathbf{0}$ и $v(B)=\mathbf{1}$, но $v(B)=v(A)\rightarrow v(A)=\mathbf{1}$, с което получихме противоречие.

($\leftarrow$) Нека $A\vDash B$ и $B\vDash A$ ще докажем, че $A\equiv B$. Да допуснем, че $A\not\equiv B$ т.е.

съществува оценка $v:v(A)\neq v(B).$

Случай 1: $v(A)=\mathbf{1}$ от $A\vDash B \rightarrow v(B)=\mathbf{1}$, но $v(A)\neq v(B) \rightarrow v(B)=\mathbf{0}$, с което получихме противоречие.

Случай 2: $v(A)=\mathbf{0}$ от $v(A)\neq v(B) \rightarrow v(B)=\mathbf{1}$ и от $B\vDash A \rightarrow v(A)=\mathbf{0}$, с което получихме противоречие.

Следователно $\forall v:v(A)=v(B) \rightarrow A\equiv B$.

Свойства на $\vDash$:

1\) $A\in X$ то $X\vDash A$ (рефлексивност на $\vDash$)

2\) $X\vDash A$ и $X\subseteq Y \rightarrow Y\vDash A$ (монотонност на $\vDash$ относно включаването)

Доказателство: Нека $X\vDash A$ и $X\subseteq Y$ и да допуснем, че $Y\nvDash A$ т.е. има модел $v$ на $Y$ който не е модел на $A$. Поради $X\subseteq Y$ получаваме, че $v$ е модел на $X$.

Имаме, че $X\vDash A$, следователно $v(A)=1 \rightarrow Y\vDash A$, с което получихме противоречие.

3\) Нека $Y\vDash A$ и за всяко $B\in Y$ имаме $X\vDash B$. Тогава $X\vDash A$. (транзитивност на $\vDash$): $A\vDash B, B\vDash C \rightarrow A\vDash C$.

Доказателство: Нека $Y\vDash A, \forall B\in Y:X\vDash B$. Нека $v$ е произволен модел на $X$ и $X\vDash B \rightarrow v(B)=1$. Ще докажем, че $v(A)=1$.

За всяко $B\in Y$ имаме: $v$ e модел на $B \rightarrow v$ е модел на $Y$ и $Y\vDash A \rightarrow v$ е модел на $A \rightarrow v(A)=1$.

4\) Ако $X\vDash A$ то съществува крайно множество $`X_{0}\subseteq X : X_{0}\vDash A`$.(компактност на $\vDash$).

---

[← Тема 1](01-syntax.md) · [Съдържание](../README.md#съдържание) · [Тема 3 →](03-axioms.md)
