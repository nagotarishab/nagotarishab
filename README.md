<a id="top" href="https://nagotarishab.github.io/nagotarishab/"><img src="./assets/terminal.svg" width="100%" alt="Rishab Nagota · Software engineer in India · Databases, backend and streaming · Cache the orange cat · Open my interactive terminal"></a>

<p align="center">
  <a href="https://nagotarishab.github.io/nagotarishab/"><img width="133" src="./assets/run.svg" alt="Open terminal"></a>&nbsp;
  <a href="https://www.linkedin.com/in/rishab-nagota/"><img width="99" src="./assets/linkedin.svg" alt="LinkedIn"></a>&nbsp;
  <a href="mailto:rishabnagota@gmail.com"><img width="75" src="./assets/mail.svg" alt="Email Rishab"></a>
</p>

I’m **Rishab**. I build storage engines and data pipelines. I like following a write from [a call to `Put()`](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/db_impl.cc#L30-L40) to [a sorted file on disk](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/db_impl.cc#L187-L211).

### `~/cache`

<a href="https://github.com/nagotarishab/nagotarishab/issues/1"><img src="https://raw.githubusercontent.com/nagotarishab/nagotarishab/cache-counter/pets.svg" height="30" alt="Global pets for Cache"></a>

<details>
<summary>🐾 <strong>Pet Cache</strong> · Fill three hearts for a surprise</summary>

<img src="./assets/cache-1.svg" width="420" alt="Prrrr. You found my spot. One of three hearts.">

<details>
<summary>🐟 <strong>Share your tuna</strong></summary>

<img src="./assets/cache-2.svg" width="420" alt="Tuna! I was saving room. Two of three hearts.">

<details>
<summary>🧶 <strong>Roll him a ball of yarn</strong></summary>

<img src="./assets/cache-3.svg" width="420" alt="All three hearts! I saved you a seat.">

<img src="./docs/window-seat.svg" width="100%" alt="Cache keeps a spot for you by the window, with a cup of something warm and a moonlit skyline.">

> You gave me a little of your day. Here’s a quiet corner of mine. Stay as long as you like. I’ll keep the laptop warm. 🐾

**Keep the view** · [Desktop wallpaper](https://github.com/nagotarishab/nagotarishab/raw/refs/heads/main/docs/cache-desktop.png) · [Phone wallpaper](https://github.com/nagotarishab/nagotarishab/raw/refs/heads/main/docs/cache-phone.png)

</details>
</details>
</details>

To add a pet to the global count, [leave a public comment with just `pet` or 🐾](https://github.com/nagotarishab/nagotarishab/issues/1). Playing here posts nothing. Only comments count.

<details>
<summary><strong>Why is there a cat on the server?</strong></summary>

Meet **Cache**, my on-call engineer. Here’s his latest incident report.

```text
02:13  Mouse detected.
02:14  Mouse disconnected.
02:15  Ticket closed. Back to sleep.
```

[Call Cache into the terminal with `pspsps`](https://nagotarishab.github.io/nagotarishab/#cache).

</details>

### `~/playground`

Try an experiment below, or type `trace` in [my terminal](https://nagotarishab.github.io/nagotarishab/) to follow a write through MiniDB.

<p align="center">
  <a href="https://nagotarishab.github.io/nagotarishab/lab/"><img src="./assets/bloom-card.svg" width="49%" alt="Find a false positive in Bloom Lab"></a>
  <a href="https://nagotarishab.github.io/nagotarishab/replay/"><img src="./assets/replay-card.svg" width="49%" alt="Crash a Kafka consumer in Replay Lab"></a>
</p>

<details>
<summary><strong>Prediction 01</strong> · All three bits are on. Is the key definitely in the database?</summary>

**No.** Other keys could have set those bits. A Bloom filter can rule a key out with one zero, but three ones mean the database still has to check.

[Inspect a false positive](https://nagotarishab.github.io/nagotarishab/lab/#collision) · [Read the C++ lookup](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/bloom.cc#L52-L78)

</details>

<details>
<summary><strong>Prediction 02</strong> · Kafka delivers the same four events twice. How many rows survive?</summary>

**Four in my log pipeline.** The consumer commits the database batch before the Kafka offset. If it crashes between those steps, Kafka can replay the batch. PostgreSQL skips IDs it has already stored with `ON CONFLICT (event_id) DO NOTHING`. A table without a unique key could end up with eight rows.

[Compare both tables](https://nagotarishab.github.io/nagotarishab/replay/) · [Read the Java consumer](https://github.com/nagotarishab/Log-Monitoring-System/blob/4ed7e40661d56e69530caf1b50e5f47100a6c413/consumer/src/main/java/com/logmonitor/consumer/LogConsumerApp.java#L120-L173)

</details>

### `~/projects`

| Repository | Where to start |
| :--- | :--- |
| [**MiniDB**](https://github.com/nagotarishab/Mini-DB) | See how a C++ key-value store [checks memory before disk](https://github.com/nagotarishab/Mini-DB/blob/da8b0f1485079f60c6e2afdac36994840cdc0d40/src/db_impl.cc#L72-L118). |
| [**Log Monitoring System**](https://github.com/nagotarishab/Log-Monitoring-System) | Follow malformed Kafka messages through [three parsing attempts and a dead-letter topic](https://github.com/nagotarishab/Log-Monitoring-System/blob/4ed7e40661d56e69530caf1b50e5f47100a6c413/consumer/src/main/java/com/logmonitor/consumer/LogConsumerApp.java#L180-L200). |
| [**Smart SQL Assistant**](https://github.com/nagotarishab/Smart-SQL-Assistant) | Check whether AI-generated SQL [returns the same rows as a reference query](https://github.com/nagotarishab/Smart-SQL-Assistant/blob/407248a80ff81a34d64aecdd8d116665696494e0/evaluation/evaluator.py#L44-L105). |
| [**RSS Feed Aggregator**](https://github.com/nagotarishab/RSS-Feed-Aggregator) | See how a Go [polling loop](https://github.com/nagotarishab/RSS-Feed-Aggregator/blob/12ee33a1028c0649f34c32bd73bd557b600039ac/scraper.go#L14-L50) gives each feed its own goroutine. |

<details>
<summary><strong>Other work</strong> · Compilers, brain signals and a floor planner</summary>

- [Mini Elixir](https://github.com/nagotarishab/Mini-Elixir) · Our team used Flex and Bison to turn a subset of Elixir into three-address code.
- [EEG analysis](https://github.com/nagotarishab/EEG_Analysis/blob/8cd9e92c73807bb69d480b5b366e2e197ffad6f1/main_processing.py#L46-L74) · I turned time series into visibility graphs and measured how their nodes cluster.
- [Floor Planner 2D](https://github.com/nagotarishab/Floor-Planner-2-D-) · A Java desktop app for laying out rooms on a grid.

[Browse all repositories](https://github.com/nagotarishab?tab=repositories)

</details>

### `~/stack`

<p>
  <img width="49%" src="./assets/stack-0.svg" alt="C++, Java, Go, Python, TypeScript, React">
  <img width="49%" src="./assets/stack-1.svg" alt="Node.js, PostgreSQL, Kafka, Docker, Grafana, Git">
</p>

<details>
<summary><strong>Inspect the chip from my banner in 3D</strong> · Drag to rotate</summary>

~~~stl
solid RN
facet normal 0 0 -1
 outer loop
  vertex 0 0 0
  vertex 0 72 0
  vertex 72 72 0
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 0 0 0
  vertex 72 72 0
  vertex 72 0 0
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 7
  vertex 72 0 7
  vertex 72 72 7
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 7
  vertex 72 72 7
  vertex 0 72 7
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 0
  vertex 72 0 0
  vertex 72 0 7
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 0
  vertex 72 0 7
  vertex 0 0 7
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 0
  vertex 0 72 7
  vertex 72 72 7
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 0
  vertex 72 72 7
  vertex 72 72 0
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 0
  vertex 0 0 7
  vertex 0 72 7
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 0
  vertex 0 72 7
  vertex 0 72 0
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 0
  vertex 72 72 0
  vertex 72 72 7
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 0
  vertex 72 72 7
  vertex 72 0 7
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 13 13 7
  vertex 13 59 7
  vertex 59 59 7
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 13 13 7
  vertex 59 59 7
  vertex 59 13 7
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 13 13 14
  vertex 59 13 14
  vertex 59 59 14
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 13 13 14
  vertex 59 59 14
  vertex 13 59 14
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 13 7
  vertex 59 13 7
  vertex 59 13 14
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 13 7
  vertex 59 13 14
  vertex 13 13 14
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 13 59 7
  vertex 13 59 14
  vertex 59 59 14
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 13 59 7
  vertex 59 59 14
  vertex 59 59 7
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 13 13 7
  vertex 13 13 14
  vertex 13 59 14
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 13 13 7
  vertex 13 59 14
  vertex 13 59 7
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 13 7
  vertex 59 59 7
  vertex 59 59 14
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 13 7
  vertex 59 59 14
  vertex 59 13 14
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 2
  vertex 54 0 2
  vertex 57 0 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 2
  vertex 57 0 2
  vertex 57 -2 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 5
  vertex 57 -2 5
  vertex 57 0 5
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 5
  vertex 57 0 5
  vertex 54 0 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 2
  vertex 57 -2 2
  vertex 57 -2 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 2
  vertex 57 -2 5
  vertex 54 -2 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 2
  vertex 54 0 5
  vertex 57 0 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 2
  vertex 57 0 5
  vertex 57 0 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 2
  vertex 54 -2 5
  vertex 54 0 5
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 2
  vertex 54 0 5
  vertex 54 0 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 2
  vertex 57 0 2
  vertex 57 0 5
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 2
  vertex 57 0 5
  vertex 57 -2 5
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 2
  vertex 59 0 2
  vertex 62 0 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 2
  vertex 62 0 2
  vertex 62 -2 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 5
  vertex 62 -2 5
  vertex 62 0 5
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 5
  vertex 62 0 5
  vertex 59 0 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 2
  vertex 62 -2 2
  vertex 62 -2 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 2
  vertex 62 -2 5
  vertex 59 -2 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 2
  vertex 59 0 5
  vertex 62 0 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 2
  vertex 62 0 5
  vertex 62 0 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 2
  vertex 59 -2 5
  vertex 59 0 5
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 2
  vertex 59 0 5
  vertex 59 0 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 2
  vertex 62 0 2
  vertex 62 0 5
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 2
  vertex 62 0 5
  vertex 62 -2 5
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 2
  vertex 64 0 2
  vertex 67 0 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 2
  vertex 67 0 2
  vertex 67 -2 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 5
  vertex 67 -2 5
  vertex 67 0 5
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 5
  vertex 67 0 5
  vertex 64 0 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 2
  vertex 67 -2 2
  vertex 67 -2 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 2
  vertex 67 -2 5
  vertex 64 -2 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 2
  vertex 64 0 5
  vertex 67 0 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 2
  vertex 67 0 5
  vertex 67 0 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 2
  vertex 64 -2 5
  vertex 64 0 5
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 2
  vertex 64 0 5
  vertex 64 0 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 2
  vertex 67 0 2
  vertex 67 0 5
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 2
  vertex 67 0 5
  vertex 67 -2 5
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 2
  vertex 72 45 2
  vertex 74 45 2
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 2
  vertex 74 45 2
  vertex 74 8 2
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 5
  vertex 74 8 5
  vertex 74 45 5
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 5
  vertex 74 45 5
  vertex 72 45 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 2
  vertex 74 8 2
  vertex 74 8 5
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 2
  vertex 74 8 5
  vertex 72 8 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 2
  vertex 72 45 5
  vertex 74 45 5
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 2
  vertex 74 45 5
  vertex 74 45 2
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 2
  vertex 72 8 5
  vertex 72 45 5
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 2
  vertex 72 45 5
  vertex 72 45 2
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 2
  vertex 74 45 2
  vertex 74 45 5
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 2
  vertex 74 45 5
  vertex 74 8 5
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 0 0 14
  vertex 0 72 14
  vertex 72 72 14
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 0 0 14
  vertex 72 72 14
  vertex 72 0 14
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 21
  vertex 72 0 21
  vertex 72 72 21
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 21
  vertex 72 72 21
  vertex 0 72 21
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 14
  vertex 72 0 14
  vertex 72 0 21
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 14
  vertex 72 0 21
  vertex 0 0 21
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 14
  vertex 0 72 21
  vertex 72 72 21
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 14
  vertex 72 72 21
  vertex 72 72 14
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 14
  vertex 0 0 21
  vertex 0 72 21
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 14
  vertex 0 72 21
  vertex 0 72 14
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 14
  vertex 72 72 14
  vertex 72 72 21
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 14
  vertex 72 72 21
  vertex 72 0 21
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 13 13 21
  vertex 13 59 21
  vertex 59 59 21
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 13 13 21
  vertex 59 59 21
  vertex 59 13 21
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 13 13 28
  vertex 59 13 28
  vertex 59 59 28
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 13 13 28
  vertex 59 59 28
  vertex 13 59 28
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 13 21
  vertex 59 13 21
  vertex 59 13 28
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 13 13 21
  vertex 59 13 28
  vertex 13 13 28
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 13 59 21
  vertex 13 59 28
  vertex 59 59 28
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 13 59 21
  vertex 59 59 28
  vertex 59 59 21
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 13 13 21
  vertex 13 13 28
  vertex 13 59 28
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 13 13 21
  vertex 13 59 28
  vertex 13 59 21
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 13 21
  vertex 59 59 21
  vertex 59 59 28
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 13 21
  vertex 59 59 28
  vertex 59 13 28
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 16
  vertex 54 0 16
  vertex 57 0 16
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 16
  vertex 57 0 16
  vertex 57 -2 16
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 19
  vertex 57 -2 19
  vertex 57 0 19
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 19
  vertex 57 0 19
  vertex 54 0 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 16
  vertex 57 -2 16
  vertex 57 -2 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 16
  vertex 57 -2 19
  vertex 54 -2 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 16
  vertex 54 0 19
  vertex 57 0 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 16
  vertex 57 0 19
  vertex 57 0 16
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 16
  vertex 54 -2 19
  vertex 54 0 19
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 16
  vertex 54 0 19
  vertex 54 0 16
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 16
  vertex 57 0 16
  vertex 57 0 19
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 16
  vertex 57 0 19
  vertex 57 -2 19
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 16
  vertex 59 0 16
  vertex 62 0 16
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 16
  vertex 62 0 16
  vertex 62 -2 16
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 19
  vertex 62 -2 19
  vertex 62 0 19
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 19
  vertex 62 0 19
  vertex 59 0 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 16
  vertex 62 -2 16
  vertex 62 -2 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 16
  vertex 62 -2 19
  vertex 59 -2 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 16
  vertex 59 0 19
  vertex 62 0 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 16
  vertex 62 0 19
  vertex 62 0 16
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 16
  vertex 59 -2 19
  vertex 59 0 19
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 16
  vertex 59 0 19
  vertex 59 0 16
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 16
  vertex 62 0 16
  vertex 62 0 19
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 16
  vertex 62 0 19
  vertex 62 -2 19
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 16
  vertex 64 0 16
  vertex 67 0 16
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 16
  vertex 67 0 16
  vertex 67 -2 16
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 19
  vertex 67 -2 19
  vertex 67 0 19
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 19
  vertex 67 0 19
  vertex 64 0 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 16
  vertex 67 -2 16
  vertex 67 -2 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 16
  vertex 67 -2 19
  vertex 64 -2 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 16
  vertex 64 0 19
  vertex 67 0 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 16
  vertex 67 0 19
  vertex 67 0 16
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 16
  vertex 64 -2 19
  vertex 64 0 19
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 16
  vertex 64 0 19
  vertex 64 0 16
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 16
  vertex 67 0 16
  vertex 67 0 19
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 16
  vertex 67 0 19
  vertex 67 -2 19
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 16
  vertex 72 45 16
  vertex 74 45 16
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 16
  vertex 74 45 16
  vertex 74 8 16
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 19
  vertex 74 8 19
  vertex 74 45 19
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 19
  vertex 74 45 19
  vertex 72 45 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 16
  vertex 74 8 16
  vertex 74 8 19
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 16
  vertex 74 8 19
  vertex 72 8 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 16
  vertex 72 45 19
  vertex 74 45 19
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 16
  vertex 74 45 19
  vertex 74 45 16
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 16
  vertex 72 8 19
  vertex 72 45 19
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 16
  vertex 72 45 19
  vertex 72 45 16
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 16
  vertex 74 45 16
  vertex 74 45 19
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 16
  vertex 74 45 19
  vertex 74 8 19
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 0 0 28
  vertex 0 72 28
  vertex 72 72 28
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 0 0 28
  vertex 72 72 28
  vertex 72 0 28
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 35
  vertex 72 0 35
  vertex 72 72 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 0 0 35
  vertex 72 72 35
  vertex 0 72 35
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 28
  vertex 72 0 28
  vertex 72 0 35
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 0 0 28
  vertex 72 0 35
  vertex 0 0 35
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 28
  vertex 0 72 35
  vertex 72 72 35
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 0 72 28
  vertex 72 72 35
  vertex 72 72 28
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 28
  vertex 0 0 35
  vertex 0 72 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 0 0 28
  vertex 0 72 35
  vertex 0 72 28
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 28
  vertex 72 72 28
  vertex 72 72 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 72 0 28
  vertex 72 72 35
  vertex 72 0 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 30
  vertex 54 0 30
  vertex 57 0 30
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 -2 30
  vertex 57 0 30
  vertex 57 -2 30
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 33
  vertex 57 -2 33
  vertex 57 0 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 -2 33
  vertex 57 0 33
  vertex 54 0 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 30
  vertex 57 -2 30
  vertex 57 -2 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 -2 30
  vertex 57 -2 33
  vertex 54 -2 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 30
  vertex 54 0 33
  vertex 57 0 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 0 30
  vertex 57 0 33
  vertex 57 0 30
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 30
  vertex 54 -2 33
  vertex 54 0 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 -2 30
  vertex 54 0 33
  vertex 54 0 30
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 30
  vertex 57 0 30
  vertex 57 0 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 57 -2 30
  vertex 57 0 33
  vertex 57 -2 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 30
  vertex 59 0 30
  vertex 62 0 30
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 -2 30
  vertex 62 0 30
  vertex 62 -2 30
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 33
  vertex 62 -2 33
  vertex 62 0 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 -2 33
  vertex 62 0 33
  vertex 59 0 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 30
  vertex 62 -2 30
  vertex 62 -2 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 -2 30
  vertex 62 -2 33
  vertex 59 -2 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 30
  vertex 59 0 33
  vertex 62 0 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 0 30
  vertex 62 0 33
  vertex 62 0 30
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 30
  vertex 59 -2 33
  vertex 59 0 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 -2 30
  vertex 59 0 33
  vertex 59 0 30
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 30
  vertex 62 0 30
  vertex 62 0 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 62 -2 30
  vertex 62 0 33
  vertex 62 -2 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 30
  vertex 64 0 30
  vertex 67 0 30
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 64 -2 30
  vertex 67 0 30
  vertex 67 -2 30
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 33
  vertex 67 -2 33
  vertex 67 0 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 64 -2 33
  vertex 67 0 33
  vertex 64 0 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 30
  vertex 67 -2 30
  vertex 67 -2 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 64 -2 30
  vertex 67 -2 33
  vertex 64 -2 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 30
  vertex 64 0 33
  vertex 67 0 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 64 0 30
  vertex 67 0 33
  vertex 67 0 30
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 30
  vertex 64 -2 33
  vertex 64 0 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 64 -2 30
  vertex 64 0 33
  vertex 64 0 30
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 30
  vertex 67 0 30
  vertex 67 0 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 67 -2 30
  vertex 67 0 33
  vertex 67 -2 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 30
  vertex 72 45 30
  vertex 74 45 30
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 72 8 30
  vertex 74 45 30
  vertex 74 8 30
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 33
  vertex 74 8 33
  vertex 74 45 33
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 72 8 33
  vertex 74 45 33
  vertex 72 45 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 30
  vertex 74 8 30
  vertex 74 8 33
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 72 8 30
  vertex 74 8 33
  vertex 72 8 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 30
  vertex 72 45 33
  vertex 74 45 33
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 72 45 30
  vertex 74 45 33
  vertex 74 45 30
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 30
  vertex 72 8 33
  vertex 72 45 33
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 72 8 30
  vertex 72 45 33
  vertex 72 45 30
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 30
  vertex 74 45 30
  vertex 74 45 33
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 74 8 30
  vertex 74 45 33
  vertex 74 8 33
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 9 16 35
  vertex 9 56 35
  vertex 14 56 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 9 16 35
  vertex 14 56 35
  vertex 14 16 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 9 16 38
  vertex 14 16 38
  vertex 14 56 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 9 16 38
  vertex 14 56 38
  vertex 9 56 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 9 16 35
  vertex 14 16 35
  vertex 14 16 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 9 16 35
  vertex 14 16 38
  vertex 9 16 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 9 56 35
  vertex 9 56 38
  vertex 14 56 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 9 56 35
  vertex 14 56 38
  vertex 14 56 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 9 16 35
  vertex 9 16 38
  vertex 9 56 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 9 16 35
  vertex 9 56 38
  vertex 9 56 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 14 16 35
  vertex 14 56 35
  vertex 14 56 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 14 16 35
  vertex 14 56 38
  vertex 14 16 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 14 51 35
  vertex 14 56 35
  vertex 30 56 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 14 51 35
  vertex 30 56 35
  vertex 30 51 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 14 51 38
  vertex 30 51 38
  vertex 30 56 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 14 51 38
  vertex 30 56 38
  vertex 14 56 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 51 35
  vertex 30 51 35
  vertex 30 51 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 51 35
  vertex 30 51 38
  vertex 14 51 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 14 56 35
  vertex 14 56 38
  vertex 30 56 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 14 56 35
  vertex 30 56 38
  vertex 30 56 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 14 51 35
  vertex 14 51 38
  vertex 14 56 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 14 51 35
  vertex 14 56 38
  vertex 14 56 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 51 35
  vertex 30 56 35
  vertex 30 56 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 51 35
  vertex 30 56 38
  vertex 30 51 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 30 36 35
  vertex 30 51 35
  vertex 35 51 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 30 36 35
  vertex 35 51 35
  vertex 35 36 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 30 36 38
  vertex 35 36 38
  vertex 35 51 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 30 36 38
  vertex 35 51 38
  vertex 30 51 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 30 36 35
  vertex 35 36 35
  vertex 35 36 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 30 36 35
  vertex 35 36 38
  vertex 30 36 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 30 51 35
  vertex 30 51 38
  vertex 35 51 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 30 51 35
  vertex 35 51 38
  vertex 35 51 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 30 36 35
  vertex 30 36 38
  vertex 30 51 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 30 36 35
  vertex 30 51 38
  vertex 30 51 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 35 36 35
  vertex 35 51 35
  vertex 35 51 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 35 36 35
  vertex 35 51 38
  vertex 35 36 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 14 31 35
  vertex 14 36 35
  vertex 30 36 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 14 31 35
  vertex 30 36 35
  vertex 30 31 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 14 31 38
  vertex 30 31 38
  vertex 30 36 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 14 31 38
  vertex 30 36 38
  vertex 14 36 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 31 35
  vertex 30 31 35
  vertex 30 31 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 14 31 35
  vertex 30 31 38
  vertex 14 31 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 14 36 35
  vertex 14 36 38
  vertex 30 36 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 14 36 35
  vertex 30 36 38
  vertex 30 36 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 14 31 35
  vertex 14 31 38
  vertex 14 36 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 14 31 35
  vertex 14 36 38
  vertex 14 36 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 31 35
  vertex 30 36 35
  vertex 30 36 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 31 35
  vertex 30 36 38
  vertex 30 31 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 21 26 35
  vertex 21 31 35
  vertex 26 31 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 21 26 35
  vertex 26 31 35
  vertex 26 26 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 21 26 38
  vertex 26 26 38
  vertex 26 31 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 21 26 38
  vertex 26 31 38
  vertex 21 31 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 21 26 35
  vertex 26 26 35
  vertex 26 26 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 21 26 35
  vertex 26 26 38
  vertex 21 26 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 21 31 35
  vertex 21 31 38
  vertex 26 31 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 21 31 35
  vertex 26 31 38
  vertex 26 31 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 21 26 35
  vertex 21 26 38
  vertex 21 31 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 21 26 35
  vertex 21 31 38
  vertex 21 31 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 26 26 35
  vertex 26 31 35
  vertex 26 31 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 26 26 35
  vertex 26 31 38
  vertex 26 26 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 25 21 35
  vertex 25 26 35
  vertex 30 26 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 25 21 35
  vertex 30 26 35
  vertex 30 21 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 25 21 38
  vertex 30 21 38
  vertex 30 26 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 25 21 38
  vertex 30 26 38
  vertex 25 26 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 25 21 35
  vertex 30 21 35
  vertex 30 21 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 25 21 35
  vertex 30 21 38
  vertex 25 21 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 25 26 35
  vertex 25 26 38
  vertex 30 26 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 25 26 35
  vertex 30 26 38
  vertex 30 26 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 25 21 35
  vertex 25 21 38
  vertex 25 26 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 25 21 35
  vertex 25 26 38
  vertex 25 26 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 21 35
  vertex 30 26 35
  vertex 30 26 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 30 21 35
  vertex 30 26 38
  vertex 30 21 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 30 16 35
  vertex 30 21 35
  vertex 35 21 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 30 16 35
  vertex 35 21 35
  vertex 35 16 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 30 16 38
  vertex 35 16 38
  vertex 35 21 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 30 16 38
  vertex 35 21 38
  vertex 30 21 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 30 16 35
  vertex 35 16 35
  vertex 35 16 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 30 16 35
  vertex 35 16 38
  vertex 30 16 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 30 21 35
  vertex 30 21 38
  vertex 35 21 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 30 21 35
  vertex 35 21 38
  vertex 35 21 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 30 16 35
  vertex 30 16 38
  vertex 30 21 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 30 16 35
  vertex 30 21 38
  vertex 30 21 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 35 16 35
  vertex 35 21 35
  vertex 35 21 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 35 16 35
  vertex 35 21 38
  vertex 35 16 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 39 16 35
  vertex 39 56 35
  vertex 44 56 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 39 16 35
  vertex 44 56 35
  vertex 44 16 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 39 16 38
  vertex 44 16 38
  vertex 44 56 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 39 16 38
  vertex 44 56 38
  vertex 39 56 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 39 16 35
  vertex 44 16 35
  vertex 44 16 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 39 16 35
  vertex 44 16 38
  vertex 39 16 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 39 56 35
  vertex 39 56 38
  vertex 44 56 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 39 56 35
  vertex 44 56 38
  vertex 44 56 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 39 16 35
  vertex 39 16 38
  vertex 39 56 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 39 16 35
  vertex 39 56 38
  vertex 39 56 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 44 16 35
  vertex 44 56 35
  vertex 44 56 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 44 16 35
  vertex 44 56 38
  vertex 44 16 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 44 42 35
  vertex 44 49 35
  vertex 49 49 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 44 42 35
  vertex 49 49 35
  vertex 49 42 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 44 42 38
  vertex 49 42 38
  vertex 49 49 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 44 42 38
  vertex 49 49 38
  vertex 44 49 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 44 42 35
  vertex 49 42 35
  vertex 49 42 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 44 42 35
  vertex 49 42 38
  vertex 44 42 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 44 49 35
  vertex 44 49 38
  vertex 49 49 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 44 49 35
  vertex 49 49 38
  vertex 49 49 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 44 42 35
  vertex 44 42 38
  vertex 44 49 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 44 42 35
  vertex 44 49 38
  vertex 44 49 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 49 42 35
  vertex 49 49 35
  vertex 49 49 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 49 42 35
  vertex 49 49 38
  vertex 49 42 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 49 33 35
  vertex 49 42 35
  vertex 54 42 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 49 33 35
  vertex 54 42 35
  vertex 54 33 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 49 33 38
  vertex 54 33 38
  vertex 54 42 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 49 33 38
  vertex 54 42 38
  vertex 49 42 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 49 33 35
  vertex 54 33 35
  vertex 54 33 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 49 33 35
  vertex 54 33 38
  vertex 49 33 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 49 42 35
  vertex 49 42 38
  vertex 54 42 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 49 42 35
  vertex 54 42 38
  vertex 54 42 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 49 33 35
  vertex 49 33 38
  vertex 49 42 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 49 33 35
  vertex 49 42 38
  vertex 49 42 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 54 33 35
  vertex 54 42 35
  vertex 54 42 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 54 33 35
  vertex 54 42 38
  vertex 54 33 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 25 35
  vertex 54 33 35
  vertex 59 33 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 54 25 35
  vertex 59 33 35
  vertex 59 25 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 25 38
  vertex 59 25 38
  vertex 59 33 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 54 25 38
  vertex 59 33 38
  vertex 54 33 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 25 35
  vertex 59 25 35
  vertex 59 25 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 54 25 35
  vertex 59 25 38
  vertex 54 25 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 33 35
  vertex 54 33 38
  vertex 59 33 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 54 33 35
  vertex 59 33 38
  vertex 59 33 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 25 35
  vertex 54 25 38
  vertex 54 33 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 54 25 35
  vertex 54 33 38
  vertex 54 33 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 25 35
  vertex 59 33 35
  vertex 59 33 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 59 25 35
  vertex 59 33 38
  vertex 59 25 38
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 16 35
  vertex 59 56 35
  vertex 64 56 35
 endloop
endfacet
facet normal 0 0 -1
 outer loop
  vertex 59 16 35
  vertex 64 56 35
  vertex 64 16 35
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 16 38
  vertex 64 16 38
  vertex 64 56 38
 endloop
endfacet
facet normal 0 0 1
 outer loop
  vertex 59 16 38
  vertex 64 56 38
  vertex 59 56 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 16 35
  vertex 64 16 35
  vertex 64 16 38
 endloop
endfacet
facet normal 0 -1 0
 outer loop
  vertex 59 16 35
  vertex 64 16 38
  vertex 59 16 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 56 35
  vertex 59 56 38
  vertex 64 56 38
 endloop
endfacet
facet normal 0 1 0
 outer loop
  vertex 59 56 35
  vertex 64 56 38
  vertex 64 56 35
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 16 35
  vertex 59 16 38
  vertex 59 56 38
 endloop
endfacet
facet normal -1 0 0
 outer loop
  vertex 59 16 35
  vertex 59 56 38
  vertex 59 56 35
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 64 16 35
  vertex 64 56 35
  vertex 64 56 38
 endloop
endfacet
facet normal 1 0 0
 outer loop
  vertex 64 16 35
  vertex 64 56 38
  vertex 64 16 38
 endloop
endfacet
endsolid RN
~~~

</details>

### `~/arcade`

My contribution graph doubles as a game board. Catch the mint cubes, dodge the glitches and beat your best score.

<a href="https://nagotarishab.github.io/nagotarishab/arcade/"><img src="./assets/arcade.svg" width="100%" alt="Play Packet Rush with a keyboard, mouse or touch"></a>

<p align="center"><a href="https://github.com/nagotarishab/nagotarishab/issues/new?title=Playground+idea&amp;body=What+I+would+like+to+try%3A+">Suggest the next experiment</a> · <a href="https://github.com/nagotarishab/nagotarishab/tree/main/docs">Explore the source</a></p>

<a href="#top"><img src="./assets/status.svg" width="100%" alt="Back to top"></a>
