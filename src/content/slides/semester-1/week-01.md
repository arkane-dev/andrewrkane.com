---
week: 1
title: Where data science came from, and framing the problem
---

# Course introduction

Four semesters. One book each. We start with the foundations.

Note: **Time:** 5 minutes for the course introduction, then about 15 for Chapter 1, 20 for Chapter 2, and 10 for the exercise.

**Say:** Welcome everyone. Introduce yourself and say why you teach this. Tonight covers how the course runs, then two chapters: where data science came from, and how to frame a problem before building anything.

**Key line:** this course is about judgement as much as technique. Knowing which tool fits, and when not to build at all.

**Next:** what the course is.

---

## What this course is

- Four semesters, 15 weeks each.
- One volume of the Field Guide per semester.
- **Semester 1:** classical data science. Framing, maths, Python, and SQL, then the classical ML toolkit.
- Later semesters: modern AI, systems and performance, then applied AI domains.

Note: **Say:** Four semesters, one volume each. Semester 1 is classical data science: framing, the maths you need, Python, and SQL, then the classical ML toolkit. Later semesters move to modern AI, then systems and performance, then applied domains.

**Say:** The book is the core text. These slides follow it closely. Miss a lecture and the chapter covers it.

**Ask:** "Who has trained a model before? Who has used pandas?" *Listen for* the spread of experience. Pair strong and new learners in the lab.

**Next:** what a normal week looks like.

---

## How each week runs

1. **Read** the week's chapters. Online or the PDF, both free.
2. **Lecture:** these slides.
3. **Quiz:** one per chapter. Every answer is explained.
4. **Notebooks:** run the companion notebook for each chapter.
5. **Further reading:** optional, listed on the weekly plan.

Note: **Say:** Read before the session, not after. Take the quiz once you've read. Every answer is explained, and the results screen links to the sections you missed. The session is for the hard parts and the lab, not for reading the book aloud.

**Say:** The notebooks run every example in the chapter. Run them yourself. Reading code and running it are different skills.

**Key line:** read, quiz, session, lab. In that order, every week.

**Next:** how you pass.

---

## How you're assessed

| What | Role |
|---|---|
| Chapter quizzes | Knowledge checks and exams |
| Capstone project | Coursework |
| Book exercises | Practice. Answers are in Appendix B |

Note: **Say:** Quizzes and the exam check what you know. The pass mark is 80%, and you can retake a quiz as often as you like. Use a low score to find what to reread. The capstone checks what you can do. It's marked against a rubric, and you pass when every criterion meets the standard. Labs are practice.

**Say:** Try the book's exercises before you look at Appendix B. Reading an answer feels like understanding it. It isn't.

**Ask:** "What do you think the capstone is for, if the quizzes already test knowledge?" *Listen for:* applying it to a messy, real problem.

**Next:** getting set up.

---

## Setup

Python 3.10 or later. Then:

```bash
git clone https://github.com/arkane-dev/book-companion-notebooks
cd book-companion-notebooks
pip install -r requirements.txt
jupyter lab
```

The requirements cover the whole semester: pandas, scikit-learn, DuckDB, XGBoost, LightGBM, Optuna, and more.

Note: **Say:** Python 3.10 or later. Use a virtual environment, with venv, uv, or conda, so the course's packages don't clash with anything else. One install covers the whole semester.

**Say:** No machine you can install on? The setup page shows how to run the notebooks in Google Colab.

**Do:** ask everyone to open `book1/ch01` before next week and run the first cell. Collect broken installs now. Week 1 is the time to fix them, not week 5.

**Next:** the shape of the semester.

---

## The semester at a glance

| Weeks | Theme | Chapters |
|---|---|---|
| 1–4 | Framing and the maths | 1–5 |
| 5–7 | Working with data | 6–9 |
| 8–13 | Building and judging models | 10–18 |
| 14–15 | Beyond labels and over time | 19–20 |

Note: **Say:** Four blocks. Weeks 1 to 4 frame the problem and build the maths. Weeks 5 to 7 work with data: Python, SQL, cleaning, and exploring. Weeks 8 to 13 build and judge models. Weeks 14 and 15 go beyond labels and into time series.

**Say:** The capstone runs alongside, with milestones in weeks 4, 8, 12, and 15. Start thinking about a problem you care about now.

**Key line:** framing comes first on purpose. Everything later depends on it.

**Next:** Chapter 1, where the field came from.

---

# Chapter 1: History and landscape

Almost every technique in this course has a simpler ancestor.

Note: **Time:** about 15 minutes for this chapter, through its mental model slide.

**Say:** This chapter is a map. Where the field came from, what it looks like now, and how the roles fit together. There's no code to learn tonight beyond the notebook's first steps.

**Key line:** almost every technique in this course has a simpler ancestor. When something looks new, ask what it extends.

**Next:** the three fields data science grew from.

---

## Three old fields, one new combination

- **Statistics:** inference from data under uncertainty. Since at least 1662, when Graunt and Petty studied London's mortality rolls.
- **Computer science:** systems that process information. Since Turing's 1936 machine.
- **Domain expertise:** knowing which questions matter.

What's new is all three at scale, at once, with cheap compute.

Note: **Say:** Data science isn't one discipline. It's three older ones meeting. Statistics goes back to at least 1662, when Graunt and Petty studied London's mortality rolls. Computer science starts with Turing's machine in 1936. Domain expertise is as old as people.

**Say:** None of this is new. What's new is having all three at scale, at once, with cheap compute.

**Ask:** "Which of the three do you bring?" *Listen for:* most people bring one. The course fills in the others.

**Next:** how the field moved through three eras.

---

## Three eras

| Era | Rough dates | Core idea | Still used? |
|---|---|---|---|
| Rules and expert systems | 1950s–1980s | Hand-coded logic | Rarely |
| Statistical ML | 1980s–2010s | Learn patterns from labelled data | Dominates tabular data |
| Deep learning and foundation models | 2012–now | Scale neural nets on huge data | Dominates unstructured data |

Note: **Say:** Era 1 wrote the rules by hand: if symptom A and B, then diagnosis C. DENDRAL, MYCIN, and XCON worked in narrow domains. They failed on knowledge acquisition. Writing down everything an expert knows takes longer than training the expert.

**DENDRAL (chemistry):** started at Stanford in the mid-1960s, written in Lisp. It identified unknown organic molecules from mass spectrometry data and chemical rules. It's widely considered the first expert system. It introduced the plan, generate, and test approach, and the idea of knowledge engineering.

**MYCIN (medicine):** built at Stanford in the 1970s, written in Interlisp. It diagnosed bacterial infections such as bacteremia and meningitis. It recommended antibiotics, with doses adjusted for the patient's weight. It reasoned backwards from a goal and used certainty factors to handle medical uncertainty. It could explain its reasoning. It did well in tests, but was never used in clinics, because of ethical, legal, and practical hurdles.

**XCON, also called R1 (computer hardware):** built around 1978 at Carnegie Mellon for Digital Equipment Corporation (DEC), written in OPS5. It configured DEC computer orders, such as VAX systems, to meet each customer's requirements. It was one of the first big commercial successes for expert systems. It grew to thousands of rules and saved DEC millions of dollars a year.

**Say:** Era 2 learned patterns from labelled data. The work moved to choosing features. Era 3 learns its own features from raw pixels and tokens, given enough data and compute.

**Key line:** each era changed what the human does: write rules, then craft features, then curate data.

**Next:** the neural network ideas were there from the start.

---

## 1943: the first artificial neuron

![Four small hand-drawn circuits, labelled a to d. Each neuron is a triangle with a number inside. Lines run from the output of neurons 1 and 2 to the body of neuron 3, ending in small dots. In d, the line from neuron 2 ends in a small loop instead of a dot.](/images/teaching/semester-1/mcculloch-pitts-1943-fig1.webp)

McCulloch and Pitts drew each neuron as a triangle that fires or doesn't. Wired together, they compute logic: **c** is AND, **b** is OR, **d** is "1 and not 2".

Note: **Say:** Neural networks are older than most people think. In 1943, McCulloch and Pitts proposed the first mathematical model of a neuron. Each triangle fires or doesn't. Wired together, they compute logic. Panel c is AND: neuron 3 fires only when 1 and 2 both fire. Panel b is OR. The loop in d is inhibition: 2 firing stops 3.

**Say:** Pure theory. No hardware, and no learning. The connections were fixed by hand.

**Ask:** "What's missing for this to be machine learning?" *Listen for:* a way to set the weights from data.

**Source:** Figure 1 of McCulloch and Pitts (1943), Bulletin of Mathematical Biophysics 5, 115–133.

**Next:** the machine that learned its weights.

---

## 1960: the Mark I Perceptron

![A black-and-white photo of a machine the size of a wall of cabinets. Labels point to a camera on a tripod, a panel of manual stimulus switches, a plugboard of wires, racks of association units, and response and meter panels.](/images/teaching/semester-1/mark-i-perceptron.webp)

Rosenblatt's perceptron, built as hardware. It saw through a 20×20 grid of photocells and learned its own weights. One layer only.

Note: **Say:** Frank Rosenblatt turned the idea into a machine. He simulated the perceptron in software in 1957, then built this. It was shown publicly in 1960. The camera fed a 20×20 grid of photocells, one of the earliest computer vision systems. The weights were potentiometers turned by motors. Learning meant turning real knobs.

**Say:** It had one layer. Stacking layers and training them with backpropagation came in the 1980s. The perceptron is still a part inside today's large language models.

**Source:** Figure 2 of the Mark I Perceptron operator's manual (Hay and Murray, 1960), a US Navy report in the public domain.

**Next:** the milestones that followed.

---

## Milestones worth knowing

| Year | Event | Why it matters |
|---|---|---|
| 1986 | Backpropagation popularised | Multi-layer networks become trainable |
| 2001 | Random forests | Still a strong tabular baseline |
| 2012 | AlexNet | Deep learning goes mainstream |
| 2017 | The transformer | The basis of modern LLMs |
| 2022 | ChatGPT | Conversational AI reaches everyone |

Note: **Say:** Backpropagation was first described by Werbos in 1974. Rumelhart, Hinton, and Williams rediscovered it in 1986, and that made multi-layer networks trainable. Random forests and gradient boosting arrived in 2001. Gradient boosting is the ancestor of XGBoost and LightGBM. AlexNet won ImageNet in 2012 by a margin that shocked the field. The transformer came in 2017. ChatGPT added instruction tuning and RLHF in 2022.

**Key line:** the ideas often came decades before the data and compute to use them.

**Ask:** "Which of these do you use at work without knowing it?"

**Next:** a self-driving van from 1986.

---

## 1986: a van that drives itself

<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/0GXuqw3cgwU" title="Navlab 1: Neighborhood Navigation (YouTube video)" allow="encrypted-media; picture-in-picture; fullscreen" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>

Carnegie Mellon's Navlab 1. [Watch on YouTube](https://www.youtube.com/watch?v=0GXuqw3cgwU).

Note: **Do:** play a minute or two. Keep the sound low and talk over it.

**Say:** This is Navlab 1, from Carnegie Mellon. A van full of computer racks, steering itself by camera in 1986. It moved slowly. A few years later the same lab's ALVINN threw out hand-written steering rules. A neural network, trained by backpropagation, learned to steer from camera images.

**Ask:** "If this worked in the late 1980s, why did self-driving take another 30 years?" *Listen for:* data and compute. Training on anything interesting took too long.

**Next:** who does what in the field today.

---

## The landscape today

| Role | Spends most time on |
|---|---|
| Data analyst | Describing what happened |
| Data engineer | Moving and storing data |
| Data scientist | Building predictive models |
| ML engineer | Making models work in production |
| Solutions architect | Designing systems that connect all of these |

Note: **Say:** Data science today is a cluster of roles with a shared toolbox. Analysts describe what happened. Engineers move and store data. Data scientists build models. ML engineers keep models working in production. Research scientists push the state of the art. Solutions architects design systems that connect all of them.

**Say:** This course trains generalists. The goal is to understand each area well enough to connect them, and to hold a credible conversation with each specialist.

**Ask:** "Which of these roles is closest to yours?"

**Next:** choosing an approach.

---

## Which approach, when

| Situation | Reach for |
|---|---|
| Tabular data, clear features | XGBoost, LightGBM, random forest |
| Tabular data, decisions must be explained | Logistic regression |
| Images, audio, video | CNN or vision transformer |
| Text generation, chat, summaries | A foundation model |
| Small data, simple relationship | Linear or logistic regression |

Note: **Say:** Read the table as a default, not a law. Tabular data with clear features: gradient-boosted trees first. Decisions that must be explained: logistic regression. Images, audio, and video: deep learning. Text generation and chat: a foundation model. Small data with a simple relationship: a linear model.

**Say:** Classical ML still wins on most enterprise data. It also wins with hundreds or thousands of examples, not millions, and where decisions must be explained.

**Ask:** "A bank wants to approve loans and explain each decision to a regulator. Which row?" *Listen for:* logistic regression, or trees with explanations.

**Next:** the mistake this table prevents.

---

## The most common mistake

Reaching for the biggest solution when a simpler one works.

- A foundation model, where a tuned XGBoost model would be cheaper, faster, more accurate, and easier to explain.
- Deep learning wins on unstructured data and when the useful features aren't known in advance.
- Each approach has a ceiling. For deep learning it's compute and data.

Note: **Say:** Reaching for the biggest solution when a simpler one works. A foundation model where a tuned XGBoost model would be cheaper, faster, more accurate, and easier to explain.

**Say:** Each approach has a ceiling. Deep learning needs compute and data. Without both, a big network won't beat a simple one. Classical ML is only as good as the features a person builds. Foundation models are general, so they need prompting, retrieval, or fine-tuning before they do one task well.

**Say:** You may hear that a neural network can learn anything. The real claim is the universal approximation theorem, from Cybenko and from Hornik, Stinchcombe, and White, both in 1989. A network with one hidden layer and enough units can approximate any continuous function on a bounded range of inputs, as closely as you like. It's about functions, not algorithms.

**Say:** It says a good network exists. It doesn't say how many units that takes, that training will find it, or that it will generalise from the data you have. So it doesn't mean a network will beat XGBoost on your table. That depends on data, compute, and the problem.

**Key line:** judging which situation you're in runs through the whole course.

**Next:** how an LLM connects to this course.

---

## An LLM is a very large classifier

| | Logistic regression | An LLM |
|---|---|---|
| Input | A row of features | The text so far |
| Output | A probability for each class | A probability for each possible next token |
| Classes | Usually 2 to 10 | 50,000 to over 250,000 |
| Loss | Cross-entropy | Cross-entropy |

Generating text is classify, pick a token, append it, repeat.

Note: **Say:** Here's the link between this course and generative AI. An LLM is a classifier. At each step it outputs a probability for every token in its vocabulary, and the next token is the class. GPT-2 had 50,257 tokens. Llama 3 has 128,256.

**Say:** The output layer is a softmax, the same as multiclass logistic regression in week 8. Training minimises cross-entropy, the loss from week 4. What changed is where the features come from. In classical ML, a person builds them. In an LLM, the transformer's layers learn them.

**Say:** Generation is a loop. Classify the next token, pick one, append it, and classify again. Temperature changes how the pick is made: low sticks close to the likeliest token, high samples more widely.

**Ask:** "If an LLM is a classifier, who labelled its training data?" *Listen for:* nobody. The label is the next word in the text, so any text is training data. That's self-supervised learning, and it's why LLMs can train on so much of the web.

**Key line:** generative AI is built from the parts in this course.

**Next:** the chapter in one idea.
---

## Mental model

> Data science is applied statistics with better compute and worse theory.

- Machine learning fits functions to data.
- Deep learning is what happens when those functions get very large.
- Foundation models go further: general enough for many tasks.
- The rest is engineering.

Note: **Say:** Data science is applied statistics with better compute and worse theory. Machine learning fits functions to data. Deep learning is very large functions trained on very large data. Foundation models go further, general enough for many tasks.

**Say:** Keep this deflationary framing. It stops you being intimidated by jargon that's implementation detail.

**Ask:** "AI, machine learning, and deep learning. Are they the same thing?" *Listen for:* they nest. AI contains ML, and ML contains deep learning.

**Next:** Chapter 2, framing the problem.

---

# Chapter 2: Business problem framing

Write the contract before building anything.

Note: **Time:** about 20 minutes for this chapter, then 10 for the exercise.

**Say:** ML projects often fail because they solved the wrong problem, not because the model was bad. A customer asks for "AI to improve operations". Six months later a churn model scores customers well. Nobody plugged it into a workflow. Nothing changed.

**Key line:** write the contract before building anything.

**Next:** the three steps from a vague ask to an ML task.

---

## From "we want AI" to an ML task

<div class="verdicts">
<figure class="yes"><img src="/images/teaching/semester-1/hotdog.webp" alt="A hot dog in a bun with a line of yellow mustard." width="480" height="360"><figcaption>✓ Hotdog</figcaption></figure>
<figure class="no"><img src="/images/teaching/semester-1/not-hotdog-pizza.webp" alt="A slice of sausage and cheese pizza." width="480" height="360"><figcaption>✗ Not hotdog</figcaption></figure>
</div>

Three steps, before touching data:

1. Understand the business goal.
2. Define the ML problem.
3. Define success in measurable terms.

Most projects skip or rush all three.

Note: **Say:** Three steps before you touch data. Understand the business goal. Define the ML problem. Define success as a number. They sound obvious. Most projects skip or rush all three.

**Say:** The stated ask is usually a solution, not a need. "We want a recommendation engine" describes software. The need is one level up: increase conversion. The engine is one way there, and maybe not the best.

**Say:** The pictures nod to the TV show *Silicon Valley*. A startup promises an app that identifies any food. What ships can only say "hotdog" or "not hotdog". It works, and nobody needs it. That's what happens when the ML task comes before the business goal.

**Ask:** "What's an ask you've heard at work that was a solution in disguise?"

**Next:** who to talk to.

---

## Who you're working for

- **The sponsor** pays and owns the business outcome.
- **The customer** accepts the deliverable and judges it.
- **The users** touch the model's output every day.

The stated ask is almost never the right ML problem. This is a translation problem. Requirements engineering solved a version of it decades ago.

Note: **Say:** Most projects interview whoever asked and call it the requirements. There are usually three groups, and they rarely agree. The sponsor pays and owns the outcome, say a VP with a revenue target. The customer accepts the deliverable. The users touch the output every day.

**Say:** Skip the users and you miss what makes the model usable. Retention agents often ignore a bare risk score. They need a reason and a suggested next action.

**Key line:** an accurate model can ship and change nothing if the users were never asked.

**Next:** writing the goal down.

---

## Write the goal in three parts

- **Purpose:** what the project does, in plain language. "Find customers at risk of cancelling, early enough for an agent to step in."
- **Advantage:** the benefit, tied to money or a tracked metric.
- **Measurement:** a number. "1,500 prevented cancellations a month" is a measurement. "Improved retention" is not.

If nobody can state a number, the goal isn't defined yet.

Note: **Say:** Purpose, advantage, measurement. Purpose is what the project does, in plain words. Advantage ties it to money or a metric leadership already tracks. Measurement is a number.

**Say:** Purpose and advantage are easy to agree on. Measurement is where vague projects get caught. If nobody can state a number, the goal isn't defined, however much everyone nodded in the kickoff.

**Ask:** "Turn 'improve customer satisfaction' into a measurement." *Listen for* a count, a rate, and a time window.

**Next:** five questions that turn the goal into an ML problem.

---

## Five questions to define the ML problem

1. **What is the label?** Specific, measurable, tied to a real event.
2. **What is the unit of analysis?** What one row represents.
3. **What features exist at prediction time?**
4. **What is the prediction horizon?** 30 days ahead is a different problem from 3.
5. **Is ML the right tool?** Often a simple rule is enough.

Note: **Say:** The label must be a real event you can observe: "submits a cancellation request within 30 days", not "dissatisfaction". The unit is what one row stands for. Features must exist at prediction time, or the model can't run. The horizon must leave time to act. And ask whether ML is needed at all. Often a simple rule is enough.

**Say:** The common mistake is a label with no time window. "Customer churns" isn't a label. "Cancels within 30 days of the billing date" is.

**Next:** why accuracy is the wrong success measure.

---

## Accuracy misleads

95% of transactions are legitimate. A model that says "legitimate" every time:

- scores **95% accuracy**
- catches **zero fraud**

Success metrics should tie model output to business outcomes. For example: catch 80% of fraud while reviewing at most 2% of transactions.

Note: **Say:** If 95% of transactions are legitimate, a model that says "legitimate" every time scores 95% accuracy. It catches no fraud at all.

**Say:** Success metrics tie model output to business outcomes. Catch 80% of fraud while reviewing at most 2% of transactions. Prevent 1,500 cancellations a month. Lift click-through from 1.2% to 1.8% in an A/B test.

**Ask:** "When would accuracy be fine?" *Listen for:* balanced classes, and errors that matter equally. That's Exercise 2.5.

**Next:** where the threshold comes from.

---

## The threshold is a business decision

<div class="targets">
<figure><svg viewBox="-50 -50 100 100" width="96" height="96" aria-hidden="true"><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="46"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="34"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="22"/><circle class="bull" fill="#7a1f6e" stroke="#ff2bd6" stroke-width="1.5" r="10"/><circle class="dot" fill="#22e0f0" cx="18" cy="-22" r="3.6"/><circle class="dot" fill="#22e0f0" cx="23" cy="-19" r="3.6"/><circle class="dot" fill="#22e0f0" cx="20" cy="-15" r="3.6"/><circle class="dot" fill="#22e0f0" cx="25" cy="-24" r="3.6"/><circle class="dot" fill="#22e0f0" cx="16" cy="-18" r="3.6"/><circle class="dot" fill="#22e0f0" cx="21" cy="-21" r="3.6"/><circle class="dot" fill="#22e0f0" cx="19" cy="-26" r="3.6"/></svg><figcaption>Precise, not accurate</figcaption></figure>
<figure><svg viewBox="-50 -50 100 100" width="96" height="96" aria-hidden="true"><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="46"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="34"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="22"/><circle class="bull" fill="#7a1f6e" stroke="#ff2bd6" stroke-width="1.5" r="10"/><circle class="dot" fill="#22e0f0" cx="-14" cy="6" r="3.6"/><circle class="dot" fill="#22e0f0" cx="10" cy="13" r="3.6"/><circle class="dot" fill="#22e0f0" cx="-5" cy="-16" r="3.6"/><circle class="dot" fill="#22e0f0" cx="15" cy="-8" r="3.6"/><circle class="dot" fill="#22e0f0" cx="3" cy="17" r="3.6"/><circle class="dot" fill="#22e0f0" cx="-16" cy="-9" r="3.6"/><circle class="dot" fill="#22e0f0" cx="7" cy="-3" r="3.6"/></svg><figcaption>Accurate, not precise</figcaption></figure>
<figure><svg viewBox="-50 -50 100 100" width="96" height="96" aria-hidden="true"><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="46"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="34"/><circle class="ring" fill="none" stroke="#6f6fbf" stroke-width="1.5" r="22"/><circle class="bull" fill="#7a1f6e" stroke="#ff2bd6" stroke-width="1.5" r="10"/><circle class="dot" fill="#22e0f0" cx="-3" cy="1" r="3.6"/><circle class="dot" fill="#22e0f0" cx="2" cy="-2" r="3.6"/><circle class="dot" fill="#22e0f0" cx="0" cy="3" r="3.6"/><circle class="dot" fill="#22e0f0" cx="3" cy="2" r="3.6"/><circle class="dot" fill="#22e0f0" cx="-1" cy="-3" r="3.6"/><circle class="dot" fill="#22e0f0" cx="4" cy="-1" r="3.6"/><circle class="dot" fill="#22e0f0" cx="-4" cy="-1" r="3.6"/></svg><figcaption>Precise and accurate</figcaption></figure>
</div>

$$\text{Precision} = \frac{TP}{TP + FP}$$

$$\text{Recall} = \frac{TP}{TP + FN}$$

- Lower the threshold: catch more, with more false alarms.
- Raise it: fewer false alarms, more misses.
- The right point depends on what each mistake costs.

Note: **Say:** A classifier gives a probability. You choose the threshold where you act. Precision asks: of the cases we flagged, how many were real? Recall asks: of the real cases, how many did we flag?

**Say:** Lower the threshold and you catch more, with more false alarms. Raise it and you get fewer false alarms but miss more. Which is right isn't a data science decision. It depends on what each mistake costs, and the business owns that answer.

**Say:** The targets show the everyday meaning of the words. Precise means the shots land close together. Accurate means they centre on the bullseye. A model can be consistent and still wrong, or right on average and scattered. In classification, precision has the narrower meaning in the formula: of the cases we flagged, how many were real.

**Key line:** if a miss is the expensive mistake, lower the threshold. If a false alarm is, raise it.

**Next:** naming the problem type.

---

## Problem types

| Type | Label | Use when |
|---|---|---|
| Binary classification | 0 or 1 | Predict a yes/no event |
| Regression | A number | Predict a quantity |
| Ranking | Relative order | Order items for a user |
| Clustering | None | Discover groups |
| Anomaly detection | Rare or none | Find unusual cases |
| Forecasting | Future values | Predict the next N values |

Note: **Say:** Name the type before you choose a model. Will it happen: classification. How much: regression. In what order: ranking. What groups exist: clustering. Is this unusual: anomaly detection. What comes next: forecasting.

**Say:** The wrong type builds the wrong thing. "Customer segments" sounds like clustering. If churn labels exist, a supervised classifier finds segments that differ in churn rate. That's far more useful.

**Ask:** "A retailer wants to personalise its home page. Which type?" *Listen for:* ranking items for each user.

**Next:** three ways framing fails.

---

## Three ways framing fails

- **The label problem:** the model predicts engagement. The business needed renewals. Six months, no return.
- **The leakage problem:** 99% accuracy in testing, 60% in production. A feature only existed after the customer churned.
- **The horizon problem:** churn predicted 3 days ahead. The intervention takes 5.

None of these is a modelling failure.

Note: **Say:** The label problem: the team predicts the engagement score on the dashboard, but the business needs renewals. The leakage problem: 99% in testing and 60% in production, because a feature was only filled in after the customer had churned. The model learned the symptom. The horizon problem: churn predicted 3 days ahead, when the intervention takes 5.

**Key line:** none of these is a modelling failure. Each one happens before any model is chosen.

**Ask:** "How would you catch the leakage before it ships?" *Listen for:* ask of every feature whether it exists at prediction time (Procedure 2.5).

**Next:** choosing a threshold with real costs.

---

## Worked example: picking a churn threshold

A false alarm costs \$5. A missed churner costs \$200.

$$\text{Cost} = 5 \times \text{false alarms} + 200 \times \text{misses}$$

| Threshold | False alarms | Misses | Cost |
|---|---|---|---|
| 0.3 | 1,869 × \$5 = \$9,345 | 0 × \$200 = \$0 | \$9,345 |
| 0.5 | 651 × \$5 = \$3,255 | 75 × \$200 = \$15,000 | \$18,255 |
| 0.7 | 37 × \$5 = \$185 | 123 × \$200 = \$24,600 | \$24,785 |

A full sweep finds the cheapest point at **0.345**: \$9,185.

Note: **Say:** A false alarm costs \$5. A missed churner costs \$200. Each threshold's cost is its false alarms times \$5 plus its misses times \$200. At 0.5: 651 false alarms come to \$3,255 and 75 misses to \$15,000, so \$18,255 in all.

**Say:** At 0.3 the model flags nearly everyone. Its probabilities never drop below about 0.32. It still catches all 131 churners, and flagging everyone costs less than missing anyone. The full sweep finds the cheapest point at 0.345, \$9,185. At 0.7 it misses 123 of the 131.

**Key line:** the best threshold comes from the cost of each error, not from the model.

**If asked "is the threshold the F1 score?":** no. The threshold is the probability cutoff for flagging a customer. F1 is a score you compute at a threshold, from its precision and recall. The two can disagree. At 0.3, precision is 131 / 2,000 = 0.066 and recall is 1.00, so F1 is 0.123. At 0.5, precision is 56 / 707 = 0.079 and recall 56 / 131 = 0.43, so F1 is 0.134. At 0.7, F1 is 0.091. F1 picks 0.5, at twice the cost of 0.3. F1 treats a false alarm and a miss as roughly equal. Here a miss costs 40 times as much.

**Ask:** "What changes if a false alarm costs \$150, say a free month of service?" *Listen for:* the best threshold moves up.

**Next:** the chapter in one idea.

---

## Mental model

> The ML problem statement is a contract.

It fixes the target, the unit of analysis, the features available at prediction time, the horizon, and the success metrics.

If any one of them is vague, the project fails. Not from bad algorithms. From misaligned expectations.

Note: **Say:** The ML problem statement is a contract. It fixes the label, the unit, the features available at prediction time, the horizon, and the success metrics. Leave any one vague and the project fails. Not from bad algorithms. From misaligned expectations.

**Say:** Procedure 2.1 has a template in Appendix A. A blank field means the framing isn't finished.

**Next:** you write one.

---

## Try it: write the contract

A grocery chain says: *"We want AI to reduce stock-outs."*

A **stock-out** is an empty shelf when a customer wants to buy. The sale is lost, and the customer may shop elsewhere.

Each store orders every Monday. Deliveries take 3 days. In pairs, write:

- **the label and its horizon:** what event, how far ahead?
- **one row:** what does it stand for?
- **features:** what do you know on Monday morning?
- **the success metric:** a number the business would sign off.

Note: **Time:** ten minutes. Pairs.

**Do:** collect two or three versions and compare the labels people chose. Different labels mean different projects.

**One good answer:** the label is "this product sells out at this store in the 7 days after this order arrives". So the horizon runs from 3 to 10 days ahead. One row is one product at one store on one order day. Features are stock on hand, recent sales, planned promotions, holidays, and the day of the week. Next week's actual sales is leakage: it isn't known on Monday. Success: halve stock-outs on the top 500 products without holding more than 5% extra stock.

**Ask:** "Is ML the right tool?" A simple reorder-point rule is the baseline to beat.
