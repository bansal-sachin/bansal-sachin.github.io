---
layout: null
permalink: /pulse/
title: Sending money without moving it
question: How can €250,000 get from Amsterdam to Singapore if it never crosses a border?
byline: Pulse, my concept from a hackathon run by HEC Paris and a European payments company. By Sachin Bansal, May 2026.
picture: pools
colour: car
---

{% include_relative _parts/top.html %}

## Six prices for sending the same €250,000

{% include_relative _charts/pulse-four-prices.html %}

## In short

When a small company pays a supplier abroad, the money often passes through several banks, and each one can add a fee or a delay. At a hackathon, I designed a way for a European payments company to avoid most of that.

- Keep a pool of money ready in each country. Collect the payment in one pool, and pay the supplier from the other.
- My first design used stablecoins for every payment. The second, Pulse, uses them only to refill the pools, and costs about a quarter less.
- On this payment, only Wise is clearly cheaper than Pulse. Two large Dutch banks cost more than twice as much.

## How each one works

They differ in how often the money has to change hands.

{% include_relative _charts/pulse-routes.html %}

Prices for 1 and 2 are public, checked on 19 December 2026. Large customers can often negotiate better ones. 3 and 4 are my estimates. The payments company from the hackathon isn't here, because I couldn't find a public price from it for paying a supplier abroad.

## How Pulse works

{% include_relative _charts/pulse-how.html %}

Payments also flow the other way, from Singapore to the Netherlands. These partly cancel out, so only the difference has to be moved. I assumed about a quarter of the total.

## Where the cost goes

{% include_relative _charts/pulse-cost.html %}

**Wise probably spends much less on moving the money.** By this estimate, it spends about €190 to move the payment, and Pulse would spend about €510. Nearly all of that goes to the partner who converts stablecoins, and on money waiting in the pools.

**Revolut charges more, and keeps a bigger share as profit.** [Revolut](https://assets.revolut.com/pdf/annualreport2025.pdf) kept about 37% of its income as profit in 2025. [Wise](https://wise.gcs-web.com/node/9661/pdf) kept about 24% in the year to March 2026.

**Pulse beats my first design** because it pays the conversion partner on about a quarter of the money, not all of it.

I couldn't do this for the two banks. Their accounts mix payments with mortgages and savings.

{% include_relative _parts/fold.html title="What changes if the money goes to Dubai" %}

My hackathon example went to Dubai. Pulse looks worse there, because I assumed that turning stablecoins into dirhams costs about three times as much.

| €250,000 from Amsterdam to... | Singapore    | Dubai        |
| ----------------------------- | ------------ | ------------ |
| Wise                          | €894         | €919         |
| Pulse                         | about €1,135 | about €1,465 |
| Revolut Business, Grow plan   | €1,410       | €1,410       |
| Stablecoins every time        | about €1,510 | about €2,830 |
| ABN AMRO                      | €2,387       | €2,387       |
| ING                           | €2,762       | €2,762       |

The hackathon version said €1,378 for Dubai. When I went back over it for this post, I found I'd left out the team that runs the pools and slightly undercounted the idle money.

{% include_relative _parts/fold-end.html %}

## Why not just use Wise?

It's the first question I'd ask. A payments company doesn't have to build this. Wise rents its network to banks, and [Standard Chartered](https://thepaypers.com/payments/news/wise-platform-adds-bni-and-expands-bank-partnerships-in-asia-pacific) already uses it in Singapore.

Renting is quicker, and no money sits in pools. But the company pays Wise on every payment, and its customers may not get Wise's price. Qonto, a business account that runs on Wise, [charges 1.56% to 1.8%](https://www.qonto.com/en/pricing) for currencies like the Singapore dollar. That's €3,900 to €4,500 on this payment.

Building your own only makes sense where payments are large and steady. There are two reasons to try:

- **The margin stays in-house.** Running this payment costs about €510. Even at Wise's price, the company would keep about €385.
- **The customers are already there.** The company already handles payments for these businesses. Without this, they may go to someone else to pay abroad.

So I'd rent for the smaller currencies, and build pools only for the biggest ones.

## What it takes to run

Most payments go through a few currencies, so I wouldn't open a pool for every one. I split them into three kinds:

| Currencies        | Share of payments | Where the money waits                                      |
| ----------------- | ----------------- | ---------------------------------------------------------- |
| The 8 biggest     | About 80%         | The company's own pools, about €437 million                |
| The next 15 or so | About 16%         | A partner bank's pools, about €60 million                  |
| All the others    | About 4%          | Nowhere. Each payment uses stablecoins or a rented network |

That's about €500 million sitting still. At 4.5% a year, it costs about €22 million. So I'd open the pools slowly, and only where enough payments are there to justify one.

{% include_relative _charts/pulse-launch.html %}

The Singapore pool opens in the third step. Until then, this payment would cost about €1,510.

## Where it could fail

- **Too few payments.** The pools cost the same whether they're busy or not. With half the payments, this one would cost about €1,360.
- **Money flowing one way.** I assumed that three quarters of the payments cancel out. If only half do, the cost rises to about €1,355, close to Revolut's.
- **The partner's fee.** I assumed about 0.27% to turn stablecoins into Singapore dollars, and couldn't find a published price for this route. Between 0.1% and 0.5%, Pulse costs about €1,030 to €1,280. That's still more than Wise.

## My part

Five of us worked on the hackathon, and Pulse was mine. The others' work included faster sign-up for shops and loans for small companies. The company didn't take our proposal forward.

The idea and the method are mine. I used Claude to estimate the costs of my two designs. Nobody in the payments industry has checked them.

{% include_relative _parts/end.html %}
