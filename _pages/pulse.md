---
layout: null
permalink: /pulse/
title: Sending money without moving it
question: How can €250,000 get from Amsterdam to Dubai if it never crosses a border?
byline: Pulse, my concept from a hackathon run by HEC Paris and a European payments company. By Sachin Bansal, May 2026.
picture: pools
colour: car
---

{% include_relative _parts/top.html %}

## Four ways to send the same €250,000

{% include_relative _charts/pulse-four-prices.html %}

## In short

When a small company pays a supplier abroad, the money often passes through several banks, and each one can add a fee or a delay. At a hackathon, I designed a way for a European payments company to avoid most of that.

- Keep a pool of money ready in each country. Collect the payment in one pool, and pay the supplier from the other.
- My first design used stablecoins for every payment and was too expensive. The second, Pulse, roughly halved the cost.
- Pulse beats a Dutch bank. It doesn't beat Wise on price, but it could reach a new country before opening a pool there.

## How each one works

They differ in how often the money has to change hands.

{% include_relative _charts/pulse-routes.html %}

Prices for 1 and 2 are public, checked on 19 December 2026. Large customers can often negotiate better ones. 3 and 4 are my estimates. Another route or amount would cost something different.

## How Pulse works

{% include_relative _charts/pulse-how.html %}

Payments also flow the other way, from Dubai to the Netherlands. These partly cancel out, so only the difference has to be moved. I assumed about a quarter of the total.

## Where the cost goes

{% include_relative _charts/pulse-cost.html %}

The hackathon version said €1,378 for Pulse. When I went back over it for this post, I found I'd left out the team that runs the pools and slightly undercounted the idle money.

So Pulse can't win on price alone. Running the payment costs about €840, so matching Wise would leave the company only about €80. I'd still look at it for two reasons.

- **It can start before the pools exist.** The stablecoin route reaches new countries from the first day. A pool only opens once a country has enough payments.
- **The customers are already there.** The company already handles payments for these businesses. Without this, they may go to someone else to pay abroad.

## What it takes to run

Most payments go through a few currencies, so I wouldn't open a pool for every one. I split them into three kinds:

| Currencies        | Share of payments | Where the money waits                       |
| ----------------- | ----------------- | ------------------------------------------- |
| The 8 biggest     | About 80%         | The company's own pools, about €437 million |
| The next 15 or so | About 16%         | A partner bank's pools, about €60 million   |
| All the others    | About 4%          | Nowhere. Each payment uses stablecoins      |

That's about €500 million sitting still. At 4.5% a year, it costs about €22 million. So I'd open the pools slowly, and only where enough payments are there to justify one.

{% include_relative _charts/pulse-launch.html %}

There's a catch for my own example. The dirham pool comes last, so a payment to Dubai would cost the higher €2,828 until then.

## Where it could fail

- **Too few payments.** The pools cost the same whether they're busy or not. With half the payments, their cost per payment doubles.
- **Money flowing one way.** I assumed that three quarters of the payments cancel out. If only half do, the cost rises to about €2,000, close to the bank's.
- **The partner's fee.** I assumed 0.8% to turn stablecoins into dirhams, and couldn't find a published price for this route. Between 0.3% and 1%, Pulse costs €1,150 to €1,590. That's still more than Wise.

## My part

Five of us worked on the hackathon, and Pulse was mine. The others' work included faster sign-up for shops and loans for small companies. The company didn't take our proposal forward.

The idea and the method are mine. I used Claude to estimate the costs of my two designs. Nobody in the payments industry has checked them.

{% include_relative _parts/end.html %}
