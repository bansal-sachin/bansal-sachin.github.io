---
layout: null
permalink: /digital-twins/
title: Digital twins, stage by stage
question: A digital copy can save months. How connected does yours need to be?
byline: Based on my plenary talk at SAE's Motion in Control conference, 2023. By Sachin Bansal, December 2026.
picture: twin
colour: car
---

{% include_relative _parts/top.html %}

## What a digital copy saves

{% include_relative _charts/dtw-gain.html %}

## In short

- A digital twin lets you try things on a copy before you do them for real.
- There are four stages. What changes is how data travels between the real thing and its copy.
- Each stage is useful on its own. Decide what you want it to do, then build only as much connection as that needs.

## You may have used one today

Google Maps isn't sold as a digital twin, but it works like one.

{% include_relative _charts/dtw-loop.html %}

Swap the roads for a robot, a factory or a battery, and the loop is the same.

## The connection grows at every stage

{% include_relative _charts/dtw-tabs.html %}

## How it's built

Researchers usually describe five layers. I'd start at the top, because the service decides what everything below it needs.

{% include_relative _charts/dtw-layers.html %}

## What people use it for

{% include_relative _charts/dtw-jobs.html %}

## What it does for a car

I worked on cars for five years, so this is the example I know best. A car can use different stages during its life.

{% include_relative _charts/dtw-car.html %}

Faster development has its own page: [Faster development with digital twins](/faster-development/).

Put all four together, and every system in the car could work from the same live copy. The car would know its own condition and drive to suit it. That last step is my own idea, and I haven't found a carmaker that does all of it.

It also changes the business. When a product keeps improving after it's sold, a company has to decide what customers pay for, and when.

## How I'd start

1. **Pick one decision** you want to make better, and one part of the product that affects it.
2. **Run the copy next to the real thing** until the two agree.
3. **Then let it change something,** within limits you've set.

{% include_relative _parts/fold.html title="How I chose the examples, and the limits" %}

- **The definition:** there isn't one that everybody accepts. Model, shadow and twin come from Kritzinger, who only calls it a twin when data flows both ways automatically. The US National Academies also count it when a person closes the loop. The prototype comes from Michael Grieves, for the design version that exists before the product does. Kritzinger would probably call that a model too, because no data flows automatically.
- **The stage of each example is my own reading.** BMW doesn't call its conveyor system a digital twin, and I didn't find the words in the wind farm paper or on the page of Volvo's battery supplier.
- **Company results:** most numbers come from the companies themselves, and I haven't found independent checks. Bosch compares its result with the battery's standard fast-charging settings.
- **The Volvo battery:** the description comes from Breathe, the supplier of the software.
- **The robot:** the 7 months are for the prototype. The usual 18 to 24 months are the company's figure too, and the bar uses the middle, 21.
- **Rolls-Royce:** the 50% is a maximum, for some engines. The article doesn't say where it comes from.
- **The check-up:** the researchers used each person's first visit only, and haven't tested the advice on patients.
- **Valencia:** the number comes from Idrica, which sells the software. It doesn't say how it was measured.
- **The wind farm:** the company that runs the system wrote the paper, and hasn't published the total gain yet.
- **Sailing:** the magazine doesn't say who measured the 10 times.
- **The heart study:** 10 patients, followed for more than a year, and no control group. Two had a short episode while healing.
- **The insulin pump:** the study had 72 people and lasted six months. Users also changed some settings themselves.

{% include_relative _parts/fold-end.html %}

{% include_relative _parts/fold.html title="Sources" %}

- National Academies, [Foundational Research Gaps and Future Directions for Digital Twins](https://www.nationalacademies.org/read/26894/chapter/2), 2024.
- Grieves, [Digital and physical twins](https://event.asme.org/Events/media/library/resources/digital-twin/Digital-and-Physical-Twins.pdf), for the prototype.
- Kritzinger and others, [Digital Twin in manufacturing](https://doi.org/10.1016/j.ifacol.2018.08.474), 2018. The five layers come from Fei Tao, and [this report](https://arxiv.org/pdf/2401.12747) describes both.
- Google, [How AI helps predict traffic and determine routes](https://blog.google/products/maps/google-maps-101-how-ai-helps-predict-traffic-and-determine-routes/), September 2020.
- The Next Web, [A humanoid robot passed an eight-hour factory shift](https://thenextweb.com/news/siemens-nvidia-humanoid-robot-erlangen-factory-trial), April 2026.
- NEC and Kurashiki Central Hospital, [Prototype-Based Learning for Healthcare](https://arxiv.org/pdf/2601.02106), January 2026.
- BMW, [Smart maintenance using artificial intelligence](https://newsroom.bmwgroup.com/global/smart-maintenance-using-artificial-intelligence/), November 2023, and [Virtual Factory](https://newsroom.bmwgroup.com/global/bmw-group-scales-virtual-factory), June 2025.
- Bosch, [Battery in the cloud](https://www.bosch-mobility.com/en/solutions/software-and-services/battery-in-the-cloud/battery-in-the-cloud/), and its [slides from June 2024](https://tbse24.mapyourshow.com/mys_shared/tbse24/handouts/1430_BatteryInTheCloudCloudBased_Huelsing.pdf).
- Sailing World, [How a bot made Team New Zealand faster and smarter](https://www.sailingworld.com/racing/how-a-bot-made-team-new-zealand-faster-and-smarter/), March 2021.
- Johns Hopkins, [heart twin trial](https://www.eurekalert.org/news-releases/1121691), April 2026.
- Idrica, which sells the software, [Digital twin of Valencia](https://www.idrica.com/case-studies/digital-twin-valencia/), 2020, updated 2025.
- Bachant and others, all at WindESCo, [Wake steering controller](https://wes.copernicus.org/articles/9/2235/2024/), Wind Energy Science, 2024.
- CIO, [Rolls-Royce turns to digital twins](https://www.cio.com/article/3620993/rolls-royce-turns-to-digital-twins-to-improve-jet-engine-efficiency.html), June 2021.
- University of Virginia, [Interactive artificial pancreas](https://www.eurekalert.org/news-releases/1086754), June 2025. The [study](https://doi.org/10.1038/s41746-025-01679-y) is in npj Digital Medicine.
- Jaguar, [Virtual engineering](https://www.jaguar.com/en-au/jdx/about-jaguar/reliability/virtual-engineering.html), no date.
- Breathe, Volvo's supplier, [Breathe Charge](https://breathebatteries.com/products/breathe-charge/).
- Porsche, [The digital chassis twin](https://newsroom.porsche.com/en/2021/innovation/porsche-digital-chassis-twin-26061.html), November 2021.

{% include_relative _parts/fold-end.html %}

{% include_relative _parts/end.html %}
