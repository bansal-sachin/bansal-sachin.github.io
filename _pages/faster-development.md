---
layout: null
permalink: /faster-development/
title: Faster development with digital twins
question: Four steps could cut product development time by about half. The biggest saving comes first, and it needs no AI.
byline: What I learned from five years in vehicle development. By Sachin Bansal, December 2026.
picture: steps
colour: car
---

{% include_relative _parts/top.html %}

## Development gets shorter with every step

{% include_relative _charts/twin-time.html %}

## In short

- Move tests from the road to the computer, automate the simulations, and connect the data. That brings most of the saving, before any AI.
- Then train an AI model that answers in seconds. Old data is rarely enough for that, so plan for new simulations.
- Start with one small part of your product. Four questions show you which step comes first.

## "We have twenty years of data"

The tempting shortcut is to skip the steps and train an AI model on the data you already have. But old data usually has three problems:

{% include_relative _charts/twin-old-data.html %}

## The four steps

{% include_relative _charts/twin-steps.html %}

## Where to start

Pick one small part of your product and answer these questions for it. Your first yes is your starting point.

{% include_relative _charts/twin-start.html %}

## From one model to a twin

Connect several AI models, such as the tyre, the spring and the damper, and a change in one shows up in the whole car. Connect those to real cars, and you move towards a digital twin: a virtual copy that stays connected to the real product.

{% include_relative _charts/twin-levels.html %}

For faster development, a good prototype is often enough. But the same model can keep working after launch, and that's where a twin comes in. I explain all four stages, with a real example of each, in [Digital twins, stage by stage](/digital-twins/).

{% include_relative _parts/fold.html title="How I made the first chart" %}

All the numbers in the chart are my own estimates, not measurements. The sources only show whether each step is realistic.

{::nomarkdown}
<div class="wide">
{:/nomarkdown}

| Step            | Preparing | Running | Analysing and deciding | Physical | Total |
| --------------- | --------: | ------: | ---------------------: | -------: | ----: |
| Starting point  |        10 |      10 |                     20 |       60 |   100 |
| 1. Digitise     |      12.5 |    12.5 |                     25 |       30 |    80 |
| 2. Automate     |       6.3 |    12.5 |                     15 |       30 |  63.8 |
| 3. Data layer   |       1.3 |    12.5 |                     15 |       30 |  58.8 |
| 4. AI surrogate |       1.3 |     2.5 |                     15 |       30 |  48.8 |

{::nomarkdown}
</div>
{:/nomarkdown}

- **Starting point:** 40% of the time goes to work on the computer. McKinsey says carmakers outside China do 40 to 50% of their testing virtually. That counts tests, not time.
- **Work on the computer:** this split is mine. When Tech-Clarity asked 160 manufacturers, preparing and sending the model took 46% of the time and working with the results 25%. I give less to preparing. I give more to analysing, partly because I include deciding what to do next.
- **Digitise:** McKinsey says smarter testing and development can save carmakers 9 to 11 months out of 40 to 50, so about 18 to 28%. I use 20%. After this step, 63% of the time goes to work on the computer. Chinese carmakers already do 65% of their testing there.
- **Automate:** I halve preparing and analysing, and leave deciding as it is. Siemens describes a car model that took about two months to build and now takes about a week.
- **Data layer:** this is my least certain number. Tech-Clarity found that designers lose 19% of their time to tasks such as finding information. That shows the waste, not the saving.
- **AI surrogate model:** General Motors says an AI method cut one crash calculation from 15 hours to under a minute. I still leave a fifth of the running time, for training and checking.
- **In total:** the chart saves 51%. McKinsey heard 20 to 50% from R&D leaders at some companies that use digital twins, so I'm just above that range.

{% include_relative _parts/fold-end.html %}

{% include_relative _parts/fold.html title="Sources" %}

- McKinsey, [Automotive product development: Accelerating to new horizons](https://www.mckinsey.com/capabilities/operations/our-insights/automotive-product-development-accelerating-to-new-horizons), August 2025.
- McKinsey, [Digital twins: The key to smart product development](https://www.mckinsey.com/industries/industrials/our-insights/digital-twins-the-key-to-smart-product-development), July 2023.
- Tech-Clarity, [Addressing the Bottlenecks of FEA Simulation](https://www.plm.automation.siemens.com/media/global/en/Tech-Clarity_Perspective_Simulation_tcm27-33115.pdf), 2016. It's ten years old, and hosted by Siemens, which sells simulation software.
- Tech-Clarity, [Saving Time in CAD Design](https://tech-clarity.com/time-wasters-cad-design/21038), December 2024.
- Siemens, [Process automation: Streamlining simulation workflows](https://blogs.sw.siemens.com/simcenter/process-automation-streamlining-simulation-workflows/). Siemens sells the software, and doesn't name the carmaker.
- IEEE Spectrum, [General Motors Is Cutting Its Development Cycles in Half](https://spectrum.ieee.org/gm-ai-design), June 2026.
- Kritzinger and others, [Digital Twin in manufacturing](https://doi.org/10.1016/j.ifacol.2018.08.474), 2018, for model, shadow and twin. I added the prototype.

{% include_relative _parts/fold-end.html %}

{% include_relative _parts/end.html %}
