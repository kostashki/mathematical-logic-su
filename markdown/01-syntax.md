# 1. Език на съждителното смятане, думи, формули и теорема за еднозначен синтактичен анализ

[← Въведение](00-introduction.md) · [Съдържание](../README.md#съдържание) · [Тема 2 →](02-semantics.md)

## 1.1 Език на съждителното смятане

$\bullet$ изброимо множество от съждителни променливи $(\mathrm{Var})$ — примерно $`p,q,r,p_{1},q_{1},\ldots`$ $x\in\mathrm{Var}$ четем като „$x$ е съждителна променлива“.

$\bullet$ логически връзки (съюзи):

$\neg$ — отрицание (не)

$\wedge$ — конюнкция (и)

$\vee$ — дизюнкция (или)

$\Rightarrow$ — импликация (ако… то)

$\Longleftrightarrow$ — еквивалентност (тогава и само тогава когато (т.с.т.к.))

$`\{\neg,\wedge,\vee,\Rightarrow,\Longleftrightarrow\}`$ — множество на логическите съюзи.

$\bullet$ скоби $()$ — множество на помощните символи.

Горните три множества са чужди (непресичащи се).

## 1.2 Думи (в езика на съждителното смятане)

**Дефиниция**: Всяка крайна редица от символи на езика на С.С. (Съждителното смятане) е дума включително и празната дума.

С $\varnothing$ означаваме празната дума.

Операции и релации между думи:

1\) релацията равенство $(=)$: Нека $\alpha$ и $\beta$ са думи. Казваме, че $\alpha=\beta$ когато $\alpha$ съвпада графично с $\beta$ и $\alpha\neq\beta$ когато $\alpha$ не съвпада графически с $\beta$.

2\) операцията конкатенация $(.)$: $\alpha.\beta=\alpha\beta$ (записваме $\beta$ непосредствено след $\alpha$).

Свойства на конкатенацията:

1\) $`\alpha.[\beta.\gamma]=[\alpha.\beta].\gamma=\alpha\beta\gamma`$ (асоциативност)

2\) $\alpha.\beta\neq\beta.\alpha$ (некомутативност)

3\) $\varnothing.\alpha=\alpha=\alpha.\varnothing$ ($\varnothing$ е единица в полугрупата на думите)

4\) $\alpha.\beta=\alpha.\gamma\rightarrow\beta=\gamma$ (съкращаване отляво)

5\) $\beta.\alpha=\gamma.\alpha\rightarrow\beta=\gamma$ (съкращаване отдясно)

6\) $\alpha.\beta=\varnothing\rightarrow\alpha=\beta=\varnothing$

3\) релацията начало ($\prec$): Нека $\alpha$ и $\beta$ са думи. Тогава $\alpha\prec\beta$ т.с.т.к. съществува дума $\gamma:\beta=\alpha.\gamma$ и четем „$\alpha$ е начало на $\beta$“.

Свойства на релацията начало ($\prec$):

1\) $\alpha\prec\alpha$ (рефлексивност)

2\) $\alpha\prec\beta$ и $\beta\prec\gamma\rightarrow\alpha\prec\gamma$ (транзитивност)

3\) $\alpha\prec\beta$ и $\beta\prec\alpha\rightarrow\alpha=\beta$ (антисиметричност)

4\) $\gamma.\alpha\prec\gamma.\beta\rightarrow\alpha\prec\beta$ (съкращаване отляво)

**Дефиниция**: Нека $\alpha$ е дума. Тогава $\vert\alpha\vert$ е естествено число, с което бележим броя на символите в $\alpha$ (дължина на $\alpha$).

5\) $\alpha\prec\beta\rightarrow\vert\alpha\vert\leqslant\vert\beta\vert$

6\) $\vert\varnothing\vert=0$

7\) $\alpha\in\mathrm{Var} \rightarrow\vert\alpha\vert=1$

8\) $\alpha\in\mathrm{Var} \rightarrow\vert\alpha.\beta\vert=\vert\beta\vert+1$ и $\vert\beta.\alpha\vert=\vert\beta\vert+1$

9\) $\vert\alpha.\beta\vert=\vert\alpha\vert+\vert\beta\vert$

10\) $\alpha.\gamma=\beta.\delta$ и $\vert\alpha\vert\leqslant\vert b\vert\rightarrow\alpha\prec\beta$

11\) $\alpha.\gamma=\beta.\delta\rightarrow\alpha\prec\beta$ или $\beta\prec\alpha$

## 1.3 Формули (в езика на съждителното смятане)

С $\Phi$ ще означаваме множеството на всички формули на С.С.

С $`\Phi_{n}`$ ще означаваме множеството на всички формули на С.С. със сложност $n$.

**Дефиниция** (Дефиниция на формули от $`\Phi_{n}`$):

1\) база: $n=0$, $`\Phi_{0}=\mathrm{Var}`$ — множеството от съждителните променливи.

2\) индукционно предположение: множеството $`\Phi_{n}`$ е дефинирано.

3\) индуктивна стъпка: $`\Phi_{n+1}=\Phi_{n}\cup\{\neg A\vert A\in\Phi_{n}\}\cup\{(A\circ B)\vert A,B\in\Phi_{n}, \circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow\}`$.

Множеството $\Phi$ на всички формули на С.С. ще дефинираме по следния начин: $`\Phi=\bigcup_{n=0}^{\infty}\Phi_{n}`$.

Примери:

Нека $p,q,r\in\mathrm{Var}$. Тогава:

$`p\in\Phi_{0}`$, $`\neg p\in\Phi_{1}, \neg\neg p\in\Phi_{2}`$; $\neg p\wedge q$ (не е формула защото няма скоби);

$(\neg p\wedge q)$ е формула понеже $`p,q\in\Phi_{0}`$, $`\neg p\in\Phi_{1}`$ следователно $`(\neg p\wedge q)\in\Phi_{2}`$.

$((\neg(p\wedge q)\vee r)\Rightarrow p)$ е формула понеже $`p,q,r\in\Phi_{0}`$, $`(p\wedge q)\in\Phi_{1} \rightarrow\neg(p\wedge q)\in\Phi_{2}`$, $`(\neg(p\wedge q)\vee r)\in\Phi_{3} \rightarrow((\neg(p\wedge q)\vee r)\Rightarrow r)\in\Phi_{4}.`$

**Ще въведем две правила улесняващи записа на формулите:**

1\. Външните скоби се изпускат.

2\. Въвеждаме приоритет при логически съюзи: $\neg,\wedge,\vee,\Rightarrow,\Longleftrightarrow$.

Пример:

формулата $((\neg(p\wedge q)\vee r)\Rightarrow p)$ може да се запише по следния начин $(\neg(p\wedge q)\vee r)\Rightarrow p$.

**Правила за образуване на формули:**

$(\neg) \frac{\alpha}{\neg\alpha}, (\circ)\frac{\alpha,\beta}{(\alpha\circ\beta)} \circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$

**Дефиниция** (Дефиниция на Пораждаща редица): Една редица $`\alpha_{0},\alpha_{1},\ldots,\alpha_{n}`$ от думи се нарича пораждаща редица, ако за всеки член $`\alpha_{i}, i=0,1,\ldots,n`$ е в сила следното:

1\) $`\alpha_{i}`$ е съждителна променлива

или

2\) $`\alpha_{i}`$ се получава от един или два предходни члена с по-малки номера по едно от правилата за образуване на формули.

**Дефиниция** (Дефиниция на Формула): Една дума $\alpha$ е формула ако съществува пораждаща редица $`\alpha_{0},\alpha_{1},\ldots,\alpha_{n}`$ такава, че $`\alpha_{n}=\alpha`$.

**Теорема**: Горните две дефиниции на формули са еквивалентни.

**Доказателство**:

1\) От Дефиницията на формули от $`\Phi_{n}`$ (I) следва Дефиницията на Формула (II):

Нека $\alpha$ е формула съгласно (I) следователно съществува число $n$: $`\alpha\in\Phi_{n}`$. Ще покажем, че $\alpha$ е формула съгласно (II).

Прилагаме индукция по сложноста на формулата $n$:

1\) база: $`n=0 \rightarrow\alpha\in\Phi_{0}=\mathrm{Var} \rightarrow\alpha=p`$ — съждителна променлива. Редицата с единствен член $p \rightarrow\alpha$ е формула съгласно (II).

2\) индукционно предположение: $n=k$. Предполагаме, че твърдението е вярно за всички формули $`\alpha\in\Phi_{k}`$.

3\) индукционна стъпка: Ще докажем твърдението за формулите $`\alpha\in\Phi_{k+1}=\Phi_{k}\cup\{\neg\beta\vert\beta\in\Phi_{k}\}\cup\{(\beta\circ\gamma)\vert\beta,\gamma\in\Phi_{k} ; \circ\in\{\wedge,\vee,\Rightarrow,\Longleftrightarrow\}\}.`$ Ще разгледаме следните три случая:

Случай 1: $`\alpha\in\Phi_{k}`$-твърдението е вярно съгласно индукционното предположение.

Случай 2: $`\alpha=\neg\beta,\beta\in\Phi_{k}`$, нека $`\beta_{1},\ldots,\beta_{n}=\beta`$ е пораждаща редица за $\beta$, която съществува съгласно индукционното предположение. Взимаме редицата $`\beta_{1},\ldots,\beta_{n},\neg\beta_{n}=\neg\beta`$ която очевидно е пораждаща редица за $\alpha=\neg\beta$ т.е. $\alpha$ е формула съгласно (II).

Случай 3: $\alpha=(\beta\circ\gamma), \frac{\beta,\gamma}{(\beta\circ\gamma)=\alpha} \circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$

Където $`\beta,\gamma\in\Phi_{k}`$. От индукционното предположение следва, че:

$`\beta: \beta_{1},\ldots,\beta_{n}=\beta`$

$`\gamma:\gamma_{1},\ldots,\gamma_{m}=\gamma`$

Тогава за $`\alpha: \beta_{1},\ldots,\beta_{n},\gamma_{1},\ldots,\gamma_{m},(\beta_{n}\circ\gamma_{m})=(\beta\circ\gamma)=\alpha`$ което е пораждащата редица на $\alpha$, следователно $\alpha$ е формула по (II).

2\) От Дефиниция на Формула (II) следва Дефиниция на формули от $`\Phi_{n}`$ (I):

Нека $\alpha$ е формула съгласно (II) т.е., че съществува пораждаща редица $`\alpha_{1},\ldots\alpha_{n}=\alpha`$. Ще докажем, че $\alpha$ е формула съгласно (I) т.е., че $`\exists n\in\mathrm{N} :\alpha\in\Phi_{n}`$.

Прилагаме индукция по дължината $(n)$ на пораждащата редица:

1\) база: $n=1$. Едночленната редица $\alpha$ е пораждаща редица за $\alpha$ следователно $\alpha$ е съждителна променлива от където следва, че $`\alpha\in\Phi_{0}`$-множеството на съждителните променливи $\rightarrow\alpha$ е формула съгласно (I).

2\) индукционно предположение: $n=k$. Предполагаме, че за всички формули с пораждаща редица с дължина $k$ твърдението е вярно.

3\) индукционна стъпка: $n=k+1$. От (II) $`\rightarrow\alpha_{1},\ldots,\alpha_{k},\alpha_{k+1}=\alpha`$.

За $`\alpha_{k+1}`$ имаме следните случаи:

Случай 1: $`\alpha_{k+1}=\alpha`$ е съждителна променлива т.е. $`\alpha_{k+1}\in\Phi_{0} \rightarrow\alpha_{k+1}`$ е формула съгласно (I).

Случай 2: $`\alpha_{k+1}=\alpha=\neg\alpha_{i}`$ се получава от някой член с по-малък номер $`i< k+1 \leftrightarrow i\leqslant k`$ — от индукционното предположение за $`\alpha_{i} \rightarrow\exists m\in N : \alpha_{i}\in\Phi_{m}`$ от където следва, че $`\neg\alpha_{i}\in\Phi_{m+1} \rightarrow\alpha\in\Phi_{m+1}`$ т.е. $\alpha$ е формула съгласно (I).

Случай 3: $`\alpha_{k+1}=(\beta\circ\gamma)`$, където $`\beta=\alpha_{i}, \gamma=\alpha_{j}`$ където $`i,j< k+1 \leftrightarrow i,j\leqslant k`$. От индуктивното преположение следва, че за $`\beta=\alpha_{i}`$ съществува $`m\in\mathrm{N} : \alpha_{i}\in\Phi_{m}`$ и за $`\gamma=\alpha_{j}`$ съществува $`l\in\mathrm{N} : \alpha_{j}\in\Phi_{l}`$. Ще разгледаме следните два случая:

Случай 1: $`m\leqslant l\rightarrow\Phi_{m}\subseteq\Phi_{l} \rightarrow\beta,\gamma\in\Phi_{l} \rightarrow(\beta\circ\gamma)\in\Phi_{l+1}`$.

Случай 2: $`l\leqslant m \rightarrow\Phi_{l}\subseteq\Phi_{m}\rightarrow\beta,\gamma\in\Phi_{m}\rightarrow(\beta\circ\gamma)\in\Phi_{m+1}`$.

От тук следва, че $\alpha$ е формула съгласно (I). Следователно (I) е еквивалентна на (II).

**Дефиниция**: (Трета Дефиниция на Формула):

1\) всяка съждителна променлива е формула.

2\) Ако $\alpha$ и $\beta$ са формули то $\neg\alpha$ и $(\alpha\circ\beta), \circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$ са също формули.

3\) други формули освен тези от 1) и 2) няма.

## 1.4 Теорема за еднозначен синтактичен анализ

**Лема**: Броят на левите и десните скоби във всяка формула е равен.

**Доказателство**: Ще приложим индукция по построяването на формулата $\alpha$.

Ще въведем следните означения:

ЛС ($\alpha$) — броя на левите скоби в $\alpha$; ДС ($\alpha$)-броя на десните скови в $\alpha$;

1\) база: $\alpha=p$ — съждителна променлива: ЛС ($\alpha$)=ДС ($\alpha$)=0.

2\) индуктивно предположение: Нека за формулите $\beta$ и $\gamma$ твърдението е вярно.

3\) индуктивна стъпка: $\alpha=\neg\beta$ или $\alpha=(\beta\circ\gamma), \circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$.

Случай 1: $\alpha=\neg\beta$. ЛС ($\neg\beta$)=ЛС ($\beta$)=ДС ($\beta$)=ДС ($\neg\beta$).

Случай 2: $\alpha=(\beta\circ\gamma)$. ЛС ($\alpha$)=1+ЛС ($\beta$)+ЛС ($\gamma$); ДС ($\alpha$)=1+ДС ($\beta$)+ДС ($\gamma$).

От индукционното предположение имаме, че: ЛС ($\beta$)=ДС ($\beta$) и ЛС ($\gamma$)=ДС ($\gamma$).

Следователно ЛС ($\alpha$)=ДС ($\alpha$).

**Лема**: Всяка формула може да се представи по точно един от следните формати:

I. Съждителна променлива.

II. $\neg\beta$ където $\beta$ е формула.

III. $(\beta\circ\gamma)$ където $\beta$ и $\gamma$ са формули, а $\circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$.

**Доказателство**:

1\) Не е възможно $\alpha$ да бъде в повече от един от случаите:

(I, II)-a; (I, III)-b; (II, III)-c; (I, II, III)-a, b, c;

a) Нека $\alpha=p$ и $\alpha=(\beta\circ\gamma)$:

първият символ на $\alpha$ е $p$ първият символ на $\alpha$ е $\neg\rightarrow p\neq\neg\beta$.

b) Нека $\alpha=p$ и $\alpha=(\beta\circ\gamma)$:

първият символ на $\alpha$ е $p$ първият символ на $\alpha$ е $( \rightarrow p\neq($.

c) Нека $\alpha=\neg\beta$ и $\alpha=(\beta\circ\gamma)$:

първият символ на $\alpha$ е $\neg$ първият символ на $\alpha$ е $( \rightarrow(\neq\neg$.

2\) $\alpha$ е в поне един от случаите I, II, III.

Ще приложим индукция по построяването на $\alpha$.

2.1) база: $\alpha=p$ — съждителна променлива $\rightarrow\alpha\in$ I

2.2) индукционно предположение: Нека за формулите $\beta$ и $\gamma$ твърдението е вярно.

2.3) индукционна стъпка: $\alpha=\neg\beta\in$ II, а $\alpha=(\beta\circ\gamma)\in$ III, където $\beta$ и $\gamma$ са формули.

**Лема**: В случаите I и II представянето на формула е единствено.

**Доказателство**:

Случай I: $\alpha=p$ — съждителна променлива. Допускаме, че също $\alpha=q$ — съждителна променлива $\rightarrow p=q \rightarrow\alpha$ има еднозначно представяне.

Случай II: $\alpha=\neg\beta, \beta$ е формула. Допускаме, че $\alpha=\neg\gamma, \gamma$ е формула $\rightarrow$ $\neg\beta=\neg\gamma/$ съкращаваме на $\neg\rightarrow\beta=\gamma\rightarrow\alpha$ има еднозначно представяне.

**Лема** (Лема за началата): Нека $\alpha$ и $\beta$ са формули и $\alpha\prec\beta$ ($\alpha$ е начало на $\beta$).

Тогава $\alpha=\beta$.

**Доказателство**:

Ще приложим индукция по броя на логическите операции във формулата $\beta$.

Нека с ЛО ($\beta$) означаваме броя на логическите операции в $\beta$.

1\) база: ЛО ($\beta$)=0 $\rightarrow\beta=p$ -съждителна променлива. Имаме $\alpha\prec\beta=p$.

Променливата $p$ има за начало празната дума $\varnothing$ и самата $p$. Понеже $\alpha$ е формула, то $\alpha\neq\varnothing$ и понеже $\alpha\prec p \rightarrow\alpha=p \rightarrow\alpha=\beta$.

2\) индукционно предположение: Нека за ЛО ($\beta$)=$k$ твърдението е вярно.

3\) индукционна стъпка: Нека ЛО ($\beta$)=$k+1$ и имаме, че $\alpha\prec\beta$.

Ще разгледаме следните два случая:

1\. $`\beta=\neg\beta_{1}, \beta_{1}`$ е формула;

2\. $\beta=(\gamma\circ\delta), \gamma$ и $\delta$ са формули;

Случай 1: $`\beta=\neg\beta_{1}`$ и $`\alpha\prec\neg\beta_{1}`$. Първият символ на $\alpha$ се съвпада с първият символ на $`\neg\beta_{1}`$ т.е. $\neg$. Следователно $`\alpha=\neg\alpha_{1}, \alpha_{1}`$ е формула. Имаме $`\neg\alpha_{1}\prec\neg\beta_{1}`$ съкращаваме отляво на $\neg$ и получаваме $`\alpha_{1}\prec\beta_{1}`$. От индукционното предположение следва, че твърдението за $`\beta_{1}`$ е вярно, следователно $`\alpha_{1}=\beta_{1} \rightarrow\neg\alpha_{1}=\neg\beta_{1} \rightarrow\alpha=\beta`$.

Случай 2: $\beta=(\gamma\circ\delta)$, където $\gamma$ и $\delta$ са формули и имаме, че $\alpha\prec(\gamma\circ\delta)$.

Първият символ на $\alpha$ е $($, следователно $\alpha$ e от вида III, т.е. $\alpha=(\theta\square\varphi)$.

Следователно имаме, че $(\theta\square\varphi)\prec(\gamma\circ\delta)$ съкращаваме отляво следва, че $\theta\square\varphi)\prec\gamma\circ\delta).$ Имаме, че $\theta\prec\theta\square\varphi)\prec\gamma\circ\delta) \rightarrow\theta\prec\gamma\circ\delta)$ и $\gamma\prec\gamma\circ\delta)$ от свойствата на релацията $\prec$ следва, че $\theta\prec\gamma$ или $\gamma\prec\theta$.

Случай 2.1: $\theta\prec\gamma$ и имаме, че ЛО ($\beta$)=$k+1$, $\beta=(\gamma\circ\delta) \rightarrow$ ЛО ($\gamma$) $`< k+1 \rightarrow`$

ЛО ($\gamma$) $\leqslant k$. От индукционното предположение имаме, че за $\gamma$ твърдението е вярно, следователно $\theta=\gamma$. Имаме $\alpha=(\theta\square\varphi)=(\gamma\square\varphi)$ и $\alpha\prec\beta$, $(\gamma\square\varphi)\prec(\gamma\circ\delta)$ съкращаваме отляво на $(\gamma$ и получаваме $\square\varphi)\prec\circ\delta)$. Имаме, че:

$\square$ е първият символ на $\square\varphi)$

$\circ$ е първият символ на $\circ\delta)$

Следователно $\square=\circ$.

Получаваме $\alpha=(\theta\square\varphi)=(\gamma\circ\varphi)$. Имаме, че $\beta=(\gamma\circ\delta)$ и $\alpha\prec\beta$ следва, че:

$(\gamma\circ\varphi)\prec(\gamma\circ\delta)$ съкращаваме отляво на $(\gamma\circ$ и получаваме $\varphi)\prec\delta)$. Очевидно

$\varphi\prec\varphi)\prec\delta),$ но $`\delta< \delta)`$ следователно $\varphi\prec\delta$ или $\delta\prec\varphi$.

Случай 2.1.1: $\varphi\prec\delta$ и ЛО ($\delta$) $\leqslant k$ (понеже ЛО ($\gamma\circ\delta$) $=k+1$). От индукционното предположение за $\delta$ следва, че $\varphi=\delta.$ За $\alpha=(\theta\square\varphi)$ получаваме $(=(, \theta=\gamma,$ $\square=\circ, \varphi=\delta$ и $)=) \rightarrow\alpha=\beta$.

Случай 2.1.2: $\delta\prec\varphi$. Трябва да докажем, че ЛО ($\varphi$) $\leqslant k$. Имаме $(\theta\square\varphi)\prec(\gamma\circ\delta)$ следователно ЛО ($(\theta\square\varphi)$) $\leqslant$ ЛО ($(\gamma\circ\delta)$) $=k+1$ от където следва, че ЛО ($\varphi$) $`<`$ ЛО ($(\theta\square\varphi)$) $\leqslant k+1$ следователно ЛО ($\varphi$) $\leqslant k$. От където следва, че за $\varphi$ е в сила индукционното предположение и имаме, че $\delta\prec\varphi\rightarrow\delta=\varphi.$

За $\alpha=(\theta\square\varphi)$ получаваме $(=(, \theta=\gamma,$ $\square=\circ, \varphi=\delta$ и $)=) \rightarrow\alpha=\beta$.

Случай 2.2: $\gamma\prec\theta$. Имаме, че ЛО ($\gamma$) $`<`$ ЛО ($(\gamma\circ\delta)$) $=k+1 \rightarrow$ ЛО ($\gamma$) $\leqslant k$.

Трябва да покажем, че ЛО ($\theta$) $\leqslant k$ за да можем да приложим индукционното предположение за $\theta$.

Използваме, че $(\theta\square\varphi)\prec(\gamma\circ\delta),$ ЛО ($(\gamma\circ\delta)$)=$`k+1 \, \rightarrow`$ ЛО ($(\theta\square\varphi)$) $\leqslant k+1$ и ЛО ($\theta$) $`<`$ ЛО ($(\theta\square\varphi)$) $\leqslant k+1 \rightarrow$ ЛО ($\theta$) $\leqslant k$. Имаме, че $\gamma\prec\theta$ и за $\theta$ прилагаме индукционната хипотеза $\rightarrow\gamma=\theta$. Повтаряме разсъжденията от Случай 2.1.1 и Случай 2.1.2 $\rightarrow$ $\alpha=\beta$.

**Лема**: В III вид всяка формула има единствено предствяне или ако $(\alpha\circ\beta)=(\gamma\square\delta)$ то $\alpha=\gamma,\circ=\square,\beta=\delta$.

**Доказателство**:

Нека $(\alpha\circ\beta)=(\gamma\square\delta)$ съкращаваме отляво и отдясно на $($ и $)$ и получаваме $\alpha\circ\beta=\gamma\square\delta$. Следователно имаме $\alpha\prec\alpha\circ\beta=\gamma\square\delta$ и $\gamma\prec\gamma\square\delta\rightarrow\alpha\prec\gamma$ или $\gamma\prec\alpha$.

И за двата случая прилагаме Лемата за началата от където следва, че $\alpha=\gamma.$

Имаме $\alpha\circ\beta=\gamma\square\delta$ съкращаваме отляво на $\alpha$ и $\gamma$ ($\alpha=\gamma$) и получаваме $\circ\beta=\square\delta$: $\circ$ е начало на $\circ\beta$, a $\square$ е начало на $\square\delta\rightarrow\circ=\square$. Имаме $\circ\beta=\square\delta$ съкращаваме отляво на $\circ$ и $\square$ ($\circ=\square$) и получаваме $\beta=\delta$. С това лемата е доказана.

**Теорема** (Теорема за еднозначен синтактичен анализ):

Всяка формула $\alpha$ е в точно един от видовете:

I. $\alpha=$ съждителна променлива

II. $a=\neg\beta$, където $\beta$ е формула III. $\alpha=(\beta\circ\gamma)$, където $\beta$ и $\gamma$ са формули, а $\circ=\wedge,\vee,\Rightarrow,\Longleftrightarrow$ и във всеки от тези видове $\alpha$ има единствено представяне.

Задача: Да се намери алгоритъм, които за дадена дума $\alpha$ да разпознава дали тя е формула или не.

Съществува рекурсивен алгоритъм за решаване на горната задача следващ дефиницията на формула. Има и итеративен алгоритъм сравнително по-прост и лесен. Итеративният алгоритъм има следния вид:

(Итеративен алгоритъм за разпознаване на формули)

Нека $A$ е входната формула.

Стъпка 1: Всяка съждителна променлива във входната формула $A$ се замества с една фиксирана променлива $p$ (примерно).

Стъпка 2: Всяка логическа връзка в $A$ се замества с фиксиран знак $\circ$ (примерно).

Следващите две стъпки се повтарят докато не може да бъде изпълнена повече нито една от двете.

Стъпка 3: $\neg p$ заместваме с $p$.

Стъпка 4: $(p\circ p)$ заместваме с $p$.

Стъпка 5: Ако резултата от стъпките от 1 до 4 е $p$ значи $A$ е формула. В противен случай $A$ не е формула.

Пример:

Нека $A=(((\neg(p\Rightarrow q)\wedge r)\vee s)\Rightarrow p)$ е входна формула.

Стъпка 1: $`A_{1}=(((\neg(p\Rightarrow p)\wedge p)\vee p)\Rightarrow p)`$;

Стъпка 2: $`A_{2}=(((\neg(p\circ p)\circ p)\circ p)\circ p)`$

Стъпка 4: $`A_{3}=(((\neg p\circ p)\circ p)\circ p)`$

Стъпка 3: $`A_{4}=(((p\circ p)\circ p)\circ p)`$

Стъпка 4: $`A_{5}=((p\circ p)\circ p)`$

Стъпка 4: $`A_{6}=(p\circ p)`$

Стъпка 4: $`A_{7}=p`$, не може да приложим нито една от стъпка 3 или 4, следователно минаваме на стъпка 5.

Стъпка 5: $`A_{7}=p \rightarrow A`$ е формула.

**Дефиниция**: Нека $A$ е формула. Казваме, че $B$ е подформула на $A$ ако $B$ се съдържа в $A$. Бележем по следния начин $A(B)$.

$A : \vert--\vert\frac{\quad}{B}\vert--\vert$

Заместване на $B$ с $C$, бележим с $A(C)$.

---

[← Въведение](00-introduction.md) · [Съдържание](../README.md#съдържание) · [Тема 2 →](02-semantics.md)
