---
layout: null
permalink: /choosing-heaters/
title: Choosing heaters for 700 rooms
question: Is a smart heater worth the extra money? I compared 92 heaters to find out.
byline: MBA statistics project at HEC Paris by Sachin Bansal. March 2026.
picture: heat
colour: biz
---

{% include_relative _parts/top.html %}

## The cheapest heater to buy can be the most expensive one to own

{% include_relative _charts/heater-cost.html %}

The price is the small part of the bill. Over 15 years, electricity costs several times more than the heater itself. On average, a smart heater earns back its higher price in about two and a half years.

## In short

HEC Paris is planning a new campus with 600 to 800 student rooms, and each room needs an electric heater. Smart heaters, the kind you control from an app, cost more to buy. I wanted to know whether they pay for themselves.

- They do. The average smart heater cost €127 more to buy, and about €655 less over 15 years once electricity is included.
- The 92 heaters fell into nine groups. Only one was efficient, cheaper than average and strong enough for a student room.
- Buyers liked the simple heaters slightly more. Standard ones scored 4.40 out of 5, and smart ones 4.28.

## From 92 heaters to one

{% include_relative _charts/heater-funnel.html %}

### First, I asked what drives the price

I collected 30 facts on each heater from online shops, manufacturers and EU energy labels. Of the 92, 45 were smart and 47 were standard. Then I built a model to explain their prices.

Energy-saving features pushed the price up the most, followed by size, brand and weight. The model explained 73% of the price differences. It did better on standard heaters, at 92%, than on smart ones, at 72%, so some of what you pay for in a smart heater isn't on the spec sheet.

{% include_relative _parts/fold.html title="The price model, and the result I didn't trust" %}

{% include_relative _charts/heater-price-model.html %}

The last bar says being smart makes a heater €253 cheaper. That can't be right, because smart heaters cost €127 more on average. Smart heaters and energy-saving features nearly always come together, so the model can't tell which one deserves the credit. Statisticians call this multicollinearity.

I started with every measure and removed the weakest one at a time, which left these nine. Because they overlap, I didn't rely on any single bar. I used the 15-year cost to choose a heater, not the price.

{% include_relative _parts/fold-end.html %}

### Then I turned six measures into three scores

Comparing 92 heaters on six measures at once is hard. A factor analysis combined the measures that move together into three scores, and kept 75% of the information.

| Score             | What goes into it                                     |
| ----------------- | ----------------------------------------------------- |
| Energy efficiency | Energy saved, power needed for the room, 15-year cost |
| Convenience       | Number of heating modes, buyer ratings                |
| Cost              | Price, 15-year cost                                   |

### Then I let similar heaters group themselves

A cluster analysis put heaters with similar scores together. I stopped at nine groups, because splitting them further added very little.

{% include_relative _charts/heater-groups.html %}

Group 2 came closest. It costs only about €90 more than group 5 over 15 years, and buyers rate it higher. It lost because it saves little energy, and the campus is aiming for a green building certificate.

{% include_relative _parts/fold.html title="All nine groups in a table" %}

| Group | Heaters | Price | Cost over 15 years | Why I kept it or ruled it out                                             |
| ----- | ------- | ----- | ------------------ | ------------------------------------------------------------------------- |
| 1     | 6       | €290  | €1,360             | Cheapest to own, but too weak for a student room, at about 690 W.         |
| 2     | 10      | €150  | €1,910             | The runner-up. Cheap and well liked, but it saves little energy.          |
| 3     | 13      | €530  | €1,960             | Very efficient, but the price is three times group 5’s.                   |
| 4     | 18      | €190  | €2,630             | Few energy-saving features, and less convenient.                          |
| **5** | 19      | €170  | €1,820             | My pick. Efficient, cheaper than average, and strong enough for the room. |
| 6     | 8       | €190  | €2,050             | The easiest to use, but slightly less efficient than average.             |
| 7     | 9       | €230  | €2,850             | Buyers like them, but they use a lot of energy.                           |
| 8     | 8       | €190  | €3,130             | The lowest buyer ratings and the highest cost to own.                     |
| 9     | 1       | €100  | €3,120             | A single heater that needs far too much power for the room it heats.      |

These are group averages, worked back from my report and rounded to the nearest €10.

{% include_relative _parts/fold-end.html %}

### Last, I picked one heater from group 5

All 19 heaters in the group are smart. I kept those with a rating of at least 4 out of 5 and a warranty of at least 3 years, then chose the one with the most useful features. It costs €204, about €40 more than the group's average, but about €160 less over 15 years. It also has a 4.5 rating and a 5-year warranty.

## How sure am I?

I'm confident about the direction, and less so about the size of the saving. The saving depends on how much electricity the smart features save. I took those rates from manufacturers and my own estimates, so nobody has measured them in these rooms.

The shops sell heaters of different power, so my sample has them too. The standard ones were a little more powerful on average, and that adds to their electricity bill. So I checked the result again with the same power on both sides.

| If...                                                             | Smart saves, per room | For 700 rooms |
| ----------------------------------------------------------------- | --------------------- | ------------- |
| I compare the heaters as they're sold                             | €655                  | €458,500      |
| Both heaters have the same power                                  | €480                  | €338,000      |
| Same power, and the extra features save half as much as I assumed | €180                  | €125,000      |

These are savings over 15 years, after paying the extra €127 for a smart heater. Smart heaters win each time, but the last saving is much smaller. That's why I'd measure 10 to 20 of them in real student rooms before ordering 700.

{% include_relative _parts/fold.html title="The numbers behind this" %}

- Use: 1,327 hours a year, running 75% of the time.
- Electricity: €0.15 per kWh for 15 years.
- Savings I assumed from features: app control 20%, scheduling or learning 10%, open-window detection 5%, presence detection 30%.
- Same-power test: 1,180 W on both sides, the average in my sample once anything above 1,500 W counts as 1,500 W. The smart heater saves 37% and the standard one 14%, the averages for each type.
- Payback: a smart heater saves about €52 of electricity a year, against €127 more to buy. With the same power on both sides, it takes about three years.
- Recommended model: Mill Invisible Smart WiFi Heater, PA1000WIFI4.

{% include_relative _charts/heater-smart-vs-standard.html %}

{% include_relative _parts/fold-end.html %}

## My part

This was a group assignment in my MBA statistics course. Our group split the assignments between us and this one was mine, from the dataset to the recommendation. I'd never studied statistics before the course.

{% include_relative _parts/end.html %}
